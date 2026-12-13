/* PHY 1020 · General Education Physics · Spring 2028 · built to LESSON_STANDARD.md (12/13/2026).
   22 lessons in 8 units from master-trainer-drafts/PHY1020 (replaces the old 36-title placeholder map). Light depth by design.
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys phy1020.*). When the syllabus arrives: set syllabus.loaded = true, fill syllabus.info, check SCHOOL tags. */
window.CT = {
 "id": "phy1020",
 "name": "General Education Physics",
 "code": "PHY 1020",
 "term": "Spring 2028",
 "color": "#FF9E45",
 "bg": "math",
 "title": [
  "Physics",
  "Lab"
 ],
 "lede": "How the physical world works: the science behind sensors, chips, robots and the energy AI runs on. <b>22 lessons in 8 units</b>, concept first, each with a worked example, a type-in turn, and a quiz that explains itself.",
 "why": [
  {
   "b": "For class",
   "s": "Scientific method, units, motion and forces, conservation laws, fluids, heat, electricity, magnetism, optics, modern physics."
  },
  {
   "b": "For the FDE job",
   "s": "Infrastructure intuition: power, heat and hardware limits behind AI, plus the scientific method."
  },
  {
   "b": "How it counts",
   "s": "Quizzes and Your turn progress save on this device. A missed question comes back in a later lesson."
  }
 ],
 "fde": {
  "big": "Data centers are a physics problem: power in, heat out. And the scientific method (hypothesis, test, measure) is exactly how you run a client pilot.",
  "lanes": {
   "I": "Power, heat and electricity behind compute.",
   "A": "Hypothesis → experiment → measure, the same loop as model evaluation."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/PHY1020%20General%20Education%20Physics.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Math level",
    "Simple calculations and unit conversions"
   ],
   [
    "Lab",
    "Unknown until the syllabus"
   ],
   [
    "Calculator / formula sheet",
    "Unknown until the syllabus"
   ]
  ]
 },
 "path": [
  {
   "t": "MDC · PHY 1020 competency sheet (official)",
   "u": "https://www.mdc.edu/asa/documents/competencies/pdf/PHY1020%20General%20Education%20Physics.pdf",
   "s": "The college's own topic list. This trainer follows it.",
   "tag": "Official"
  },
  {
   "t": "OpenStax · Physics (free textbook)",
   "u": "https://openstax.org/books/physics/pages/1-introduction",
   "s": "Opened and checked 2026-12-12. Most lessons link to a matching section.",
   "tag": "Free textbook"
  },
  {
   "t": "OpenStax · College Physics 2e (free textbook)",
   "u": "https://openstax.org/books/college-physics-2e/pages/11-introduction-to-fluid-statics",
   "s": "Opened and checked 2026-12-12. Used for fluids and AC.",
   "tag": "Free textbook"
  },
  {
   "t": "Khan Academy (home)",
   "u": "https://www.khanacademy.org/",
   "s": "Home page only. Its physics unit pages could not be verified, so none are linked.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "method",
   "title": "Unit 1 · Doing science",
   "lanes": [
    "A"
   ],
   "sum": "The scientific method, scientific notation, and units with conversions. Every later lesson uses these three tools.",
   "lessons": [
    {
     "id": "1-1",
     "t": "The scientific method",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client says their new support bot \"makes replies faster.\" You run a two-week pilot. Reply time was 40 seconds before and 30 seconds with the bot. Is that proof? The scientific method is the habit that turns \"I think it works\" into \"here is what we measured, and here is what could still be wrong.\"",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "Science runs in a loop: <b>observe</b> something, <b>ask a question</b>, make a <b>hypothesis</b> (a guess that can be tested), run an <b>experiment</b>, <b>analyze</b> the results, and <b>share</b> them. The loop then starts again with a better question."
       ],
       "ex": "Observe: replies feel slow. Hypothesis: the bot will cut reply time by at least 20%."
      },
      {
       "h": "A good hypothesis can be wrong",
       "p": [
        "A hypothesis must be <b>testable</b>, which means some result could show it is false. \"The bot is nice\" cannot be tested. \"The bot cuts reply time by 20%\" can."
       ]
      },
      {
       "h": "Variables and controls",
       "p": [
        "The <b>independent variable</b> is the one thing you change on purpose (bot on or off). The <b>dependent variable</b> is what you measure (reply time). A <b>control</b> is the group or condition where you leave the change out, so you have something fair to compare with."
       ],
       "ex": "Half the tickets go to the bot, half to humans only. Tickets are the same kind. Only the bot differs."
      }
     ],
     "worked": {
      "setup": "Find the percent drop when reply time goes from 40 s to 30 s.",
      "steps": [
       {
        "do": "Change = 40 − 30 = 10 seconds.",
        "why": "Start with how much it dropped."
       },
       {
        "do": "Divide by the starting value: 10 ÷ 40 = 0.25.",
        "why": "Percent change is always measured against where you started."
       },
       {
        "do": "Turn it into a percent: 0.25 × 100 = 25%.",
        "why": "Multiply by 100."
       }
      ],
      "result": "Answer: a 25% drop. The hypothesis (at least 20%) held in this test."
     },
     "turn": {
      "q": "Reply time drops from 50 s to 40 s. What is the percent drop? Type just the number.",
      "a": [
       "20",
       "20%"
      ],
      "hint": "Subtract to get the drop, then divide by the starting value 50.",
      "sol": "Drop = 10. 10 ÷ 50 = 0.20, so 20%."
     },
     "field": {
      "client": "Client pilot design",
      "ask": "A pilot is an experiment. Write the hypothesis and the number that would prove it wrong before you start, so nobody moves the goalposts later."
     },
     "explain": "In your own words: why do you need a control group before you tell a client the bot \"works\"?",
     "quiz": [
      {
       "q": "Which statement is a testable hypothesis?",
       "o": [
        "Adding the filter will lower the error rate below 5%.",
        "The filter is a great idea.",
        "Errors are bad.",
        "Everyone likes the filter."
       ],
       "a": 0,
       "why": "It names a measurable result that could turn out false. The others are opinions."
      },
      {
       "q": "In an experiment, the variable you change on purpose is the…",
       "o": [
        "conclusion",
        "independent variable",
        "dependent variable",
        "control"
       ],
       "a": 1,
       "why": "The independent variable is the one you set. The dependent variable is what you measure."
      },
      {
       "q": "What does a control group do?",
       "o": [
        "Replaces the hypothesis",
        "Guarantees a correct answer",
        "Gives a fair comparison with no change applied",
        "Makes the result bigger"
       ],
       "a": 2,
       "why": "Without a comparison you cannot tell whether your change caused the result."
      },
      {
       "q": "A result does not match your hypothesis. What is the scientific response?",
       "o": [
        "Hide the result",
        "Repeat until it matches",
        "Change the data",
        "Report it and revise the hypothesis"
       ],
       "a": 3,
       "why": "A result that disagrees is still information. Honest reporting is the point."
      },
      {
       "q": "Scores go from 80 to 100. What is the percent increase?",
       "o": [
        "25%",
        "20%",
        "125%",
        "80%"
       ],
       "a": 0,
       "why": "The change is 20, and 20 ÷ 80 = 0.25, which is 25%."
      }
     ],
     "cards": [
      [
       "Hypothesis",
       "A guess about how something works that can be tested and could be proven wrong."
      ],
      [
       "Independent variable",
       "The thing you change on purpose in an experiment."
      ],
      [
       "Dependent variable",
       "The thing you measure to see the effect."
      ],
      [
       "Control",
       "The comparison condition where the change is left out."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 1.2 The Scientific Methods",
      "u": "https://openstax.org/books/physics/pages/1-2-the-scientific-methods",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "N6IAzlugWw0",
       "t": "The scientific method",
       "by": "Khan Academy"
      }
     },
     "exam": {
      "cert": "PHY 1020 General Education Physics",
      "tip": "Expect questions that ask you to name the variable, the control, or whether a statement is testable."
     },
     "refresh": "phy1020.1_1",
     "img": "media/lesson-phy1020-1-1.jpg",
     "imgAlt": "an open leather lab notebook with a hand-drawn flow of five boxes, a brass magnifying glass, two small glass flasks"
    },
    {
     "id": "1-2",
     "t": "Scientific notation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A cloud bill says a model made 45,000,000 API calls last month. A chip spec lists a transistor gate at 0.000000005 meters. Nobody wants to count zeros. Scientific notation is a short way to write very big and very small numbers so you can compare them at a glance.",
     "learn": [
      {
       "h": "The pattern",
       "p": [
        "Write a number as <b>a × 10^n</b>, where <b>a</b> is at least 1 and less than 10, and <b>n</b> is a whole number. The power of 10 counts how many places the decimal point moved."
       ],
       "ex": "45,000,000 = 4.5 × 10^7 (the point moved 7 places left)."
      },
      {
       "h": "Big numbers and small numbers",
       "p": [
        "Big numbers get a positive power. Small numbers (less than 1) get a negative power."
       ],
       "ex": "0.0003 = 3 × 10^−4 (the point moved 4 places right)."
      },
      {
       "h": "Multiplying",
       "p": [
        "Multiply the front numbers and add the powers."
       ],
       "ex": "(2 × 10^3) × (3 × 10^4) = 6 × 10^7."
      }
     ],
     "worked": {
      "setup": "Write 45,000,000 in scientific notation.",
      "steps": [
       {
        "do": "Put the decimal point after the first digit: 4.5.",
        "why": "The front number must be between 1 and 10."
       },
       {
        "do": "Count how many places the point moved: 7.",
        "why": "From 45,000,000. to 4.5 is 7 places."
       },
       {
        "do": "Write 4.5 × 10^7.",
        "why": "Moved left, so the power is positive."
       }
      ],
      "result": "Answer: 4.5 × 10^7."
     },
     "turn": {
      "q": "Write <b>6,200,000</b> in scientific notation. Type it like 6.2x10^6.",
      "a": [
       "6.2x10^6",
       "6.2×10^6",
       "6.2*10^6",
       "6.2e6",
       "6.2×10⁶"
      ],
      "hint": "Move the point until one digit is left in front of it, and count the moves.",
      "sol": "The point moves 6 places, so 6.2 × 10^6."
     },
     "field": {
      "client": "Cost and scale estimates",
      "ask": "If a client runs 3 × 10^6 requests a day at $2 × 10^−4 each, you get 600 dollars a day without counting a single zero."
     },
     "explain": "In your own words: what does the exponent in a × 10^n tell you?",
     "quiz": [
      {
       "q": "3,000,000 in scientific notation is…",
       "o": [
        "3 × 10^7",
        "3 × 10^6",
        "3 × 10^5",
        "30 × 10^5"
       ],
       "a": 1,
       "why": "The point moves 6 places."
      },
      {
       "q": "0.0004 in scientific notation is…",
       "o": [
        "0.4 × 10^−3",
        "4 × 10^−3",
        "4 × 10^−4",
        "4 × 10^4"
       ],
       "a": 2,
       "why": "Move the point 4 places right, so the power is −4."
      },
      {
       "q": "(2 × 10^3) × (4 × 10^2) = ?",
       "o": [
        "8 × 10^6",
        "6 × 10^5",
        "8 × 10^1",
        "8 × 10^5"
       ],
       "a": 3,
       "why": "Multiply 2 × 4 = 8 and add the powers 3 + 2 = 5."
      },
      {
       "q": "Which is larger?",
       "o": [
        "5 × 10^4",
        "9 × 10^3",
        "2 × 10^4",
        "8 × 10^2"
       ],
       "a": 0,
       "why": "5 × 10^4 is 50,000. 9 × 10^3 is 9,000. 8 × 10^2 is 800."
      },
      {
       "q": "Why is 25 × 10^3 not proper scientific notation?",
       "o": [
        "It has no decimal",
        "The front number must be less than 10",
        "It is too small",
        "The power must be negative"
       ],
       "a": 1,
       "why": "It should be written 2.5 × 10^4."
      }
     ],
     "cards": [
      [
       "Scientific notation",
       "Writing a number as a × 10^n with a between 1 and 10."
      ],
      [
       "Exponent",
       "The small raised number that says how many times to multiply by 10."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 1.3 The Language of Physics: Physical Quantities and Units",
      "u": "https://openstax.org/books/physics/pages/1-3-the-language-of-physics-physical-quantities-and-units",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "WwmJ5nMmigQ",
       "t": "Scientific Notation - Explained",
       "by": "Veritasium"
      }
     },
     "refresh": "phy1020.1_2",
     "img": "media/lesson-phy1020-1-2.jpg",
     "imgAlt": "a brass slide ruler beside a leather ledger with a long row of tiny numerals blurred, a brass abacus"
    },
    {
     "id": "1-3",
     "t": "Units and conversions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A hardware vendor quotes a cable at 3 meters and a rack drawing is in feet. A server draws 2 kilowatts. A mix-up in units has cost real missions money, and on a client site it costs you trust. Always carry units with your numbers and convert before you calculate.",
     "learn": [
      {
       "h": "SI units",
       "p": [
        "Physics uses the <b>SI</b> system (the metric system). The base units are the <b>meter</b> (length), <b>kilogram</b> (mass) and <b>second</b> (time). Other units are built from these. A newton, for example, is kg·m/s²."
       ]
      },
      {
       "h": "Prefixes",
       "p": [
        "Prefixes scale a unit by powers of 10: <b>kilo</b> (k) = 1,000, <b>centi</b> (c) = 1/100, <b>milli</b> (m) = 1/1,000, <b>mega</b> (M) = 1,000,000."
       ],
       "ex": "2.5 km = 2,500 m. 450 mm = 0.45 m."
      },
      {
       "h": "Converting with a fraction equal to 1",
       "p": [
        "To convert, multiply by a fraction that equals 1 and puts the unit you want on top and the unit you want to remove on the bottom, so the old unit cancels."
       ],
       "ex": "90 km/h × (1,000 m ÷ 1 km) × (1 h ÷ 3,600 s) = 25 m/s."
      }
     ],
     "worked": {
      "setup": "Convert 90 km/h to meters per second.",
      "steps": [
       {
        "do": "Replace km with m: 90 × 1,000 = 90,000 m per hour.",
        "why": "1 km is 1,000 m."
       },
       {
        "do": "Replace hours with seconds: divide by 3,600.",
        "why": "There are 3,600 seconds in an hour."
       },
       {
        "do": "90,000 ÷ 3,600 = 25.",
        "why": "The units now read m/s."
       }
      ],
      "result": "Answer: 25 m/s."
     },
     "turn": {
      "q": "Convert <b>36 km/h</b> to m/s. Type just the number.",
      "a": [
       "10"
      ],
      "hint": "Multiply by 1,000 and divide by 3,600. Or divide by 3.6.",
      "sol": "36 × 1,000 = 36,000. 36,000 ÷ 3,600 = 10."
     },
     "field": {
      "client": "Power and cost quotes",
      "ask": "A server rack draws 2 kW. Writing it as 2,000 W lets you multiply by hours and a price per kilowatt-hour without a slip."
     },
     "explain": "In your own words: why does multiplying by a fraction equal to 1 not change the value of a measurement?",
     "quiz": [
      {
       "q": "The SI base unit of mass is the…",
       "o": [
        "pound",
        "newton",
        "kilogram",
        "gram"
       ],
       "a": 2,
       "why": "The kilogram is the SI base unit. The gram is a smaller unit."
      },
      {
       "q": "2.5 km equals…",
       "o": [
        "250 m",
        "25 m",
        "0.25 m",
        "2,500 m"
       ],
       "a": 3,
       "why": "Kilo means 1,000, so 2.5 × 1,000 = 2,500."
      },
      {
       "q": "450 mm in meters is…",
       "o": [
        "0.45 m",
        "4.5 m",
        "45 m",
        "0.045 m"
       ],
       "a": 0,
       "why": "Milli means one thousandth: 450 ÷ 1,000 = 0.45."
      },
      {
       "q": "To convert 5 hours to seconds you…",
       "o": [
        "divide by 60",
        "multiply by 3,600",
        "divide by 3,600",
        "multiply by 60"
       ],
       "a": 1,
       "why": "One hour is 3,600 seconds, so 5 × 3,600 = 18,000 s."
      },
      {
       "q": "A speed of 72 km/h is how many m/s?",
       "o": [
        "259",
        "7.2",
        "20",
        "72"
       ],
       "a": 2,
       "why": "72 ÷ 3.6 = 20."
      }
     ],
     "cards": [
      [
       "SI units",
       "The standard metric units: meter, kilogram, second."
      ],
      [
       "Prefix",
       "A word part such as kilo or milli that scales a unit by a power of 10."
      ],
      [
       "Unit conversion",
       "Multiply by a fraction equal to 1 so the old unit cancels."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 1.3 The Language of Physics: Physical Quantities and Units",
      "u": "https://openstax.org/books/physics/pages/1-3-the-language-of-physics-physical-quantities-and-units",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "vWovdihteqs",
       "t": "Dimensional Analysis",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "exam": {
      "cert": "PHY 1020 General Education Physics",
      "tip": "Write the unit next to every number. It makes errors easy to spot."
     },
     "refresh": "phy1020.1_3",
     "img": "media/lesson-phy1020-1-3.jpg",
     "imgAlt": "a brass measuring tape, a small brass balance with weights, and a glass beaker on walnut"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "The scientific method, scientific notation, and units with conversions. Every later lesson uses these three tools."
     ]
    }
   ],
   "terms": [
    [
     "Hypothesis",
     "A guess about how something works that can be tested and could be proven wrong."
    ],
    [
     "Independent variable",
     "The thing you change on purpose in an experiment."
    ],
    [
     "Dependent variable",
     "The thing you measure to see the effect."
    ],
    [
     "Control",
     "The comparison condition where the change is left out."
    ],
    [
     "Scientific notation",
     "Writing a number as a × 10^n with a between 1 and 10."
    ],
    [
     "Exponent",
     "The small raised number that says how many times to multiply by 10."
    ],
    [
     "SI units",
     "The standard metric units: meter, kilogram, second."
    ],
    [
     "Prefix",
     "A word part such as kilo or milli that scales a unit by a power of 10."
    ],
    [
     "Unit conversion",
     "Multiply by a fraction equal to 1 so the old unit cancels."
    ]
   ],
   "fde": "A pilot is an experiment. Write the hypothesis and the number that would prove it wrong before you start, so nobody moves the goalposts later.",
   "res": [
    {
     "t": "OpenStax Physics · 1.2 The Scientific Methods",
     "u": "https://openstax.org/books/physics/pages/1-2-the-scientific-methods",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 1.3 The Language of Physics: Physical Quantities and Units",
     "u": "https://openstax.org/books/physics/pages/1-3-the-language-of-physics-physical-quantities-and-units",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 1.3 The Language of Physics: Physical Quantities and Units",
     "u": "https://openstax.org/books/physics/pages/1-3-the-language-of-physics-physical-quantities-and-units",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Which statement is a testable hypothesis?",
     "o": [
      "Adding the filter will lower the error rate below 5%.",
      "The filter is a great idea.",
      "Errors are bad.",
      "Everyone likes the filter."
     ],
     "a": 0,
     "why": "It names a measurable result that could turn out false. The others are opinions."
    },
    {
     "q": "3,000,000 in scientific notation is…",
     "o": [
      "3 × 10^6",
      "3 × 10^5",
      "30 × 10^5",
      "3 × 10^7"
     ],
     "a": 0,
     "why": "The point moves 6 places."
    },
    {
     "q": "The SI base unit of mass is the…",
     "o": [
      "kilogram",
      "gram",
      "pound",
      "newton"
     ],
     "a": 0,
     "why": "The kilogram is the SI base unit. The gram is a smaller unit."
    }
   ],
   "teach": "In your own words: why do you need a control group before you tell a client the bot \"works\"?"
  },
  {
   "id": "motion",
   "title": "Unit 2 · Motion and forces",
   "lanes": [
    "A"
   ],
   "sum": "Speed and velocity, acceleration, Newton's three laws, and the difference between mass and weight.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Position, speed and velocity",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A delivery robot logs its position every second. A client asks, \"How fast is it going, and is it getting anywhere?\" Those are two different questions. Speed answers the first. Velocity, which includes direction, answers the second.",
     "learn": [
      {
       "h": "Speed",
       "p": [
        "<b>Speed</b> is how much distance you cover per unit of time: speed = distance ÷ time. It has a size and no direction."
       ],
       "ex": "150 km in 2.5 h is 60 km/h."
      },
      {
       "h": "Velocity",
       "p": [
        "<b>Velocity</b> is speed with a direction. <b>Displacement</b> is how far you ended up from where you started, in a straight line, with a direction. Velocity = displacement ÷ time."
       ],
       "ex": "Run one lap of a track and finish where you began: displacement is 0, so the average velocity is 0 even though your speed was not."
      },
      {
       "h": "Position-time graphs",
       "p": [
        "On a graph of position against time, the <b>slope</b> is the velocity. A steeper line means faster. A flat line means standing still."
       ]
      }
     ],
     "worked": {
      "setup": "A car travels 150 km in 2.5 hours. Find its average speed.",
      "steps": [
       {
        "do": "Write speed = distance ÷ time.",
        "why": "This is the definition."
       },
       {
        "do": "Plug in: 150 ÷ 2.5.",
        "why": "Keep the units with the numbers: km and h."
       },
       {
        "do": "Divide: 60.",
        "why": "The unit is km/h."
       }
      ],
      "result": "Answer: 60 km/h."
     },
     "turn": {
      "q": "A robot moves 120 meters in 8 seconds. Find its speed in m/s. Type just the number.",
      "a": [
       "15"
      ],
      "hint": "Divide the distance by the time.",
      "sol": "120 ÷ 8 = 15 m/s."
     },
     "field": {
      "client": "Fleet and logistics tracking",
      "ask": "Speed tells a client how busy a vehicle is. Displacement tells them whether the delivery actually progressed. Report both."
     },
     "explain": "In your own words: how can someone have a high speed and zero velocity over a trip?",
     "quiz": [
      {
       "q": "Speed is…",
       "o": [
        "force times distance",
        "distance divided by time",
        "displacement divided by time",
        "mass times acceleration"
       ],
       "a": 1,
       "why": "Speed uses total distance covered. Velocity uses displacement."
      },
      {
       "q": "What does velocity have that speed does not?",
       "o": [
        "a size",
        "a time",
        "a direction",
        "a unit"
       ],
       "a": 2,
       "why": "Velocity is speed plus a direction."
      },
      {
       "q": "A runner finishes one full lap of a track. Her displacement is…",
       "o": [
        "the length of the lap",
        "twice the lap",
        "the same as her speed",
        "0"
       ],
       "a": 3,
       "why": "She ends where she began, so the straight-line change in position is 0."
      },
      {
       "q": "On a position-time graph, a steeper line means…",
       "o": [
        "faster motion",
        "slower motion",
        "no motion",
        "bigger mass"
       ],
       "a": 0,
       "why": "The slope of position against time is velocity."
      },
      {
       "q": "How far does a 12 m/s cyclist go in 5 s?",
       "o": [
        "7 m",
        "60 m",
        "2.4 m",
        "17 m"
       ],
       "a": 1,
       "why": "Distance = speed × time = 12 × 5 = 60."
      }
     ],
     "cards": [
      [
       "Speed",
       "Distance covered per unit of time. No direction."
      ],
      [
       "Velocity",
       "Speed with a direction."
      ],
      [
       "Displacement",
       "Straight-line change in position from start to finish."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 2.2 Speed and Velocity",
      "u": "https://openstax.org/books/physics/pages/2-2-speed-and-velocity",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "-Py2zI29THg",
       "t": "Distance, Displacement, Average Speed, Average Velocity",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "phy1020.2_1",
     "img": "media/lesson-phy1020-2-1.jpg",
     "imgAlt": "a small wooden toy car on a long walnut track with brass distance markers, a brass stopwatch"
    },
    {
     "id": "2-2",
     "t": "Acceleration",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client tests an electric delivery van and says, \"It goes from 0 to 27 m/s in 9 seconds.\" That is an acceleration claim. Acceleration is how quickly velocity changes, and it shows up in sensors, car specs and even the phone in your pocket.",
     "learn": [
      {
       "h": "Definition",
       "p": [
        "<b>Acceleration</b> is the change in velocity divided by the time it took: a = (v − v0) ÷ t. Its unit is m/s² (meters per second, every second)."
       ],
       "ex": "From 0 to 27 m/s in 9 s: a = 27 ÷ 9 = 3 m/s²."
      },
      {
       "h": "Speeding up, slowing down, turning",
       "p": [
        "Speeding up in the direction you move is positive acceleration. Slowing down is acceleration in the opposite direction. Turning also counts, because velocity includes direction."
       ]
      },
      {
       "h": "Distance from rest",
       "p": [
        "If you start at rest and accelerate steadily, the distance is d = ½ × a × t²."
       ],
       "ex": "a = 3 m/s² for 4 s: d = ½ × 3 × 16 = 24 m."
      }
     ],
     "worked": {
      "setup": "A van goes from 0 to 27 m/s in 9 s. Find its acceleration.",
      "steps": [
       {
        "do": "Use a = (v − v0) ÷ t.",
        "why": "The change in velocity over the time."
       },
       {
        "do": "Plug in: (27 − 0) ÷ 9.",
        "why": "The van starts at rest."
       },
       {
        "do": "Divide: 3.",
        "why": "The unit is m/s²."
       }
      ],
      "result": "Answer: 3 m/s²."
     },
     "turn": {
      "q": "A scooter speeds up from 5 m/s to 25 m/s in 4 s. Find its acceleration in m/s². Type just the number.",
      "a": [
       "5"
      ],
      "hint": "Find the change in velocity first: 25 − 5.",
      "sol": "(25 − 5) ÷ 4 = 5 m/s²."
     },
     "field": {
      "client": "Sensor data",
      "ask": "A phone accelerometer reports acceleration. If you integrate it over time you get velocity, which is how step counters and crash detectors work."
     },
     "explain": "In your own words: why can a car moving at a constant speed around a curve still be accelerating?",
     "quiz": [
      {
       "q": "Acceleration is…",
       "o": [
        "mass times velocity",
        "force per unit area",
        "change in velocity per unit time",
        "distance per unit time"
       ],
       "a": 2,
       "why": "Acceleration measures how fast velocity changes."
      },
      {
       "q": "A car speeds from 10 m/s to 30 m/s in 5 s. Its acceleration is…",
       "o": [
        "6 m/s²",
        "2 m/s²",
        "20 m/s²",
        "4 m/s²"
       ],
       "a": 3,
       "why": "(30 − 10) ÷ 5 = 4."
      },
      {
       "q": "The unit of acceleration is…",
       "o": [
        "m/s²",
        "m/s",
        "kg·m",
        "N"
       ],
       "a": 0,
       "why": "Velocity changes by so many m/s every second."
      },
      {
       "q": "Which counts as acceleration?",
       "o": [
        "Only turning",
        "All of these: speeding up, slowing down, turning",
        "Only speeding up",
        "Only slowing down"
       ],
       "a": 1,
       "why": "Any change in speed or direction changes velocity."
      },
      {
       "q": "A ball is dropped from rest and falls for 2 s with a = 10 m/s². Distance fallen?",
       "o": [
        "40 m",
        "5 m",
        "20 m",
        "10 m"
       ],
       "a": 2,
       "why": "d = ½ × 10 × 2² = 20."
      }
     ],
     "cards": [
      [
       "Acceleration",
       "The rate at which velocity changes. Unit m/s²."
      ],
      [
       "Free fall",
       "Motion where gravity is the only force. Near Earth the acceleration is about 9.8 m/s²."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 3.1 Acceleration",
      "u": "https://openstax.org/books/physics/pages/3-1-acceleration",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "P0UYC8S4kUI",
       "t": "Physics - Acceleration and Velocity - One Dimensional Motion",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "phy1020.2_2",
     "img": "media/lesson-phy1020-2-2.jpg",
     "imgAlt": "a brass ball partway down a wooden ramp with faint motion streaks, a brass stopwatch beside it"
    },
    {
     "id": "2-3",
     "t": "Force and Newton's laws",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A warehouse robot has to push a loaded cart. How hard? Newton's three laws answer that, and they also explain why a seatbelt matters and why a rocket works in space. Learn them as three plain sentences first.",
     "learn": [
      {
       "h": "First law: inertia",
       "p": [
        "An object keeps doing what it is doing, at rest or moving in a straight line at a steady speed, unless a net force acts on it. <b>Inertia</b> is that resistance to a change in motion. More mass means more inertia."
       ],
       "ex": "A passenger lurches forward when a car brakes because the body wants to keep moving."
      },
      {
       "h": "Second law: F = ma",
       "p": [
        "<b>Net force = mass × acceleration</b>. The unit of force is the <b>newton</b> (N), where 1 N = 1 kg·m/s². The same push gives a small mass a large acceleration and a big mass a small one."
       ],
       "ex": "1,200 kg accelerating at 3 m/s² needs 3,600 N."
      },
      {
       "h": "Third law: pairs",
       "p": [
        "When object A pushes on object B, B pushes back on A with an equal force in the opposite direction. The two forces act on different objects, so they do not cancel each other."
       ],
       "ex": "A rocket pushes gas down. The gas pushes the rocket up."
      }
     ],
     "worked": {
      "setup": "How much net force accelerates a 1,200 kg van at 3 m/s²?",
      "steps": [
       {
        "do": "Write F = m × a.",
        "why": "This is the second law."
       },
       {
        "do": "Plug in: 1,200 × 3.",
        "why": "Mass in kg, acceleration in m/s²."
       },
       {
        "do": "Multiply: 3,600.",
        "why": "The unit is newtons."
       }
      ],
      "result": "Answer: 3,600 N."
     },
     "turn": {
      "q": "What net force gives a 2 kg cart an acceleration of 6 m/s²? Type just the number in newtons.",
      "a": [
       "12"
      ],
      "hint": "Use F = m × a.",
      "sol": "2 × 6 = 12 N."
     },
     "field": {
      "client": "Sizing a motor or actuator",
      "ask": "Before a client buys a robot arm, you estimate the force needed from the mass and the acceleration they want. Motors are specified in force or torque, so this is the first sanity check."
     },
     "explain": "In your own words: if the forces in a third-law pair are equal and opposite, why do they not cancel?",
     "quiz": [
      {
       "q": "Newton's first law says an object keeps its motion unless…",
       "o": [
        "it gets heavier",
        "time passes",
        "it is outdoors",
        "a net force acts on it"
       ],
       "a": 3,
       "why": "No net force means no change in velocity."
      },
      {
       "q": "A 5 kg object accelerates at 4 m/s². The net force is…",
       "o": [
        "20 N",
        "1.25 N",
        "9 N",
        "0.8 N"
       ],
       "a": 0,
       "why": "F = ma = 5 × 4 = 20."
      },
      {
       "q": "The newton is the unit of…",
       "o": [
        "energy",
        "force",
        "mass",
        "speed"
       ],
       "a": 1,
       "why": "1 N is the force that gives 1 kg an acceleration of 1 m/s²."
      },
      {
       "q": "Which has more inertia?",
       "o": [
        "a feather",
        "they are equal",
        "a bowling ball",
        "a tennis ball"
       ],
       "a": 2,
       "why": "More mass means more inertia."
      },
      {
       "q": "A book rests on a table. The table pushes up on the book. By the third law, the book…",
       "o": [
        "pushes up on the table",
        "does nothing",
        "pulls the table sideways",
        "pushes down on the table"
       ],
       "a": 3,
       "why": "Equal and opposite forces, each acting on a different object."
      }
     ],
     "cards": [
      [
       "Net force",
       "The total of all forces on an object after you add them with direction."
      ],
      [
       "Newton (N)",
       "The unit of force: 1 kg·m/s²."
      ],
      [
       "Inertia",
       "The resistance of an object to a change in motion."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 4.3 Newton's Second Law of Motion",
      "u": "https://openstax.org/books/physics/pages/4-3-newtons-second-law-of-motion",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "kKKM8Y-u7ds",
       "t": "Newton's Laws: Crash Course Physics #5",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.2_3",
     "img": "media/lesson-phy1020-2-3.jpg",
     "imgAlt": "a heavy brass weight on a wooden cart with a taut rope pulling it, a brass spring scale hanging beside"
    },
    {
     "id": "2-4",
     "t": "Mass vs weight",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client ships a 60 kg robot to a conference and asks if it will \"weigh less on the moon demo rig.\" Mass and weight sound the same in daily speech, but they are different things in physics, and mixing them up is a classic spec-sheet error.",
     "learn": [
      {
       "h": "Mass",
       "p": [
        "<b>Mass</b> is how much matter an object has. It is measured in kilograms and it is the same everywhere."
       ]
      },
      {
       "h": "Weight",
       "p": [
        "<b>Weight</b> is the force of gravity on an object: W = m × g. It is measured in newtons. Near Earth, g is about 9.8 m/s². On the Moon, g is about 1.6 m/s²."
       ],
       "ex": "A 60 kg robot weighs 60 × 9.8 = 588 N on Earth, and about 60 × 1.6 = 96 N on the Moon."
      },
      {
       "h": "Why scales get confusing",
       "p": [
        "A bathroom scale measures a force but shows kilograms, because it assumes Earth's gravity. The mass would not change on the Moon, only the force."
       ]
      }
     ],
     "worked": {
      "setup": "Find the weight of a 60 kg robot on Earth.",
      "steps": [
       {
        "do": "Use W = m × g.",
        "why": "Weight is mass times gravitational acceleration."
       },
       {
        "do": "Plug in: 60 × 9.8.",
        "why": "g is 9.8 m/s² near Earth."
       },
       {
        "do": "Multiply: 588.",
        "why": "The unit is newtons."
       }
      ],
      "result": "Answer: 588 N."
     },
     "turn": {
      "q": "Find the weight in newtons of a 10 kg box on Earth (use g = 9.8). Type just the number.",
      "a": [
       "98"
      ],
      "hint": "W = m × g.",
      "sol": "10 × 9.8 = 98 N."
     },
     "field": {
      "client": "Shipping and load limits",
      "ask": "A mounting bracket is rated in newtons or kilograms-force. Confirm which the vendor means before you trust a spec."
     },
     "explain": "In your own words: what stays the same and what changes for an astronaut who flies from Earth to the Moon?",
     "quiz": [
      {
       "q": "Mass is measured in…",
       "o": [
        "kilograms",
        "newtons",
        "meters",
        "watts"
       ],
       "a": 0,
       "why": "Weight is the one measured in newtons."
      },
      {
       "q": "Your mass on the Moon compared with on Earth is…",
       "o": [
        "zero",
        "the same",
        "one sixth",
        "six times"
       ],
       "a": 1,
       "why": "Mass does not depend on gravity."
      },
      {
       "q": "Weight is…",
       "o": [
        "the same as mass",
        "a type of energy",
        "the force of gravity on an object",
        "the amount of matter"
       ],
       "a": 2,
       "why": "W = m × g."
      },
      {
       "q": "A 5 kg object on Earth (g = 9.8) weighs…",
       "o": [
        "5 N",
        "0.51 N",
        "4.9 N",
        "49 N"
       ],
       "a": 3,
       "why": "5 × 9.8 = 49."
      },
      {
       "q": "In deep space far from any planet, a 5 kg object has…",
       "o": [
        "mass of 5 kg and almost no weight",
        "no mass",
        "weight of 49 N",
        "less mass"
       ],
       "a": 0,
       "why": "Gravity is tiny there, so weight is nearly zero. Mass is unchanged."
      }
     ],
     "cards": [
      [
       "Mass",
       "Amount of matter. Kilograms. Same everywhere."
      ],
      [
       "Weight",
       "The force of gravity on a mass. Newtons."
      ],
      [
       "g",
       "The acceleration of gravity: about 9.8 m/s² near Earth."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 7.2 Newton's Law of Universal Gravitation and Einstein's Theory of General Relativity",
      "u": "https://openstax.org/books/physics/pages/7-2-newtons-law-of-universal-gravitation-and-einsteins-theory-of-general-relativity",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Closest section in the free book (covers the topic, maybe partway).",
      "yt": {
       "id": "_Z0X0yE8Ioc",
       "t": "The Difference Between Mass and Weight",
       "by": "Veritasium"
      }
     },
     "refresh": "phy1020.2_4",
     "img": "media/lesson-phy1020-2-4.jpg",
     "imgAlt": "a brass spring scale holding a small brass weight, and an old globe of the Earth and a small plaster moon beside it"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Speed and velocity, acceleration, Newton's three laws, and the difference between mass and weight."
     ]
    }
   ],
   "terms": [
    [
     "Speed",
     "Distance covered per unit of time. No direction."
    ],
    [
     "Velocity",
     "Speed with a direction."
    ],
    [
     "Displacement",
     "Straight-line change in position from start to finish."
    ],
    [
     "Acceleration",
     "The rate at which velocity changes. Unit m/s²."
    ],
    [
     "Free fall",
     "Motion where gravity is the only force. Near Earth the acceleration is about 9.8 m/s²."
    ],
    [
     "Net force",
     "The total of all forces on an object after you add them with direction."
    ],
    [
     "Newton (N)",
     "The unit of force: 1 kg·m/s²."
    ],
    [
     "Inertia",
     "The resistance of an object to a change in motion."
    ],
    [
     "Mass",
     "Amount of matter. Kilograms. Same everywhere."
    ],
    [
     "Weight",
     "The force of gravity on a mass. Newtons."
    ],
    [
     "g",
     "The acceleration of gravity: about 9.8 m/s² near Earth."
    ]
   ],
   "fde": "Speed tells a client how busy a vehicle is. Displacement tells them whether the delivery actually progressed. Report both.",
   "res": [
    {
     "t": "OpenStax Physics · 2.2 Speed and Velocity",
     "u": "https://openstax.org/books/physics/pages/2-2-speed-and-velocity",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 3.1 Acceleration",
     "u": "https://openstax.org/books/physics/pages/3-1-acceleration",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 4.3 Newton's Second Law of Motion",
     "u": "https://openstax.org/books/physics/pages/4-3-newtons-second-law-of-motion",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Speed is…",
     "o": [
      "distance divided by time",
      "displacement divided by time",
      "mass times acceleration",
      "force times distance"
     ],
     "a": 0,
     "why": "Speed uses total distance covered. Velocity uses displacement."
    },
    {
     "q": "Acceleration is…",
     "o": [
      "change in velocity per unit time",
      "distance per unit time",
      "mass times velocity",
      "force per unit area"
     ],
     "a": 0,
     "why": "Acceleration measures how fast velocity changes."
    },
    {
     "q": "Newton's first law says an object keeps its motion unless…",
     "o": [
      "a net force acts on it",
      "it gets heavier",
      "time passes",
      "it is outdoors"
     ],
     "a": 0,
     "why": "No net force means no change in velocity."
    },
    {
     "q": "Mass is measured in…",
     "o": [
      "kilograms",
      "newtons",
      "meters",
      "watts"
     ],
     "a": 0,
     "why": "Weight is the one measured in newtons."
    }
   ],
   "teach": "In your own words: how can someone have a high speed and zero velocity over a trip?"
  },
  {
   "id": "conserve",
   "title": "Unit 3 · Conservation laws",
   "lanes": [
    "A"
   ],
   "sum": "Energy, linear momentum and angular momentum: three quantities that stay constant in a closed system, which makes hard problems easy.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Energy",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A client wants to know what it costs to run a rack of GPUs for a month. That is an energy question in disguise. Energy is the one quantity physics tracks everywhere: it changes form but is never created or destroyed.",
     "learn": [
      {
       "h": "Kinetic and potential energy",
       "p": [
        "<b>Kinetic energy</b> is energy of motion: KE = ½ × m × v². <b>Gravitational potential energy</b> is stored energy from height: PE = m × g × h. The unit of energy is the <b>joule</b> (J)."
       ],
       "ex": "2 kg at 3 m/s: KE = ½ × 2 × 9 = 9 J."
      },
      {
       "h": "Conservation of energy",
       "p": [
        "In a closed system, the total energy stays the same. A ball falling turns PE into KE. Some always ends up as heat from friction or air drag, which is why no real machine is perfectly efficient."
       ]
      },
      {
       "h": "Power and kilowatt-hours",
       "p": [
        "<b>Power</b> is energy per second: P = E ÷ t, in <b>watts</b> (W). One watt is one joule per second. Your electric bill uses the <b>kilowatt-hour</b> (kWh): 1 kW used for 1 hour."
       ],
       "ex": "A 2 kW heater for 3 h uses 6 kWh."
      }
     ],
     "worked": {
      "setup": "A 0.5 kg ball is dropped from 20 m. How fast is it moving just before it lands? (Ignore air, g = 9.8.)",
      "steps": [
       {
        "do": "PE at the top becomes KE at the bottom: m × g × h = ½ × m × v².",
        "why": "Mass appears on both sides, so it cancels."
       },
       {
        "do": "So v² = 2 × g × h = 2 × 9.8 × 20 = 392.",
        "why": "Plug in the numbers."
       },
       {
        "do": "v = √392, about 19.8 m/s.",
        "why": "Take the square root."
       }
      ],
      "result": "Answer: about 19.8 m/s."
     },
     "turn": {
      "q": "What is the kinetic energy of a 4 kg cart moving at 5 m/s? Type just the number in joules.",
      "a": [
       "50"
      ],
      "hint": "KE = ½ × m × v². Square the speed first.",
      "sol": "½ × 4 × 25 = 50 J."
     },
     "field": {
      "client": "Data center power bills",
      "ask": "A rack that draws 10 kW running all day uses 240 kWh. Multiply by the local price per kWh and you have the daily cost the client will ask for."
     },
     "explain": "In your own words: where does the energy go when a ball stops bouncing?",
     "quiz": [
      {
       "q": "The SI unit of energy is the…",
       "o": [
        "newton",
        "pascal",
        "joule",
        "watt"
       ],
       "a": 2,
       "why": "A watt is a joule per second."
      },
      {
       "q": "KE of a 2 kg object at 3 m/s is…",
       "o": [
        "6 J",
        "18 J",
        "3 J",
        "9 J"
       ],
       "a": 3,
       "why": "½ × 2 × 3² = 9."
      },
      {
       "q": "PE of a 5 kg object lifted 2 m (g = 9.8) is…",
       "o": [
        "98 J",
        "10 J",
        "49 J",
        "9.8 J"
       ],
       "a": 0,
       "why": "5 × 9.8 × 2 = 98."
      },
      {
       "q": "A device uses 600 J in 5 s. Its power is…",
       "o": [
        "5 W",
        "120 W",
        "3,000 W",
        "600 W"
       ],
       "a": 1,
       "why": "Power = energy ÷ time = 600 ÷ 5."
      },
      {
       "q": "A 2 kW heater runs 3 hours. Energy used?",
       "o": [
        "1.5 kWh",
        "2 kWh",
        "6 kWh",
        "5 kWh"
       ],
       "a": 2,
       "why": "Power × time = 2 × 3."
      }
     ],
     "cards": [
      [
       "Kinetic energy",
       "Energy of motion: ½mv²."
      ],
      [
       "Potential energy",
       "Stored energy, such as from height: mgh."
      ],
      [
       "Joule",
       "The unit of energy."
      ],
      [
       "Watt",
       "One joule per second."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 9.2 Mechanical Energy and Conservation of Energy",
      "u": "https://openstax.org/books/physics/pages/9-2-mechanical-energy-and-conservation-of-energy",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "w4QFJb9a8vo",
       "t": "Work, Energy, and Power: Crash Course Physics #9",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.3_1",
     "img": "media/lesson-phy1020-3-1.jpg",
     "imgAlt": "a brass pendulum (Newton's cradle) swinging on a walnut desk, one ball lifted, lamp glint on the spheres"
    },
    {
     "id": "3-2",
     "t": "Linear momentum",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Two delivery carts collide in a warehouse sim your client built, and the simulation has to say how fast the pair moves afterwards. Momentum is the tool. It tells you what happens in collisions without needing to know the messy details of the crash.",
     "learn": [
      {
       "h": "Definition",
       "p": [
        "<b>Momentum</b> is mass times velocity: p = m × v. It has a direction. The unit is kg·m/s. A heavy, fast object has a lot of it."
       ],
       "ex": "1,000 kg at 20 m/s has p = 20,000 kg·m/s."
      },
      {
       "h": "Conservation of momentum",
       "p": [
        "When objects interact and no outside force acts, the total momentum before equals the total momentum after. This holds in every collision, even when energy turns into heat."
       ]
      },
      {
       "h": "Elastic and inelastic collisions",
       "p": [
        "In an <b>elastic</b> collision, kinetic energy is also conserved (the objects bounce). In an <b>inelastic</b> one, some kinetic energy turns into heat or deformation. If they stick together, it is perfectly inelastic."
       ],
       "ex": "A 2 kg cart at 3 m/s sticks to a 1 kg cart at rest. Total p = 6. Final mass 3, so v = 2 m/s."
      }
     ],
     "worked": {
      "setup": "A 2 kg cart at 3 m/s hits a 1 kg cart at rest, and they stick together. Find their speed.",
      "steps": [
       {
        "do": "Total momentum before: 2 × 3 + 1 × 0 = 6.",
        "why": "The second cart is not moving."
       },
       {
        "do": "After, the mass is 2 + 1 = 3 kg moving together.",
        "why": "They stuck."
       },
       {
        "do": "6 = 3 × v, so v = 2 m/s.",
        "why": "Momentum is conserved."
       }
      ],
      "result": "Answer: 2 m/s."
     },
     "turn": {
      "q": "A 3 kg cart moving at 4 m/s sticks to a 1 kg cart at rest. Find their speed in m/s. Type just the number.",
      "a": [
       "3"
      ],
      "hint": "Momentum before is 3 × 4. Divide by the total mass.",
      "sol": "12 ÷ 4 = 3 m/s."
     },
     "field": {
      "client": "Simulation checks",
      "ask": "If a client simulation breaks conservation of momentum, you know the code has a bug before you read any of it."
     },
     "explain": "In your own words: why do crumple zones on cars help, even though the momentum change is the same?",
     "quiz": [
      {
       "q": "Momentum equals…",
       "o": [
        "mass × acceleration",
        "force × distance",
        "energy ÷ time",
        "mass × velocity"
       ],
       "a": 3,
       "why": "p = mv."
      },
      {
       "q": "A 1,000 kg car at 20 m/s has momentum…",
       "o": [
        "20,000 kg·m/s",
        "50 kg·m/s",
        "1,020 kg·m/s",
        "200,000 kg·m/s"
       ],
       "a": 0,
       "why": "1,000 × 20."
      },
      {
       "q": "In a collision with no outside force, total momentum…",
       "o": [
        "doubles",
        "stays the same",
        "always grows",
        "drops to zero"
       ],
       "a": 1,
       "why": "Momentum is conserved."
      },
      {
       "q": "When objects stick together in a collision, kinetic energy is…",
       "o": [
        "created",
        "doubled",
        "not conserved",
        "conserved"
       ],
       "a": 2,
       "why": "Some turns into heat and deformation."
      },
      {
       "q": "A 4 kg ball at 2 m/s hits a 4 kg ball at rest and they stick. Final speed?",
       "o": [
        "2 m/s",
        "4 m/s",
        "0.5 m/s",
        "1 m/s"
       ],
       "a": 3,
       "why": "Total p = 8. Mass 8. v = 1."
      }
     ],
     "cards": [
      [
       "Momentum",
       "Mass times velocity."
      ],
      [
       "Conservation of momentum",
       "Total momentum is the same before and after if no outside force acts."
      ],
      [
       "Inelastic collision",
       "A collision where kinetic energy is lost to heat or deformation."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 8.2 Conservation of Momentum",
      "u": "https://openstax.org/books/physics/pages/8-2-conservation-of-momentum",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "Y-QOfc2XqOk",
       "t": "Collisions: Crash Course Physics #10",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.3_2",
     "img": "media/lesson-phy1020-3-2.jpg",
     "imgAlt": "two brass carts on a wooden track about to touch, tiny brass spheres between them"
    },
    {
     "id": "3-3",
     "t": "Angular momentum",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client builds drones and phones that need to know how they are turning. A figure skater spins faster when pulling in their arms, and the same idea keeps a gyroscope pointing steady. It is momentum for rotation.",
     "learn": [
      {
       "h": "Rotation basics",
       "p": [
        "<b>Angular velocity</b> (ω) is how fast something spins, in radians per second or revolutions per minute. <b>Torque</b> is a twisting force: it is what makes things start to spin."
       ]
      },
      {
       "h": "Angular momentum",
       "p": [
        "<b>Angular momentum</b> is L = I × ω, where <b>I</b> is the <b>moment of inertia</b>, a measure of how far the mass is spread from the axis of spin. Mass farther out gives a bigger I."
       ]
      },
      {
       "h": "Conservation",
       "p": [
        "With no outside torque, L stays constant. If I gets smaller, ω must get bigger. This is why a skater pulling in their arms spins faster."
       ],
       "ex": "I drops from 4 to 2 kg·m². The spin rate doubles."
      }
     ],
     "worked": {
      "setup": "A skater spins at 3 rad/s with I = 4 kg·m². She pulls in her arms and I becomes 2 kg·m². Find the new spin rate.",
      "steps": [
       {
        "do": "L before = I × ω = 4 × 3 = 12.",
        "why": "Angular momentum with the arms out."
       },
       {
        "do": "L stays 12 because no outside torque acts.",
        "why": "Conservation."
       },
       {
        "do": "New ω = L ÷ I = 12 ÷ 2 = 6 rad/s.",
        "why": "Half the inertia, double the spin."
       }
      ],
      "result": "Answer: 6 rad/s."
     },
     "turn": {
      "q": "A spinner has I = 5 and ω = 2, so L = 10. Its I drops to 2. Find the new ω. Type just the number.",
      "a": [
       "5"
      ],
      "hint": "L stays at 10. Divide by the new I.",
      "sol": "10 ÷ 2 = 5 rad/s."
     },
     "field": {
      "client": "Gyroscopes in devices",
      "ask": "Phone and drone gyroscope chips measure how fast a device rotates. Orientation estimates are built from them, so a client's AR or navigation feature depends on this."
     },
     "explain": "In your own words: why does a spinning bicycle wheel resist being tilted?",
     "quiz": [
      {
       "q": "Angular momentum equals…",
       "o": [
        "I × ω",
        "m × v",
        "F × d",
        "m × g"
       ],
       "a": 0,
       "why": "Moment of inertia times angular velocity."
      },
      {
       "q": "If no outside torque acts, angular momentum…",
       "o": [
        "disappears",
        "stays constant",
        "grows",
        "shrinks"
       ],
       "a": 1,
       "why": "It is conserved."
      },
      {
       "q": "A skater pulls her arms in. Her spin rate…",
       "o": [
        "stays the same",
        "stops",
        "increases",
        "decreases"
       ],
       "a": 2,
       "why": "I drops, so ω rises to keep L the same."
      },
      {
       "q": "Moment of inertia is larger when mass is…",
       "o": [
        "closer to the axis",
        "smaller",
        "hotter",
        "farther from the axis"
       ],
       "a": 3,
       "why": "Distance from the axis matters a lot."
      },
      {
       "q": "A torque is…",
       "o": [
        "a twisting force",
        "a straight push",
        "a type of heat",
        "a unit of energy"
       ],
       "a": 0,
       "why": "Torque causes changes in rotation."
      }
     ],
     "cards": [
      [
       "Angular velocity",
       "How fast something rotates."
      ],
      [
       "Torque",
       "A twisting force that changes rotation."
      ],
      [
       "Moment of inertia",
       "How hard it is to change an object's spin. Depends on mass and its distance from the axis."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 6.3 Rotational Motion",
      "u": "https://openstax.org/books/physics/pages/6-3-rotational-motion",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Closest section in the free book (covers the topic, maybe partway).",
      "yt": {
       "id": "WzjIMuf-yuo",
       "t": "Angular Momentum - Basic Introduction, Torque, Inertia",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "phy1020.3_3",
     "img": "media/lesson-phy1020-3-3.jpg",
     "imgAlt": "a brass gyroscope spinning on a leather blotter, a faint blur of rotation"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Energy, linear momentum and angular momentum: three quantities that stay constant in a closed system, which makes hard problems easy."
     ]
    }
   ],
   "terms": [
    [
     "Kinetic energy",
     "Energy of motion: ½mv²."
    ],
    [
     "Potential energy",
     "Stored energy, such as from height: mgh."
    ],
    [
     "Joule",
     "The unit of energy."
    ],
    [
     "Watt",
     "One joule per second."
    ],
    [
     "Momentum",
     "Mass times velocity."
    ],
    [
     "Conservation of momentum",
     "Total momentum is the same before and after if no outside force acts."
    ],
    [
     "Inelastic collision",
     "A collision where kinetic energy is lost to heat or deformation."
    ],
    [
     "Angular velocity",
     "How fast something rotates."
    ],
    [
     "Torque",
     "A twisting force that changes rotation."
    ],
    [
     "Moment of inertia",
     "How hard it is to change an object's spin. Depends on mass and its distance from the axis."
    ]
   ],
   "fde": "A rack that draws 10 kW running all day uses 240 kWh. Multiply by the local price per kWh and you have the daily cost the client will ask for.",
   "res": [
    {
     "t": "OpenStax Physics · 9.2 Mechanical Energy and Conservation of Energy",
     "u": "https://openstax.org/books/physics/pages/9-2-mechanical-energy-and-conservation-of-energy",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 8.2 Conservation of Momentum",
     "u": "https://openstax.org/books/physics/pages/8-2-conservation-of-momentum",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 6.3 Rotational Motion",
     "u": "https://openstax.org/books/physics/pages/6-3-rotational-motion",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "The SI unit of energy is the…",
     "o": [
      "joule",
      "watt",
      "newton",
      "pascal"
     ],
     "a": 0,
     "why": "A watt is a joule per second."
    },
    {
     "q": "Momentum equals…",
     "o": [
      "mass × velocity",
      "mass × acceleration",
      "force × distance",
      "energy ÷ time"
     ],
     "a": 0,
     "why": "p = mv."
    },
    {
     "q": "Angular momentum equals…",
     "o": [
      "I × ω",
      "m × v",
      "F × d",
      "m × g"
     ],
     "a": 0,
     "why": "Moment of inertia times angular velocity."
    }
   ],
   "teach": "In your own words: where does the energy go when a ball stops bouncing?"
  },
  {
   "id": "fluids",
   "title": "Unit 4 · Fluids and heat",
   "lanes": [
    "I",
    "A"
   ],
   "sum": "Density and pressure, Pascal and Archimedes, Bernoulli, and thermodynamics with heat transfer.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Density, pressure, Pascal and Archimedes",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A client asks why a cooling loop in their server room needs a certain pump size, and why a ship made of steel floats. Both come down to how fluids push: density, pressure, and the rules named after Pascal and Archimedes.",
     "learn": [
      {
       "h": "Density",
       "p": [
        "<b>Density</b> is mass per volume: ρ = m ÷ V. Water is about 1 g/cm³ (1,000 kg/m³). Things less dense than water float in it."
       ],
       "ex": "500 g in 250 cm³: density 2 g/cm³."
      },
      {
       "h": "Pressure",
       "p": [
        "<b>Pressure</b> is force spread over area: P = F ÷ A. The unit is the <b>pascal</b> (Pa), one newton per square meter. The same force on a smaller area gives a bigger pressure, which is why knives cut."
       ],
       "ex": "600 N on 0.02 m²: 30,000 Pa."
      },
      {
       "h": "Pascal's principle",
       "p": [
        "Pressure applied to a confined fluid is passed on equally in all directions. A hydraulic lift uses this: a small force on a small piston makes a large force on a large piston."
       ],
       "ex": "20 N on 2 cm² gives 500 N on 50 cm²."
      },
      {
       "h": "Archimedes' principle",
       "p": [
        "The upward <b>buoyant force</b> on an object in a fluid equals the weight of the fluid it pushes aside. An object floats if its average density is less than the fluid's."
       ]
      }
     ],
     "worked": {
      "setup": "A hydraulic lift has a small piston of 2 cm² and a large piston of 50 cm². You push the small one with 20 N. What force does the large one give?",
      "steps": [
       {
        "do": "Pressure is the same in the fluid: P = 20 ÷ 2 = 10 N per cm².",
        "why": "Pascal's principle."
       },
       {
        "do": "The large piston has 50 cm².",
        "why": "Same pressure on a bigger area."
       },
       {
        "do": "Force = 10 × 50 = 500 N.",
        "why": "Multiply pressure by area."
       }
      ],
      "result": "Answer: 500 N."
     },
     "turn": {
      "q": "A hydraulic press has pistons of 4 cm² and 100 cm². A 30 N push on the small one gives what force on the large one? Type just the number in newtons.",
      "a": [
       "750"
      ],
      "hint": "Pressure = 30 ÷ 4. Multiply by 100.",
      "sol": "30 ÷ 4 = 7.5 per cm². 7.5 × 100 = 750 N."
     },
     "field": {
      "client": "Liquid cooling for racks",
      "ask": "Pumps move coolant through cold plates on chips. Pressure drop and flow rate decide which pump you specify."
     },
     "explain": "In your own words: why does a steel ship float but a steel ball sink?",
     "quiz": [
      {
       "q": "Density equals…",
       "o": [
        "volume ÷ mass",
        "force ÷ area",
        "mass × volume",
        "mass ÷ volume"
       ],
       "a": 3,
       "why": "ρ = m ÷ V."
      },
      {
       "q": "600 N on 0.02 m² gives a pressure of…",
       "o": [
        "30,000 Pa",
        "12 Pa",
        "300 Pa",
        "3,000 Pa"
       ],
       "a": 0,
       "why": "600 ÷ 0.02 = 30,000."
      },
      {
       "q": "Pascal's principle says pressure in a confined fluid is…",
       "o": [
        "only vertical",
        "passed on equally in all directions",
        "larger at the top",
        "zero in the middle"
       ],
       "a": 1,
       "why": "This is how hydraulic lifts multiply force."
      },
      {
       "q": "The buoyant force equals…",
       "o": [
        "the volume of the object",
        "zero",
        "the weight of the displaced fluid",
        "the weight of the object"
       ],
       "a": 2,
       "why": "That is Archimedes' principle."
      },
      {
       "q": "An object with density 0.7 g/cm³ placed in water (1 g/cm³)…",
       "o": [
        "sinks",
        "dissolves",
        "has no force on it",
        "floats"
       ],
       "a": 3,
       "why": "Less dense than the fluid, so it floats."
      }
     ],
     "cards": [
      [
       "Density",
       "Mass per volume."
      ],
      [
       "Pressure",
       "Force per area. Unit: pascal."
      ],
      [
       "Buoyant force",
       "The upward force from a fluid equal to the weight of the fluid displaced."
      ]
     ],
     "best": {
      "t": "OpenStax College Physics 2e · 11.5 Pascal's Principle",
      "u": "https://openstax.org/books/college-physics-2e/pages/11-5-pascals-principle",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "b5SqYuWT4-4",
       "t": "Fluids at Rest: Crash Course Physics #14",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.4_1",
     "img": "media/lesson-phy1020-4-1.jpg",
     "imgAlt": "a brass balance scale, one pan holding a block of wood floating in a glass of water beside it"
    },
    {
     "id": "4-2",
     "t": "Bernoulli's principle",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "Why does a shower curtain blow inward and why can a plane fly? Bernoulli's principle links fluid speed and pressure. It also shows up in air flow around hot racks, where you want to know whether air is moving fast enough to cool anything.",
     "learn": [
      {
       "h": "Flow rate and continuity",
       "p": [
        "For a steady flow, the fluid that goes in must come out. In a pipe: area × speed stays the same, so A1 × v1 = A2 × v2. In a narrower pipe the fluid moves faster."
       ],
       "ex": "10 cm² at 2 m/s into 5 cm²: speed becomes 4 m/s."
      },
      {
       "h": "Bernoulli",
       "p": [
        "Where a fluid moves faster, its pressure is lower. This is a statement of energy conservation for fluids. Fast air over a wing has lower pressure than slower air below it, which helps give lift."
       ]
      },
      {
       "h": "Limits",
       "p": [
        "The simple version assumes smooth flow with no friction. Real flow gets turbulent. Use the idea for trends, not exact numbers, until you take a fluids course."
       ]
      }
     ],
     "worked": {
      "setup": "Water flows at 2 m/s through a 10 cm² pipe that narrows to 5 cm². How fast does it flow in the narrow part?",
      "steps": [
       {
        "do": "Use A1 × v1 = A2 × v2.",
        "why": "The continuity rule."
       },
       {
        "do": "10 × 2 = 5 × v2, so 20 = 5 × v2.",
        "why": "Plug in."
       },
       {
        "do": "v2 = 4 m/s.",
        "why": "Half the area, double the speed."
       }
      ],
      "result": "Answer: 4 m/s."
     },
     "turn": {
      "q": "A pipe of 8 cm² carries water at 3 m/s and narrows to 4 cm². Find the speed in the narrow part in m/s. Type just the number.",
      "a": [
       "6"
      ],
      "hint": "A1 × v1 = A2 × v2.",
      "sol": "8 × 3 = 24. 24 ÷ 4 = 6 m/s."
     },
     "field": {
      "client": "Airflow and cooling",
      "ask": "Hot and cold aisle layouts depend on air moving where you want it. Knowing that speed and pressure trade off helps you read a cooling consultant's report."
     },
     "explain": "In your own words: why does the shower curtain move toward the water?",
     "quiz": [
      {
       "q": "In a narrower pipe the fluid moves…",
       "o": [
        "faster",
        "slower",
        "at the same speed",
        "backwards"
       ],
       "a": 0,
       "why": "The same volume per second has to fit through less area."
      },
      {
       "q": "Bernoulli says faster fluid has…",
       "o": [
        "no pressure",
        "lower pressure",
        "higher pressure",
        "the same pressure"
       ],
       "a": 1,
       "why": "Speed and pressure trade off."
      },
      {
       "q": "A1 × v1 = A2 × v2 is called…",
       "o": [
        "Hooke's law",
        "Coulomb's law",
        "the continuity equation",
        "Ohm's law"
       ],
       "a": 2,
       "why": "It says flow in equals flow out."
      },
      {
       "q": "A pipe of 6 cm² at 4 m/s narrows to 3 cm². The new speed is…",
       "o": [
        "2 m/s",
        "12 m/s",
        "4 m/s",
        "8 m/s"
       ],
       "a": 3,
       "why": "6 × 4 = 3 × v, so v = 8."
      },
      {
       "q": "Bernoulli's principle is a form of…",
       "o": [
        "energy conservation",
        "momentum conservation only",
        "charge conservation",
        "nothing related"
       ],
       "a": 0,
       "why": "It balances pressure, speed and height energy."
      }
     ],
     "cards": [
      [
       "Continuity",
       "Area × speed stays constant in steady flow."
      ],
      [
       "Bernoulli principle",
       "Faster fluid, lower pressure."
      ]
     ],
     "best": {
      "t": "OpenStax College Physics 2e · 12.2 Bernoulli's Equation",
      "u": "https://openstax.org/books/college-physics-2e/pages/12-2-bernoullis-equation",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "fJefjG3xhW0",
       "t": "Fluids in Motion: Crash Course Physics #15",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.4_2",
     "img": "media/lesson-phy1020-4-2.jpg",
     "imgAlt": "a glass tube narrowing in the middle with a thin stream of amber liquid, brass stand"
    },
    {
     "id": "4-3",
     "t": "Thermodynamics and heat transfer",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A data center manager says, \"We spend as much cooling the room as running the servers.\" Heat is the reason. Thermodynamics is the set of rules for heat and energy, and heat transfer tells you how heat moves out of a chip.",
     "learn": [
      {
       "h": "Temperature vs heat",
       "p": [
        "<b>Temperature</b> measures how hot something is (the average motion of its particles). <b>Heat</b> is energy that moves because of a temperature difference. Kelvin = Celsius + 273."
       ]
      },
      {
       "h": "The laws",
       "p": [
        "<b>Zeroth:</b> things in thermal contact end up at the same temperature. <b>First:</b> energy is conserved, so heat added becomes internal energy or work. <b>Second:</b> heat flows on its own from hot to cold, and no engine is 100% efficient. <b>Third:</b> you cannot cool anything all the way to absolute zero."
       ]
      },
      {
       "h": "Heat needed to change temperature",
       "p": [
        "Q = m × c × ΔT. <b>c</b> is specific heat. For water, c is about 4,200 J/(kg·°C). Water takes a lot of energy to warm, which is why it is a good coolant."
       ],
       "ex": "2 kg of water warmed 10°C needs about 84,000 J."
      },
      {
       "h": "How heat moves",
       "p": [
        "<b>Conduction</b> passes heat through touching matter. <b>Convection</b> moves heat with a flowing fluid. <b>Radiation</b> moves it as light, with no matter needed."
       ],
       "ex": "A heat sink conducts; the fan drives convection."
      }
     ],
     "worked": {
      "setup": "How much heat warms 2 kg of water by 10°C? Use c = 4,200 J/(kg·°C).",
      "steps": [
       {
        "do": "Use Q = m × c × ΔT.",
        "why": "The heat equation."
       },
       {
        "do": "Plug in: 2 × 4,200 × 10.",
        "why": "Mass 2, specific heat 4,200, temperature change 10."
       },
       {
        "do": "Multiply: 84,000.",
        "why": "The unit is joules."
       }
      ],
      "result": "Answer: about 84,000 J."
     },
     "turn": {
      "q": "How much heat in joules warms 1 kg of water by 5°C? Use c = 4,200. Type just the number.",
      "a": [
       "21000",
       "21,000"
      ],
      "hint": "Q = m × c × ΔT.",
      "sol": "1 × 4,200 × 5 = 21,000 J."
     },
     "field": {
      "client": "Cooling design",
      "ask": "Nearly all the electricity a chip uses ends up as heat, and that heat must leave the building. Water and air carry it away. This is why cooling is a big part of a data center bill."
     },
     "explain": "In your own words: what is the difference between heat and temperature?",
     "quiz": [
      {
       "q": "Heat is…",
       "o": [
        "a force",
        "energy transferred because of a temperature difference",
        "the same as temperature",
        "a kind of mass"
       ],
       "a": 1,
       "why": "Temperature is a measure of hotness. Heat is energy on the move."
      },
      {
       "q": "0°C in kelvin is about…",
       "o": [
        "100 K",
        "373 K",
        "273 K",
        "0 K"
       ],
       "a": 2,
       "why": "K = °C + 273."
      },
      {
       "q": "Heat flows on its own from…",
       "o": [
        "cold to hot",
        "anywhere",
        "nowhere",
        "hot to cold"
       ],
       "a": 3,
       "why": "This is the second law."
      },
      {
       "q": "Heat moving through a metal spoon is…",
       "o": [
        "conduction",
        "convection",
        "radiation",
        "evaporation"
       ],
       "a": 0,
       "why": "Heat passes through touching matter."
      },
      {
       "q": "Sunlight reaching Earth through empty space is…",
       "o": [
        "friction",
        "radiation",
        "conduction",
        "convection"
       ],
       "a": 1,
       "why": "No matter is needed for radiation."
      }
     ],
     "cards": [
      [
       "Temperature",
       "A measure of how hot something is."
      ],
      [
       "Heat",
       "Energy moving because of a temperature difference."
      ],
      [
       "Specific heat",
       "Energy needed to warm 1 kg by 1°C."
      ],
      [
       "Conduction, convection, radiation",
       "The three ways heat moves."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 11.2 Heat, Specific Heat, and Heat Transfer",
      "u": "https://openstax.org/books/physics/pages/11-2-heat-specific-heat-and-heat-transfer",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "tuSC0ObB-qY",
       "t": "The Physics of Heat: Crash Course Physics #22",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.4_3",
     "img": "media/lesson-phy1020-4-3.jpg",
     "imgAlt": "a copper kettle with faint steam beside a brass thermometer and a thick book, lamp light"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Density and pressure, Pascal and Archimedes, Bernoulli, and thermodynamics with heat transfer."
     ]
    }
   ],
   "terms": [
    [
     "Density",
     "Mass per volume."
    ],
    [
     "Pressure",
     "Force per area. Unit: pascal."
    ],
    [
     "Buoyant force",
     "The upward force from a fluid equal to the weight of the fluid displaced."
    ],
    [
     "Continuity",
     "Area × speed stays constant in steady flow."
    ],
    [
     "Bernoulli principle",
     "Faster fluid, lower pressure."
    ],
    [
     "Temperature",
     "A measure of how hot something is."
    ],
    [
     "Heat",
     "Energy moving because of a temperature difference."
    ],
    [
     "Specific heat",
     "Energy needed to warm 1 kg by 1°C."
    ],
    [
     "Conduction, convection, radiation",
     "The three ways heat moves."
    ]
   ],
   "fde": "Pumps move coolant through cold plates on chips. Pressure drop and flow rate decide which pump you specify.",
   "res": [
    {
     "t": "OpenStax College Physics 2e · 11.5 Pascal's Principle",
     "u": "https://openstax.org/books/college-physics-2e/pages/11-5-pascals-principle",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Physics 2e · 12.2 Bernoulli's Equation",
     "u": "https://openstax.org/books/college-physics-2e/pages/12-2-bernoullis-equation",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 11.2 Heat, Specific Heat, and Heat Transfer",
     "u": "https://openstax.org/books/physics/pages/11-2-heat-specific-heat-and-heat-transfer",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Density equals…",
     "o": [
      "mass ÷ volume",
      "volume ÷ mass",
      "force ÷ area",
      "mass × volume"
     ],
     "a": 0,
     "why": "ρ = m ÷ V."
    },
    {
     "q": "In a narrower pipe the fluid moves…",
     "o": [
      "faster",
      "slower",
      "at the same speed",
      "backwards"
     ],
     "a": 0,
     "why": "The same volume per second has to fit through less area."
    },
    {
     "q": "Heat is…",
     "o": [
      "energy transferred because of a temperature difference",
      "the same as temperature",
      "a kind of mass",
      "a force"
     ],
     "a": 0,
     "why": "Temperature is a measure of hotness. Heat is energy on the move."
    }
   ],
   "teach": "In your own words: why does a steel ship float but a steel ball sink?"
  },
  {
   "id": "em",
   "title": "Unit 5 · Electricity and magnetism",
   "lanes": [
    "I",
    "A"
   ],
   "sum": "Charge, field and potential; current, Ohm's law and circuits; AC versus DC; magnetism and induction.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Charge, field and potential",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Static shock from a laptop, a chip destroyed by a spark: it all starts with electric charge. Charge, the force between charges, the field they create, and the potential energy per charge (voltage) are the language every circuit is written in.",
     "learn": [
      {
       "h": "Charge",
       "p": [
        "Matter has <b>electric charge</b>, positive or negative. Like charges repel and opposite charges attract. Charge is measured in <b>coulombs</b> (C) and is conserved: it is moved around, not made."
       ]
      },
      {
       "h": "Coulomb's law",
       "p": [
        "The force between two small charges is F = k × q1 × q2 ÷ r², with k about 9 × 10^9 N·m²/C². Double the distance and the force drops to one quarter."
       ],
       "ex": "1 µC each at 0.3 m: F = 9 × 10^9 × 10^−12 ÷ 0.09 = 0.1 N."
      },
      {
       "h": "Field and voltage",
       "p": [
        "An <b>electric field</b> is the force each unit of charge would feel at a spot: E = F ÷ q. <b>Electric potential</b>, or <b>voltage</b>, is energy per unit charge, measured in volts: 1 V = 1 J/C. A battery gives charge a push."
       ]
      }
     ],
     "worked": {
      "setup": "Two 1 µC charges (10^−6 C) sit 0.3 m apart. Find the force between them.",
      "steps": [
       {
        "do": "F = k × q1 × q2 ÷ r².",
        "why": "Coulomb's law."
       },
       {
        "do": "Top: 9 × 10^9 × 10^−6 × 10^−6 = 9 × 10^−3.",
        "why": "Multiply k and the charges."
       },
       {
        "do": "Bottom: 0.3² = 0.09. So F = 9 × 10^−3 ÷ 0.09 = 0.1 N.",
        "why": "Divide."
       }
      ],
      "result": "Answer: 0.1 N, and it is repulsive because the charges are alike."
     },
     "turn": {
      "q": "The distance between two charges triples. The force becomes what fraction of the original? Type it like 1/4.",
      "a": [
       "1/9"
      ],
      "hint": "The force goes with 1 over the distance squared.",
      "sol": "3² = 9, so the force is 1/9 as large."
     },
     "field": {
      "client": "Hardware handling",
      "ask": "Static discharge can kill a board. Clients lose hardware to it in shipping and rework, so you ask about anti-static handling."
     },
     "explain": "In your own words: what does it mean that a battery is \"9 volts\"?",
     "quiz": [
      {
       "q": "Like charges…",
       "o": [
        "repel",
        "attract",
        "cancel",
        "have no force"
       ],
       "a": 0,
       "why": "Opposite charges attract."
      },
      {
       "q": "The unit of charge is the…",
       "o": [
        "ohm",
        "coulomb",
        "volt",
        "ampere"
       ],
       "a": 1,
       "why": "The ampere is coulombs per second."
      },
      {
       "q": "If the distance between two charges doubles, the force becomes…",
       "o": [
        "double",
        "four times",
        "one quarter",
        "one half"
       ],
       "a": 2,
       "why": "Force goes with 1 over r squared."
      },
      {
       "q": "One volt is one…",
       "o": [
        "coulomb per joule",
        "newton per meter",
        "watt per second",
        "joule per coulomb"
       ],
       "a": 3,
       "why": "Voltage is energy per charge."
      },
      {
       "q": "An electric field is force per…",
       "o": [
        "unit charge",
        "unit mass",
        "unit time",
        "unit area"
       ],
       "a": 0,
       "why": "E = F ÷ q."
      }
     ],
     "cards": [
      [
       "Charge",
       "A property of matter. Positive or negative. Unit: coulomb."
      ],
      [
       "Voltage",
       "Energy per unit charge, in volts."
      ],
      [
       "Electric field",
       "Force per unit charge."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 18.3 Electric Field",
      "u": "https://openstax.org/books/physics/pages/18-3-electric-field",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "mdulzEfQXDE",
       "t": "Electric Fields: Crash Course Physics #26",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.5_1",
     "img": "media/lesson-phy1020-5-1.jpg",
     "imgAlt": "a glass rod and silk cloth on a walnut desk with small paper scraps lifting toward the rod"
    },
    {
     "id": "5-2",
     "t": "Current, Ohm's law and circuits",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A client's sensor board resets at random. A technician measures 12 V across a part and finds 3 A flowing. Is the part to blame? Current, voltage and resistance tie together in one short equation, and it is the first tool of anyone who works near electronics.",
     "learn": [
      {
       "h": "Current",
       "p": [
        "<b>Current</b> is the flow of charge: coulombs per second. One coulomb per second is one <b>ampere</b> (A)."
       ]
      },
      {
       "h": "Ohm's law",
       "p": [
        "<b>V = I × R</b>. Voltage pushes, resistance (in <b>ohms</b>, Ω) resists, and current is what results. Double the resistance at the same voltage and you halve the current."
       ],
       "ex": "12 V across 4 Ω: I = 3 A."
      },
      {
       "h": "Series and parallel",
       "p": [
        "In a <b>series</b> circuit, one path: resistances add, and every part gets the same current. In <b>parallel</b>, branches: each branch gets the full voltage, and the total resistance is smaller than any single branch."
       ],
       "ex": "4 Ω in series with 6 Ω is 10 Ω. 6 Ω in parallel with 3 Ω: 1/R = 1/6 + 1/3 = 1/2, so 2 Ω."
      },
      {
       "h": "Electric power",
       "p": [
        "<b>P = V × I</b>, in watts. At 12 V and 3 A that is 36 W. Almost all of it turns into heat in a resistor."
       ]
      }
     ],
     "worked": {
      "setup": "A 12 V supply is connected to a 4 Ω resistor. Find the current and the power.",
      "steps": [
       {
        "do": "I = V ÷ R = 12 ÷ 4.",
        "why": "Ohm's law rearranged."
       },
       {
        "do": "I = 3 A.",
        "why": "The unit is amperes."
       },
       {
        "do": "P = V × I = 12 × 3 = 36 W.",
        "why": "Power from voltage and current."
       }
      ],
      "result": "Answer: 3 A and 36 W."
     },
     "turn": {
      "q": "What current in amperes flows through a 20 Ω resistor with 5 V across it? Type just the number.",
      "a": [
       "0.25",
       ".25",
       "1/4"
      ],
      "hint": "I = V ÷ R.",
      "sol": "5 ÷ 20 = 0.25 A."
     },
     "field": {
      "client": "Debugging hardware",
      "ask": "Measure voltage, estimate the current, and check whether the part is within its power rating. Ohm's law catches many faults before anyone replaces a board."
     },
     "explain": "In your own words: why is a parallel circuit better for houses than a series one?",
     "quiz": [
      {
       "q": "V = I × R means that at fixed voltage, doubling R…",
       "o": [
        "makes voltage zero",
        "halves the current",
        "doubles the current",
        "leaves current the same"
       ],
       "a": 1,
       "why": "I = V ÷ R."
      },
      {
       "q": "A 9 V battery across a 3 Ω resistor gives…",
       "o": [
        "0.33 A",
        "6 A",
        "3 A",
        "27 A"
       ],
       "a": 2,
       "why": "9 ÷ 3."
      },
      {
       "q": "Resistors of 4 Ω and 6 Ω in series total…",
       "o": [
        "2.4 Ω",
        "24 Ω",
        "5 Ω",
        "10 Ω"
       ],
       "a": 3,
       "why": "In series resistances add."
      },
      {
       "q": "Total resistance of parallel branches is…",
       "o": [
        "smaller than the smallest branch",
        "larger than the largest",
        "the sum",
        "always zero"
       ],
       "a": 0,
       "why": "More paths mean easier flow."
      },
      {
       "q": "The power in a circuit with 12 V and 2 A is…",
       "o": [
        "0.17 W",
        "24 W",
        "6 W",
        "14 W"
       ],
       "a": 1,
       "why": "P = V × I."
      }
     ],
     "cards": [
      [
       "Current",
       "Flow of charge. Amperes."
      ],
      [
       "Resistance",
       "How much a part resists current. Ohms."
      ],
      [
       "Ohm's law",
       "V = I × R."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 19.1 Ohm's Law",
      "u": "https://openstax.org/books/physics/pages/19-1-ohms-law",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "-w-VTw0tQlE",
       "t": "Circuit Analysis: Crash Course Physics #30",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.5_2",
     "img": "media/lesson-phy1020-5-2.jpg",
     "imgAlt": "a small brass-and-wood breadboard with a few resistors and wires, a brass multimeter dial, no readable text"
    },
    {
     "id": "5-3",
     "t": "AC versus DC",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Quality control",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "Wall outlets give AC. Every laptop, phone and server turns it into DC. Why use two kinds? Because each wins at a different job, and the transformer that makes long-distance power practical works only with AC.",
     "learn": [
      {
       "h": "DC and AC",
       "p": [
        "<b>Direct current</b> (DC) flows one way at a steady voltage, like from a battery. <b>Alternating current</b> (AC) reverses direction many times a second. US wall power is 120 V AC at <b>60 Hz</b>, meaning 60 full cycles each second."
       ],
       "ex": "Period = 1 ÷ 60 s ≈ 0.0167 s."
      },
      {
       "h": "Transformers",
       "p": [
        "A <b>transformer</b> changes AC voltage using two coils. The voltage ratio equals the turns ratio: V2 ÷ V1 = N2 ÷ N1. It works only with changing current."
       ],
       "ex": "120 V into 100 turns, out of 10 turns: 12 V."
      },
      {
       "h": "Why the grid uses high voltage AC",
       "p": [
        "Power lost in wires is I² × R. Raising the voltage lowers the current for the same power, so long lines waste much less. A transformer makes that easy. Then another steps it back down for your home. Devices rectify (convert) AC to DC inside."
       ]
      }
     ],
     "worked": {
      "setup": "A transformer has 100 turns on the input coil and 10 on the output coil. The input is 120 V. Find the output.",
      "steps": [
       {
        "do": "V2 ÷ V1 = N2 ÷ N1.",
        "why": "Voltage follows turns."
       },
       {
        "do": "V2 ÷ 120 = 10 ÷ 100 = 0.1.",
        "why": "Plug in."
       },
       {
        "do": "V2 = 12 V.",
        "why": "A step-down transformer."
       }
      ],
      "result": "Answer: 12 V."
     },
     "turn": {
      "q": "A transformer has 50 turns in and 500 turns out. Input 12 V. What is the output in volts? Type just the number.",
      "a": [
       "120"
      ],
      "hint": "Multiply the input by the turns ratio 500 ÷ 50.",
      "sol": "12 × 10 = 120 V."
     },
     "field": {
      "client": "Power supply and UPS sizing",
      "ask": "Every server has a power supply that turns AC into DC, and some energy is lost as heat in the conversion. Efficiency ratings tell you how much."
     },
     "explain": "In your own words: why does the grid send power at very high voltage?",
     "quiz": [
      {
       "q": "Which of these flows one way only?",
       "o": [
        "both",
        "neither",
        "DC",
        "AC"
       ],
       "a": 2,
       "why": "AC reverses direction."
      },
      {
       "q": "A 60 Hz supply completes how many cycles per second?",
       "o": [
        "120",
        "1",
        "6",
        "60"
       ],
       "a": 3,
       "why": "Hz means cycles per second."
      },
      {
       "q": "A transformer works with…",
       "o": [
        "AC",
        "DC",
        "both equally",
        "neither"
       ],
       "a": 0,
       "why": "It needs a changing current."
      },
      {
       "q": "Primary 200 turns, secondary 20 turns, input 240 V. Output?",
       "o": [
        "48 V",
        "24 V",
        "2,400 V",
        "12 V"
       ],
       "a": 1,
       "why": "Turns ratio 20 ÷ 200 = 0.1."
      },
      {
       "q": "High voltage on long lines reduces loss because it lowers the…",
       "o": [
        "frequency to zero",
        "mass",
        "current",
        "resistance of the sun"
       ],
       "a": 2,
       "why": "Loss is I² R, so less current means less loss."
      }
     ],
     "cards": [
      [
       "AC",
       "Current that reverses direction many times a second."
      ],
      [
       "DC",
       "Current that flows one way."
      ],
      [
       "Transformer",
       "Two coils that change the voltage of AC."
      ],
      [
       "Hertz",
       "Cycles per second."
      ]
     ],
     "best": {
      "t": "OpenStax College Physics 2e · 23.7 Transformers",
      "u": "https://openstax.org/books/college-physics-2e/pages/23-7-transformers",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Closest section in the free book (covers the topic, maybe partway)."
     },
     "refresh": "phy1020.5_3",
     "img": "media/lesson-phy1020-5-3.jpg",
     "imgAlt": "a brass transformer core wound with two copper coils on a leather mat"
    },
    {
     "id": "5-4",
     "t": "Magnetism and induction",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Hard drives, motors, speakers, generators and wireless chargers all use magnetism. The key link: electric current makes magnetic fields, and changing magnetic fields make electric current.",
     "learn": [
      {
       "h": "Magnetic fields",
       "p": [
        "Magnets have a north and a south pole. Opposite poles attract. A <b>magnetic field</b> surrounds a magnet, and moving charges (currents) create magnetic fields too. A current in a wire makes a field around it."
       ]
      },
      {
       "h": "Force on moving charge",
       "p": [
        "A magnetic field pushes sideways on moving charges and on current-carrying wires. This sideways push is what turns an electric motor."
       ]
      },
      {
       "h": "Faraday's law",
       "p": [
        "A changing magnetic field through a loop of wire creates a voltage: emf = N × ΔΦ ÷ Δt, where Φ is magnetic flux, N the number of turns. Lenz's law adds that the induced current opposes the change that caused it. A generator is a motor run backwards."
       ],
       "ex": "50 turns, flux changes by 0.02 Wb in 0.1 s: 10 V."
      }
     ],
     "worked": {
      "setup": "A coil of 50 turns sees its magnetic flux change by 0.02 Wb in 0.1 s. Find the induced voltage.",
      "steps": [
       {
        "do": "emf = N × ΔΦ ÷ Δt.",
        "why": "Faraday's law."
       },
       {
        "do": "ΔΦ ÷ Δt = 0.02 ÷ 0.1 = 0.2.",
        "why": "Rate of change of flux."
       },
       {
        "do": "emf = 50 × 0.2 = 10 V.",
        "why": "Multiply by the turns."
       }
      ],
      "result": "Answer: 10 V."
     },
     "turn": {
      "q": "A coil of 100 turns sees flux change by 0.01 Wb in 0.5 s. Find the voltage. Type just the number.",
      "a": [
       "2"
      ],
      "hint": "Divide the flux change by the time, then multiply by the number of turns.",
      "sol": "0.01 ÷ 0.5 = 0.02. × 100 = 2 V."
     },
     "field": {
      "client": "Generators and power",
      "ask": "A data center's backup generator turns fuel into rotation, and induction turns rotation into electricity. Knowing that helps in a conversation about how a site rides through an outage."
     },
     "explain": "In your own words: how can a magnet and a loop of wire make electricity with no battery?",
     "quiz": [
      {
       "q": "Moving charges make…",
       "o": [
        "only heat",
        "gravity",
        "nothing",
        "a magnetic field"
       ],
       "a": 3,
       "why": "Currents create magnetic fields."
      },
      {
       "q": "Opposite magnetic poles…",
       "o": [
        "attract",
        "repel",
        "cancel",
        "ignore each other"
       ],
       "a": 0,
       "why": "Like poles repel."
      },
      {
       "q": "A changing magnetic flux through a coil induces…",
       "o": [
        "a lower temperature",
        "a voltage",
        "a mass",
        "a wave of sound only"
       ],
       "a": 1,
       "why": "This is Faraday's law."
      },
      {
       "q": "A generator turns…",
       "o": [
        "heat into mass",
        "sound into motion",
        "motion into electricity",
        "electricity into light"
       ],
       "a": 2,
       "why": "It is a motor run in reverse."
      },
      {
       "q": "In emf = N × ΔΦ ÷ Δt, doubling the turns N…",
       "o": [
        "halves it",
        "does nothing",
        "makes it zero",
        "doubles the voltage"
       ],
       "a": 3,
       "why": "The voltage is proportional to N."
      }
     ],
     "cards": [
      [
       "Magnetic field",
       "The region around a magnet or current where it exerts force."
      ],
      [
       "Induction",
       "Making a voltage with a changing magnetic field."
      ],
      [
       "Lenz's law",
       "The induced current opposes the change that made it."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 20.3 Electromagnetic Induction",
      "u": "https://openstax.org/books/physics/pages/20-3-electromagnetic-induction",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "s94suB5uLWw",
       "t": "Magnetism: Crash Course Physics #32",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.5_4",
     "img": "media/lesson-phy1020-5-4.jpg",
     "imgAlt": "a horseshoe magnet with iron filings forming field lines on white paper, copper wire coil beside it"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Charge, field and potential; current, Ohm's law and circuits; AC versus DC; magnetism and induction."
     ]
    }
   ],
   "terms": [
    [
     "Charge",
     "A property of matter. Positive or negative. Unit: coulomb."
    ],
    [
     "Voltage",
     "Energy per unit charge, in volts."
    ],
    [
     "Electric field",
     "Force per unit charge."
    ],
    [
     "Current",
     "Flow of charge. Amperes."
    ],
    [
     "Resistance",
     "How much a part resists current. Ohms."
    ],
    [
     "Ohm's law",
     "V = I × R."
    ],
    [
     "AC",
     "Current that reverses direction many times a second."
    ],
    [
     "DC",
     "Current that flows one way."
    ],
    [
     "Transformer",
     "Two coils that change the voltage of AC."
    ],
    [
     "Hertz",
     "Cycles per second."
    ],
    [
     "Magnetic field",
     "The region around a magnet or current where it exerts force."
    ],
    [
     "Induction",
     "Making a voltage with a changing magnetic field."
    ],
    [
     "Lenz's law",
     "The induced current opposes the change that made it."
    ]
   ],
   "fde": "Static discharge can kill a board. Clients lose hardware to it in shipping and rework, so you ask about anti-static handling.",
   "res": [
    {
     "t": "OpenStax Physics · 18.3 Electric Field",
     "u": "https://openstax.org/books/physics/pages/18-3-electric-field",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 19.1 Ohm's Law",
     "u": "https://openstax.org/books/physics/pages/19-1-ohms-law",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Physics 2e · 23.7 Transformers",
     "u": "https://openstax.org/books/college-physics-2e/pages/23-7-transformers",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Like charges…",
     "o": [
      "repel",
      "attract",
      "cancel",
      "have no force"
     ],
     "a": 0,
     "why": "Opposite charges attract."
    },
    {
     "q": "V = I × R means that at fixed voltage, doubling R…",
     "o": [
      "halves the current",
      "doubles the current",
      "leaves current the same",
      "makes voltage zero"
     ],
     "a": 0,
     "why": "I = V ÷ R."
    },
    {
     "q": "Which of these flows one way only?",
     "o": [
      "DC",
      "AC",
      "both",
      "neither"
     ],
     "a": 0,
     "why": "AC reverses direction."
    },
    {
     "q": "Moving charges make…",
     "o": [
      "a magnetic field",
      "only heat",
      "gravity",
      "nothing"
     ],
     "a": 0,
     "why": "Currents create magnetic fields."
    }
   ],
   "teach": "In your own words: what does it mean that a battery is \"9 volts\"?"
  },
  {
   "id": "light",
   "title": "Unit 6 · Light",
   "lanes": [
    "A"
   ],
   "sum": "Reflection and refraction, then interference, diffraction and the instruments that use them.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Reflection and refraction",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Fiber cables carry most internet traffic as pulses of light. Lenses focus camera images that vision models learn from. Both depend on how light bounces and bends.",
     "learn": [
      {
       "h": "Light as a wave",
       "p": [
        "Light is an electromagnetic wave. In empty space it moves at <b>c</b>, about 3.0 × 10^8 m/s. Wave speed = frequency × wavelength."
       ]
      },
      {
       "h": "Reflection",
       "p": [
        "Light bouncing off a surface follows one rule: the angle of reflection equals the angle of incidence, both measured from the normal (a line straight out of the surface)."
       ]
      },
      {
       "h": "Refraction",
       "p": [
        "Light bends when it enters a material where it travels at a different speed. The <b>index of refraction</b> n = c ÷ v. For glass n is about 1.5. Higher n means slower light and more bending. In a fiber, light stays trapped by <b>total internal reflection</b>."
       ],
       "ex": "In glass: v = 3.0 × 10^8 ÷ 1.5 = 2.0 × 10^8 m/s."
      }
     ],
     "worked": {
      "setup": "How fast does light move in glass with n = 1.5?",
      "steps": [
       {
        "do": "n = c ÷ v, so v = c ÷ n.",
        "why": "Rearrange."
       },
       {
        "do": "v = 3.0 × 10^8 ÷ 1.5.",
        "why": "Plug in."
       },
       {
        "do": "v = 2.0 × 10^8 m/s.",
        "why": "Two thirds of the speed in vacuum."
       }
      ],
      "result": "Answer: 2.0 × 10^8 m/s."
     },
     "turn": {
      "q": "Light hits a mirror at 35° from the normal. At what angle does it leave? Type just the number.",
      "a": [
       "35",
       "35°"
      ],
      "hint": "The two angles are equal.",
      "sol": "The angle of reflection equals the angle of incidence, so 35°."
     },
     "field": {
      "client": "Fiber networks",
      "ask": "Total internal reflection keeps pulses inside the glass core. It is why a client can send data across a data center campus with almost no loss of signal."
     },
     "explain": "In your own words: why does a straw look bent in a glass of water?",
     "quiz": [
      {
       "q": "The law of reflection says…",
       "o": [
        "light always stops",
        "angle in equals angle out",
        "angle in is double angle out",
        "light always goes straight through"
       ],
       "a": 1,
       "why": "Both angles are measured from the normal."
      },
      {
       "q": "Refraction is caused by a change in…",
       "o": [
        "mass",
        "gravity",
        "light speed",
        "light color only"
       ],
       "a": 2,
       "why": "Entering a new material changes the speed."
      },
      {
       "q": "For glass with n = 1.5 light travels…",
       "o": [
        "faster than in air",
        "at the same speed",
        "not at all",
        "slower than in air"
       ],
       "a": 3,
       "why": "n = c ÷ v with n larger than 1 means v is smaller than c."
      },
      {
       "q": "Total internal reflection is used in…",
       "o": [
        "optical fibers",
        "batteries",
        "transformers",
        "thermometers"
       ],
       "a": 0,
       "why": "It traps light in the core."
      },
      {
       "q": "The speed of light in vacuum is about…",
       "o": [
        "300 m/s",
        "3 × 10^8 m/s",
        "3 × 10^5 m/s",
        "3 × 10^3 m/s"
       ],
       "a": 1,
       "why": "Close to 300,000 km/s."
      }
     ],
     "cards": [
      [
       "Reflection",
       "Light bouncing off a surface."
      ],
      [
       "Refraction",
       "Bending of light when its speed changes."
      ],
      [
       "Index of refraction",
       "n = c ÷ v."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 16.2 Refraction",
      "u": "https://openstax.org/books/physics/pages/16-2-refraction",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "Oh4m8Ees-3Q",
       "t": "Geometric Optics: Crash Course Physics #38",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.6_1",
     "img": "media/lesson-phy1020-6-1.jpg",
     "imgAlt": "a glass block on dark leather with a thin beam of warm light bending as it enters, a brass-framed mirror"
    },
    {
     "id": "6-2",
     "t": "Interference, diffraction and instruments",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Camera sensors, telescopes and the lasers that read optical media all work with the wave nature of light. Waves add up, spread around corners, and can be focused by lenses. These effects set the limits of what any camera can see.",
     "learn": [
      {
       "h": "Waves add",
       "p": [
        "<b>Interference</b>: when two waves meet, they add. Crest meets crest, you get a bigger wave (constructive). Crest meets trough, they cancel (destructive). Noise-cancelling headphones use the second idea."
       ]
      },
      {
       "h": "Diffraction",
       "p": [
        "<b>Diffraction</b> is the spreading of waves around edges and through openings. Smaller openings spread more. It limits how much detail a lens can resolve."
       ]
      },
      {
       "h": "Wave speed",
       "p": [
        "v = f × λ. Speed equals frequency times wavelength."
       ],
       "ex": "Sound at 340 m/s and 170 Hz has a wavelength of 2 m."
      },
      {
       "h": "Instruments",
       "p": [
        "A <b>lens</b> bends light to focus it. A camera, an eye and a microscope all use lenses. A telescope gathers light from far away with a big lens or mirror."
       ]
      }
     ],
     "worked": {
      "setup": "Green light has a frequency of 6 × 10^14 Hz. Find its wavelength.",
      "steps": [
       {
        "do": "λ = c ÷ f.",
        "why": "From v = f × λ with v = c."
       },
       {
        "do": "3 × 10^8 ÷ 6 × 10^14 = 0.5 × 10^−6.",
        "why": "Divide the front numbers and subtract the powers."
       },
       {
        "do": "That is 5 × 10^−7 m, which is 500 nm.",
        "why": "Visible light is in this nanometer range."
       }
      ],
      "result": "Answer: 500 nm."
     },
     "turn": {
      "q": "A sound wave has a speed of 340 m/s and a frequency of 170 Hz. Find the wavelength in meters. Type just the number.",
      "a": [
       "2"
      ],
      "hint": "λ = v ÷ f.",
      "sol": "340 ÷ 170 = 2 m."
     },
     "field": {
      "client": "Camera and sensor limits",
      "ask": "A client's image model cannot find detail the lens never captured. Diffraction and pixel size set a floor on resolution, so ask for the lens spec before you blame the model."
     },
     "explain": "In your own words: how can two sounds add up to silence?",
     "quiz": [
      {
       "q": "Destructive interference happens when…",
       "o": [
        "the waves are far apart",
        "one wave stops",
        "a crest meets a trough",
        "two crests meet"
       ],
       "a": 2,
       "why": "They cancel."
      },
      {
       "q": "v = f × λ links…",
       "o": [
        "mass, force and time",
        "charge, field and distance",
        "heat, mass and temperature",
        "speed, frequency and wavelength"
       ],
       "a": 3,
       "why": "It is the basic wave equation."
      },
      {
       "q": "A wave with f = 50 Hz and v = 100 m/s has wavelength…",
       "o": [
        "2 m",
        "5,000 m",
        "0.5 m",
        "50 m"
       ],
       "a": 0,
       "why": "100 ÷ 50 = 2."
      },
      {
       "q": "Diffraction is the…",
       "o": [
        "bouncing off mirrors",
        "spreading of waves around edges",
        "speeding up of light",
        "absorption of heat"
       ],
       "a": 1,
       "why": "Smaller openings spread more."
      },
      {
       "q": "A lens works by…",
       "o": [
        "stopping light",
        "heating light",
        "bending light",
        "making light"
       ],
       "a": 2,
       "why": "Refraction at curved surfaces."
      }
     ],
     "cards": [
      [
       "Interference",
       "Waves adding together, making bigger or smaller waves."
      ],
      [
       "Diffraction",
       "Waves spreading around edges or through openings."
      ],
      [
       "Wavelength",
       "Distance between matching points on a wave."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 17.1 Understanding Diffraction and Interference",
      "u": "https://openstax.org/books/physics/pages/17-1-understanding-diffraction-and-interference",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "IRBfpBPELmE",
       "t": "Light Is Waves: Crash Course Physics #39",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.6_2",
     "img": "media/lesson-phy1020-6-2.jpg",
     "imgAlt": "a brass-framed lens focusing a warm lamp beam onto a sheet of paper, a small brass microscope behind"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Reflection and refraction, then interference, diffraction and the instruments that use them."
     ]
    }
   ],
   "terms": [
    [
     "Reflection",
     "Light bouncing off a surface."
    ],
    [
     "Refraction",
     "Bending of light when its speed changes."
    ],
    [
     "Index of refraction",
     "n = c ÷ v."
    ],
    [
     "Interference",
     "Waves adding together, making bigger or smaller waves."
    ],
    [
     "Diffraction",
     "Waves spreading around edges or through openings."
    ],
    [
     "Wavelength",
     "Distance between matching points on a wave."
    ]
   ],
   "fde": "Total internal reflection keeps pulses inside the glass core. It is why a client can send data across a data center campus with almost no loss of signal.",
   "res": [
    {
     "t": "OpenStax Physics · 16.2 Refraction",
     "u": "https://openstax.org/books/physics/pages/16-2-refraction",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 17.1 Understanding Diffraction and Interference",
     "u": "https://openstax.org/books/physics/pages/17-1-understanding-diffraction-and-interference",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "The law of reflection says…",
     "o": [
      "angle in equals angle out",
      "angle in is double angle out",
      "light always goes straight through",
      "light always stops"
     ],
     "a": 0,
     "why": "Both angles are measured from the normal."
    },
    {
     "q": "Destructive interference happens when…",
     "o": [
      "a crest meets a trough",
      "two crests meet",
      "the waves are far apart",
      "one wave stops"
     ],
     "a": 0,
     "why": "They cancel."
    }
   ],
   "teach": "In your own words: why does a straw look bent in a glass of water?"
  },
  {
   "id": "modern",
   "title": "Unit 7 · Modern physics",
   "lanes": [
    "A"
   ],
   "sum": "Special and general relativity, then atoms, the nucleus and particles.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Relativity",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "GPS satellites carry clocks, and if engineers ignored relativity the position fixes on a phone would drift by kilometers within a day. Relativity is not just a thought experiment. It is a correction built into everyday devices.",
     "learn": [
      {
       "h": "Special relativity",
       "p": [
        "Two postulates: the laws of physics are the same for anyone moving at a steady velocity, and the speed of light in vacuum is the same for everyone. The strange results follow: a moving clock ticks slower (<b>time dilation</b>), and nothing with mass can reach the speed of light."
       ]
      },
      {
       "h": "Mass and energy",
       "p": [
        "Einstein's <b>E = m × c²</b> says mass is a form of energy. Because c² is huge (9 × 10^16 m²/s²), a tiny mass holds a huge amount of energy. This is the source of nuclear power."
       ],
       "ex": "1 kg: E = 9 × 10^16 J."
      },
      {
       "h": "General relativity",
       "p": [
        "General relativity says gravity is the bending of space and time by mass and energy. It predicts that clocks run faster higher in a gravity field, and it matters for GPS. Satellite clocks must be corrected for the two effects combined, by about 38 millionths of a second per day."
       ]
      }
     ],
     "worked": {
      "setup": "Find the energy equivalent of 1 kg of mass.",
      "steps": [
       {
        "do": "E = m × c².",
        "why": "Einstein's equation."
       },
       {
        "do": "c² = (3 × 10^8)² = 9 × 10^16.",
        "why": "Square the speed of light."
       },
       {
        "do": "E = 1 × 9 × 10^16 = 9 × 10^16 J.",
        "why": "A huge number of joules."
       }
      ],
      "result": "Answer: 9 × 10^16 J."
     },
     "turn": {
      "q": "Find the energy in joules for 2 kg of mass using c = 3 × 10^8 m/s. Type it like 1.8x10^17.",
      "a": [
       "1.8x10^17",
       "1.8×10^17",
       "1.8*10^17",
       "1.8e17",
       "18x10^16",
       "1.8×10¹⁷"
      ],
      "hint": "E = m × c². Square c first.",
      "sol": "2 × 9 × 10^16 = 18 × 10^16 = 1.8 × 10^17 J."
     },
     "field": {
      "client": "Why GPS apps work",
      "ask": "If a client builds anything on GPS time stamps, such as delivery tracking, relativity corrections are already inside the receiver. You rarely touch them, but you can explain why they exist."
     },
     "explain": "In your own words: what does \"the speed of light is the same for everyone\" force us to give up?",
     "quiz": [
      {
       "q": "The speed of light in vacuum is…",
       "o": [
        "slower for moving observers",
        "zero",
        "the same for all observers",
        "faster for moving observers"
       ],
       "a": 2,
       "why": "This is the second postulate."
      },
      {
       "q": "Time dilation says a moving clock…",
       "o": [
        "ticks faster",
        "stops always",
        "ticks the same",
        "ticks slower"
       ],
       "a": 3,
       "why": "As seen by a stationary observer."
      },
      {
       "q": "E = mc² says mass is…",
       "o": [
        "a form of energy",
        "unrelated to energy",
        "always zero",
        "a kind of heat"
       ],
       "a": 0,
       "why": "They can convert."
      },
      {
       "q": "General relativity describes gravity as…",
       "o": [
        "a wave of sound",
        "curved space and time",
        "a magnetic force",
        "a nuclear force"
       ],
       "a": 1,
       "why": "Mass bends space and time."
      },
      {
       "q": "GPS needs relativity corrections because…",
       "o": [
        "the signal is loud",
        "Earth is round",
        "satellite clocks run at different rates than ground clocks",
        "satellites are heavy"
       ],
       "a": 2,
       "why": "Both the speed of the satellite and the weaker gravity change its clock rate."
      }
     ],
     "cards": [
      [
       "Time dilation",
       "A moving clock ticks slower as seen by a stationary observer."
      ],
      [
       "E = mc²",
       "Mass and energy are equivalent."
      ],
      [
       "General relativity",
       "Gravity as curved space and time."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 10.2 Consequences of Special Relativity",
      "u": "https://openstax.org/books/physics/pages/10-2-consequences-of-special-relativity",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "AInCqm5nCzw",
       "t": "Special Relativity: Crash Course Physics #42",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.7_1",
     "img": "media/lesson-phy1020-7-1.jpg",
     "imgAlt": "a brass pocket watch and a second brass clock side by side, slightly different positions of the hands, a thin ring-shaped glass orb"
    },
    {
     "id": "7-2",
     "t": "Atomic, nuclear and particle physics",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Chips are built from atoms of silicon, power plants run on nuclei, and hospital scanners use radioactive tracers. This lesson is a tour of what matter is made of and how it can change.",
     "learn": [
      {
       "h": "The atom",
       "p": [
        "An atom has a tiny dense <b>nucleus</b> of <b>protons</b> (positive) and <b>neutrons</b> (no charge), surrounded by <b>electrons</b> (negative) in energy levels. The number of protons sets the element. <b>Isotopes</b> have the same protons but different neutrons."
       ]
      },
      {
       "h": "Radioactivity and half-life",
       "p": [
        "Some nuclei are unstable and decay, giving off radiation. The <b>half-life</b> is the time for half of a sample to decay. After one half-life, half is left. After two, a quarter."
       ],
       "ex": "100 g with half-life 5 years: after 15 years, 12.5 g."
      },
      {
       "h": "Fission, fusion, particles",
       "p": [
        "<b>Fission</b> splits a heavy nucleus and releases energy. <b>Fusion</b> joins light nuclei and releases energy; it powers the Sun. Protons and neutrons are made of smaller particles called <b>quarks</b>. Light also comes in tiny packets called <b>photons</b>, which is why a camera sensor can count them."
       ]
      }
     ],
     "worked": {
      "setup": "A 100 g sample has a half-life of 5 years. How much is left after 15 years?",
      "steps": [
       {
        "do": "15 ÷ 5 = 3 half-lives.",
        "why": "Count how many halvings."
       },
       {
        "do": "100 → 50 → 25 → 12.5.",
        "why": "Halve three times."
       },
       {
        "do": "12.5 g remains.",
        "why": "The answer."
       }
      ],
      "result": "Answer: 12.5 g."
     },
     "turn": {
      "q": "A 80 g sample has a half-life of 4 days. How many grams remain after 12 days? Type just the number.",
      "a": [
       "10"
      ],
      "hint": "12 ÷ 4 = 3 halvings.",
      "sol": "80 → 40 → 20 → 10."
     },
     "field": {
      "client": "Sensors and hardware",
      "ask": "Silicon chips, LED lights, and image sensors all depend on how electrons behave in atoms and crystals. Medical imaging clients also rely on isotopes with known half-lives."
     },
     "explain": "In your own words: why is the half-life a useful way to describe radioactive decay?",
     "quiz": [
      {
       "q": "The element is determined by the number of…",
       "o": [
        "neutrons",
        "electrons only",
        "photons",
        "protons"
       ],
       "a": 3,
       "why": "The proton count defines the element."
      },
      {
       "q": "Isotopes of an element differ in…",
       "o": [
        "neutrons",
        "protons",
        "charge",
        "color"
       ],
       "a": 0,
       "why": "Same protons, different neutrons."
      },
      {
       "q": "After two half-lives, what fraction remains?",
       "o": [
        "none",
        "one quarter",
        "one half",
        "one eighth"
       ],
       "a": 1,
       "why": "Half of a half."
      },
      {
       "q": "Fusion is…",
       "o": [
        "a chemical reaction",
        "a type of magnet",
        "joining light nuclei",
        "splitting heavy nuclei"
       ],
       "a": 2,
       "why": "It powers the Sun."
      },
      {
       "q": "A 40 g sample, half-life 3 h. After 6 h?",
       "o": [
        "20 g",
        "5 g",
        "0 g",
        "10 g"
       ],
       "a": 3,
       "why": "Two halvings: 40 → 20 → 10."
      }
     ],
     "cards": [
      [
       "Nucleus",
       "The dense center of an atom with protons and neutrons."
      ],
      [
       "Isotope",
       "Same element, different number of neutrons."
      ],
      [
       "Half-life",
       "Time for half of a radioactive sample to decay."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 22.2 Nuclear Forces and Radioactivity",
      "u": "https://openstax.org/books/physics/pages/22-2-nuclear-forces-and-radioactivity",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "lUhJL7o6_cA",
       "t": "Nuclear Physics: Crash Course Physics",
       "by": "CrashCourse"
      }
     },
     "refresh": "phy1020.7_2",
     "img": "media/lesson-phy1020-7-2.jpg",
     "imgAlt": "a brass model of an atom: small amber center sphere and thin brass rings with tiny spheres on them, library shelves behind"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Special and general relativity, then atoms, the nucleus and particles."
     ]
    }
   ],
   "terms": [
    [
     "Time dilation",
     "A moving clock ticks slower as seen by a stationary observer."
    ],
    [
     "E = mc²",
     "Mass and energy are equivalent."
    ],
    [
     "General relativity",
     "Gravity as curved space and time."
    ],
    [
     "Nucleus",
     "The dense center of an atom with protons and neutrons."
    ],
    [
     "Isotope",
     "Same element, different number of neutrons."
    ],
    [
     "Half-life",
     "Time for half of a radioactive sample to decay."
    ]
   ],
   "fde": "If a client builds anything on GPS time stamps, such as delivery tracking, relativity corrections are already inside the receiver. You rarely touch them, but you can explain why they exist.",
   "res": [
    {
     "t": "OpenStax Physics · 10.2 Consequences of Special Relativity",
     "u": "https://openstax.org/books/physics/pages/10-2-consequences-of-special-relativity",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax Physics · 22.2 Nuclear Forces and Radioactivity",
     "u": "https://openstax.org/books/physics/pages/22-2-nuclear-forces-and-radioactivity",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "The speed of light in vacuum is…",
     "o": [
      "the same for all observers",
      "faster for moving observers",
      "slower for moving observers",
      "zero"
     ],
     "a": 0,
     "why": "This is the second postulate."
    },
    {
     "q": "The element is determined by the number of…",
     "o": [
      "protons",
      "neutrons",
      "electrons only",
      "photons"
     ],
     "a": 0,
     "why": "The proton count defines the element."
    }
   ],
   "teach": "In your own words: what does \"the speed of light is the same for everyone\" force us to give up?"
  },
  {
   "id": "fde",
   "title": "Unit 8 · The physics behind devices",
   "lanes": [
    "I",
    "A",
    "L"
   ],
   "sum": "Bring it together: power, heat and sensors in the machines you will deploy AI on.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Physics behind devices and sensors",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "A",
      "L"
     ],
     "mins": 30,
     "why": "A client wants to put an AI model on cameras in a warehouse and asks, \"What will this cost to run, and will it overheat?\" Power, heat and sensors are physics, and the numbers are simple once you use the right units.",
     "learn": [
      {
       "h": "Power in, heat out",
       "p": [
        "By conservation of energy, nearly all electrical power a device draws ends up as heat. A 10 kW rack of servers is a 10 kW heater. Power is P = V × I. Energy is power × time, and billing uses kWh."
       ],
       "ex": "10 kW × 24 h = 240 kWh per day."
      },
      {
       "h": "Why cooling matters",
       "p": [
        "Chips throttle or fail when they get too hot. Cooling moves heat away using the three transfer methods: conduction through heat sinks, convection with fans or liquid, and radiation. A good design keeps the temperature rise small."
       ]
      },
      {
       "h": "Sensors are applied physics",
       "p": [
        "A <b>thermistor</b> changes resistance with temperature. An <b>accelerometer</b> measures acceleration. A <b>gyroscope</b> measures rotation. A <b>photodiode</b> turns light into current. A <b>microphone</b> turns sound waves into voltage. Every sensor turns a physical quantity into an electrical signal you can log."
       ]
      },
      {
       "h": "Link to cloud",
       "p": [
        "In the Cloud Essentials class, you will see that providers sell compute by the hour. That price includes electricity and cooling. Now you know what is inside it."
       ]
      }
     ],
     "worked": {
      "setup": "A rack draws 5 kW for 10 hours. Electricity costs $0.10 per kWh. What is the cost?",
      "steps": [
       {
        "do": "Energy = power × time = 5 kW × 10 h.",
        "why": "Use kilowatts and hours to get kWh."
       },
       {
        "do": "That is 50 kWh.",
        "why": "Multiply."
       },
       {
        "do": "Cost = 50 × $0.10 = $5.",
        "why": "Multiply by the price."
       }
      ],
      "result": "Answer: $5. (Cooling adds more on top.)"
     },
     "turn": {
      "q": "A 4 kW rack runs for 24 hours at $0.12 per kWh. What is the daily cost in dollars? Type just the number.",
      "a": [
       "11.52",
       "11.520"
      ],
      "hint": "First find kWh = 4 × 24. Then multiply by the price.",
      "sol": "4 × 24 = 96 kWh. 96 × 0.12 = 11.52."
     },
     "field": {
      "client": "Edge AI quote",
      "ask": "Before you propose an on-site model, estimate watts per device, multiply by hours and price per kWh, and add the cooling. It takes five minutes and clients trust the answer."
     },
     "explain": "In your own words: where does the electricity that a server uses end up, and what does that mean for a building?",
     "quiz": [
      {
       "q": "Almost all the electrical power a server uses ends up as…",
       "o": [
        "light",
        "sound",
        "mass",
        "heat"
       ],
       "a": 3,
       "why": "Energy conservation: it has to go somewhere."
      },
      {
       "q": "A 2 kW device runs for 5 h. Energy used?",
       "o": [
        "10 kWh",
        "2.5 kWh",
        "7 kWh",
        "0.4 kWh"
       ],
       "a": 0,
       "why": "2 × 5."
      },
      {
       "q": "A thermistor senses…",
       "o": [
        "mass",
        "temperature",
        "sound",
        "motion"
       ],
       "a": 1,
       "why": "Its resistance changes with temperature."
      },
      {
       "q": "A fan cooling a heat sink mostly uses…",
       "o": [
        "magnetism only",
        "gravity",
        "convection",
        "nuclear fission"
       ],
       "a": 2,
       "why": "Moving air carries heat away."
      },
      {
       "q": "P = V × I. A device at 5 V drawing 2 A uses…",
       "o": [
        "2.5 W",
        "7 W",
        "0.4 W",
        "10 W"
       ],
       "a": 3,
       "why": "5 × 2 = 10."
      }
     ],
     "cards": [
      [
       "Power",
       "Energy per second. Watts."
      ],
      [
       "Kilowatt-hour",
       "The unit your electric bill uses."
      ],
      [
       "Sensor",
       "A device that turns a physical quantity into an electrical signal."
      ]
     ],
     "best": {
      "t": "OpenStax Physics · 19.4 Electric Power",
      "u": "https://openstax.org/books/physics/pages/19-4-electric-power",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Closest section in the free book (covers the topic, maybe partway)."
     },
     "exam": {
      "cert": "PHY 1020 General Education Physics",
      "tip": "Not a PHY 1020 exam topic by itself. It pulls the class together and links to CTS 1145 Cloud Essentials."
     },
     "refresh": "phy1020.8_1",
     "img": "media/lesson-phy1020-8-1.jpg",
     "imgAlt": "a small server board with brass heat sink, a brass thermometer and a copper pipe, warm lamp, no glowing screens"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Bring it together: power, heat and sensors in the machines you will deploy AI on."
     ]
    }
   ],
   "terms": [
    [
     "Power",
     "Energy per second. Watts."
    ],
    [
     "Kilowatt-hour",
     "The unit your electric bill uses."
    ],
    [
     "Sensor",
     "A device that turns a physical quantity into an electrical signal."
    ]
   ],
   "fde": "Before you propose an on-site model, estimate watts per device, multiply by hours and price per kWh, and add the cooling. It takes five minutes and clients trust the answer.",
   "res": [
    {
     "t": "OpenStax Physics · 19.4 Electric Power",
     "u": "https://openstax.org/books/physics/pages/19-4-electric-power",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Almost all the electrical power a server uses ends up as…",
     "o": [
      "heat",
      "light",
      "sound",
      "mass"
     ],
     "a": 0,
     "why": "Energy conservation: it has to go somewhere."
    },
    {
     "q": "A 2 kW device runs for 5 h. Energy used?",
     "o": [
      "10 kWh",
      "2.5 kWh",
      "7 kWh",
      "0.4 kWh"
     ],
     "a": 0,
     "why": "2 × 5."
    }
   ],
   "teach": "In your own words: where does the electricity that a server uses end up, and what does that mean for a building?"
  }
 ],
 "mission": {
  "title": "Capstone: the one-page formula and unit sheet",
  "why": "The class finishes with a short reference you can use on a quiz and in client work: the formulas, units and conversions from all eight units on one page.",
  "steps": [
   "List the units you used in the course (m, kg, s, N, J, W, Pa, V, A, Ω, Hz). Write what each measures.",
   "For every unit, write the formula it appears in and one worked example with numbers.",
   "Add a conversion box: km/h to m/s, kWh to J, °C to K.",
   "Check each formula against the lesson. Mark any you are unsure about and ask your instructor.",
   "Print it or keep it in your notes, and bring it to class if the instructor allows a formula sheet."
  ],
  "deliver": "A one-page formula and unit sheet.",
  "stretch": "Make a short Python script that converts units and computes a rack's daily energy cost from watts, hours and a price."
 },
 "learner": "Juelz",
 "crumb": "Physics"
};
