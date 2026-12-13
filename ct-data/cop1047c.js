/* Intro to Python · COP 1047C + CS50P + Missing Semester depth · engine v2 data (12/12/2026). Built to LESSON_STANDARD.md. Official links only. */
window.CT = {
 "id": "python",
 "name": "Intro to Python",
 "code": "COP 1047C",
 "term": "Fall 2026",
 "color": "#FF4FB0",
 "bg": "python",
 "title": [
  "Intro to",
  "Python"
 ],
 "lede": "<b>29 lessons in 8 units.</b> Everything in COP 1047C, plus Harvard CS50P and MIT Missing Semester depth: files, JSON, APIs, testing, Git and an AI eval. Each lesson has a plain-English hook, a worked example, a type-in turn, a 5-question quiz that brings your misses back, and a link to the exact official lecture.",
 "why": [
  {
   "b": "For class",
   "s": "COP 1047C is passed. Units 1 to 4 and Lessons 3-2 and 5-1 keep the school topics fresh for later classes that assume Python."
  },
  {
   "b": "For the FDE job",
   "s": "Python is the language of AI work. Files, JSON, APIs, tests and Git are what clients see in your repos."
  },
  {
   "b": "How it counts",
   "s": "Quizzes and your typed answers save on this device. A missed question comes back in a later lesson."
  }
 ],
 "fde": {
  "big": "A client will not ask \"can you write a loop?\" They will ask \"can I trust what you built?\" Tests, a clean repo and a pass rate on an eval are how you answer, and this trainer builds all three.",
  "lanes": {
   "S": "Functions, tests, Git: the code an FDE ships.",
   "A": "JSON, APIs and evals: how you call a model and prove it works.",
   "I": "Terminal, venv and secrets: how you set up safely.",
   "L": "Plain-language specs and READMEs a client can read."
  }
 },
 "syllabus": {
  "loaded": true,
  "source": "https://cs50.harvard.edu/python/",
  "info": [
   [
    "School course",
    "COP 1047C Introduction to Python (Fall 2026). Textbook: Starting Out With Python, 6th ed., Gaddis."
   ],
   [
    "School topics",
    "Variables, input and casting, decisions, loops, functions and scope, lists, tuples, sets, dictionaries, sequential files, exceptions, pseudocode and decomposition, libraries."
   ],
   [
    "Bachelor's depth",
    "Harvard CS50P (all 10 weeks) and MIT Missing Semester, plus testing, Git and APIs from the FDE plan."
   ],
   [
    "AI rule",
    "The course syllabus has no AI policy, and the Gradebook project handout had its own. This trainer teaches. It never writes your graded work. Never submit code you cannot explain line by line."
   ]
  ]
 },
 "path": [
  {
   "t": "Harvard CS50P · Introduction to Programming with Python",
   "u": "https://cs50.harvard.edu/python/",
   "start": {
    "u": "https://cs50.harvard.edu/python/weeks/0/",
    "t": "Start Week 0 ›"
   },
   "s": "The full free course. Week 0 opens the first lecture with its video. The Go deeper link in each lesson points to the matching week.",
   "tag": "Free"
  },
  {
   "t": "MIT Missing Semester 2026",
   "u": "https://missing.csail.mit.edu/2026/",
   "start": {
    "u": "https://missing.csail.mit.edu/2026/course-shell/",
    "t": "Start Lecture 1 ›"
   },
   "s": "The shell, Git, debugging and shipping code, from MIT. Lecture 1 opens with its video.",
   "tag": "Free"
  },
  {
   "t": "Python docs · The Python Tutorial",
   "u": "https://docs.python.org/3/tutorial/",
   "start": {
    "u": "https://docs.python.org/3/tutorial/introduction.html",
    "t": "Start the tutorial ›"
   },
   "s": "The official tutorial. Use it as your reference.",
   "tag": "Official docs"
  },
  {
   "t": "pytest · Get Started",
   "u": "https://docs.pytest.org/en/stable/getting-started.html",
   "open": "Get started ›",
   "s": "Install pytest and write your first test.",
   "tag": "Official docs"
  },
  {
   "t": "Pro Git book",
   "u": "https://git-scm.com/book/en/v2",
   "start": {
    "u": "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F",
    "t": "Read Chapter 1 ›"
   },
   "s": "The official free Git book.",
   "tag": "Free book"
  },
  {
   "t": "Drill lab (in this app): Levels 1 to 35",
   "u": "python-output.html",
   "open": "Open Drill Lab ›",
   "s": "The original 35-level practice lab with in-page Python, missions and the M2 eval lesson.",
   "tag": "In app"
  }
 ],
 "units": [
  {
   "id": "start",
   "title": "Start here: variables, text and numbers",
   "lanes": [
    "S"
   ],
   "sum": "CS50P Week 0 plus the school course basics: input and output, casting, string methods, operators, and how to plan a program before you code it.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "CS50P Week 0 plus the school course basics: input and output, casting, string methods, operators, and how to plan a program before you code it."
     ]
    }
   ],
   "terms": [
    [
     "Variable",
     "A name that holds a value. Made with =."
    ],
    [
     "String (str)",
     "Text in quotes."
    ],
    [
     "Argument",
     "The value you hand to a function."
    ],
    [
     "input()",
     "Shows a prompt and returns what the user typed, as a string."
    ],
    [
     "Method",
     "A function attached to a value and called with a dot, like name.strip()."
    ],
    [
     "Casting",
     "Converting one type to another with int(), float() or str()."
    ],
    [
     "f-string",
     "Text with an f in front that fills in {variables}."
    ],
    [
     "Remainder (%)",
     "What is left after dividing. 17 % 5 is 2."
    ],
    [
     "Float",
     "A number with a decimal point."
    ],
    [
     "Floor division (//)",
     "Divide and drop the decimal part."
    ],
    [
     "Pseudocode",
     "A plan in plain-English steps."
    ],
    [
     "Decomposition",
     "Breaking a big problem into small single-job pieces."
    ]
   ],
   "fde": "Every FDE job begins by reading a value in, cleaning it and showing a result. This unit is that loop, plus the habit of planning on paper first.",
   "res": [
    {
     "t": "CS50P · Week 0: Functions, Variables",
     "u": "https://cs50.harvard.edu/python/weeks/0/",
     "s": "Harvard CS50P Week 0 covers functions, variables, strings and input.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What does the single = do in Python?",
     "o": [
      "Stores the value on the right under the name on the left",
      "Checks whether two values are equal",
      "Prints the value",
      "Ends the line"
     ],
     "a": 0,
     "why": "One = is assignment. Two (==) is the equality check you will meet in Lesson 2-1."
    },
    {
     "q": "What does \"  hi  \".strip() return?",
     "o": [
      "\"hi\"",
      "\"  hi\"",
      "\"HI\"",
      "\"hi  \""
     ],
     "a": 0,
     "why": "strip removes spaces from both ends."
    },
    {
     "q": "What is 7 // 2?",
     "o": [
      "3",
      "3.5",
      "4",
      "1"
     ],
     "a": 0,
     "why": "Floor division drops the decimal part: 3."
    },
    {
     "q": "Pseudocode is…",
     "o": [
      "A plan written in plain steps, not real code",
      "A Python library",
      "A type of error",
      "Code that runs faster"
     ],
     "a": 0,
     "why": "It is for humans, so you can fix the plan before you code."
    },
    {
     "q": "What type of value does input() always return?",
     "o": [
      "A string (str)",
      "An integer",
      "A float",
      "A boolean"
     ],
     "a": 0,
     "why": "input returns text, even if the person types digits. You convert it in the next lesson."
    },
    {
     "q": "Which line turns typed input into a whole number?",
     "o": [
      "int(input(\"Age? \"))",
      "str(input(\"Age? \"))",
      "input(int(\"Age? \"))",
      "input(\"Age? \") + 0"
     ],
     "a": 0,
     "why": "input returns text, so wrap it in int()."
    },
    {
     "q": "What is 2 ** 3?",
     "o": [
      "8",
      "6",
      "5",
      "9"
     ],
     "a": 0,
     "why": "** is the power: 2 times 2 times 2."
    },
    {
     "q": "Functional decomposition means…",
     "o": [
      "Splitting a big job into small functions with one job each",
      "Deleting unused functions",
      "Making one big function",
      "Compiling code"
     ],
     "a": 0,
     "why": "Small pieces are easier to test and reuse."
    },
    {
     "q": "Which line is a comment?",
     "o": [
      "# total price",
      "total = 5 # price",
      "print(\"# price\")",
      "\"total price\""
     ],
     "a": 0,
     "why": "A comment starts with #. In the last two lines the # is inside quotes or the line is not a comment."
    },
    {
     "q": "If price = 4.5, what does f\"{price:.2f}\" show?",
     "o": [
      "4.50",
      "4.5",
      "4",
      "$4.5"
     ],
     "a": 0,
     "why": ":.2f means two decimal places."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "1-1",
     "t": "Functions, variables and input",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-1-1.jpg",
     "imgAlt": "A brass fountain pen and an open leather ledger with a blank line, beside a small inkwell",
     "why": "A client sends you a spreadsheet and says \"just print me the total.\" Before any AI, any API, any app, every FDE job starts with the same three moves: <b>store</b> a value, <b>ask</b> for a value, <b>show</b> a result. A <b>function</b> is a named action you can call, like <code>print</code>. A <b>variable</b> is a name that holds a value.",
     "learn": [
      {
       "h": "Calling a function",
       "p": [
        "A function call is the name, then parentheses, then what you hand it. What you hand it is the <b>argument</b>. Text in quotes is a <b>string</b> (str), a piece of text."
       ],
       "ex": "print(\"hello\") shows hello on screen."
      },
      {
       "h": "Variables",
       "p": [
        "The single <code>=</code> means <b>store</b>, not \"equals\". The right side is worked out first, then stored under the name on the left. Later code can read the name."
       ],
       "ex": "name = \"Juelz\" stores the text in the name name."
      },
      {
       "h": "Asking the user: input",
       "p": [
        "<code>input</code> pauses, shows the prompt, waits for you to type, and <b>returns</b> (hands back) what you typed. It always comes back as a string, even if you type 5."
       ],
       "ex": "name = input(\"What is your name? \")"
      },
      {
       "h": "Comments",
       "p": [
        "A <b>comment</b> starts with # and is for humans. Python skips it. Use it to say why, not what."
       ],
       "ex": "# this line is ignored by Python"
      }
     ],
     "worked": {
      "setup": "Ask for a name and greet the person.",
      "steps": [
       {
        "do": "name = input(\"Name? \")",
        "why": "input shows the prompt, waits, and returns the typed text. The variable name now holds it."
       },
       {
        "do": "print(\"Hello,\", name)",
        "why": "print can take more than one argument. It puts a space between them."
       }
      ],
      "result": "If you type Ana, the screen shows: Hello, Ana"
     },
     "turn": {
      "q": "Write one line that stores the text <b>Miami</b> in a variable called <b>city</b>. Type just that line.",
      "a": [
       "city = \"Miami\"",
       "city = 'Miami'",
       "city=\"Miami\""
      ],
      "hint": "Name on the left, one equals sign, the text in quotes on the right.",
      "sol": "city = \"Miami\" works because = stores the value on the right under the name on the left, and quotes make it a string."
     },
     "field": {
      "client": "Any client script",
      "ask": "Every tool you build starts by reading a value in, storing it in a clearly named variable, and printing a result. Good names (client_name, not x) are how the client reads your code later."
     },
     "explain": "In your own words: what is the difference between a function and a variable? Give one example of each from your own work.",
     "quiz": [
      {
       "q": "What does the single = do in Python?",
       "o": [
        "Stores the value on the right under the name on the left",
        "Checks whether two values are equal",
        "Prints the value",
        "Ends the line"
       ],
       "a": 0,
       "why": "One = is assignment. Two (==) is the equality check you will meet in Lesson 2-1."
      },
      {
       "q": "What type of value does input() always return?",
       "o": [
        "A string (str)",
        "An integer",
        "A float",
        "A boolean"
       ],
       "a": 0,
       "why": "input returns text, even if the person types digits. You convert it in the next lesson."
      },
      {
       "q": "Which line is a comment?",
       "o": [
        "# total price",
        "total = 5 # price",
        "print(\"# price\")",
        "\"total price\""
       ],
       "a": 0,
       "why": "A comment starts with #. In the last two lines the # is inside quotes or the line is not a comment."
      },
      {
       "q": "In print(\"hi\"), the word \"hi\" is called…",
       "o": [
        "an argument",
        "a variable",
        "a comment",
        "a return value"
       ],
       "a": 0,
       "why": "What you hand to a function is its argument."
      },
      {
       "q": "After x = 3 then x = 7, what is x?",
       "o": [
        "7",
        "3",
        "10",
        "Error"
       ],
       "a": 0,
       "why": "A variable holds one value at a time. The newest assignment replaces the old one."
      }
     ],
     "cards": [
      [
       "Variable",
       "A name that holds a value. Made with =."
      ],
      [
       "String (str)",
       "Text in quotes."
      ],
      [
       "Argument",
       "The value you hand to a function."
      ],
      [
       "input()",
       "Shows a prompt and returns what the user typed, as a string."
      ]
     ],
     "best": {
      "t": "CS50P · Week 0: Functions, Variables",
      "u": "https://cs50.harvard.edu/python/weeks/0/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Harvard CS50P Week 0 covers functions, variables, strings and input.",
      "yt": {
       "id": "JP7ITIXGpHk",
       "start": 24,
       "end": 1505,
       "t": "CS50P - Lecture 0 - Functions, Variables",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 1 and 2",
      "u": "python-output.html#level-1",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 1 and 2 without peeking at hints.",
       "Say out loud what each line prints before you check."
      ],
      "check": "You predict the output of 5 programs in a row."
     },
     "refresh": "py.vars"
    },
    {
     "id": "1-2",
     "t": "Strings, casting and f-strings",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-1-2.jpg",
     "imgAlt": "Brass letterpress type blocks spelling words on a walnut desk next to an open notebook",
     "why": "A client types their phone number as \" 305-555-0100 \" with spaces and mixed case on a form. Your script has to clean it before it goes into a database. That is string work. A <b>string method</b> is a function that belongs to a string, called with a dot, like <code>name.strip()</code>.",
     "learn": [
      {
       "h": "Common string methods",
       "p": [
        "<code>strip()</code> removes spaces from both ends. <code>lower()</code> and <code>upper()</code> change case. <code>title()</code> capitalizes each word. <code>replace(old, new)</code> swaps text. <code>split()</code> cuts a string into a list. A method returns a <b>new</b> string. The original does not change."
       ],
       "ex": "\"  ana  \".strip() gives \"ana\"; \"ana\".title() gives \"Ana\"."
      },
      {
       "h": "Casting: changing type",
       "p": [
        "Casting means turning one type into another. <code>int()</code> makes whole numbers, <code>float()</code> makes decimals, <code>str()</code> makes text. Since input() returns text, you cast before doing math: <code>age = int(input(\"Age? \"))</code>."
       ],
       "ex": "int(\"5\") gives 5; str(5) gives \"5\"."
      },
      {
       "h": "f-strings",
       "p": [
        "Put an <b>f</b> before the quote and write variable names in curly braces. For money: <code>f\"{price:.2f}\"</code> shows two decimal places."
       ],
       "ex": "f\"Total: {total}\" puts the value of total into the text."
      },
      {
       "h": "len and in",
       "p": [
        "<code>len()</code> counts characters. <code>\"am\" in \"Miami\"</code> is True when the piece is inside."
       ],
       "ex": "len(\"Miami\") gives 5."
      }
     ],
     "worked": {
      "setup": "Clean the text \"  maria PEREZ  \" and greet them.",
      "steps": [
       {
        "do": "raw = \"  maria PEREZ  \"",
        "why": "Messy input, like a real form."
       },
       {
        "do": "clean = raw.strip().title()",
        "why": "strip removes the spaces, then title fixes the capitals. Methods chain left to right."
       },
       {
        "do": "print(f\"Hello, {clean}!\")",
        "why": "The f-string drops clean into the text."
       }
      ],
      "result": "Prints: Hello, Maria Perez!"
     },
     "turn": {
      "q": "What does <code>int(\"7\") + 3</code> evaluate to? Type the number.",
      "a": [
       "10"
      ],
      "hint": "int(\"7\") turns the text into the number 7 first.",
      "sol": "int(\"7\") is 7, and 7 + 3 is 10. Without int, \"7\" + 3 would be an error because you cannot add text and a number."
     },
     "field": {
      "client": "Client intake form",
      "ask": "Real client data is messy: stray spaces, wrong case, numbers typed as text. Cleaning it with strip, lower and int is the first 10 minutes of almost every data job."
     },
     "explain": "In your own words: why does \"5\" + \"5\" give \"55\" but int(\"5\") + int(\"5\") give 10?",
     "quiz": [
      {
       "q": "What does \"  hi  \".strip() return?",
       "o": [
        "\"hi\"",
        "\"  hi\"",
        "\"HI\"",
        "\"hi  \""
       ],
       "a": 0,
       "why": "strip removes spaces from both ends."
      },
      {
       "q": "Which line turns typed input into a whole number?",
       "o": [
        "int(input(\"Age? \"))",
        "str(input(\"Age? \"))",
        "input(int(\"Age? \"))",
        "input(\"Age? \") + 0"
       ],
       "a": 0,
       "why": "input returns text, so wrap it in int()."
      },
      {
       "q": "If price = 4.5, what does f\"{price:.2f}\" show?",
       "o": [
        "4.50",
        "4.5",
        "4",
        "$4.5"
       ],
       "a": 0,
       "why": ":.2f means two decimal places."
      },
      {
       "q": "After s = \"ana\", s.upper() is called. What is s?",
       "o": [
        "\"ana\"",
        "\"ANA\"",
        "Error",
        "None"
       ],
       "a": 0,
       "why": "Strings cannot be changed in place. upper() returns a new string and s keeps its value."
      },
      {
       "q": "What is len(\"Miami\")?",
       "o": [
        "5",
        "4",
        "6",
        "\"5\""
       ],
       "a": 0,
       "why": "M, i, a, m, i is five characters."
      }
     ],
     "cards": [
      [
       "Method",
       "A function attached to a value and called with a dot, like name.strip()."
      ],
      [
       "Casting",
       "Converting one type to another with int(), float() or str()."
      ],
      [
       "f-string",
       "Text with an f in front that fills in {variables}."
      ]
     ],
     "best": {
      "t": "CS50P · Week 0: Functions, Variables",
      "u": "https://cs50.harvard.edu/python/weeks/0/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "The Week 0 lecture goes through string methods, casting and f-strings.",
      "yt": {
       "id": "JP7ITIXGpHk",
       "start": 2448,
       "end": 3575,
       "t": "CS50P - Lecture 0 - Functions, Variables",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 4",
      "u": "python-output.html#level-4",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Level 4, f-strings and constants.",
       "Retype any one you miss from scratch."
      ],
      "check": "You finish Level 4 with no hints."
     },
     "refresh": "py.strings"
    },
    {
     "id": "1-3",
     "t": "Numbers and operators",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "img": "media/lesson-python-1-3.jpg",
     "imgAlt": "A brass abacus and a ledger book on a dark walnut desk under a lamp",
     "why": "Your trade log has $120.50 profit on 3 trades and you want the average, rounded to cents. Python is a calculator that never gets tired, but it has two surprises: <code>/</code> always gives a decimal, and decimals are not perfectly exact. An <b>operator</b> is a symbol that does something to values, like + or %.",
     "learn": [
      {
       "h": "The operators",
       "p": [
        "<code>+ - * /</code> are the usual four. <code>//</code> is floor division (drop the decimal part). <code>%</code> is the <b>remainder</b>. <code>**</code> is the power. Order of operations is the same as in math: parentheses, powers, then multiply and divide, then add and subtract."
       ],
       "ex": "7 // 2 is 3 and 7 % 2 is 1."
      },
      {
       "h": "int vs float",
       "p": [
        "An <b>int</b> is a whole number. A <b>float</b> is a decimal. Dividing with / always gives a float."
       ],
       "ex": "4 / 2 gives 2.0, not 2."
      },
      {
       "h": "round and friends",
       "p": [
        "<code>round(x, n)</code> rounds to n places. <code>abs()</code>, <code>max()</code>, <code>min()</code> and <code>sum()</code> also come built in."
       ],
       "ex": "round(3.14159, 2) gives 3.14."
      },
      {
       "h": "Floats are close, not exact",
       "p": [
        "Computers store decimals in binary, so some are tiny bit off. For display, round. For money, many teams store cents as whole numbers to stay exact."
       ],
       "ex": "0.1 + 0.2 shows 0.30000000000000004."
      }
     ],
     "worked": {
      "setup": "Average of three trades: 120.50, -45.25, 30.",
      "steps": [
       {
        "do": "total = 120.50 + -45.25 + 30",
        "why": "Add them. The total is 105.25."
       },
       {
        "do": "avg = total / 3",
        "why": "Divide by how many trades. That is 35.083333..."
       },
       {
        "do": "print(round(avg, 2))",
        "why": "Round to cents for the client."
       }
      ],
      "result": "Prints 35.08"
     },
     "turn": {
      "q": "What does <code>17 % 5</code> evaluate to? Type the number.",
      "a": [
       "2"
      ],
      "hint": "17 divided by 5 is 3 with something left over.",
      "sol": "5 goes into 17 three times (15), and 2 is left over. % gives the remainder, so the answer is 2."
     },
     "field": {
      "client": "Weekly P&L report",
      "ask": "You average, total and round numbers for clients daily. A remainder (%) also tells you if a number is even (n % 2 == 0), which comes up in batching and scheduling."
     },
     "explain": "In your own words: when would you use // instead of /?",
     "quiz": [
      {
       "q": "What is 7 // 2?",
       "o": [
        "3",
        "3.5",
        "4",
        "1"
       ],
       "a": 0,
       "why": "Floor division drops the decimal part: 3."
      },
      {
       "q": "What is 2 ** 3?",
       "o": [
        "8",
        "6",
        "5",
        "9"
       ],
       "a": 0,
       "why": "** is the power: 2 times 2 times 2."
      },
      {
       "q": "What type does 10 / 5 return?",
       "o": [
        "float (2.0)",
        "int (2)",
        "str",
        "bool"
       ],
       "a": 0,
       "why": "/ always gives a float, even when the answer is whole."
      },
      {
       "q": "What is round(2.567, 1)?",
       "o": [
        "2.6",
        "2.5",
        "3",
        "2.57"
       ],
       "a": 0,
       "why": "One decimal place: 2.567 rounds to 2.6."
      },
      {
       "q": "What is 2 + 3 * 4?",
       "o": [
        "14",
        "20",
        "24",
        "9"
       ],
       "a": 0,
       "why": "Multiplication first: 3 * 4 = 12, then add 2."
      }
     ],
     "cards": [
      [
       "Remainder (%)",
       "What is left after dividing. 17 % 5 is 2."
      ],
      [
       "Float",
       "A number with a decimal point."
      ],
      [
       "Floor division (//)",
       "Divide and drop the decimal part."
      ]
     ],
     "best": {
      "t": "CS50P · Week 0: Functions, Variables",
      "u": "https://cs50.harvard.edu/python/weeks/0/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 0 covers integers, floats, operators and round.",
      "yt": {
       "id": "JP7ITIXGpHk",
       "start": 3575,
       "end": 5174,
       "t": "CS50P - Lecture 0 - Functions, Variables",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 3",
      "u": "python-output.html#level-3",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Level 3, math operators.",
       "Work every answer on paper before you run it."
      ],
      "check": "You get Level 3 with no misses."
     },
     "refresh": "py.numbers"
    },
    {
     "id": "1-4",
     "t": "Pseudocode and breaking problems down",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-python-1-4.jpg",
     "imgAlt": "A hand sketching boxes and arrows on graph paper beside a fountain pen on a leather desk",
     "why": "A client says \"I want a tool that tells me which customers are late.\" That is not code yet. Before you type anything you write the plan in plain words. <b>Pseudocode</b> is a plan written in plain English steps. <b>Functional decomposition</b> means cutting a big job into small functions that each do one thing.",
     "learn": [
      {
       "h": "Write the plan first",
       "p": [
        "List what goes in, what comes out, and the steps between. Example for a tip tool: input the bill, input the tip percent, multiply, print the total. Each line you wrote becomes one or two lines of code."
       ]
      },
      {
       "h": "Decompose: one job per function",
       "p": [
        "Split the plan into pieces that each do <b>one</b> thing: <code>get_bill()</code>, <code>calc_tip(bill, pct)</code>, <code>show(total)</code>. Small pieces are easier to test, reuse and explain to a client."
       ]
      },
      {
       "h": "Inputs, process, outputs",
       "p": [
        "Every program is this three-part shape. If you can name the inputs and outputs before coding, you are most of the way there. This is also exactly how you scope a client request in discovery."
       ]
      }
     ],
     "worked": {
      "setup": "Plan a tool that says whether a customer is late on a payment.",
      "steps": [
       {
        "do": "Input: due date and today. Output: \"late\" or \"on time\".",
        "why": "Naming inputs and outputs first stops you from building the wrong thing."
       },
       {
        "do": "Steps: get both dates; compare; return the answer.",
        "why": "Pseudocode: three plain steps."
       },
       {
        "do": "Functions: is_late(due, today) returns True or False; main() prints the message.",
        "why": "One job each. is_late can be tested alone."
       }
      ],
      "result": "You now have a plan the client can read and correct before any code exists."
     },
     "turn": {
      "q": "A tool reads a price, adds 7% tax, and prints the total. Name the <b>output</b> in one or two words.",
      "a": [
       "total",
       "the total",
       "total price",
       "price with tax",
       "total with tax"
      ],
      "hint": "What does the person see at the end?",
      "sol": "The output is the total price with tax. The inputs are the price and the tax rate, and the process is multiply and add."
     },
     "field": {
      "client": "Discovery call",
      "ask": "In discovery you ask \"what goes in, what comes out, and what happens between?\" That is pseudocode for the client's business. Writing it down before building saves days of rework."
     },
     "explain": "In your own words: why write pseudocode before code when an AI can write the code for you?",
     "quiz": [
      {
       "q": "Pseudocode is…",
       "o": [
        "A plan written in plain steps, not real code",
        "A Python library",
        "A type of error",
        "Code that runs faster"
       ],
       "a": 0,
       "why": "It is for humans, so you can fix the plan before you code."
      },
      {
       "q": "Functional decomposition means…",
       "o": [
        "Splitting a big job into small functions with one job each",
        "Deleting unused functions",
        "Making one big function",
        "Compiling code"
       ],
       "a": 0,
       "why": "Small pieces are easier to test and reuse."
      },
      {
       "q": "Every program has this basic shape:",
       "o": [
        "inputs, process, outputs",
        "start, middle, end",
        "variables, loops, files",
        "read, write, delete"
       ],
       "a": 0,
       "why": "Name the inputs and outputs first."
      },
      {
       "q": "Why name the output before coding?",
       "o": [
        "So you build the right thing",
        "Python requires it",
        "It makes code run faster",
        "It replaces testing"
       ],
       "a": 0,
       "why": "A wrong target means rework."
      },
      {
       "q": "Which function name does ONE clear job?",
       "o": [
        "calc_tip",
        "do_everything",
        "stuff",
        "main2"
       ],
       "a": 0,
       "why": "A name that says one action tells you what to test."
      }
     ],
     "cards": [
      [
       "Pseudocode",
       "A plan in plain-English steps."
      ],
      [
       "Decomposition",
       "Breaking a big problem into small single-job pieces."
      ]
     ],
     "best": {
      "t": "CS50P · Week 0: Functions, Variables",
      "u": "https://cs50.harvard.edu/python/weeks/0/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 0 shows the habit of building a program in small pieces. Your FDE twist: do it on paper first.",
      "yt": {
       "id": "JP7ITIXGpHk",
       "start": 1196,
       "end": 1505,
       "t": "CS50P - Lecture 0 - Functions, Variables",
       "by": "CS50"
      }
     },
     "refresh": "py.pseudocode"
    }
   ]
  },
  {
   "id": "flow",
   "title": "Decisions, loops and debugging",
   "lanes": [
    "S"
   ],
   "sum": "CS50P Weeks 1 and 2: conditionals, Boolean logic, while and for loops, input validation, and a calm method for finding bugs.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "CS50P Weeks 1 and 2: conditionals, Boolean logic, while and for loops, input validation, and a calm method for finding bugs."
     ]
    }
   ],
   "terms": [
    [
     "Boolean",
     "A value that is True or False."
    ],
    [
     "elif",
     "Else-if: the next test, checked only if the earlier ones were false."
    ],
    [
     "Indentation",
     "The spaces that show which lines belong inside a block."
    ],
    [
     "Infinite loop",
     "A loop that never ends because its test never turns false."
    ],
    [
     "Validation",
     "Checking data before you use it."
    ],
    [
     "for loop",
     "Runs once for each item in a group."
    ],
    [
     "range(n)",
     "The numbers 0 up to n minus 1."
    ],
    [
     "Nested loop",
     "A loop inside a loop."
    ],
    [
     "Traceback",
     "The report Python prints when code fails. Read the last line first."
    ],
    [
     "Logic error",
     "The code runs but gives the wrong answer."
    ],
    [
     "Debugger",
     "A tool that pauses code so you can inspect it."
    ]
   ],
   "fde": "Rules like \"flag any loss over 2%\" are conditionals. Batch jobs are loops. Debugging is the part of the job nobody warns you about.",
   "res": [
    {
     "t": "CS50P · Week 1: Conditionals",
     "u": "https://cs50.harvard.edu/python/weeks/1/",
     "s": "Week 1 covers if, elif, else, comparisons and Boolean expressions.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 2: Loops",
     "u": "https://cs50.harvard.edu/python/weeks/2/",
     "s": "Week 2 covers while loops, for loops and lists.",
     "tag": "Free"
    },
    {
     "t": "MIT Missing Semester 2026 · Debugging and Profiling",
     "u": "https://missing.csail.mit.edu/2026/debugging-profiling/",
     "s": "MIT's lecture on print debugging, debuggers and profiling. Read the first half now.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What does == do?",
     "o": [
      "Compares two values",
      "Stores a value",
      "Adds two values",
      "Ends an if"
     ],
     "a": 0,
     "why": "Two equals signs ask a question. One stores."
    },
    {
     "q": "A while loop stops when…",
     "o": [
      "its test becomes false",
      "it runs 10 times",
      "Python gets tired",
      "it reaches the last line"
     ],
     "a": 0,
     "why": "The test is checked before each pass."
    },
    {
     "q": "What does list(range(2, 5)) give?",
     "o": [
      "[2, 3, 4]",
      "[2, 3, 4, 5]",
      "[3, 4, 5]",
      "[0, 1, 2, 3, 4]"
     ],
     "a": 0,
     "why": "Start is included, end is not."
    },
    {
     "q": "Where in a traceback do you find the error type?",
     "o": [
      "The last line",
      "The first line",
      "The middle",
      "It is not shown"
     ],
     "a": 0,
     "why": "Read from the bottom up."
    },
    {
     "q": "x = 85. Which branch runs: if x >= 90 / elif x >= 80 / else?",
     "o": [
      "The elif",
      "The if",
      "The else",
      "None"
     ],
     "a": 0,
     "why": "85 fails the first test and passes the second, so the elif runs."
    },
    {
     "q": "What does continue do?",
     "o": [
      "Skips to the next pass of the loop",
      "Leaves the loop",
      "Ends the program",
      "Restarts the program"
     ],
     "a": 0,
     "why": "break leaves. continue skips ahead."
    },
    {
     "q": "How many times does for i in range(3): run?",
     "o": [
      "3",
      "2",
      "4",
      "Forever"
     ],
     "a": 0,
     "why": "0, 1, 2 are three values."
    },
    {
     "q": "A script runs without crashing but gives a wrong total. What kind of bug is it?",
     "o": [
      "A logic error",
      "A SyntaxError",
      "A NameError",
      "A hardware fault"
     ],
     "a": 0,
     "why": "No crash means the code is valid, but the logic is wrong."
    },
    {
     "q": "not True is…",
     "o": [
      "False",
      "True",
      "None",
      "0 or 1 only"
     ],
     "a": 0,
     "why": "not flips the value."
    },
    {
     "q": "Which is an infinite loop?",
     "o": [
      "while True: print(\"hi\")",
      "for i in range(3): print(\"hi\")",
      "while False: print(\"hi\")",
      "if True: print(\"hi\")"
     ],
     "a": 0,
     "why": "Nothing inside ever makes True false and nothing breaks out."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "2-1",
     "t": "Conditionals and Boolean logic",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-2-1.jpg",
     "imgAlt": "A brass railway switch lever at a fork of two tracks in a dim study, leather and gold tones",
     "why": "A client wants \"flag any trade that lost more than 2% of the account.\" A program that cannot make decisions is just a calculator. A <b>conditional</b> runs code only when a test is true. A <b>Boolean</b> is a value that is True or False.",
     "learn": [
      {
       "h": "if, elif, else",
       "p": [
        "Python checks the tests top to bottom and runs the <b>first</b> one that is true, then skips the rest. <code>else</code> runs when nothing above was true. The code under each test is <b>indented</b>, and the line before it ends with a colon."
       ],
       "ex": "if score >= 90: grade = \"A\""
      },
      {
       "h": "Comparisons",
       "p": [
        "<code>==</code> equal, <code>!=</code> not equal, <code>></code>, <code><</code>, <code>>=</code>, <code><=</code>. Careful: one = stores, two == compares."
       ],
       "ex": "x == 5 asks \"is x five?\""
      },
      {
       "h": "and, or, not",
       "p": [
        "<code>and</code> needs both true. <code>or</code> needs at least one. <code>not</code> flips True and False."
       ],
       "ex": "age >= 18 and has_id"
      },
      {
       "h": "Booleans can be returned",
       "p": [
        "A comparison is itself a value. A function can return it directly instead of using if."
       ],
       "ex": "return n % 2 == 0"
      }
     ],
     "worked": {
      "setup": "Grade a score: 90 and up is A, 80 and up is B, else C.",
      "steps": [
       {
        "do": "if score >= 90:",
        "why": "Check the highest band first."
       },
       {
        "do": "elif score >= 80:",
        "why": "Only reached if the first test was false, so no need to write score < 90."
       },
       {
        "do": "else:",
        "why": "Everything left over."
       }
      ],
      "result": "A score of 85 prints B."
     },
     "turn": {
      "q": "What does <code>5 > 3 and 2 > 4</code> evaluate to? Type True or False.",
      "a": [
       "false"
      ],
      "hint": "and needs both sides true. Check the second side.",
      "sol": "The first part is True and the second (2 greater than 4) is False. and needs both, so the whole thing is False."
     },
     "field": {
      "client": "Risk flag for a trading client",
      "ask": "Rules like \"flag if loss is over 2% or the trade is after hours\" are if statements with and/or. Getting the logic exactly right is what keeps a false alarm from waking the client at midnight."
     },
     "explain": "In your own words: why does the order of the tests in an if/elif chain matter?",
     "quiz": [
      {
       "q": "What does == do?",
       "o": [
        "Compares two values",
        "Stores a value",
        "Adds two values",
        "Ends an if"
       ],
       "a": 0,
       "why": "Two equals signs ask a question. One stores."
      },
      {
       "q": "x = 85. Which branch runs: if x >= 90 / elif x >= 80 / else?",
       "o": [
        "The elif",
        "The if",
        "The else",
        "None"
       ],
       "a": 0,
       "why": "85 fails the first test and passes the second, so the elif runs."
      },
      {
       "q": "not True is…",
       "o": [
        "False",
        "True",
        "None",
        "0 or 1 only"
       ],
       "a": 0,
       "why": "not flips the value."
      },
      {
       "q": "True or False evaluates to…",
       "o": [
        "True",
        "False",
        "Error",
        "None"
       ],
       "a": 0,
       "why": "or needs just one side true."
      },
      {
       "q": "What must come at the end of an if line?",
       "o": [
        "A colon",
        "A semicolon",
        "A period",
        "Nothing"
       ],
       "a": 0,
       "why": "if, elif and else lines all end in a colon, and the block below is indented."
      }
     ],
     "cards": [
      [
       "Boolean",
       "A value that is True or False."
      ],
      [
       "elif",
       "Else-if: the next test, checked only if the earlier ones were false."
      ],
      [
       "Indentation",
       "The spaces that show which lines belong inside a block."
      ]
     ],
     "best": {
      "t": "CS50P · Week 1: Conditionals",
      "u": "https://cs50.harvard.edu/python/weeks/1/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 1 covers if, elif, else, comparisons and Boolean expressions.",
      "yt": {
       "id": "_b6NgY_pMdw",
       "start": 24,
       "end": 2895,
       "t": "CS50P - Lecture 1 - Conditionals",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 5 and 6",
      "u": "python-output.html#level-5",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 5 and 6.",
       "Trace each program by hand before you answer."
      ],
      "check": "You pass both levels with no misses."
     },
     "refresh": "py.conditionals"
    },
    {
     "id": "2-2",
     "t": "while loops and input validation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-2-2.jpg",
     "imgAlt": "A brass gear mechanism turning inside a glass-fronted clock on a bookshelf, leather and gold tones",
     "why": "A client types \"abc\" into a field that needs a number, and your tool crashes at 3 AM. Real tools ask again until the answer is good. A <b>loop</b> repeats code. A <b>while loop</b> repeats as long as its test stays true. <b>Input validation</b> means checking what came in before you trust it.",
     "learn": [
      {
       "h": "while",
       "p": [
        "The test is checked before every pass. If it is false at the start, the body never runs. If it never becomes false you get an <b>infinite loop</b>. Make sure something inside the loop changes the test."
       ],
       "ex": "while count < 3:"
      },
      {
       "h": "break and continue",
       "p": [
        "<code>break</code> leaves the loop right now. <code>continue</code> skips to the next pass. <code>while True:</code> with a <code>break</code> inside is the standard \"ask until valid\" shape."
       ]
      },
      {
       "h": "The validation pattern",
       "p": [
        "Loop forever, ask, check, and <code>break</code> only when the answer is good. Bad answer? Print what was wrong and let the loop ask again."
       ]
      },
      {
       "h": "Counters and totals",
       "p": [
        "Start a variable before the loop, then update it inside. That is how you sum or count."
       ],
       "ex": "total = total + x (or total += x)"
      }
     ],
     "worked": {
      "setup": "Ask for a number from 1 to 10 until the answer fits.",
      "steps": [
       {
        "do": "while True:",
        "why": "Loop with no exit yet."
       },
       {
        "do": "n = int(input(\"1-10: \"))",
        "why": "Ask. (Lesson 3-2 shows how to survive typing \"abc\".)"
       },
       {
        "do": "if 1 <= n <= 10: break",
        "why": "Good answer, leave the loop. Otherwise the loop asks again."
       }
      ],
      "result": "The tool never moves on until it gets a usable number."
     },
     "turn": {
      "q": "What keyword leaves a loop immediately? Type the one word.",
      "a": [
       "break"
      ],
      "hint": "It is also used in while True loops.",
      "sol": "<code>break</code> ends the loop right away. <code>continue</code> only skips to the next pass."
     },
     "field": {
      "client": "Client intake tool",
      "ask": "Every tool that takes human input needs a \"ask again\" loop. It is the difference between a demo and something a client can use on their own."
     },
     "explain": "In your own words: what makes a while loop run forever, and how do you stop it?",
     "quiz": [
      {
       "q": "A while loop stops when…",
       "o": [
        "its test becomes false",
        "it runs 10 times",
        "Python gets tired",
        "it reaches the last line"
       ],
       "a": 0,
       "why": "The test is checked before each pass."
      },
      {
       "q": "What does continue do?",
       "o": [
        "Skips to the next pass of the loop",
        "Leaves the loop",
        "Ends the program",
        "Restarts the program"
       ],
       "a": 0,
       "why": "break leaves. continue skips ahead."
      },
      {
       "q": "Which is an infinite loop?",
       "o": [
        "while True: print(\"hi\")",
        "for i in range(3): print(\"hi\")",
        "while False: print(\"hi\")",
        "if True: print(\"hi\")"
       ],
       "a": 0,
       "why": "Nothing inside ever makes True false and nothing breaks out."
      },
      {
       "q": "What is input validation?",
       "o": [
        "Checking input before you trust it",
        "Typing input faster",
        "Encrypting input",
        "Deleting input"
       ],
       "a": 0,
       "why": "It stops bad data at the door."
      },
      {
       "q": "total = 0, then total += 5 runs twice. What is total?",
       "o": [
        "10",
        "5",
        "0",
        "55"
       ],
       "a": 0,
       "why": "Each pass adds 5 to the running total."
      }
     ],
     "cards": [
      [
       "Infinite loop",
       "A loop that never ends because its test never turns false."
      ],
      [
       "Validation",
       "Checking data before you use it."
      ]
     ],
     "best": {
      "t": "CS50P · Week 2: Loops",
      "u": "https://cs50.harvard.edu/python/weeks/2/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 2 covers while loops, for loops and lists.",
      "yt": {
       "id": "-7xg8pGcP6w",
       "start": 204,
       "end": 981,
       "t": "CS50P - Lecture 2 - Loops",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 8 and 9",
      "u": "python-output.html#level-8",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 8 and 9.",
       "For each loop, write the value of the counter after every pass."
      ],
      "check": "You trace a loop by hand and match the output."
     },
     "refresh": "py.while"
    },
    {
     "id": "2-3",
     "t": "for loops and range",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "img": "media/lesson-python-2-3.jpg",
     "imgAlt": "A row of identical brass keys hanging on a leather board, each catching lamp light",
     "why": "You have 200 client rows and want to do the same thing to each one. A <b>for loop</b> runs code once for every item in a group. The group can be a list, a string, or a <code>range</code>, which makes a run of numbers.",
     "learn": [
      {
       "h": "for over a group",
       "p": [
        "Each pass, the loop variable (name) holds the next item. When the items run out, the loop ends by itself. No infinite loop risk."
       ],
       "ex": "for name in [\"Ana\", \"Ben\"]: print(name)"
      },
      {
       "h": "range",
       "p": [
        "<code>range(n)</code> counts from 0 up to n minus 1. <code>range(2, 5)</code> gives 2, 3, 4. <code>range(0, 10, 2)</code> counts by twos. Counting starts at 0 in Python."
       ],
       "ex": "range(3) gives 0, 1, 2."
      },
      {
       "h": "Nested loops",
       "p": [
        "A loop inside a loop runs the inner one fully for each pass of the outer one. 3 outer passes times 4 inner passes is 12 total runs. Use it for grids and tables."
       ]
      },
      {
       "h": "for or while?",
       "p": [
        "Use <b>for</b> when you know the group or the count. Use <b>while</b> when you loop until something happens."
       ]
      }
     ],
     "worked": {
      "setup": "Print the numbers 1 to 5 and their squares.",
      "steps": [
       {
        "do": "for n in range(1, 6):",
        "why": "range(1, 6) gives 1 through 5. The end number is never included."
       },
       {
        "do": "print(n, n ** 2)",
        "why": "The body is indented and runs once per number."
       }
      ],
      "result": "Prints 1 1, 2 4, 3 9, 4 16, 5 25 on separate lines."
     },
     "turn": {
      "q": "How many times does <code>for i in range(4):</code> run its body? Type the number.",
      "a": [
       "4"
      ],
      "hint": "range(4) is 0, 1, 2, 3.",
      "sol": "range(4) makes 0, 1, 2 and 3, which is four values, so the body runs 4 times."
     },
     "field": {
      "client": "Batch job",
      "ask": "Looping over every row, file or customer and doing one thing to each is the daily work of an FDE. The skill is picking the right group and knowing where the loop stops."
     },
     "explain": "In your own words: why does range(5) never include 5?",
     "quiz": [
      {
       "q": "What does list(range(2, 5)) give?",
       "o": [
        "[2, 3, 4]",
        "[2, 3, 4, 5]",
        "[3, 4, 5]",
        "[0, 1, 2, 3, 4]"
       ],
       "a": 0,
       "why": "Start is included, end is not."
      },
      {
       "q": "How many times does for i in range(3): run?",
       "o": [
        "3",
        "2",
        "4",
        "Forever"
       ],
       "a": 0,
       "why": "0, 1, 2 are three values."
      },
      {
       "q": "Which loop fits \"repeat until the user types quit\"?",
       "o": [
        "while",
        "for over range(10)",
        "if",
        "def"
       ],
       "a": 0,
       "why": "You do not know the count ahead of time."
      },
      {
       "q": "A for loop with 3 passes sits inside a for loop with 4 passes. How many total inner runs?",
       "o": [
        "12",
        "7",
        "3",
        "4"
       ],
       "a": 0,
       "why": "3 times 4 equals 12."
      },
      {
       "q": "In for ch in \"hey\": the values of ch are…",
       "o": [
        "\"h\", \"e\", \"y\"",
        "\"hey\" once",
        "1, 2, 3",
        "Error"
       ],
       "a": 0,
       "why": "A string is a group of characters, so the loop visits each one."
      }
     ],
     "cards": [
      [
       "for loop",
       "Runs once for each item in a group."
      ],
      [
       "range(n)",
       "The numbers 0 up to n minus 1."
      ],
      [
       "Nested loop",
       "A loop inside a loop."
      ]
     ],
     "best": {
      "t": "CS50P · Week 2: Loops",
      "u": "https://cs50.harvard.edu/python/weeks/2/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 2 covers for loops, range and looping over lists.",
      "yt": {
       "id": "-7xg8pGcP6w",
       "start": 981,
       "end": 1620,
       "t": "CS50P - Lecture 2 - Loops",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 7 and 10",
      "u": "python-output.html#level-7",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Level 7, then Level 10 (nested).",
       "Draw the grid for any nested loop before you answer."
      ],
      "check": "You pass both levels with no misses."
     },
     "refresh": "py.for"
    },
    {
     "id": "2-4",
     "t": "Debugging: read the error, then investigate",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 25,
     "img": "media/lesson-python-2-4.jpg",
     "imgAlt": "A brass magnifying glass over a printed page of code on a leather desk, warm lamp light",
     "why": "Your script worked yesterday and today it crashes in front of the client. Every FDE spends real time here. A <b>bug</b> is a mistake in code. <b>Debugging</b> is finding and fixing it. The skill is not \"never make bugs.\" The skill is a calm method.",
     "learn": [
      {
       "h": "Read the traceback",
       "p": [
        "Python prints a <b>traceback</b>, a report of where it failed. Read from the <b>bottom</b>: the last line names the error type and a message. The lines above show which line of which file. Most of the answer is already on screen."
       ]
      },
      {
       "h": "Three error families",
       "p": [
        "<b>SyntaxError</b>: Python cannot even read the line (a missing colon or quote). <b>Runtime errors</b> such as NameError or ValueError: the line is readable but fails when it runs. <b>Logic errors</b>: no crash, but the answer is wrong. Those are the hardest."
       ]
      },
      {
       "h": "Print debugging",
       "p": [
        "Print the values you are unsure about, right before the line that fails. It is simple and works everywhere. Take the prints out afterward."
       ]
      },
      {
       "h": "Go further: a debugger",
       "p": [
        "A <b>debugger</b> lets you pause the program on a line and look at every variable. Your editor has one built in. MIT's Missing Semester has a lecture on debugging and profiling that goes beyond print."
       ]
      }
     ],
     "worked": {
      "setup": "Fix: total = \"5\" + 3",
      "steps": [
       {
        "do": "Read the last line: TypeError, can only concatenate str to str.",
        "why": "The error type and message say what is wrong: text plus a number."
       },
       {
        "do": "Find the line number in the traceback.",
        "why": "It points you to the exact line."
       },
       {
        "do": "Fix the type: total = int(\"5\") + 3",
        "why": "Cast the text to a number first. Now it prints 8."
       }
      ],
      "result": "Total time: under a minute, because you read the error instead of guessing."
     },
     "turn": {
      "q": "Which error type does <code>print(pric)</code> raise when <code>price</code> was the name you defined? Type the error name.",
      "a": [
       "nameerror"
      ],
      "hint": "Python does not know the name pric.",
      "sol": "NameError means Python met a name it has never seen. Here a typo (pric) is the cause."
     },
     "field": {
      "client": "Production bug call",
      "ask": "When a client says \"it broke,\" you read the error, reproduce it, narrow it down, and fix one thing at a time. A calm method is what clients pay for."
     },
     "explain": "In your own words: describe your debugging steps the next time a script crashes, in order.",
     "quiz": [
      {
       "q": "Where in a traceback do you find the error type?",
       "o": [
        "The last line",
        "The first line",
        "The middle",
        "It is not shown"
       ],
       "a": 0,
       "why": "Read from the bottom up."
      },
      {
       "q": "A script runs without crashing but gives a wrong total. What kind of bug is it?",
       "o": [
        "A logic error",
        "A SyntaxError",
        "A NameError",
        "A hardware fault"
       ],
       "a": 0,
       "why": "No crash means the code is valid, but the logic is wrong."
      },
      {
       "q": "A missing colon after if x == 3 causes…",
       "o": [
        "A SyntaxError",
        "A NameError",
        "A logic error",
        "Nothing"
       ],
       "a": 0,
       "why": "Python cannot read the line."
      },
      {
       "q": "What is print debugging?",
       "o": [
        "Printing values near the problem to see what they really are",
        "Printing the code on paper",
        "Sending bugs to a printer",
        "Deleting all print calls"
       ],
       "a": 0,
       "why": "Seeing the real values beats guessing."
      },
      {
       "q": "What does a debugger let you do?",
       "o": [
        "Pause on a line and inspect variables",
        "Run code faster",
        "Auto-fix every bug",
        "Hide errors"
       ],
       "a": 0,
       "why": "It stops the program mid-run so you can look."
      }
     ],
     "cards": [
      [
       "Traceback",
       "The report Python prints when code fails. Read the last line first."
      ],
      [
       "Logic error",
       "The code runs but gives the wrong answer."
      ],
      [
       "Debugger",
       "A tool that pauses code so you can inspect it."
      ]
     ],
     "best": {
      "t": "MIT Missing Semester 2026 · Debugging and Profiling",
      "u": "https://missing.csail.mit.edu/2026/debugging-profiling/",
      "by": "MIT Missing Semester",
      "tag": "Free",
      "s": "MIT's lecture on print debugging, debuggers and profiling. Read the first half now.",
      "yt": {
       "id": "8VYT9TcUmKs",
       "start": 11,
       "end": 478,
       "t": "Lecture 4: Debugging and Profiling",
       "by": "Missing Semester"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 34, Test First, Build Deep",
      "u": "python-output.html#level-34",
      "mins": 10,
      "steps": [
       "Open Level 34 in the drill lab.",
       "Read each error before you touch the code.",
       "Fix one thing at a time and re-run."
      ],
      "check": "You fix 3 broken programs by reading the error first."
     },
     "refresh": "py.debugging"
    }
   ]
  },
  {
   "id": "funcs",
   "title": "Functions and exceptions",
   "lanes": [
    "S"
   ],
   "sum": "CS50P Weeks 0 and 3: writing your own functions with parameters and return, scope, and exceptions so bad input does not crash your tool.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "CS50P Weeks 0 and 3: writing your own functions with parameters and return, scope, and exceptions so bad input does not crash your tool."
     ]
    }
   ],
   "terms": [
    [
     "Parameter",
     "A name in the def line that receives a value."
    ],
    [
     "Return value",
     "What a function hands back to the caller."
    ],
    [
     "Scope",
     "Where a name can be used. Local means inside one function."
    ],
    [
     "Exception",
     "An error raised while the program runs."
    ],
    [
     "try/except",
     "Run risky code; if it fails, run the except block instead of crashing."
    ],
    [
     "raise",
     "Create an error yourself."
    ]
   ],
   "fde": "Small functions are what you test, reuse and hand to a client. Exception handling is what keeps a pipeline alive on a bad Friday upload.",
   "res": [
    {
     "t": "CS50P · Week 0: Functions, Variables",
     "u": "https://cs50.harvard.edu/python/weeks/0/",
     "s": "Week 0 builds functions with def, parameters and return. Week 4 revisits them as libraries.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 3: Exceptions",
     "u": "https://cs50.harvard.edu/python/weeks/3/",
     "s": "Week 3 covers try, except, else, pass and raise with a validation loop.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What does return do?",
     "o": [
      "Sends a value back and ends the function",
      "Shows text on screen",
      "Starts the function",
      "Deletes the variable"
     ],
     "a": 0,
     "why": "The caller receives the value."
    },
    {
     "q": "What does except ValueError: catch?",
     "o": [
      "A ValueError raised in the try block",
      "Every error",
      "Only syntax errors",
      "Nothing"
     ],
     "a": 0,
     "why": "Naming the error keeps real bugs visible."
    },
    {
     "q": "A function with no return statement gives back…",
     "o": [
      "None",
      "0",
      "An empty string",
      "An error"
     ],
     "a": 0,
     "why": "None means \"nothing was returned.\""
    },
    {
     "q": "When does an else block after try run?",
     "o": [
      "Only when the try block had no error",
      "Always",
      "Only on error",
      "Never"
     ],
     "a": 0,
     "why": "else means \"it worked.\""
    },
    {
     "q": "def f(x, y=2): ... What does f(5) use for y?",
     "o": [
      "2",
      "5",
      "None",
      "An error"
     ],
     "a": 0,
     "why": "The default fills in when you leave it out."
    },
    {
     "q": "What does finally do?",
     "o": [
      "Runs whether or not there was an error",
      "Runs only on error",
      "Ends the program",
      "Skips the try"
     ],
     "a": 0,
     "why": "Good for cleanup like closing a file."
    },
    {
     "q": "A variable made inside a function is…",
     "o": [
      "Local to that function",
      "Global everywhere",
      "Deleted at once",
      "Read-only"
     ],
     "a": 0,
     "why": "It disappears when the function ends."
    },
    {
     "q": "Which line raises your own error?",
     "o": [
      "raise ValueError(\"bad\")",
      "try ValueError(\"bad\")",
      "catch ValueError(\"bad\")",
      "throw ValueError(\"bad\")"
     ],
     "a": 0,
     "why": "Python uses raise. try/catch/throw are other languages."
    },
    {
     "q": "Why prefer parameters and return over globals?",
     "o": [
      "Functions become easier to test and reuse",
      "Globals are illegal",
      "It makes code longer",
      "Python requires it"
     ],
     "a": 0,
     "why": "A function with clear inputs and outputs can be tested alone."
    },
    {
     "q": "Why keep the try block short?",
     "o": [
      "So you only catch the error you expect",
      "Python limits it",
      "To save memory",
      "It runs faster"
     ],
     "a": 0,
     "why": "A long block can hide a different bug under the same except."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "3-1",
     "t": "Functions: parameters, return and scope",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "img": "media/lesson-python-3-1.jpg",
     "imgAlt": "A small brass machine with one slot in and one slot out, a coin going in, leather and gold tones",
     "why": "You keep copy-pasting the same 8 lines to compute a client's fee. When the fee rule changes, you have to find all 5 copies. A <b>function</b> you write yourself fixes that: write once, call anywhere. <b>Parameters</b> are the inputs a function takes. A <b>return value</b> is what it hands back.",
     "learn": [
      {
       "h": "def, parameters, return",
       "p": [
        "<code>def</code> defines a function. The names in parentheses are parameters. <code>return</code> sends a value back and ends the function. A function with no return gives back <code>None</code>."
       ],
       "ex": "def fee(amount): return amount * 0.02"
      },
      {
       "h": "print is not return",
       "p": [
        "<b>print</b> shows something to a person. <b>return</b> hands a value to the rest of your code. If you want to use the answer later, return it. This is the number-one beginner mix-up."
       ]
      },
      {
       "h": "Default and keyword arguments",
       "p": [
        "A <b>default</b> value is used when the caller leaves that argument out. You can also name arguments when you call: <code>greet(\"Ana\", greeting=\"Hi\")</code>."
       ],
       "ex": "def greet(name, greeting=\"Hello\")"
      },
      {
       "h": "Scope",
       "p": [
        "A variable made inside a function is <b>local</b>: it exists only there. A variable made outside is <b>global</b>. Pass values in through parameters and out through return instead of reaching for globals."
       ]
      },
      {
       "h": "main()",
       "p": [
        "Common shape: put your steps in <code>def main():</code> and call <code>main()</code> at the bottom. It keeps the file tidy and sets you up for testing in Unit 6."
       ]
      }
     ],
     "worked": {
      "setup": "Write fee(amount) that returns 2% of the amount.",
      "steps": [
       {
        "do": "def fee(amount):",
        "why": "amount is the parameter. It is a placeholder for whatever you pass in."
       },
       {
        "do": "    return amount * 0.02",
        "why": "Indented because it belongs to the function. return sends the answer back."
       },
       {
        "do": "print(fee(500))",
        "why": "The call hands in 500. The function returns 10.0 and print shows it."
       }
      ],
      "result": "Output: 10.0"
     },
     "turn": {
      "q": "Finish the line so the function gives back double its input: <code>def double(n):</code> then <code>    ____ n * 2</code>. Type the missing word.",
      "a": [
       "return"
      ],
      "hint": "The word that hands a value back.",
      "sol": "return sends n * 2 back to whoever called the function. print would only show it on screen."
     },
     "field": {
      "client": "Fee calculator for a client",
      "ask": "One function per business rule means a rule change is a one-line edit, and you can test the rule alone. This is the habit that separates a script from a tool."
     },
     "explain": "In your own words: what is the difference between print and return? When do you need each?",
     "quiz": [
      {
       "q": "What does return do?",
       "o": [
        "Sends a value back and ends the function",
        "Shows text on screen",
        "Starts the function",
        "Deletes the variable"
       ],
       "a": 0,
       "why": "The caller receives the value."
      },
      {
       "q": "A function with no return statement gives back…",
       "o": [
        "None",
        "0",
        "An empty string",
        "An error"
       ],
       "a": 0,
       "why": "None means \"nothing was returned.\""
      },
      {
       "q": "def f(x, y=2): ... What does f(5) use for y?",
       "o": [
        "2",
        "5",
        "None",
        "An error"
       ],
       "a": 0,
       "why": "The default fills in when you leave it out."
      },
      {
       "q": "A variable made inside a function is…",
       "o": [
        "Local to that function",
        "Global everywhere",
        "Deleted at once",
        "Read-only"
       ],
       "a": 0,
       "why": "It disappears when the function ends."
      },
      {
       "q": "Why prefer parameters and return over globals?",
       "o": [
        "Functions become easier to test and reuse",
        "Globals are illegal",
        "It makes code longer",
        "Python requires it"
       ],
       "a": 0,
       "why": "A function with clear inputs and outputs can be tested alone."
      }
     ],
     "cards": [
      [
       "Parameter",
       "A name in the def line that receives a value."
      ],
      [
       "Return value",
       "What a function hands back to the caller."
      ],
      [
       "Scope",
       "Where a name can be used. Local means inside one function."
      ]
     ],
     "best": {
      "t": "CS50P · Week 0: Functions, Variables",
      "u": "https://cs50.harvard.edu/python/weeks/0/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 0 builds functions with def, parameters and return. Week 4 revisits them as libraries.",
      "yt": {
       "id": "JP7ITIXGpHk",
       "start": 5174,
       "end": 6311,
       "t": "CS50P - Lecture 0 - Functions, Variables",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 11, 12 and 14",
      "u": "python-output.html#level-11",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 11, 12 and 14.",
       "For each function, say its inputs and output out loud first."
      ],
      "check": "You pass the three levels."
     },
     "refresh": "py.functions"
    },
    {
     "id": "3-2",
     "t": "Exceptions: try, except, else, raise",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-3-2.jpg",
     "imgAlt": "A small brass safety net stretched under a miniature tightrope between two bookends, a tiny wooden acrobat figure",
     "why": "A client uploads a file with one bad row out of 10,000, and your whole job crashes. An <b>exception</b> is an error that happens while the program runs. <b>Exception handling</b> lets your code catch it, deal with it, and keep going.",
     "learn": [
      {
       "h": "try and except",
       "p": [
        "Put risky code under <code>try</code>. If it fails with the error you named, Python jumps to <code>except</code> instead of crashing."
       ],
       "ex": "try: n = int(text)   except ValueError: print(\"Not a number\")"
      },
      {
       "h": "Catch specific errors",
       "p": [
        "Name the error: ValueError (wrong value), ZeroDivisionError, FileNotFoundError, KeyError. Do not use a bare <code>except:</code>. It hides real bugs."
       ]
      },
      {
       "h": "else and finally",
       "p": [
        "<code>else</code> runs only if nothing went wrong. <code>finally</code> runs no matter what, which is good for cleanup. Keep the try block as short as you can."
       ]
      },
      {
       "h": "raise",
       "p": [
        "You can raise your own errors to stop bad data early, with a message that says what went wrong."
       ],
       "ex": "raise ValueError(\"Amount must be positive\")"
      },
      {
       "h": "Validation loop, finished",
       "p": [
        "Combine Lesson 2-2 with this lesson: <code>while True:</code>, <code>try:</code> to convert, <code>except ValueError:</code> to ask again, <code>break</code> when good."
       ]
      }
     ],
     "worked": {
      "setup": "Ask for a whole number and never crash.",
      "steps": [
       {
        "do": "while True:",
        "why": "Keep asking until it works."
       },
       {
        "do": "try: n = int(input(\"Number: \"))",
        "why": "int fails with ValueError on text like \"abc\"."
       },
       {
        "do": "except ValueError: print(\"Digits only\"); else: break",
        "why": "On failure show a message and loop again. On success break out."
       }
      ],
      "result": "Typing abc gets a message, and typing 7 moves on."
     },
     "turn": {
      "q": "Which error does <code>int(\"abc\")</code> raise? Type the error name.",
      "a": [
       "valueerror"
      ],
      "hint": "The text is the wrong value for a number.",
      "sol": "ValueError: int() got text that cannot be turned into a number."
     },
     "field": {
      "client": "Messy client file",
      "ask": "Real client data always has surprises. Catching the specific error, logging the bad row, and moving on is how a pipeline survives a bad Friday upload."
     },
     "explain": "In your own words: why is a bare except: a bad idea?",
     "quiz": [
      {
       "q": "What does except ValueError: catch?",
       "o": [
        "A ValueError raised in the try block",
        "Every error",
        "Only syntax errors",
        "Nothing"
       ],
       "a": 0,
       "why": "Naming the error keeps real bugs visible."
      },
      {
       "q": "When does an else block after try run?",
       "o": [
        "Only when the try block had no error",
        "Always",
        "Only on error",
        "Never"
       ],
       "a": 0,
       "why": "else means \"it worked.\""
      },
      {
       "q": "What does finally do?",
       "o": [
        "Runs whether or not there was an error",
        "Runs only on error",
        "Ends the program",
        "Skips the try"
       ],
       "a": 0,
       "why": "Good for cleanup like closing a file."
      },
      {
       "q": "Which line raises your own error?",
       "o": [
        "raise ValueError(\"bad\")",
        "try ValueError(\"bad\")",
        "catch ValueError(\"bad\")",
        "throw ValueError(\"bad\")"
       ],
       "a": 0,
       "why": "Python uses raise. try/catch/throw are other languages."
      },
      {
       "q": "Why keep the try block short?",
       "o": [
        "So you only catch the error you expect",
        "Python limits it",
        "To save memory",
        "It runs faster"
       ],
       "a": 0,
       "why": "A long block can hide a different bug under the same except."
      }
     ],
     "cards": [
      [
       "Exception",
       "An error raised while the program runs."
      ],
      [
       "try/except",
       "Run risky code; if it fails, run the except block instead of crashing."
      ],
      [
       "raise",
       "Create an error yourself."
      ]
     ],
     "best": {
      "t": "CS50P · Week 3: Exceptions",
      "u": "https://cs50.harvard.edu/python/weeks/3/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 3 covers try, except, else, pass and raise with a validation loop.",
      "yt": {
       "id": "LW7g1169v7w",
       "start": 52,
       "end": 2632,
       "t": "CS50P - Lecture 3 - Exceptions",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 34",
      "u": "python-output.html#level-34",
      "mins": 10,
      "steps": [
       "Open Level 34.",
       "Find the line that could raise an error.",
       "Add a try/except for that one error type."
      ],
      "check": "The program survives bad input and tells the user what to fix."
     },
     "refresh": "py.exceptions"
    }
   ]
  },
  {
   "id": "data",
   "title": "Lists, dictionaries and libraries",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "CS50P Weeks 2, 4 and 9: lists, tuples, dicts, sets, comprehensions, records as a list of dicts, and importing standard and third-party libraries.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "CS50P Weeks 2, 4 and 9: lists, tuples, dicts, sets, comprehensions, records as a list of dicts, and importing standard and third-party libraries."
     ]
    }
   ],
   "terms": [
    [
     "List",
     "An ordered, changeable group in [ ]."
    ],
    [
     "Index",
     "An item's position. Starts at 0."
    ],
    [
     "Tuple",
     "An ordered group in ( ) that cannot be changed."
    ],
    [
     "Slice",
     "A piece of a list: a[start:stop]."
    ],
    [
     "Dict",
     "Key: value pairs. Look up by key."
    ],
    [
     "Key",
     "The label you use to look up a value."
    ],
    [
     "Set",
     "A group of unique items with no order."
    ],
    [
     "KeyError",
     "The error for a key that is not in the dict."
    ],
    [
     "Record",
     "One row of data, usually a dict."
    ],
    [
     "Comprehension",
     "A one-line way to build a list from a group."
    ],
    [
     "lambda",
     "A tiny nameless function, handy for sort keys."
    ],
    [
     "Module",
     "A .py file of reusable code."
    ]
   ],
   "fde": "Client data is a list of dicts. Filtering and summarizing it is the most common thing you will be asked to do.",
   "res": [
    {
     "t": "CS50P · Week 2: Loops",
     "u": "https://cs50.harvard.edu/python/weeks/2/",
     "s": "Week 2 covers lists, len, and looping over lists. Slices appear again in Week 4 with sys.argv.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 9: Et Cetera",
     "u": "https://cs50.harvard.edu/python/weeks/9/",
     "s": "Week 9 covers list comprehensions, filter, dictionary comprehensions and enumerate.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 4: Libraries",
     "u": "https://cs50.harvard.edu/python/weeks/4/",
     "s": "Week 4 covers random, statistics, sys.argv, packages, APIs and writing your own libraries.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What is [5, 6, 7][0]?",
     "o": [
      "5",
      "6",
      "7",
      "0"
     ],
     "a": 0,
     "why": "Indexes start at 0."
    },
    {
     "q": "How do you read the value for key \"name\" in dict d?",
     "o": [
      "d[\"name\"]",
      "d[0]",
      "d.name",
      "d(name)"
     ],
     "a": 0,
     "why": "Dicts are read by key in square brackets."
    },
    {
     "q": "What shape is most client data after you read it?",
     "o": [
      "A list of dicts",
      "One huge string",
      "A single int",
      "A tuple of sets"
     ],
     "a": 0,
     "why": "One dict per row, all in a list."
    },
    {
     "q": "What does pip install do?",
     "o": [
      "Downloads a package from PyPI",
      "Deletes a package",
      "Updates Windows",
      "Runs a test"
     ],
     "a": 0,
     "why": "pip is Python's package installer."
    },
    {
     "q": "What does [1, 2, 3, 4][1:3] give?",
     "o": [
      "[2, 3]",
      "[1, 2, 3]",
      "[2, 3, 4]",
      "[1, 2]"
     ],
     "a": 0,
     "why": "Start is included, stop is not: positions 1 and 2."
    },
    {
     "q": "What does d[\"missing\"] raise if the key does not exist?",
     "o": [
      "KeyError",
      "ValueError",
      "IndexError",
      "Nothing, it gives None"
     ],
     "a": 0,
     "why": "Use d.get(\"missing\") to avoid the error."
    },
    {
     "q": "What is [n for n in range(3)]?",
     "o": [
      "[0, 1, 2]",
      "[1, 2, 3]",
      "[0, 1, 2, 3]",
      "[3]"
     ],
     "a": 0,
     "why": "range(3) gives 0, 1, 2."
    },
    {
     "q": "Which module gives you mean and median?",
     "o": [
      "statistics",
      "random",
      "sys",
      "json"
     ],
     "a": 0,
     "why": "statistics has mean, median and stdev."
    },
    {
     "q": "Which can you NOT change after creating it?",
     "o": [
      "A tuple",
      "A list",
      "A variable",
      "A string method"
     ],
     "a": 0,
     "why": "Tuples are immutable (fixed)."
    },
    {
     "q": "What is len({1, 2, 2, 3})?",
     "o": [
      "3",
      "4",
      "2",
      "1"
     ],
     "a": 0,
     "why": "Duplicates vanish from a set."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "4-1",
     "t": "Lists, tuples and slicing",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 30,
     "img": "media/lesson-python-4-1.jpg",
     "imgAlt": "A leather filing box with numbered brass tabs and index cards on a walnut desk",
     "why": "Your client has 50 customer names. You do not want 50 variables. A <b>list</b> holds many values in order, inside square brackets. A <b>tuple</b> is a list that cannot be changed after you make it. Most data work is \"do something to each thing in a list.\"",
     "learn": [
      {
       "h": "Make and read a list",
       "p": [
        "Each item has an <b>index</b>, its position, starting at <b>0</b>. <code>names[-1]</code> is the last item. <code>len(names)</code> is how many."
       ],
       "ex": "names = [\"Ana\", \"Ben\", \"Cy\"]; names[0] is \"Ana\"."
      },
      {
       "h": "Change a list",
       "p": [
        "Lists are <b>mutable</b>, meaning changeable: <code>append</code> adds to the end, <code>insert(i, x)</code> adds at a spot, <code>remove(x)</code> and <code>pop()</code> take items out, <code>sort()</code> orders them."
       ],
       "ex": "names.append(\"Di\")"
      },
      {
       "h": "Slicing",
       "p": [
        "A slice takes a piece: <code>list[start:stop]</code>, stop not included. <code>list[:3]</code> is the first three. <code>list[::-1]</code> is reversed."
       ],
       "ex": "names[0:2] gives [\"Ana\", \"Ben\"]."
      },
      {
       "h": "Tuples",
       "p": [
        "A tuple uses parentheses and cannot be changed. Use it for things that belong together and should stay fixed, like a coordinate or a (name, date) pair."
       ],
       "ex": "point = (3, 4)"
      },
      {
       "h": "Copy with care",
       "p": [
        "<code>b = a</code> does <b>not</b> make a copy. Both names point at the same list. Use <code>a.copy()</code> or <code>a[:]</code> for a real copy."
       ]
      }
     ],
     "worked": {
      "setup": "Get the top 3 trades from a sorted list.",
      "steps": [
       {
        "do": "trades = [50, 20, 90, 10]",
        "why": "A list of profits."
       },
       {
        "do": "trades.sort(reverse=True)",
        "why": "Biggest first. sort changes the list in place."
       },
       {
        "do": "top = trades[:3]",
        "why": "Slice the first three: [90, 50, 20]."
       }
      ],
      "result": "top is [90, 50, 20]."
     },
     "turn": {
      "q": "Given <code>x = [10, 20, 30, 40]</code>, what is <code>x[-1]</code>? Type the number.",
      "a": [
       "40"
      ],
      "hint": "Negative indexes count from the end.",
      "sol": "-1 is the last item, which is 40."
     },
     "field": {
      "client": "Customer list from a client",
      "ask": "Lists and slices are how you take \"the first 100 rows\" or \"the last 7 days.\" Knowing that b = a shares one list will save you from a nasty data bug."
     },
     "explain": "In your own words: why does b = a not copy a list, and how do you really copy one?",
     "quiz": [
      {
       "q": "What is [5, 6, 7][0]?",
       "o": [
        "5",
        "6",
        "7",
        "0"
       ],
       "a": 0,
       "why": "Indexes start at 0."
      },
      {
       "q": "What does [1, 2, 3, 4][1:3] give?",
       "o": [
        "[2, 3]",
        "[1, 2, 3]",
        "[2, 3, 4]",
        "[1, 2]"
       ],
       "a": 0,
       "why": "Start is included, stop is not: positions 1 and 2."
      },
      {
       "q": "Which can you NOT change after creating it?",
       "o": [
        "A tuple",
        "A list",
        "A variable",
        "A string method"
       ],
       "a": 0,
       "why": "Tuples are immutable (fixed)."
      },
      {
       "q": "a = [1, 2]; b = a; b.append(3). What is a?",
       "o": [
        "[1, 2, 3]",
        "[1, 2]",
        "[3]",
        "Error"
       ],
       "a": 0,
       "why": "a and b are the same list."
      },
      {
       "q": "What does len([\"x\", \"y\", \"z\"]) return?",
       "o": [
        "3",
        "2",
        "\"3\"",
        "0"
       ],
       "a": 0,
       "why": "The count of items."
      }
     ],
     "cards": [
      [
       "List",
       "An ordered, changeable group in [ ]."
      ],
      [
       "Index",
       "An item's position. Starts at 0."
      ],
      [
       "Tuple",
       "An ordered group in ( ) that cannot be changed."
      ],
      [
       "Slice",
       "A piece of a list: a[start:stop]."
      ]
     ],
     "best": {
      "t": "CS50P · Week 2: Loops",
      "u": "https://cs50.harvard.edu/python/weeks/2/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 2 covers lists, len, and looping over lists. Slices appear again in Week 4 with sys.argv.",
      "yt": {
       "id": "-7xg8pGcP6w",
       "start": 2099,
       "end": 2747,
       "t": "CS50P - Lecture 2 - Loops",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 15 to 21, then 25",
      "u": "python-output.html#level-15",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 15 to 21 and Level 25.",
       "Write the list after each line on paper."
      ],
      "check": "You pass these levels with no misses."
     },
     "refresh": "py.lists"
    },
    {
     "id": "4-2",
     "t": "Dictionaries and sets",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 30,
     "img": "media/lesson-python-4-2.jpg",
     "imgAlt": "An antique card catalog drawer open to labeled index cards under a brass lamp",
     "why": "A customer is not a position in a list. A customer has a name, an email and a balance. A <b>dictionary</b> (dict) stores <b>key: value</b> pairs, so you look things up by name. A <b>set</b> holds unique items only. Together they model most real business data.",
     "learn": [
      {
       "h": "Dictionaries",
       "p": [
        "Read with <code>client[\"name\"]</code>. Add or change with <code>client[\"balance\"] = 150</code>. Safe read with <code>client.get(\"email\", \"none\")</code>, which returns a default instead of an error. A missing key with [] raises <b>KeyError</b>."
       ],
       "ex": "client = {\"name\": \"Ana\", \"balance\": 120}"
      },
      {
       "h": "Loop over a dict",
       "p": [
        "<code>.keys()</code>, <code>.values()</code> and <code>.items()</code> give the keys, values, or both. Use <code>.items()</code> to get both in one loop."
       ],
       "ex": "for k, v in client.items():"
      },
      {
       "h": "Sets",
       "p": [
        "A set drops duplicates and has no order. Great for \"unique emails.\" Set math: <code>a | b</code> union, <code>a & b</code> intersection, <code>a - b</code> difference."
       ],
       "ex": "seen = {\"a\", \"b\", \"a\"} becomes {\"a\", \"b\"}"
      },
      {
       "h": "Which one?",
       "p": [
        "Need order and repeats: <b>list</b>. Fixed group: <b>tuple</b>. Look up by name: <b>dict</b>. Need unique values or overlap: <b>set</b>."
       ]
      }
     ],
     "worked": {
      "setup": "Count how many times each word appears.",
      "steps": [
       {
        "do": "counts = {}",
        "why": "Start with an empty dict."
       },
       {
        "do": "for w in words: counts[w] = counts.get(w, 0) + 1",
        "why": "get returns 0 for a word not seen yet, then add 1."
       }
      ],
      "result": "For [\"a\", \"b\", \"a\"], counts is {\"a\": 2, \"b\": 1}."
     },
     "turn": {
      "q": "Given <code>d = {\"x\": 5, \"y\": 9}</code>, what is <code>d[\"y\"]</code>? Type the number.",
      "a": [
       "9"
      ],
      "hint": "Look up the key y.",
      "sol": "A dict returns the value stored under that key: 9."
     },
     "field": {
      "client": "Customer record",
      "ask": "Customer records, API responses and settings are all dicts. Counting with dict.get is also the core of every \"top 5 by count\" report."
     },
     "explain": "In your own words: when would you pick a dict over a list for client data?",
     "quiz": [
      {
       "q": "How do you read the value for key \"name\" in dict d?",
       "o": [
        "d[\"name\"]",
        "d[0]",
        "d.name",
        "d(name)"
       ],
       "a": 0,
       "why": "Dicts are read by key in square brackets."
      },
      {
       "q": "What does d[\"missing\"] raise if the key does not exist?",
       "o": [
        "KeyError",
        "ValueError",
        "IndexError",
        "Nothing, it gives None"
       ],
       "a": 0,
       "why": "Use d.get(\"missing\") to avoid the error."
      },
      {
       "q": "What is len({1, 2, 2, 3})?",
       "o": [
        "3",
        "4",
        "2",
        "1"
       ],
       "a": 0,
       "why": "Duplicates vanish from a set."
      },
      {
       "q": "What does {1, 2} | {2, 3} give?",
       "o": [
        "{1, 2, 3}",
        "{2}",
        "{1, 3}",
        "{1, 2, 2, 3}"
       ],
       "a": 0,
       "why": "| is union: everything, once."
      },
      {
       "q": "Which type is best for unique customer emails?",
       "o": [
        "set",
        "list",
        "tuple",
        "str"
       ],
       "a": 0,
       "why": "A set removes duplicates for you."
      }
     ],
     "cards": [
      [
       "Dict",
       "Key: value pairs. Look up by key."
      ],
      [
       "Key",
       "The label you use to look up a value."
      ],
      [
       "Set",
       "A group of unique items with no order."
      ],
      [
       "KeyError",
       "The error for a key that is not in the dict."
      ]
     ],
     "best": {
      "t": "CS50P · Week 2: Loops",
      "u": "https://cs50.harvard.edu/python/weeks/2/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 2 introduces dictionaries. Week 9 (Et Cetera) covers sets.",
      "yt": {
       "id": "-7xg8pGcP6w",
       "start": 2747,
       "end": 3902,
       "t": "CS50P - Lecture 2 - Loops",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 26 to 31",
      "u": "python-output.html#level-26",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 26 to 31.",
       "Retry each miss from scratch."
      ],
      "check": "You pass Levels 26 to 31."
     },
     "refresh": "py.dicts"
    },
    {
     "id": "4-3",
     "t": "Records and comprehensions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 30,
     "img": "media/lesson-python-4-3.jpg",
     "imgAlt": "A long wooden drawer of uniform index cards, neatly stacked, in a library at night",
     "why": "Almost every data file you get from a client is a <b>list of dicts</b>: one dict per row, like one per customer. A <b>comprehension</b> is a one-line way to build a new list from an old one. Together they are how you filter and reshape data without writing a five-line loop.",
     "learn": [
      {
       "h": "List of dicts",
       "p": [
        "Each row is a dict, and the list holds all the rows. <code>rows[0][\"name\"]</code> is \"Ana\". This is the shape CSV rows and JSON from APIs take after you read them."
       ],
       "ex": "rows = [{\"name\": \"Ana\", \"amt\": 50}, {\"name\": \"Ben\", \"amt\": 20}]"
      },
      {
       "h": "List comprehension",
       "p": [
        "Read it as: \"give me r[amt] for each r in rows.\" Result: [50, 20]."
       ],
       "ex": "[r[\"amt\"] for r in rows]"
      },
      {
       "h": "Filter with if",
       "p": [
        "Add an <code>if</code> at the end to keep only some. Result: [\"Ana\"]."
       ],
       "ex": "[r[\"name\"] for r in rows if r[\"amt\"] > 30]"
      },
      {
       "h": "Aggregate",
       "p": [
        "<code>sum</code>, <code>max</code> and <code>min</code> work on a comprehension. <code>sorted(rows, key=lambda r: r[\"amt\"])</code> sorts the rows by amount."
       ],
       "ex": "sum(r[\"amt\"] for r in rows)"
      },
      {
       "h": "When not to",
       "p": [
        "If a comprehension needs two lines to read, write a normal loop. Clear beats clever."
       ]
      }
     ],
     "worked": {
      "setup": "From rows, get the names of customers who owe over $30.",
      "steps": [
       {
        "do": "rows = [{\"name\": \"Ana\", \"amt\": 50}, {\"name\": \"Ben\", \"amt\": 20}]",
        "why": "The data."
       },
       {
        "do": "late = [r[\"name\"] for r in rows if r[\"amt\"] > 30]",
        "why": "Loop, filter, and pick the name in one line."
       }
      ],
      "result": "late is [\"Ana\"]."
     },
     "turn": {
      "q": "What does <code>[n * 2 for n in [1, 2, 3]]</code> evaluate to? Type the list.",
      "a": [
       "[2,4,6]",
       "[2, 4, 6]"
      ],
      "hint": "Double each number in the group.",
      "sol": "Each n is doubled in turn, so the result is [2, 4, 6]."
     },
     "field": {
      "client": "Client sales export",
      "ask": "\"Which customers spent over $500 last month?\" is one comprehension on a list of dicts. This is the most common data question you will answer for a client."
     },
     "explain": "In your own words: how would you read [x for x in data if x > 10] out loud?",
     "quiz": [
      {
       "q": "What shape is most client data after you read it?",
       "o": [
        "A list of dicts",
        "One huge string",
        "A single int",
        "A tuple of sets"
       ],
       "a": 0,
       "why": "One dict per row, all in a list."
      },
      {
       "q": "What is [n for n in range(3)]?",
       "o": [
        "[0, 1, 2]",
        "[1, 2, 3]",
        "[0, 1, 2, 3]",
        "[3]"
       ],
       "a": 0,
       "why": "range(3) gives 0, 1, 2."
      },
      {
       "q": "What does [x for x in [1, 5, 9] if x > 4] give?",
       "o": [
        "[5, 9]",
        "[1]",
        "[1, 5, 9]",
        "[9]"
       ],
       "a": 0,
       "why": "The if keeps only items over 4."
      },
      {
       "q": "Given rows with amt keys, which gives the total?",
       "o": [
        "sum(r[\"amt\"] for r in rows)",
        "rows.sum(\"amt\")",
        "total(rows)",
        "sum(rows)"
       ],
       "a": 0,
       "why": "sum adds the numbers a comprehension produces."
      },
      {
       "q": "When should you use a normal loop instead of a comprehension?",
       "o": [
        "When it would be hard to read in one line",
        "Never",
        "Always",
        "When the list is small"
       ],
       "a": 0,
       "why": "Readable code wins."
      }
     ],
     "cards": [
      [
       "Record",
       "One row of data, usually a dict."
      ],
      [
       "Comprehension",
       "A one-line way to build a list from a group."
      ],
      [
       "lambda",
       "A tiny nameless function, handy for sort keys."
      ]
     ],
     "best": {
      "t": "CS50P · Week 9: Et Cetera",
      "u": "https://cs50.harvard.edu/python/weeks/9/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 9 covers list comprehensions, filter, dictionary comprehensions and enumerate.",
      "yt": {
       "id": "6pgodt1mezg",
       "start": 6397,
       "end": 7520,
       "t": "CS50P - Lecture 9 - Et Cetera",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Levels 22 to 24",
      "u": "python-output.html#level-22",
      "mins": 10,
      "steps": [
       "Open the drill lab.",
       "Do Levels 22 to 24.",
       "Rewrite one loop as a comprehension on paper."
      ],
      "check": "You pass the three levels."
     },
     "refresh": "py.comprehensions"
    },
    {
     "id": "4-4",
     "t": "Libraries, modules and writing your own",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 30,
     "img": "media/lesson-python-4-4.jpg",
     "imgAlt": "A wall of leather-bound reference volumes with gold spines in a night library",
     "why": "Nobody writes a random-number generator or a statistics engine from scratch. Python ships with a <b>standard library</b> of ready tools, and <b>pip</b> installs thousands more. A <b>module</b> is a file of Python code you can <code>import</code>. A <b>package</b> is a folder of modules.",
     "learn": [
      {
       "h": "import",
       "p": [
        "<code>import random</code> lets you use <code>random.choice</code>, <code>random.randint</code>, <code>random.shuffle</code>. Or <code>from random import choice</code> to use the name directly."
       ],
       "ex": "import random; random.choice([\"a\", \"b\"])"
      },
      {
       "h": "Handy standard modules",
       "p": [
        "<code>math</code> (sqrt, floor), <code>random</code>, <code>statistics</code> (mean, median, stdev), <code>sys</code> (sys.argv holds command-line words), <code>json</code>, <code>csv</code>, <code>re</code>, <code>pathlib</code>. Search the official docs when you need one."
       ]
      },
      {
       "h": "pip and packages",
       "p": [
        "<code>pip install requests</code> downloads a third-party package from PyPI, the public package index. Always install into a virtual environment (Lesson 6-5)."
       ]
      },
      {
       "h": "Write your own module",
       "p": [
        "Any .py file is a module. Put your functions in <code>gradebook.py</code> and in another file write <code>from gradebook import average</code>."
       ]
      },
      {
       "h": "The __name__ trick",
       "p": [
        "Wrap your main call as <code>if __name__ == \"__main__\":</code>. The code under it runs when you run the file directly, but not when another file imports it."
       ]
      },
      {
       "h": "Data libraries (preview)",
       "p": [
        "Data work leans on libraries like <b>pandas</b> (tables, called data frames) and <b>matplotlib</b> (graphs). They are third-party, so install them with pip. Spring and Summer classes use them."
       ]
      }
     ],
     "worked": {
      "setup": "Find the average and median of some scores with the standard library.",
      "steps": [
       {
        "do": "import statistics",
        "why": "Load the module."
       },
       {
        "do": "scores = [70, 85, 90, 100]",
        "why": "The data."
       },
       {
        "do": "print(statistics.mean(scores), statistics.median(scores))",
        "why": "mean is 86.25 and median is 87.5."
       }
      ],
      "result": "No hand-written math."
     },
     "turn": {
      "q": "Which statement lets you use <code>sqrt</code> from the math module directly by name? Type the full line.",
      "a": [
       "from math import sqrt"
      ],
      "hint": "Start with from, then the module.",
      "sol": "from math import sqrt copies the name sqrt into your file, so you can call sqrt(9) directly."
     },
     "field": {
      "client": "Reusable client tooling",
      "ask": "Your own modules turn one-off scripts into a toolkit you reuse across clients. Install only well-known packages and check them first. A random package can be a security risk."
     },
     "explain": "In your own words: what does if __name__ == \"__main__\": protect you from?",
     "quiz": [
      {
       "q": "What does pip install do?",
       "o": [
        "Downloads a package from PyPI",
        "Deletes a package",
        "Updates Windows",
        "Runs a test"
       ],
       "a": 0,
       "why": "pip is Python's package installer."
      },
      {
       "q": "Which module gives you mean and median?",
       "o": [
        "statistics",
        "random",
        "sys",
        "json"
       ],
       "a": 0,
       "why": "statistics has mean, median and stdev."
      },
      {
       "q": "What is a module?",
       "o": [
        "A .py file you can import",
        "A type of error",
        "A Python version",
        "A comment"
       ],
       "a": 0,
       "why": "Any Python file can be imported."
      },
      {
       "q": "What does if __name__ == \"__main__\": do?",
       "o": [
        "Runs code only when the file is run directly",
        "Imports a module",
        "Ends the program",
        "Marks a comment"
       ],
       "a": 0,
       "why": "It keeps import from triggering your main code."
      },
      {
       "q": "sys.argv holds…",
       "o": [
        "The words typed after the script name on the command line",
        "The Python version",
        "The current time",
        "A random number"
       ],
       "a": 0,
       "why": "It lets a script take options when you run it."
      }
     ],
     "cards": [
      [
       "Module",
       "A .py file of reusable code."
      ],
      [
       "Package",
       "A folder of modules."
      ],
      [
       "pip",
       "The tool that installs packages from PyPI."
      ],
      [
       "Standard library",
       "Modules that come with Python."
      ]
     ],
     "best": {
      "t": "CS50P · Week 4: Libraries",
      "u": "https://cs50.harvard.edu/python/weeks/4/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 4 covers random, statistics, sys.argv, packages, APIs and writing your own libraries.",
      "yt": {
       "id": "MztLZWibctI",
       "start": 54,
       "end": 2681,
       "t": "CS50P - Lecture 4 - Libraries",
       "by": "CS50"
      }
     },
     "refresh": "py.modules"
    }
   ]
  },
  {
   "id": "files",
   "title": "Files, CSV, JSON and patterns",
   "lanes": [
    "S",
    "A",
    "I"
   ],
   "sum": "CS50P Weeks 6 and 7 plus the data formats every API uses: text files, CSV, JSON and regular expressions.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "CS50P Weeks 6 and 7 plus the data formats every API uses: text files, CSV, JSON and regular expressions."
     ]
    }
   ],
   "terms": [
    [
     "File mode",
     "r read, w write (erases), a append."
    ],
    [
     "with",
     "A block that cleans up (closes the file) for you."
    ],
    [
     "Path",
     "The address of a file on a computer."
    ],
    [
     "CSV",
     "Plain text rows with commas between columns."
    ],
    [
     "DictReader",
     "Reads CSV rows as dicts using the header."
    ],
    [
     "Header",
     "The first line that names the columns."
    ],
    [
     "JSON",
     "Text format for dicts, lists, strings, numbers, true, false and null."
    ],
    [
     "Parse",
     "Turn text into data you can use."
    ],
    [
     "loads / dumps",
     "JSON string to Python / Python to JSON string."
    ],
    [
     "Regex",
     "A pattern language for searching text."
    ],
    [
     "Group",
     "A captured piece of a match, made with ( )."
    ],
    [
     "Raw string",
     "A string written as r\"...\" so backslashes are kept."
    ]
   ],
   "fde": "Files are how a program remembers. CSV and JSON are how clients and APIs give you data.",
   "res": [
    {
     "t": "CS50P · Week 6: File I/O",
     "u": "https://cs50.harvard.edu/python/weeks/6/",
     "s": "Week 6 covers open, with, write, append and reading files line by line.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 4: Libraries",
     "u": "https://cs50.harvard.edu/python/weeks/4/",
     "s": "Week 4 covers using APIs and reading their JSON with the json module. For the full reference, see the json page in the Python docs.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 7: Regular Expressions",
     "u": "https://cs50.harvard.edu/python/weeks/7/",
     "s": "Week 7 covers re.search, patterns, groups and validating text.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which mode erases an existing file when you open it?",
     "o": [
      "\"w\"",
      "\"r\"",
      "\"a\"",
      "\"x\""
     ],
     "a": 0,
     "why": "Write mode starts a fresh, empty file."
    },
    {
     "q": "CSV stands for…",
     "o": [
      "Comma-separated values",
      "Computer system version",
      "Central storage volume",
      "Copy sheet view"
     ],
     "a": 0,
     "why": "Plain text with commas between columns."
    },
    {
     "q": "What does json.dumps do?",
     "o": [
      "Turns Python data into a JSON string",
      "Reads a file",
      "Deletes JSON",
      "Prints a dict"
     ],
     "a": 0,
     "why": "dumps = dump to string."
    },
    {
     "q": "What does re.search return when nothing matches?",
     "o": [
      "None",
      "An empty string",
      "False",
      "An error"
     ],
     "a": 0,
     "why": "Always check before using the match."
    },
    {
     "q": "Why use \"with open(...)\"?",
     "o": [
      "The file closes automatically",
      "It runs faster",
      "It encrypts the file",
      "Python requires it"
     ],
     "a": 0,
     "why": "It closes even if an error happens."
    },
    {
     "q": "What type are values read from a CSV cell?",
     "o": [
      "str",
      "int",
      "float",
      "bool"
     ],
     "a": 0,
     "why": "You cast them yourself."
    },
    {
     "q": "In JSON, the missing-value word is…",
     "o": [
      "null",
      "None",
      "nil",
      "void"
     ],
     "a": 0,
     "why": "Python has None. JSON has null."
    },
    {
     "q": "In regex, \\d matches…",
     "o": [
      "One digit",
      "One letter",
      "A space",
      "Any character"
     ],
     "a": 0,
     "why": "\\d is digit, \\w is word character, \\s is space."
    },
    {
     "q": "f.write(\"hi\") then f.write(\"yo\") (same file) produces…",
     "o": [
      "hiyo on one line",
      "hi and yo on two lines",
      "Only yo",
      "An error"
     ],
     "a": 0,
     "why": "write does not add newlines."
    },
    {
     "q": "DictReader uses what as the dict keys?",
     "o": [
      "The first line (header)",
      "Row numbers",
      "The file name",
      "Random names"
     ],
     "a": 0,
     "why": "The header names the columns."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "5-1",
     "t": "Reading and writing text files",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 25,
     "img": "media/lesson-python-5-1.jpg",
     "imgAlt": "An open ledger book and a brass inkwell on a leather desk, warm lamp light",
     "why": "Your script computed the weekly report, and then the window closed and the answer was gone. Files are how a program remembers. A <b>file</b> is data saved on disk. A <b>sequential file</b> is read from the top, one line after another.",
     "learn": [
      {
       "h": "open with with",
       "p": [
        "The <code>with</code> block closes the file for you, even if there is an error. Modes: <code>\"r\"</code> read (the default), <code>\"w\"</code> write (erases the old file!), <code>\"a\"</code> append (adds to the end)."
       ],
       "ex": "with open(\"log.txt\", \"w\") as f:"
      },
      {
       "h": "Write",
       "p": [
        "<code>write</code> puts text in. It does not add a new line for you, so end each line with <code>\\n</code>."
       ],
       "ex": "f.write(\"done\\n\")"
      },
      {
       "h": "Read",
       "p": [
        "Loop over the file to get one line at a time. Each line ends with a newline, so <code>strip()</code> it. <code>f.read()</code> gives the whole file as one string."
       ],
       "ex": "for line in f: print(line.strip())"
      },
      {
       "h": "Missing files",
       "p": [
        "Reading a file that is not there raises <b>FileNotFoundError</b>. Catch it with try/except (Lesson 3-2) and tell the user where the file should be."
       ]
      },
      {
       "h": "Paths",
       "p": [
        "A <b>path</b> says where a file lives. The <code>pathlib</code> module builds paths that work on both your Mac and a client's Windows machine."
       ]
      }
     ],
     "worked": {
      "setup": "Save three trade results to a file, then read them back.",
      "steps": [
       {
        "do": "with open(\"trades.txt\", \"w\") as f:",
        "why": "Open for writing. The block closes the file for you."
       },
       {
        "do": "    for t in [50, -20, 30]: f.write(f\"{t}\\n\")",
        "why": "One number per line."
       },
       {
        "do": "with open(\"trades.txt\") as f: print([line.strip() for line in f])",
        "why": "Read it back and strip the newlines."
       }
      ],
      "result": "Prints the three values as text: ['50', '-20', '30']. They come back as text, so cast with int() before math."
     },
     "turn": {
      "q": "Which open mode ADDS to the end of a file without erasing it? Type the one letter.",
      "a": [
       "a"
      ],
      "hint": "It stands for append.",
      "sol": "Mode \"a\" appends. \"w\" would erase the file first. \"r\" only reads."
     },
     "field": {
      "client": "Daily log for a client tool",
      "ask": "A tool that writes a log file lets you answer \"what happened at 2 AM?\" the next morning. Appending, not overwriting, is what makes a log trustworthy."
     },
     "explain": "In your own words: why is \"w\" mode risky, and when would you use \"a\" instead?",
     "quiz": [
      {
       "q": "Which mode erases an existing file when you open it?",
       "o": [
        "\"w\"",
        "\"r\"",
        "\"a\"",
        "\"x\""
       ],
       "a": 0,
       "why": "Write mode starts a fresh, empty file."
      },
      {
       "q": "Why use \"with open(...)\"?",
       "o": [
        "The file closes automatically",
        "It runs faster",
        "It encrypts the file",
        "Python requires it"
       ],
       "a": 0,
       "why": "It closes even if an error happens."
      },
      {
       "q": "f.write(\"hi\") then f.write(\"yo\") (same file) produces…",
       "o": [
        "hiyo on one line",
        "hi and yo on two lines",
        "Only yo",
        "An error"
       ],
       "a": 0,
       "why": "write does not add newlines."
      },
      {
       "q": "Reading a missing file raises…",
       "o": [
        "FileNotFoundError",
        "KeyError",
        "ValueError",
        "Nothing"
       ],
       "a": 0,
       "why": "Catch it with try/except."
      },
      {
       "q": "Lines read from a file come back as…",
       "o": [
        "Text (strings)",
        "Numbers",
        "Booleans",
        "Lists of numbers"
       ],
       "a": 0,
       "why": "Cast to int or float before doing math."
      }
     ],
     "cards": [
      [
       "File mode",
       "r read, w write (erases), a append."
      ],
      [
       "with",
       "A block that cleans up (closes the file) for you."
      ],
      [
       "Path",
       "The address of a file on a computer."
      ]
     ],
     "best": {
      "t": "CS50P · Week 6: File I/O",
      "u": "https://cs50.harvard.edu/python/weeks/6/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 6 covers open, with, write, append and reading files line by line.",
      "yt": {
       "id": "KD-Yoel6EVQ",
       "start": 354,
       "end": 1771,
       "t": "CS50P - Lecture 6 - File I/O",
       "by": "CS50"
      }
     },
     "refresh": "py.files"
    },
    {
     "id": "5-2",
     "t": "CSV files",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-python-5-2.jpg",
     "imgAlt": "Stacked sheets of ruled paper with faint pencil marks under a brass lamp on a dark desk",
     "why": "Clients send data as spreadsheets exported to <b>CSV</b>, which stands for comma-separated values: plain text where each line is a row and commas split the columns. Your trade file <code>trades.csv</code> is one. The <code>csv</code> module reads them safely, including cells that contain commas.",
     "learn": [
      {
       "h": "Why not split on commas yourself?",
       "p": [
        "A cell like \"Smith, John\" has a comma <b>inside</b> the quotes. A plain split breaks it. The csv module understands quotes."
       ]
      },
      {
       "h": "DictReader",
       "p": [
        "<code>csv.DictReader</code> uses the first line as column names and gives each row as a <b>dict</b>. That is the list-of-dicts shape from Lesson 4-3."
       ],
       "ex": "for row in csv.DictReader(f): print(row[\"name\"])"
      },
      {
       "h": "Everything is text",
       "p": [
        "Every cell comes back as a string. Cast numbers with <code>float(row[\"amount\"])</code> and handle blanks with try/except."
       ]
      },
      {
       "h": "Write a CSV",
       "p": [
        "Open the file with <code>newline=\"\"</code>, make a writer, call <code>writeheader()</code>, then <code>writerow()</code> for each row."
       ],
       "ex": "csv.DictWriter(f, fieldnames=[\"name\", \"amt\"])"
      }
     ],
     "worked": {
      "setup": "Total the amount column of trades.csv.",
      "steps": [
       {
        "do": "import csv",
        "why": "Load the module."
       },
       {
        "do": "with open(\"trades.csv\", newline=\"\") as f:",
        "why": "Open the file. newline=\"\" is what the csv docs ask for."
       },
       {
        "do": "total = sum(float(r[\"amount\"]) for r in csv.DictReader(f))",
        "why": "Cast each cell, then sum."
       }
      ],
      "result": "total holds the sum as a number."
     },
     "turn": {
      "q": "Which csv class reads each row as a dict using the header line? Type its name after \"csv.\" (just the class name).",
      "a": [
       "dictreader"
      ],
      "hint": "It has Dict in the name.",
      "sol": "DictReader maps each row to a dict whose keys come from the first line."
     },
     "field": {
      "client": "Trade log or client export",
      "ask": "Your M1 risk engine reads trades.csv. Casting cells, skipping blank rows and reporting a bad row by line number is the difference between a script and a pipeline."
     },
     "explain": "In your own words: what goes wrong if you split a CSV line on commas by hand?",
     "quiz": [
      {
       "q": "CSV stands for…",
       "o": [
        "Comma-separated values",
        "Computer system version",
        "Central storage volume",
        "Copy sheet view"
       ],
       "a": 0,
       "why": "Plain text with commas between columns."
      },
      {
       "q": "What type are values read from a CSV cell?",
       "o": [
        "str",
        "int",
        "float",
        "bool"
       ],
       "a": 0,
       "why": "You cast them yourself."
      },
      {
       "q": "DictReader uses what as the dict keys?",
       "o": [
        "The first line (header)",
        "Row numbers",
        "The file name",
        "Random names"
       ],
       "a": 0,
       "why": "The header names the columns."
      },
      {
       "q": "Why use the csv module over split(\",\")?",
       "o": [
        "It handles commas inside quoted cells",
        "It is shorter",
        "It sorts rows",
        "It is required by law"
       ],
       "a": 0,
       "why": "Quoted cells with commas break a plain split."
      },
      {
       "q": "Which module do you import to work with CSV?",
       "o": [
        "csv",
        "excel",
        "table",
        "sheet"
       ],
       "a": 0,
       "why": "The standard library has csv."
      }
     ],
     "cards": [
      [
       "CSV",
       "Plain text rows with commas between columns."
      ],
      [
       "DictReader",
       "Reads CSV rows as dicts using the header."
      ],
      [
       "Header",
       "The first line that names the columns."
      ]
     ],
     "best": {
      "t": "CS50P · Week 6: File I/O",
      "u": "https://cs50.harvard.edu/python/weeks/6/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 6 covers reading and writing files, including CSV with DictReader and DictWriter. For the full reference, see the csv page in the Python docs.",
      "yt": {
       "id": "KD-Yoel6EVQ",
       "start": 1771,
       "end": 4980,
       "t": "CS50P - Lecture 6 - File I/O",
       "by": "CS50"
      }
     },
     "refresh": "py.csv"
    },
    {
     "id": "5-3",
     "t": "JSON",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "APIs",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-python-5-3.jpg",
     "imgAlt": "Nested wooden boxes of decreasing size on a leather desk, one box open showing a smaller box",
     "why": "Every API you will ever call, including Claude's, sends and receives <b>JSON</b> (JavaScript Object Notation): a text format for dicts, lists, strings and numbers. If you can read a dict, you can read JSON. <b>Parsing</b> means turning that text into Python objects.",
     "learn": [
      {
       "h": "JSON looks like a dict",
       "p": [
        "Text with curly braces for objects, square brackets for lists, double quotes for strings. Python's <code>true</code> is <code>True</code>, JSON's is <code>true</code>, and JSON has <code>null</code> instead of None."
       ],
       "ex": "{\"name\": \"Ana\", \"tags\": [\"vip\", \"late\"], \"balance\": 120.5}"
      },
      {
       "h": "Parse and dump",
       "p": [
        "<code>loads</code> turns a JSON <b>string</b> into Python. <code>dumps</code> turns Python into a JSON string. <code>load</code> and <code>dump</code> (no s) do the same with files."
       ],
       "ex": "data = json.loads(text); text = json.dumps(data)"
      },
      {
       "h": "Walk nested data",
       "p": [
        "Use keys and indexes one at a time. Use <code>.get()</code> when a key may be missing."
       ],
       "ex": "data[\"tags\"][0]"
      },
      {
       "h": "Bad JSON",
       "p": [
        "Broken JSON raises <b>json.JSONDecodeError</b>, a kind of ValueError. Catch it. Model output is not always valid JSON, which matters for Lesson 7-4."
       ]
      }
     ],
     "worked": {
      "setup": "Read a name and the first tag from JSON text.",
      "steps": [
       {
        "do": "import json",
        "why": "Load the module."
       },
       {
        "do": "data = json.loads('{\"name\": \"Ana\", \"tags\": [\"vip\"]}')",
        "why": "Now data is a normal Python dict."
       },
       {
        "do": "print(data[\"name\"], data[\"tags\"][0])",
        "why": "Prints: Ana vip"
       }
      ],
      "result": "You walked a nested structure with keys and an index."
     },
     "turn": {
      "q": "What does <code>json.loads</code> turn a JSON string into? Type one word, the Python type for {\"a\": 1}.",
      "a": [
       "dict",
       "a dict",
       "dictionary"
      ],
      "hint": "Curly braces with keys.",
      "sol": "A JSON object becomes a Python dict. A JSON array becomes a list."
     },
     "field": {
      "client": "Any API",
      "ask": "APIs return JSON. Your job is to read it, pull out what the client needs, handle the missing and weird values, and return clean results."
     },
     "explain": "In your own words: what is the difference between json.loads and json.load?",
     "quiz": [
      {
       "q": "What does json.dumps do?",
       "o": [
        "Turns Python data into a JSON string",
        "Reads a file",
        "Deletes JSON",
        "Prints a dict"
       ],
       "a": 0,
       "why": "dumps = dump to string."
      },
      {
       "q": "In JSON, the missing-value word is…",
       "o": [
        "null",
        "None",
        "nil",
        "void"
       ],
       "a": 0,
       "why": "Python has None. JSON has null."
      },
      {
       "q": "A JSON array becomes what in Python?",
       "o": [
        "A list",
        "A dict",
        "A set",
        "A tuple"
       ],
       "a": 0,
       "why": "Square brackets map to a list."
      },
      {
       "q": "Invalid JSON text raises…",
       "o": [
        "json.JSONDecodeError",
        "KeyError",
        "SyntaxError",
        "Nothing"
       ],
       "a": 0,
       "why": "It is a ValueError subclass. Catch it."
      },
      {
       "q": "Which is valid JSON?",
       "o": [
        "{\"a\": 1}",
        "{'a': 1}",
        "{a: 1}",
        "(a, 1)"
       ],
       "a": 0,
       "why": "JSON needs double quotes around keys and strings."
      }
     ],
     "cards": [
      [
       "JSON",
       "Text format for dicts, lists, strings, numbers, true, false and null."
      ],
      [
       "Parse",
       "Turn text into data you can use."
      ],
      [
       "loads / dumps",
       "JSON string to Python / Python to JSON string."
      ]
     ],
     "best": {
      "t": "CS50P · Week 4: Libraries",
      "u": "https://cs50.harvard.edu/python/weeks/4/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 4 covers using APIs and reading their JSON with the json module. For the full reference, see the json page in the Python docs.",
      "yt": {
       "id": "MztLZWibctI",
       "start": 3206,
       "end": 4206,
       "t": "CS50P - Lecture 4 - Libraries",
       "by": "CS50"
      }
     },
     "refresh": "py.json"
    },
    {
     "id": "5-4",
     "t": "Regular expressions",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 30,
     "img": "media/lesson-python-5-4.jpg",
     "imgAlt": "A brass sieve catching small gold pieces over a leather-topped table",
     "why": "A client's notes column mixes phone numbers, emails and ZIP codes, and you need to pull each one out. A <b>regular expression</b> (regex) is a pattern that describes text so you can search for it. It is a mini-language inside Python's <code>re</code> module.",
     "learn": [
      {
       "h": "The basics",
       "p": [
        "<code>re.search(pattern, text)</code> looks for the pattern anywhere and returns a match or None. <code>re.fullmatch</code> requires the whole string to match. <code>re.findall</code> returns every match."
       ],
       "ex": "re.search(r\"\\d+\", \"Order 42 shipped\")"
      },
      {
       "h": "Pattern pieces",
       "p": [
        "<code>.</code> any character, <code>\\d</code> a digit, <code>\\w</code> a letter or digit, <code>\\s</code> a space, <code>*</code> zero or more, <code>+</code> one or more, <code>?</code> optional, <code>^</code> start, <code>$</code> end, <code>[abc]</code> one of these."
       ]
      },
      {
       "h": "Groups",
       "p": [
        "Parentheses <b>capture</b> a piece: <code>r\"(\\w+)@(\\w+)\"</code>. <code>match.group(1)</code> gets the first piece."
       ]
      },
      {
       "h": "Raw strings",
       "p": [
        "Write patterns as <code>r\"...\"</code> (raw strings) so backslashes are kept as they are."
       ]
      },
      {
       "h": "Be humble",
       "p": [
        "Regex is great for patterns, risky for rules like \"valid email.\" Test on real samples, and prefer a purpose-built library for hard cases."
       ]
      }
     ],
     "worked": {
      "setup": "Pull the digits out of \"Order 42 shipped\".",
      "steps": [
       {
        "do": "import re",
        "why": "Load the module."
       },
       {
        "do": "m = re.search(r\"\\d+\", \"Order 42 shipped\")",
        "why": "\\d+ means one or more digits."
       },
       {
        "do": "print(m.group())",
        "why": "Prints 42. If nothing matched, m would be None, so check it first."
       }
      ],
      "result": "42"
     },
     "turn": {
      "q": "In the pattern <code>\\d_</code>, which one symbol goes where the underscore is to mean \"one or more digits\"?",
      "a": [
       "+"
      ],
      "hint": "It is also used for adding.",
      "sol": "\\d+ means one or more digits. * would mean zero or more."
     },
     "field": {
      "client": "Messy notes column",
      "ask": "Pulling phone numbers, order IDs or dates out of free text is a daily FDE job. Test your pattern on 20 real rows before you trust it."
     },
     "explain": "In your own words: why check if the match is None before calling .group()?",
     "quiz": [
      {
       "q": "What does re.search return when nothing matches?",
       "o": [
        "None",
        "An empty string",
        "False",
        "An error"
       ],
       "a": 0,
       "why": "Always check before using the match."
      },
      {
       "q": "In regex, \\d matches…",
       "o": [
        "One digit",
        "One letter",
        "A space",
        "Any character"
       ],
       "a": 0,
       "why": "\\d is digit, \\w is word character, \\s is space."
      },
      {
       "q": "What does + mean in a pattern?",
       "o": [
        "One or more of the previous thing",
        "Add numbers",
        "Zero or more",
        "Optional"
       ],
       "a": 0,
       "why": "* is zero or more. + is one or more."
      },
      {
       "q": "Why write patterns as raw strings (r\"...\")?",
       "o": [
        "So backslashes stay as written",
        "To make them faster",
        "To hide them",
        "Python requires it"
       ],
       "a": 0,
       "why": "Otherwise \\d can be misread as an escape."
      },
      {
       "q": "Parentheses in a pattern do what?",
       "o": [
        "Capture a group you can read later",
        "Comment the code",
        "Make it optional",
        "Repeat it"
       ],
       "a": 0,
       "why": "match.group(1) gives the first captured piece."
      }
     ],
     "cards": [
      [
       "Regex",
       "A pattern language for searching text."
      ],
      [
       "Group",
       "A captured piece of a match, made with ( )."
      ],
      [
       "Raw string",
       "A string written as r\"...\" so backslashes are kept."
      ]
     ],
     "best": {
      "t": "CS50P · Week 7: Regular Expressions",
      "u": "https://cs50.harvard.edu/python/weeks/7/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 7 covers re.search, patterns, groups and validating text.",
      "yt": {
       "id": "hy3sd9MOAcc",
       "start": 645,
       "end": 3640,
       "t": "CS50P - Lecture 7 - Regular Expressions",
       "by": "CS50"
      }
     },
     "refresh": "py.regex"
    }
   ]
  },
  {
   "id": "dev",
   "title": "Testing, the terminal, Git and a clean setup",
   "lanes": [
    "S",
    "I"
   ],
   "sum": "CS50P Week 5 plus MIT Missing Semester: unit tests with pytest, test-first work, the terminal, Git and GitHub, virtual environments and keeping secrets out of code.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "CS50P Week 5 plus MIT Missing Semester: unit tests with pytest, test-first work, the terminal, Git and GitHub, virtual environments and keeping secrets out of code."
     ]
    }
   ],
   "terms": [
    [
     "Unit test",
     "A test of one small function."
    ],
    [
     "assert",
     "States that something must be true."
    ],
    [
     "pytest",
     "A tool that finds and runs your tests."
    ],
    [
     "Edge case",
     "An unusual input like zero or empty."
    ],
    [
     "TDD",
     "Write the test first, then the code."
    ],
    [
     "pytest.raises",
     "Checks that a block raises a specific error."
    ],
    [
     "Parametrize",
     "Run one test with many inputs."
    ],
    [
     "Terminal",
     "A text window for typing commands."
    ],
    [
     "Shell",
     "The program that reads and runs your commands (zsh, bash)."
    ],
    [
     "pwd / ls / cd",
     "Where am I / what is here / move."
    ],
    [
     "Commit",
     "A saved snapshot with a message."
    ],
    [
     "Branch",
     "A separate line of work."
    ]
   ],
   "fde": "This is what turns a script into something a client can trust: tests, a repo, a reproducible setup, and no leaked keys.",
   "res": [
    {
     "t": "CS50P · Week 5: Unit Tests",
     "u": "https://cs50.harvard.edu/python/weeks/5/",
     "s": "Week 5 covers assert, pytest, pytest.raises and organizing tests.",
     "tag": "Free"
    },
    {
     "t": "MIT Missing Semester 2026 · Course Overview + Introduction to the Shell",
     "u": "https://missing.csail.mit.edu/2026/course-shell/",
     "s": "The first lecture of MIT's Missing Semester: the shell, paths, and pipes.",
     "tag": "Free"
    },
    {
     "t": "Pro Git book · Recording Changes to the Repository",
     "u": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
     "s": "The official Git book, free to read online.",
     "tag": "Free book"
    }
   ],
   "quiz": [
    {
     "q": "What does a failing assert raise?",
     "o": [
      "AssertionError",
      "ValueError",
      "KeyError",
      "Nothing"
     ],
     "a": 0,
     "why": "That is how the test reports a failure."
    },
    {
     "q": "In test-first work, what happens first?",
     "o": [
      "You write a test that fails",
      "You write the code",
      "You deploy",
      "You write the README"
     ],
     "a": 0,
     "why": "A failing test proves the test can fail."
    },
    {
     "q": "What does ls do?",
     "o": [
      "Lists files in the current folder",
      "Deletes files",
      "Runs Python",
      "Shows your username"
     ],
     "a": 0,
     "why": "ls = list."
    },
    {
     "q": "What is a commit?",
     "o": [
      "A saved snapshot with a message",
      "A file",
      "A website",
      "A branch"
     ],
     "a": 0,
     "why": "Commits build your history."
    },
    {
     "q": "What does a virtual environment do?",
     "o": [
      "Keeps one project's packages separate",
      "Speeds up your Mac",
      "Encrypts your code",
      "Hosts your site"
     ],
     "a": 0,
     "why": "Each project gets its own packages."
    },
    {
     "q": "pytest finds tests by looking for…",
     "o": [
      "Functions named test_… in files named test_*.py",
      "Any function",
      "Files named main.py",
      "Comments"
     ],
     "a": 0,
     "why": "The naming convention is how pytest discovers them."
    },
    {
     "q": "What does pytest.raises(ValueError) check?",
     "o": [
      "That the code inside raises a ValueError",
      "That no error occurs",
      "That the test is fast",
      "That a file exists"
     ],
     "a": 0,
     "why": "It expects the error."
    },
    {
     "q": "cd .. does what?",
     "o": [
      "Goes up one folder",
      "Goes into a folder named ..",
      "Deletes the folder",
      "Lists the folder"
     ],
     "a": 0,
     "why": ".. means the parent folder."
    },
    {
     "q": "What does git push do?",
     "o": [
      "Sends your commits to the remote (GitHub)",
      "Downloads changes",
      "Deletes a branch",
      "Starts Python"
     ],
     "a": 0,
     "why": "push sends, pull receives."
    },
    {
     "q": "Where should an API key live?",
     "o": [
      "An environment variable or a git-ignored .env file",
      "Inside the code",
      "In the README",
      "In a commit message"
     ],
     "a": 0,
     "why": "Out of code, out of Git."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "6-1",
     "t": "Tests with assert and pytest",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 30,
     "img": "media/lesson-python-6-1.jpg",
     "imgAlt": "A brass balance scale weighing a small machine part on a leather desk",
     "why": "You change one function for a client and silently break another. A <b>test</b> is code that checks other code. <b>Unit tests</b> check one small function. With tests you can change things and know within seconds whether something broke. This is what separates a hobby script from something a client can rely on.",
     "learn": [
      {
       "h": "assert",
       "p": [
        "An <code>assert</code> says \"this must be true.\" If it is false, Python raises an <b>AssertionError</b> and tells you."
       ],
       "ex": "assert fee(500) == 10"
      },
      {
       "h": "pytest",
       "p": [
        "<b>pytest</b> is a free tool that finds functions named <code>test_something</code> in files named <code>test_*.py</code> and runs them. Install it with pip, then run <code>pytest</code> in the terminal. It shows how many passed and which failed."
       ]
      },
      {
       "h": "Write testable functions",
       "p": [
        "A function that takes inputs and <b>returns</b> a result is easy to test. A function that only prints is hard. This is why Lesson 3-1 made you return."
       ]
      },
      {
       "h": "What to test",
       "p": [
        "The normal case, the edge cases (zero, empty, one item, negative), and the bad input. If a bug is found, add a test that catches it so it never comes back."
       ]
      }
     ],
     "worked": {
      "setup": "Test the fee function from Lesson 3-1.",
      "steps": [
       {
        "do": "# test_fee.py: from fee import fee",
        "why": "The test file imports the function it checks."
       },
       {
        "do": "def test_normal(): assert fee(500) == 10",
        "why": "A normal case with a known answer."
       },
       {
        "do": "def test_zero(): assert fee(0) == 0",
        "why": "An edge case."
       }
      ],
      "result": "Run pytest: it reports 2 passed."
     },
     "turn": {
      "q": "Write one assert line that checks <code>double(4)</code> equals 8. Type the line.",
      "a": [
       "assert double(4) == 8",
       "assert double(4)==8"
      ],
      "hint": "Start with the word assert, then a comparison with ==.",
      "sol": "assert double(4) == 8 passes when the function returns 8 and raises AssertionError otherwise."
     },
     "field": {
      "client": "Handing code to a client",
      "ask": "A test file is proof the tool works and a safety net for the next change. Clients and hiring managers both read the tests folder to see how you think."
     },
     "explain": "In your own words: why is a function that returns easier to test than one that only prints?",
     "quiz": [
      {
       "q": "What does a failing assert raise?",
       "o": [
        "AssertionError",
        "ValueError",
        "KeyError",
        "Nothing"
       ],
       "a": 0,
       "why": "That is how the test reports a failure."
      },
      {
       "q": "pytest finds tests by looking for…",
       "o": [
        "Functions named test_… in files named test_*.py",
        "Any function",
        "Files named main.py",
        "Comments"
       ],
       "a": 0,
       "why": "The naming convention is how pytest discovers them."
      },
      {
       "q": "Which is an edge case for fee(amount)?",
       "o": [
        "fee(0)",
        "fee(500)",
        "fee(100)",
        "fee(250)"
       ],
       "a": 0,
       "why": "Zero, empty and negative inputs are common edges."
      },
      {
       "q": "A bug is found in production. What is the best next step?",
       "o": [
        "Write a test that fails because of it, then fix the code",
        "Delete the function",
        "Ignore it",
        "Restart the server"
       ],
       "a": 0,
       "why": "A test that catches it stops it coming back."
      },
      {
       "q": "Why return a value instead of print in a function?",
       "o": [
        "You can test and reuse the value",
        "Print is slower",
        "return is shorter",
        "Python requires it"
       ],
       "a": 0,
       "why": "Tests compare return values."
      }
     ],
     "cards": [
      [
       "Unit test",
       "A test of one small function."
      ],
      [
       "assert",
       "States that something must be true."
      ],
      [
       "pytest",
       "A tool that finds and runs your tests."
      ],
      [
       "Edge case",
       "An unusual input like zero or empty."
      ]
     ],
     "best": {
      "t": "CS50P · Week 5: Unit Tests",
      "u": "https://cs50.harvard.edu/python/weeks/5/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 5 covers assert, pytest, pytest.raises and organizing tests.",
      "yt": {
       "id": "tIrcxwLqzjQ",
       "start": 75,
       "end": 1718,
       "t": "CS50P - Lecture 5 - Unit Tests",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 34, Test First, Build Deep",
      "u": "python-output.html#level-34",
      "mins": 10,
      "steps": [
       "Open Level 34.",
       "Write the asserts before the function.",
       "Run them and read which line failed."
      ],
      "check": "You can name one edge case for each function."
     },
     "refresh": "py.testing"
    },
    {
     "id": "6-2",
     "t": "Test-first and testing for errors",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-python-6-2.jpg",
     "imgAlt": "A drafting table with a blueprint and a brass compass under a lamp, leather and gold tones",
     "why": "An AI wrote you a function in 10 seconds, and you have no idea if it is right. The test is how you know. <b>Test-first</b> (also called test-driven development, or TDD) means you write the test before the code, watch it fail, then write just enough code to make it pass. It also gives you a clear definition of done to agree with a client.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "Red: write a test that fails. Green: write the simplest code that passes. Clean: tidy up and run the tests again. Repeat for the next small behavior."
       ]
      },
      {
       "h": "Test that an error happens",
       "p": [
        "Some inputs <b>should</b> fail. <code>pytest.raises</code> passes the test only if the error is raised. That checks your validation works."
       ],
       "ex": "with pytest.raises(ValueError): fee(-5)"
      },
      {
       "h": "Several cases at once",
       "p": [
        "A loop over (input, expected) pairs, or pytest's <code>parametrize</code>, checks many cases with one test body."
       ]
      },
      {
       "h": "AI-written code needs your tests",
       "p": [
        "Treat code from an AI as a draft. Your tests are the spec. If the AI cannot pass them, you learned something before the client did."
       ]
      },
      {
       "h": "Your tests are not graded work",
       "p": [
        "Use this to learn and to test your own projects. Always follow each class's rule on AI help for graded assignments."
       ]
      }
     ],
     "worked": {
      "setup": "Test that fee(-5) is rejected.",
      "steps": [
       {
        "do": "import pytest",
        "why": "Load pytest."
       },
       {
        "do": "def test_negative():",
        "why": "A new test."
       },
       {
        "do": "    with pytest.raises(ValueError): fee(-5)",
        "why": "Passes only if fee raises ValueError. The function needs a raise line (Lesson 3-2) to make it go green."
       }
      ],
      "result": "First it fails (no error raised). After you add the raise, it passes."
     },
     "turn": {
      "q": "In pytest, what do you write to check that a block raises an error: <code>pytest.____(ValueError)</code>? Type the missing word.",
      "a": [
       "raises"
      ],
      "hint": "It ends in s.",
      "sol": "pytest.raises(ValueError) expects the block inside it to raise that error."
     },
     "field": {
      "client": "Acceptance tests with a client",
      "ask": "Writing the test cases with the client (\"when the amount is negative, it must refuse\") turns fuzzy wishes into a checklist you both agree on."
     },
     "explain": "In your own words: how would you use tests to decide whether to trust code an AI wrote for you?",
     "quiz": [
      {
       "q": "In test-first work, what happens first?",
       "o": [
        "You write a test that fails",
        "You write the code",
        "You deploy",
        "You write the README"
       ],
       "a": 0,
       "why": "A failing test proves the test can fail."
      },
      {
       "q": "What does pytest.raises(ValueError) check?",
       "o": [
        "That the code inside raises a ValueError",
        "That no error occurs",
        "That the test is fast",
        "That a file exists"
       ],
       "a": 0,
       "why": "It expects the error."
      },
      {
       "q": "The \"green\" step means…",
       "o": [
        "Write the simplest code that makes the test pass",
        "Delete the test",
        "Add every feature",
        "Ship it"
       ],
       "a": 0,
       "why": "Do the minimum, then clean up."
      },
      {
       "q": "Code from an AI should be treated as…",
       "o": [
        "A draft you verify with tests",
        "Always correct",
        "Always wrong",
        "Not needing review"
       ],
       "a": 0,
       "why": "You are responsible for what you ship."
      },
      {
       "q": "Why include bad-input tests?",
       "o": [
        "To prove your validation works",
        "To make tests longer",
        "To slow the build",
        "To confuse users"
       ],
       "a": 0,
       "why": "A function that accepts garbage silently is a bug."
      }
     ],
     "cards": [
      [
       "TDD",
       "Write the test first, then the code."
      ],
      [
       "pytest.raises",
       "Checks that a block raises a specific error."
      ],
      [
       "Parametrize",
       "Run one test with many inputs."
      ]
     ],
     "best": {
      "t": "CS50P · Week 5: Unit Tests",
      "u": "https://cs50.harvard.edu/python/weeks/5/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 5 covers assert, pytest and pytest.raises. Watch the part on testing for exceptions.",
      "yt": {
       "id": "tIrcxwLqzjQ",
       "start": 1718,
       "end": 2874,
       "t": "CS50P - Lecture 5 - Unit Tests",
       "by": "CS50"
      }
     },
     "refresh": "py.testing-errors"
    },
    {
     "id": "6-3",
     "t": "The terminal and the command line",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-6-3.jpg",
     "imgAlt": "A brass telegraph key and a coil of cable on a dark leather desk, warm lamp light",
     "why": "A client's server has no mouse and no windows, only a <b>terminal</b>, a text window where you type commands. A <b>shell</b> is the program that reads them (on your Mac it is usually zsh). Every deploy, every install and every Git command you will do goes through it.",
     "learn": [
      {
       "h": "Where am I? What is here?",
       "p": [
        "<code>pwd</code> prints your current folder. <code>ls</code> lists what is in it. <code>cd name</code> moves into a folder, and <code>cd ..</code> goes up one."
       ],
       "ex": "pwd, ls, cd folder"
      },
      {
       "h": "Make and look",
       "p": [
        "<code>mkdir</code> makes a folder. <code>cat</code> shows a file. <code>cp</code> copies, <code>mv</code> moves or renames, and <code>rm</code> <b>deletes with no trash can</b>. Think twice before rm."
       ],
       "ex": "mkdir demo, cat file.txt"
      },
      {
       "h": "Run Python from the terminal",
       "p": [
        "Type <code>python3 script.py</code> to run a file. On some machines the command is just <code>python</code>."
       ],
       "ex": "python3 script.py"
      },
      {
       "h": "Tab and arrows",
       "p": [
        "Press Tab to finish a name. Press the up arrow to bring back the last command. These two habits save hours."
       ]
      },
      {
       "h": "Pipes (preview)",
       "p": [
        "The | symbol sends one command's output into another, like <code>ls | wc -l</code> to count files. MIT's Missing Semester starts here."
       ]
      }
     ],
     "worked": {
      "setup": "Make a folder and run a script inside it.",
      "steps": [
       {
        "do": "mkdir client-tool && cd client-tool",
        "why": "Make the folder and go in. && runs the second command if the first worked."
       },
       {
        "do": "echo 'print(\"hi\")' > hello.py",
        "why": "Create a one-line file."
       },
       {
        "do": "python3 hello.py",
        "why": "Run it. The screen shows hi."
       }
      ],
      "result": "You built and ran a program without leaving the terminal."
     },
     "turn": {
      "q": "Which command prints the folder you are currently in? Type the command (three letters).",
      "a": [
       "pwd"
      ],
      "hint": "It stands for print working directory.",
      "sol": "pwd prints the working directory. ls lists its contents and cd changes it."
     },
     "field": {
      "client": "Remote server",
      "ask": "On a client's Linux server, the terminal is all you get. Comfortable navigation, reading logs with cat, and running scripts is the baseline for any deployment."
     },
     "explain": "In your own words: why is rm riskier than dragging a file to the trash?",
     "quiz": [
      {
       "q": "What does ls do?",
       "o": [
        "Lists files in the current folder",
        "Deletes files",
        "Runs Python",
        "Shows your username"
       ],
       "a": 0,
       "why": "ls = list."
      },
      {
       "q": "cd .. does what?",
       "o": [
        "Goes up one folder",
        "Goes into a folder named ..",
        "Deletes the folder",
        "Lists the folder"
       ],
       "a": 0,
       "why": ".. means the parent folder."
      },
      {
       "q": "Which command deletes a file with no trash can?",
       "o": [
        "rm",
        "cp",
        "mv",
        "cat"
       ],
       "a": 0,
       "why": "rm removes it for good."
      },
      {
       "q": "How do you run hello.py from the terminal?",
       "o": [
        "python3 hello.py",
        "open hello.py",
        "run hello",
        "hello.py --go"
       ],
       "a": 0,
       "why": "The interpreter runs the file."
      },
      {
       "q": "Pressing Tab in a terminal usually…",
       "o": [
        "Auto-completes the file or command name",
        "Closes the window",
        "Runs the command",
        "Clears the screen"
       ],
       "a": 0,
       "why": "It saves typing and typos."
      }
     ],
     "cards": [
      [
       "Terminal",
       "A text window for typing commands."
      ],
      [
       "Shell",
       "The program that reads and runs your commands (zsh, bash)."
      ],
      [
       "pwd / ls / cd",
       "Where am I / what is here / move."
      ]
     ],
     "best": {
      "t": "MIT Missing Semester 2026 · Course Overview + Introduction to the Shell",
      "u": "https://missing.csail.mit.edu/2026/course-shell/",
      "by": "MIT Missing Semester",
      "tag": "Free",
      "s": "The first lecture of MIT's Missing Semester: the shell, paths, and pipes.",
      "yt": {
       "id": "MSgoeuMqUmU",
       "start": 426,
       "end": 3530,
       "t": "Lecture 1: Course Overview + Introduction to the Shell",
       "by": "Missing Semester"
      }
     },
     "refresh": "py.shell"
    },
    {
     "id": "6-4",
     "t": "Git and GitHub",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Git",
     "lanes": [
      "S",
      "I",
      "L"
     ],
     "mins": 30,
     "img": "media/lesson-python-6-4.jpg",
     "imgAlt": "A brass-bound ledger with a ribbon bookmark and several wax-sealed pages on a leather desk",
     "why": "You change a script, break it, and cannot remember what it looked like yesterday. <b>Git</b> is a tool that saves snapshots of your project so you can go back. <b>GitHub</b> is a website that stores those snapshots online, so a client or an employer can see your work. A <b>commit</b> is one saved snapshot with a message.",
     "learn": [
      {
       "h": "The everyday loop",
       "p": [
        "<code>git status</code> shows what changed. <code>git add file</code> picks what goes in the next snapshot. <code>git commit -m \"...\"</code> saves it with a note. The message should say <b>why</b>, in plain words."
       ],
       "ex": "git status, git add, git commit -m \"message\""
      },
      {
       "h": "Local vs. remote",
       "p": [
        "Your copy is <b>local</b>. GitHub is the <b>remote</b>. <code>git push</code> sends your commits up and <code>git pull</code> brings new ones down. <code>git clone url</code> copies a repo to your machine."
       ]
      },
      {
       "h": "Branches",
       "p": [
        "A <b>branch</b> is a safe side copy for a change. Make one per task, then merge it back. Never experiment on main."
       ],
       "ex": "git switch -c fix-fee"
      },
      {
       "h": "Pull requests",
       "p": [
        "A <b>pull request</b> (PR) asks to merge your branch. Someone reviews it first. That review step is how teams catch mistakes."
       ]
      },
      {
       "h": "What never goes in Git",
       "p": [
        "Passwords, API keys and client data. Once pushed, assume it is public forever. Use a <code>.gitignore</code> file to keep them out, and see Lesson 6-5."
       ]
      }
     ],
     "worked": {
      "setup": "Save a small change and send it to GitHub.",
      "steps": [
       {
        "do": "git switch -c add-tests",
        "why": "Work on a branch, not main."
       },
       {
        "do": "git add test_fee.py && git commit -m \"Add fee tests\"",
        "why": "Stage the file, then snapshot with a clear message."
       },
       {
        "do": "git push -u origin add-tests",
        "why": "Send the branch to GitHub, then open a pull request there."
       }
      ],
      "result": "Your change is reviewable and main stays safe."
     },
     "turn": {
      "q": "Which Git command saves a snapshot of the staged changes? Type the two-word command (starts with git).",
      "a": [
       "git commit"
      ],
      "hint": "The word is also what you call the snapshot.",
      "sol": "git commit saves the staged changes as a snapshot. git add stages them first."
     },
     "field": {
      "client": "Handoff to a client",
      "ask": "A clean Git history with clear messages and a README is how a client's engineers pick up your work later. It is also what recruiters read."
     },
     "explain": "In your own words: why make a branch for every task instead of editing main?",
     "quiz": [
      {
       "q": "What is a commit?",
       "o": [
        "A saved snapshot with a message",
        "A file",
        "A website",
        "A branch"
       ],
       "a": 0,
       "why": "Commits build your history."
      },
      {
       "q": "What does git push do?",
       "o": [
        "Sends your commits to the remote (GitHub)",
        "Downloads changes",
        "Deletes a branch",
        "Starts Python"
       ],
       "a": 0,
       "why": "push sends, pull receives."
      },
      {
       "q": "Which should NEVER be committed?",
       "o": [
        "API keys and passwords",
        "Your README",
        "Tests",
        "Source code"
       ],
       "a": 0,
       "why": "Once pushed they can be stolen. Use .gitignore."
      },
      {
       "q": "Why use a branch?",
       "o": [
        "To work on a change without touching main",
        "To make files smaller",
        "To rename a project",
        "To speed up Python"
       ],
       "a": 0,
       "why": "Safe isolation, then merge."
      },
      {
       "q": "A pull request is…",
       "o": [
        "A request to merge your branch after review",
        "A download",
        "A bug report",
        "A deploy script"
       ],
       "a": 0,
       "why": "Reviews catch mistakes before they merge."
      }
     ],
     "cards": [
      [
       "Commit",
       "A saved snapshot with a message."
      ],
      [
       "Branch",
       "A separate line of work."
      ],
      [
       "Pull request",
       "A request to merge a branch, with review."
      ],
      [
       ".gitignore",
       "A file listing things Git should never track."
      ]
     ],
     "best": {
      "t": "Pro Git book · Recording Changes to the Repository",
      "u": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
      "by": "git-scm.com",
      "tag": "Free book",
      "s": "The official Git book, free to read online.",
      "yt": {
       "id": "9K8lB61dl3Y",
       "start": 2270,
       "end": 3994,
       "t": "Lecture 5: Version Control and Git",
       "by": "Missing Semester"
      }
     },
     "refresh": "py.git"
    },
    {
     "id": "6-5",
     "t": "Virtual environments, packages and secrets",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-6-5.jpg",
     "imgAlt": "A glass terrarium sealed with brass fittings holding a small model workshop on a leather desk",
     "why": "Client A's project needs one version of a package and Client B's needs another. Install both into the same Python and one of them breaks. A <b>virtual environment</b> (venv) is a private folder of packages for one project. A <b>secret</b>, like an API key, is a value that must never sit in your code.",
     "learn": [
      {
       "h": "Make and use a venv",
       "p": [
        "Make it once per project, then <b>activate</b> it. While active, <code>pip install</code> goes into that project only. <code>deactivate</code> leaves it."
       ],
       "ex": "python3 -m venv .venv && source .venv/bin/activate"
      },
      {
       "h": "requirements.txt",
       "p": [
        "A text file listing the packages and versions your project needs. A client runs <code>pip install -r requirements.txt</code> to rebuild your setup."
       ],
       "ex": "pip freeze > requirements.txt"
      },
      {
       "h": "Environment variables",
       "p": [
        "An <b>environment variable</b> is a named value set outside your code. Read it with the <code>os</code> module. Keep the key in your terminal profile or a local <code>.env</code> file that is listed in .gitignore."
       ],
       "ex": "os.environ[\"API_KEY\"]"
      },
      {
       "h": "If a key leaks",
       "p": [
        "Assume it is stolen. Revoke it in the provider's dashboard, make a new one, and then fix the code. Deleting the commit is not enough."
       ]
      },
      {
       "h": "Never paste secrets into chat or code",
       "p": [
        "Not into a prompt, not into a screenshot, not into a README."
       ]
      }
     ],
     "worked": {
      "setup": "Set up a clean project folder for a client tool.",
      "steps": [
       {
        "do": "python3 -m venv .venv && source .venv/bin/activate",
        "why": "A private environment, now active."
       },
       {
        "do": "pip install requests pytest",
        "why": "Both go only into this project."
       },
       {
        "do": "pip freeze > requirements.txt  (then add .venv and .env to .gitignore)",
        "why": "Record versions. Keep the venv and secrets out of Git."
       }
      ],
      "result": "Anyone can rebuild your setup, and no secret is committed."
     },
     "turn": {
      "q": "Which file lists the packages a project needs? Type the file name (with extension).",
      "a": [
       "requirements.txt"
      ],
      "hint": "It starts with the word for needs.",
      "sol": "requirements.txt holds package names and versions. pip install -r requirements.txt reads it."
     },
     "field": {
      "client": "Using the Claude API",
      "ask": "Your API key belongs in an environment variable, never in code. If a key lands in a public GitHub repo, bots find it fast. Setup hygiene is part of earning a client's trust."
     },
     "explain": "In your own words: what could go wrong if you install every package into your system Python?",
     "quiz": [
      {
       "q": "What does a virtual environment do?",
       "o": [
        "Keeps one project's packages separate",
        "Speeds up your Mac",
        "Encrypts your code",
        "Hosts your site"
       ],
       "a": 0,
       "why": "Each project gets its own packages."
      },
      {
       "q": "Where should an API key live?",
       "o": [
        "An environment variable or a git-ignored .env file",
        "Inside the code",
        "In the README",
        "In a commit message"
       ],
       "a": 0,
       "why": "Out of code, out of Git."
      },
      {
       "q": "What is pip freeze > requirements.txt for?",
       "o": [
        "Recording the packages and versions you use",
        "Deleting packages",
        "Freezing the terminal",
        "Upgrading Python"
       ],
       "a": 0,
       "why": "It lets others rebuild your setup."
      },
      {
       "q": "You pushed an API key to GitHub. What first?",
       "o": [
        "Revoke the key and make a new one",
        "Delete the commit and hope",
        "Ignore it",
        "Rename the repo"
       ],
       "a": 0,
       "why": "Treat it as stolen."
      },
      {
       "q": "Which module reads environment variables?",
       "o": [
        "os",
        "sys.keys",
        "env",
        "secret"
       ],
       "a": 0,
       "why": "os.environ is a dict of them."
      }
     ],
     "cards": [
      [
       "venv",
       "A private folder of packages for one project."
      ],
      [
       "Environment variable",
       "A named value set outside your code."
      ],
      [
       ".env",
       "A local file of settings and secrets. Never commit it."
      ]
     ],
     "best": {
      "t": "Python docs · Virtual Environments and Packages",
      "u": "https://docs.python.org/3/tutorial/venv.html",
      "by": "python.org",
      "tag": "Official docs",
      "s": "The official tutorial chapter on venv, pip and requirements files.",
      "yt": {
       "id": "KBMiB-8P4Ns",
       "start": 120,
       "end": 775,
       "t": "Lecture 6: Packaging and Shipping Code",
       "by": "Missing Semester"
      }
     },
     "refresh": "py.venv"
    }
   ]
  },
  {
   "id": "bp",
   "title": "Bachelor's+: classes, APIs and AI evals",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Past the school course: object-oriented programming, type hints and docstrings, calling web APIs, and checking an AI model's answers with an eval. These need Units 1 to 6 first.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Past the school course: object-oriented programming, type hints and docstrings, calling web APIs, and checking an AI model's answers with an eval. These need Units 1 to 6 first."
     ]
    }
   ],
   "terms": [
    [
     "Class",
     "A blueprint for objects."
    ],
    [
     "Object",
     "One thing built from a class."
    ],
    [
     "Method",
     "A function inside a class."
    ],
    [
     "Attribute",
     "A piece of data stored on an object."
    ],
    [
     "Type hint",
     "A label saying what type a value should be."
    ],
    [
     "Docstring",
     "A note inside a function that says what it does."
    ],
    [
     "lambda",
     "A tiny nameless function."
    ],
    [
     "API",
     "A way for programs to ask each other for data."
    ],
    [
     "Status code",
     "A number saying how the request went. 200 is OK."
    ],
    [
     "Timeout",
     "How long to wait before giving up."
    ],
    [
     "Rate limit",
     "The cap on how many requests you may send."
    ],
    [
     "Eval",
     "A fixed set of test cases that scores an AI system."
    ]
   ],
   "fde": "APIs and evals are the core of FDE work: connect a system, call a model, and prove with numbers that it works.",
   "res": [
    {
     "t": "CS50P · Week 8: Object-Oriented Programming",
     "u": "https://cs50.harvard.edu/python/weeks/8/",
     "s": "Week 8 covers classes, __init__, __str__, properties and inheritance.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 9: Et Cetera",
     "u": "https://cs50.harvard.edu/python/weeks/9/",
     "s": "Week 9 covers type hints, docstrings, argparse, unpacking, *args and **kwargs, and more.",
     "tag": "Free"
    },
    {
     "t": "CS50P · Week 4: Libraries",
     "u": "https://cs50.harvard.edu/python/weeks/4/",
     "s": "Week 4 shows calling an API with the requests package and reading the JSON that comes back. For the full reference, see the requests Quickstart.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What is a class?",
     "o": [
      "A blueprint for making objects",
      "A loop",
      "A file type",
      "A comment"
     ],
     "a": 0,
     "why": "Objects are built from it."
    },
    {
     "q": "Does Python stop a program when a type hint is wrong?",
     "o": [
      "No, hints are not enforced at run time",
      "Yes, always",
      "Only for ints",
      "Only in functions"
     ],
     "a": 0,
     "why": "Tools can check them, but Python itself runs the code anyway."
    },
    {
     "q": "Which method asks a server for data?",
     "o": [
      "GET",
      "POST",
      "PUT",
      "SEND"
     ],
     "a": 0,
     "why": "GET reads. POST sends data."
    },
    {
     "q": "What is an eval?",
     "o": [
      "A set of test cases with known answers that you score the AI against",
      "A prompt",
      "A type of model",
      "A bill"
     ],
     "a": 0,
     "why": "It measures quality with numbers."
    },
    {
     "q": "What does self refer to inside a method?",
     "o": [
      "The object the method was called on",
      "The class name",
      "The Python file",
      "A global variable"
     ],
     "a": 0,
     "why": "self is the object itself."
    },
    {
     "q": "Where does a docstring go?",
     "o": [
      "As the first line inside the function",
      "After the function",
      "In a separate file",
      "In the import line"
     ],
     "a": 0,
     "why": "Triple-quoted text right under def."
    },
    {
     "q": "What does 404 mean?",
     "o": [
      "Not found",
      "OK",
      "Server error",
      "Not allowed"
     ],
     "a": 0,
     "why": "4xx codes are client-side problems."
    },
    {
     "q": "A model returns text that is almost JSON. What should your code do?",
     "o": [
      "Handle the parse error (try/except)",
      "Crash",
      "Trust it",
      "Ignore it"
     ],
     "a": 0,
     "why": "Output format is not guaranteed."
    },
    {
     "q": "s = Student(\"Ana\") calls which method first?",
     "o": [
      "__init__",
      "__str__",
      "average",
      "main"
     ],
     "a": 0,
     "why": "__init__ sets up the new object."
    },
    {
     "q": "What does **kwargs collect?",
     "o": [
      "Extra named arguments as a dict",
      "Extra positional arguments as a tuple",
      "A single number",
      "Errors"
     ],
     "a": 0,
     "why": "*args is the tuple. **kwargs is the dict."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "7-1",
     "t": "Classes and objects",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "img": "media/lesson-python-7-1.jpg",
     "imgAlt": "A brass stamp press making identical seals from one engraved die on a leather desk",
     "why": "Your Gradebook has students, and each student has a name and a list of scores. Instead of loose variables, you can bundle the data and the actions into one thing. A <b>class</b> is a blueprint. An <b>object</b> is one thing built from it. This is called <b>object-oriented programming</b> (OOP), and it is how most large codebases are organized.",
     "learn": [
      {
       "h": "A small class",
       "p": [
        "<code>__init__</code> runs when you make a new object. <code>self</code> means \"this object.\" <code>self.name</code> is an <b>attribute</b>, data stored on the object. Make one with <code>s = Student(\"Ana\")</code>."
       ],
       "ex": "class Student: def __init__(self, name): self.name = name"
      },
      {
       "h": "Methods",
       "p": [
        "A <b>method</b> is a function inside a class. It always takes <code>self</code> first, so it can use the object's own data: <code>def average(self): return sum(self.scores) / len(self.scores)</code>."
       ]
      },
      {
       "h": "__str__",
       "p": [
        "Define <code>__str__</code> to say how an object prints: <code>def __str__(self): return f\"{self.name}\"</code>."
       ]
      },
      {
       "h": "Inheritance (preview)",
       "p": [
        "A class can build on another: <code>class Teacher(Person)</code> gets everything Person has. Use it sparingly. Many teams prefer small plain functions and data."
       ]
      },
      {
       "h": "When to use a class",
       "p": [
        "Use one when several functions keep passing the same group of data around. Do not use one just to look advanced."
       ]
      }
     ],
     "worked": {
      "setup": "A Student who can report an average.",
      "steps": [
       {
        "do": "class Student:",
        "why": "Start the blueprint."
       },
       {
        "do": "    def __init__(self, name, scores): self.name = name; self.scores = scores",
        "why": "Store the data on the new object."
       },
       {
        "do": "    def average(self): return sum(self.scores) / len(self.scores)",
        "why": "A method that uses the object's own scores."
       }
      ],
      "result": "Student(\"Ana\", [80, 90]).average() returns 85.0."
     },
     "turn": {
      "q": "In a class, what is the name of the special method that runs when you create a new object? Type the name with underscores.",
      "a": [
       "__init__",
       "init"
      ],
      "hint": "It starts and ends with two underscores and sounds like \"initialize.\"",
      "sol": "__init__ runs when you make an object and sets up its attributes."
     },
     "field": {
      "client": "Client data model",
      "ask": "When a client's world has \"customers,\" \"orders\" and \"invoices,\" a class per idea keeps your code matching their words, which makes it easier to talk through with them."
     },
     "explain": "In your own words: what is the difference between a class and an object?",
     "quiz": [
      {
       "q": "What is a class?",
       "o": [
        "A blueprint for making objects",
        "A loop",
        "A file type",
        "A comment"
       ],
       "a": 0,
       "why": "Objects are built from it."
      },
      {
       "q": "What does self refer to inside a method?",
       "o": [
        "The object the method was called on",
        "The class name",
        "The Python file",
        "A global variable"
       ],
       "a": 0,
       "why": "self is the object itself."
      },
      {
       "q": "s = Student(\"Ana\") calls which method first?",
       "o": [
        "__init__",
        "__str__",
        "average",
        "main"
       ],
       "a": 0,
       "why": "__init__ sets up the new object."
      },
      {
       "q": "Data stored on an object is called…",
       "o": [
        "An attribute",
        "A comment",
        "A module",
        "A key"
       ],
       "a": 0,
       "why": "self.name is an attribute."
      },
      {
       "q": "When is a class a good idea?",
       "o": [
        "When functions keep sharing the same group of data",
        "Always",
        "Never",
        "For one-line scripts"
       ],
       "a": 0,
       "why": "Use it when it reduces confusion, not to look fancy."
      }
     ],
     "cards": [
      [
       "Class",
       "A blueprint for objects."
      ],
      [
       "Object",
       "One thing built from a class."
      ],
      [
       "Method",
       "A function inside a class."
      ],
      [
       "Attribute",
       "A piece of data stored on an object."
      ]
     ],
     "best": {
      "t": "CS50P · Week 8: Object-Oriented Programming",
      "u": "https://cs50.harvard.edu/python/weeks/8/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 8 covers classes, __init__, __str__, properties and inheritance.",
      "yt": {
       "id": "e4fwY9ZsxPw",
       "start": 1605,
       "end": 4273,
       "t": "CS50P - Lecture 8 - Object-Oriented Programming",
       "by": "CS50"
      }
     },
     "refresh": "py.classes"
    },
    {
     "id": "7-2",
     "t": "Et cetera: type hints, docstrings, *args and lambda",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-python-7-2.jpg",
     "imgAlt": "A leather toolroll opened on a walnut desk with brass tools neatly arranged",
     "why": "You hand your code to a client's engineer, and they have to guess what each function expects. <b>Type hints</b> say what type goes in and out. A <b>docstring</b> is a short note inside a function that says what it does. They are free, and they make you look like someone who ships.",
     "learn": [
      {
       "h": "Type hints",
       "p": [
        "After a parameter, <code>: type</code> says what it expects. After the parentheses, <code>-> type</code> says what it returns. Python does <b>not</b> enforce them when it runs, but editors and checkers use them to catch mistakes."
       ],
       "ex": "def fee(amount: float) -> float:"
      },
      {
       "h": "Docstrings",
       "p": [
        "A string as the first line of a function, in triple quotes. Say what it does, what goes in, and what comes back."
       ]
      },
      {
       "h": "*args and **kwargs",
       "p": [
        "<code>*args</code> collects extra positional arguments into a tuple. <code>**kwargs</code> collects extra named arguments into a dict. Useful when you wrap another function."
       ]
      },
      {
       "h": "lambda",
       "p": [
        "A <b>lambda</b> is a tiny function with no name, written on one line. It is handy for sort keys."
       ],
       "ex": "sorted(rows, key=lambda r: r[\"amt\"])"
      },
      {
       "h": "Command-line arguments",
       "p": [
        "The <code>argparse</code> module lets your script take options like <code>--file trades.csv</code> and prints a help message for free."
       ]
      }
     ],
     "worked": {
      "setup": "Document and hint the fee function.",
      "steps": [
       {
        "do": "def fee(amount: float) -> float:",
        "why": "Takes a float, returns a float."
       },
       {
        "do": "    \"\"\"Return 2 percent of amount.\"\"\"",
        "why": "The docstring tells the next person what it does."
       },
       {
        "do": "    return amount * 0.02",
        "why": "The body is unchanged."
       }
      ],
      "result": "Same behavior. Much easier to read and check."
     },
     "turn": {
      "q": "What symbol pair shows a function's return type, as in <code>def f(x) __ int:</code>? Type the two characters.",
      "a": [
       "->"
      ],
      "hint": "It looks like an arrow.",
      "sol": "The arrow -> followed by a type says what the function returns."
     },
     "field": {
      "client": "Code review with a client's team",
      "ask": "Hints and docstrings are the first thing a reviewer looks for. They make the handoff smoother and are what AI coding tools lean on to suggest the right changes."
     },
     "explain": "In your own words: if Python does not enforce type hints, why bother writing them?",
     "quiz": [
      {
       "q": "Does Python stop a program when a type hint is wrong?",
       "o": [
        "No, hints are not enforced at run time",
        "Yes, always",
        "Only for ints",
        "Only in functions"
       ],
       "a": 0,
       "why": "Tools can check them, but Python itself runs the code anyway."
      },
      {
       "q": "Where does a docstring go?",
       "o": [
        "As the first line inside the function",
        "After the function",
        "In a separate file",
        "In the import line"
       ],
       "a": 0,
       "why": "Triple-quoted text right under def."
      },
      {
       "q": "What does **kwargs collect?",
       "o": [
        "Extra named arguments as a dict",
        "Extra positional arguments as a tuple",
        "A single number",
        "Errors"
       ],
       "a": 0,
       "why": "*args is the tuple. **kwargs is the dict."
      },
      {
       "q": "A lambda is…",
       "o": [
        "A small unnamed function written on one line",
        "A loop",
        "A library",
        "A class"
       ],
       "a": 0,
       "why": "Often used as a sort key."
      },
      {
       "q": "Which module reads --options from the command line?",
       "o": [
        "argparse",
        "random",
        "json",
        "math"
       ],
       "a": 0,
       "why": "argparse also builds your help message."
      }
     ],
     "cards": [
      [
       "Type hint",
       "A label saying what type a value should be."
      ],
      [
       "Docstring",
       "A note inside a function that says what it does."
      ],
      [
       "lambda",
       "A tiny nameless function."
      ]
     ],
     "best": {
      "t": "CS50P · Week 9: Et Cetera",
      "u": "https://cs50.harvard.edu/python/weeks/9/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 9 covers type hints, docstrings, argparse, unpacking, *args and **kwargs, and more.",
      "yt": {
       "id": "6pgodt1mezg",
       "start": 1757,
       "end": 3294,
       "t": "CS50P - Lecture 9 - Et Cetera",
       "by": "CS50"
      }
     },
     "refresh": "py.etc"
    },
    {
     "id": "7-3",
     "t": "Calling a web API with requests",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "APIs",
     "lanes": [
      "S",
      "A",
      "I"
     ],
     "mins": 30,
     "img": "media/lesson-python-7-3.jpg",
     "imgAlt": "A brass pneumatic tube system with message canisters in a night library, leather and gold tones",
     "why": "Your client wants live exchange rates in their app, or their orders from another system. An <b>API</b> (application programming interface) is a way for one program to ask another for data over the internet. A <b>request</b> goes out and a <b>response</b> comes back, usually as JSON. Every AI model you will use is an API.",
     "learn": [
      {
       "h": "HTTP in one paragraph",
       "p": [
        "The web works by requests. <code>GET</code> asks for data. <code>POST</code> sends data. The response has a <b>status code</b>: <code>200</code> means OK, <code>404</code> not found, <code>401</code> not allowed, <code>429</code> too many requests, and <code>500</code> the server broke."
       ]
      },
      {
       "h": "requests",
       "p": [
        "<code>requests</code> is a third-party package (pip install requests). <code>r.status_code</code> is the status. <code>r.json()</code> turns a JSON body into a Python dict. Always set a <code>timeout</code>."
       ],
       "ex": "r = requests.get(url, timeout=10)"
      },
      {
       "h": "Check before you trust",
       "p": [
        "Call <code>r.raise_for_status()</code> to raise an error on a bad status, and wrap it in try/except. Never assume the response has the keys you expect."
       ]
      },
      {
       "h": "Keys, rate limits and cost",
       "p": [
        "Most APIs need a <b>key</b> (keep it in an environment variable, Lesson 6-5). Many limit how fast you may call, and AI APIs charge per use. Log your calls."
       ]
      },
      {
       "h": "Practice politely",
       "p": [
        "Use APIs and data you are allowed to use. Read the provider's terms. Do not hammer a free service with loops."
       ]
      }
     ],
     "worked": {
      "setup": "Fetch JSON and read one field, safely.",
      "steps": [
       {
        "do": "r = requests.get(url, timeout=10)",
        "why": "Send the request, give up after 10 seconds."
       },
       {
        "do": "r.raise_for_status()",
        "why": "Raises an error for 4xx and 5xx statuses."
       },
       {
        "do": "data = r.json(); print(data.get(\"name\"))",
        "why": ".get avoids a KeyError if the field is missing."
       }
      ],
      "result": "The program reads real data and survives a bad response."
     },
     "turn": {
      "q": "Which HTTP status code means \"OK, it worked\"? Type the number.",
      "a": [
       "200"
      ],
      "hint": "It is the famous 2xx code.",
      "sol": "200 means success. 404 means not found, 401 means not authorized, and 500 means a server error."
     },
     "field": {
      "client": "Integrating a client's tools",
      "ask": "Most FDE work is connecting systems: pull from their CRM, push to their spreadsheet, call an AI model. Timeouts, status checks and key handling are what make an integration reliable."
     },
     "explain": "In your own words: what do a status code and a response body each tell you?",
     "quiz": [
      {
       "q": "Which method asks a server for data?",
       "o": [
        "GET",
        "POST",
        "PUT",
        "SEND"
       ],
       "a": 0,
       "why": "GET reads. POST sends data."
      },
      {
       "q": "What does 404 mean?",
       "o": [
        "Not found",
        "OK",
        "Server error",
        "Not allowed"
       ],
       "a": 0,
       "why": "4xx codes are client-side problems."
      },
      {
       "q": "What does r.json() do?",
       "o": [
        "Parses the response body from JSON into Python",
        "Sends JSON",
        "Deletes JSON",
        "Prints the status"
       ],
       "a": 0,
       "why": "It returns a dict or list."
      },
      {
       "q": "Why set a timeout on requests.get?",
       "o": [
        "So your program does not hang forever",
        "It makes data larger",
        "It hides errors",
        "It is required for JSON"
       ],
       "a": 0,
       "why": "A stuck call can freeze your tool."
      },
      {
       "q": "Where should an API key be stored?",
       "o": [
        "In an environment variable",
        "In the code",
        "In the README",
        "In a commit message"
       ],
       "a": 0,
       "why": "Out of code, out of Git."
      }
     ],
     "cards": [
      [
       "API",
       "A way for programs to ask each other for data."
      ],
      [
       "Status code",
       "A number saying how the request went. 200 is OK."
      ],
      [
       "Timeout",
       "How long to wait before giving up."
      ],
      [
       "Rate limit",
       "The cap on how many requests you may send."
      ]
     ],
     "best": {
      "t": "CS50P · Week 4: Libraries",
      "u": "https://cs50.harvard.edu/python/weeks/4/",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Week 4 shows calling an API with the requests package and reading the JSON that comes back. For the full reference, see the requests Quickstart.",
      "yt": {
       "id": "MztLZWibctI",
       "start": 3206,
       "end": 4206,
       "t": "CS50P - Lecture 4 - Libraries",
       "by": "CS50"
      }
     },
     "lab": {
      "tool": "FDE Lab: HTTP and REST APIs",
      "u": "fde-lab.html#l-1.3",
      "mins": 10,
      "steps": [
       "Open the FDE Lab lesson on HTTP and REST APIs.",
       "Make one call and read the status code.",
       "Pull one field out of the JSON."
      ],
      "check": "You can explain a status code and read one field from a response."
     },
     "refresh": "py.requests"
    },
    {
     "id": "7-4",
     "t": "Calling an AI model and checking its answers",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "AI engineering",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 30,
     "img": "media/lesson-python-7-4.jpg",
     "imgAlt": "A brass inspection bench with a magnifier and a row of blank round gauges in a dim workshop",
     "why": "A client asks \"can the AI sort our support emails?\" An AI model answers in 3 seconds, but is it right? An <b>eval</b> (evaluation) is a set of test cases with known answers that you run the AI against, then you count how many it got right. This is your M2 project, and it is the single most valuable habit in AI work.",
     "learn": [
      {
       "h": "A model call is just an API call",
       "p": [
        "Send a request with your key, a model name and your prompt. Get JSON back and read the text out of it. Everything from Lessons 5-3, 6-5 and 7-3 applies."
       ]
      },
      {
       "h": "Ask for structure",
       "p": [
        "Tell the model to answer as JSON with named fields, then <code>json.loads</code> the answer inside try/except. Models sometimes return text that is almost JSON, so you must handle failure."
       ]
      },
      {
       "h": "Test cases and a pass rate",
       "p": [
        "Write 10 cases: an input and the answer you expect. Run each, compare, and print the <b>pass rate</b>. Include hard and weird inputs, not only easy ones."
       ]
      },
      {
       "h": "Read the failures",
       "p": [
        "The pass rate is a number. The failures are the lesson. Group them by cause, fix the prompt, and run again. Keep the cases fixed so you can see if you improved."
       ]
      },
      {
       "h": "Cost and honesty",
       "p": [
        "Log tokens and cost. Report the pass rate and the failures to the client plainly, even when it is not flattering."
       ]
      }
     ],
     "worked": {
      "setup": "Score a ticket classifier on 3 cases.",
      "steps": [
       {
        "do": "cases = [(\"refund please\", \"billing\"), (\"app crashes\", \"bug\"), (\"love it\", \"other\")]",
        "why": "Input and expected label."
       },
       {
        "do": "got = [classify(text) for text, _ in cases]",
        "why": "Run the model on each input."
       },
       {
        "do": "rate = sum(g == e for g, (_, e) in zip(got, cases)) / len(cases)",
        "why": "Count matches and divide by the total."
       }
      ],
      "result": "If 2 of 3 match, the pass rate is 0.67. Then you read the one miss."
     },
     "turn": {
      "q": "If a model passes 8 of 10 test cases, what is the pass rate as a percent? Type the number with a % sign.",
      "a": [
       "80%",
       "80"
      ],
      "hint": "Divide passed by total.",
      "sol": "8 divided by 10 is 0.8, which is 80%."
     },
     "field": {
      "client": "Your M2 project and every AI client",
      "ask": "Clients do not trust \"it seems to work.\" A pass rate from 10 to 50 real test cases, plus a list of failures, is what moves them from curious to signing."
     },
     "explain": "In your own words: why keep the test cases fixed when you change the prompt?",
     "quiz": [
      {
       "q": "What is an eval?",
       "o": [
        "A set of test cases with known answers that you score the AI against",
        "A prompt",
        "A type of model",
        "A bill"
       ],
       "a": 0,
       "why": "It measures quality with numbers."
      },
      {
       "q": "A model returns text that is almost JSON. What should your code do?",
       "o": [
        "Handle the parse error (try/except)",
        "Crash",
        "Trust it",
        "Ignore it"
       ],
       "a": 0,
       "why": "Output format is not guaranteed."
      },
      {
       "q": "Why include weird inputs in test cases?",
       "o": [
        "Because real clients send them",
        "To make the eval longer",
        "To confuse the model",
        "It is a rule"
       ],
       "a": 0,
       "why": "Easy cases hide the failures."
      },
      {
       "q": "The best use of failed test cases is…",
       "o": [
        "Group by cause, then improve the prompt or the code",
        "Delete them",
        "Hide them from the client",
        "Ignore them"
       ],
       "a": 0,
       "why": "Failures show what to fix next."
      },
      {
       "q": "Why keep the cases fixed between runs?",
       "o": [
        "So you can tell whether you improved",
        "To save money",
        "It is faster",
        "The model requires it"
       ],
       "a": 0,
       "why": "Same test, different results means real change."
      }
     ],
     "cards": [
      [
       "Eval",
       "A fixed set of test cases that scores an AI system."
      ],
      [
       "Pass rate",
       "Passed cases divided by total cases."
      ],
      [
       "Prompt",
       "The instructions and input you send to a model."
      ]
     ],
     "best": {
      "t": "Python docs · json module",
      "u": "https://docs.python.org/3/library/json.html",
      "by": "python.org",
      "tag": "Official docs",
      "s": "Model answers come back as text. This is the official page for parsing it with json.loads.",
      "yt": {
       "id": "KIGBsQqZcNA",
       "end": 200,
       "t": "Evaluate prompts in the Anthropic Console",
       "by": "Anthropic"
      }
     },
     "lab": {
      "tool": "Drill lab: Level 35, Test an AI Like a Client Would",
      "u": "python-output.html#level-35",
      "mins": 10,
      "steps": [
       "Open Level 35.",
       "Work through the M2 eval lesson.",
       "Compare your cases with your postgame-eval repo."
      ],
      "check": "You can explain your M2 pass rate and its failures in plain words."
     },
     "refresh": "py.api-ai"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: the tested, documented Gradebook on GitHub",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "Rebuild your Numeric Gradebook as a portfolio piece: planned, split into functions, tested with pytest, documented, and on GitHub.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Rebuild your Numeric Gradebook as a portfolio piece: planned, split into functions, tested with pytest, documented, and on GitHub."
     ]
    }
   ],
   "terms": [
    [
     "Spec",
     "A written description of what the tool must do."
    ],
    [
     "Boundary case",
     "A value right at the edge of a rule."
    ],
    [
     "README",
     "The front page of a project that explains it."
    ],
    [
     "Portfolio piece",
     "A project you can show to a client or employer."
    ]
   ],
   "fde": "This is your first piece of client-ready work. Same package you would hand a real client and show a recruiter.",
   "res": [
    {
     "t": "Python docs · Virtual Environments and Packages",
     "u": "https://docs.python.org/3/tutorial/venv.html",
     "s": "Set up your project folder the standard way before you write code.",
     "tag": "Official docs"
    },
    {
     "t": "pytest docs · Get Started",
     "u": "https://docs.pytest.org/en/stable/getting-started.html",
     "s": "The official pytest start guide: install, first test, run.",
     "tag": "Official docs"
    }
   ],
   "quiz": [
    {
     "q": "What do you do first in the capstone?",
     "o": [
      "Write who uses it, what goes in and what comes out",
      "Write all the code",
      "Open GitHub",
      "Install pandas"
     ],
     "a": 0,
     "why": "Plan first, then build."
    },
    {
     "q": "What belongs on a README's first screen?",
     "o": [
      "What it does and how to run it",
      "Your password",
      "A list of bugs",
      "Nothing"
     ],
     "a": 0,
     "why": "Fast to understand, fast to run."
    },
    {
     "q": "Which is a good function for the Gradebook?",
     "o": [
      "letter_grade(avg)",
      "do_all()",
      "stuff()",
      "x()"
     ],
     "a": 0,
     "why": "One clear job and a clear name."
    },
    {
     "q": "How many kinds of test cases should each function have?",
     "o": [
      "Normal, edge and bad-input",
      "Only normal",
      "None",
      "Only bad-input"
     ],
     "a": 0,
     "why": "Each kind catches different bugs."
    },
    {
     "q": "Which values are boundary cases for a grade cutoff at 90?",
     "o": [
      "89.99 and 90",
      "5 and 6",
      "1000 and 2000",
      "a and b"
     ],
     "a": 0,
     "why": "Bugs hide at the edges of the rule."
    },
    {
     "q": "Why open a pull request on your own project?",
     "o": [
      "To practice review and keep a clean history",
      "Because GitHub forces it",
      "To hide changes",
      "To delete branches"
     ],
     "a": 0,
     "why": "It is the same habit teams use."
    },
    {
     "q": "What should the repo ignore?",
     "o": [
      ".venv and .env",
      "The README",
      "Your tests",
      "Your code"
     ],
     "a": 0,
     "why": "Environment folders and secrets stay out of Git."
    },
    {
     "q": "What should never be in the repo?",
     "o": [
      "API keys and real student data",
      "Tests",
      "README",
      "requirements.txt"
     ],
     "a": 0,
     "why": "Secrets and private data stay out."
    },
    {
     "q": "Where do you record decisions like \"skip bad rows\"?",
     "o": [
      "In the README",
      "Nowhere",
      "In your head",
      "In a deleted file"
     ],
     "a": 0,
     "why": "The README is for the next person."
    },
    {
     "q": "What do hiring managers usually check first?",
     "o": [
      "README, tests and commit history",
      "File sizes",
      "Your wallpaper",
      "The license year"
     ],
     "a": 0,
     "why": "These show how you work."
    }
   ],
   "teach": "Explain this unit to a client who has never coded: what does each lesson let a program do?",
   "lessons": [
    {
     "id": "8-1",
     "t": "Capstone part 1: design the Gradebook",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "L"
     ],
     "mins": 40,
     "img": "media/lesson-python-8-1.jpg",
     "imgAlt": "Architect style plans of a small workshop pinned to a leather-topped drafting table under a brass lamp",
     "why": "You already passed the course with your Numeric Gradebook and Performance Analytics System. Now you rebuild it the FDE way, as something you could hand to a school office: planned, split into functions, tested, documented and on GitHub. Same idea, professional finish. This project is yours and is not a graded assignment, so use all of Units 1 to 6 freely.",
     "learn": [
      {
       "h": "Start with the client",
       "p": [
        "Write 3 sentences: who uses it, what goes in (a scores.csv), and what comes out (averages, letter grades, a class report). Then list 3 things it must refuse (negative scores, empty names, missing file)."
       ]
      },
      {
       "h": "Plan the functions",
       "p": [
        "Suggested split: <code>load_scores(path)</code> returns a list of dicts. <code>average(scores)</code>. <code>letter_grade(avg)</code>. <code>class_stats(rows)</code> returns min, max, mean and median. <code>write_report(rows, path)</code>. <code>main()</code> wires them together."
       ]
      },
      {
       "h": "Plan the data",
       "p": [
        "Decide the CSV columns (name, test1, test2, test3). Decide what a bad row means and whether to skip it or stop, and say so in the README."
       ]
      },
      {
       "h": "Plan the tests first",
       "p": [
        "List at least 8 test cases in plain words: normal, boundary (89.5 vs 90), empty list, bad input. You will turn each into a pytest function in part 2."
       ]
      },
      {
       "h": "Set up the repo",
       "p": [
        "Make a new GitHub repo, a virtual environment, a .gitignore, and a requirements.txt. First commit: just the plan."
       ]
      }
     ],
     "worked": {
      "setup": "Plan the letter_grade function before writing it.",
      "steps": [
       {
        "do": "Inputs: a number from 0 to 100. Output: \"A\", \"B\", \"C\", \"D\" or \"F\".",
        "why": "Name inputs and outputs first."
       },
       {
        "do": "Edge cases: 90 exactly, 89.99, 0, 100, -1, 101.",
        "why": "The boundaries are where bugs live."
       },
       {
        "do": "Decide: out-of-range raises ValueError.",
        "why": "You will test this with pytest.raises."
       }
      ],
      "result": "You have a spec before a single line of code."
     },
     "turn": {
      "q": "The project reads scores.csv. Which standard library module will you import to read it? Type the module name.",
      "a": [
       "csv"
      ],
      "hint": "You used it in Lesson 5-2.",
      "sol": "The csv module reads the file, and DictReader gives you a list of dict rows."
     },
     "field": {
      "client": "A school office as a client",
      "ask": "Practice client discovery on yourself: who is the user, what goes in, what comes out, what must it refuse? That is exactly how a first call with a real client goes."
     },
     "explain": "In your own words: describe the Gradebook to a school administrator in 3 sentences, with no jargon.",
     "quiz": [
      {
       "q": "What do you do first in the capstone?",
       "o": [
        "Write who uses it, what goes in and what comes out",
        "Write all the code",
        "Open GitHub",
        "Install pandas"
       ],
       "a": 0,
       "why": "Plan first, then build."
      },
      {
       "q": "Which is a good function for the Gradebook?",
       "o": [
        "letter_grade(avg)",
        "do_all()",
        "stuff()",
        "x()"
       ],
       "a": 0,
       "why": "One clear job and a clear name."
      },
      {
       "q": "Which values are boundary cases for a grade cutoff at 90?",
       "o": [
        "89.99 and 90",
        "5 and 6",
        "1000 and 2000",
        "a and b"
       ],
       "a": 0,
       "why": "Bugs hide at the edges of the rule."
      },
      {
       "q": "What should the repo ignore?",
       "o": [
        ".venv and .env",
        "The README",
        "Your tests",
        "Your code"
       ],
       "a": 0,
       "why": "Environment folders and secrets stay out of Git."
      },
      {
       "q": "Where do you record decisions like \"skip bad rows\"?",
       "o": [
        "In the README",
        "Nowhere",
        "In your head",
        "In a deleted file"
       ],
       "a": 0,
       "why": "The README is for the next person."
      }
     ],
     "cards": [
      [
       "Spec",
       "A written description of what the tool must do."
      ],
      [
       "Boundary case",
       "A value right at the edge of a rule."
      ]
     ],
     "best": {
      "t": "Python docs · Virtual Environments and Packages",
      "u": "https://docs.python.org/3/tutorial/venv.html",
      "by": "python.org",
      "tag": "Official docs",
      "s": "Set up your project folder the standard way before you write code."
     },
     "refresh": "py.design"
    },
    {
     "id": "8-2",
     "t": "Capstone part 2: test, document and ship",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "L",
      "I"
     ],
     "mins": 45,
     "img": "media/lesson-python-8-2.jpg",
     "imgAlt": "A finished brass instrument in a fitted leather case beside a wax-sealed rolled certificate under a lamp",
     "why": "A hiring manager gives your GitHub repo 2 minutes. They look at the README, the tests folder and the commit history. If those look professional, you get the call. This part is what turns \"I took a Python class\" into a portfolio piece.",
     "learn": [
      {
       "h": "Tests",
       "p": [
        "Turn your planned cases into <code>test_gradebook.py</code>. Run <code>pytest</code>. Aim for every function to have a normal case, an edge case and a bad-input case."
       ]
      },
      {
       "h": "README",
       "p": [
        "Include: what it does (2 sentences), how to install (<code>pip install -r requirements.txt</code>), how to run it, an example of the input CSV and the output, how to run the tests, and what it refuses to do."
       ]
      },
      {
       "h": "Commits",
       "p": [
        "Small commits with clear messages: \"Add letter_grade with boundary tests.\" Work on a branch and open a pull request even if you are the only person. Review your own diff."
       ]
      },
      {
       "h": "Polish",
       "p": [
        "Add type hints and docstrings (Lesson 7-2). Remove debugging prints. Make sure no secrets or real student names are in the repo."
       ]
      },
      {
       "h": "Show it",
       "p": [
        "Add a short note on what you would do for a real school: bigger files, a database, a web page. Link the repo from your resume and portfolio."
       ]
      }
     ],
     "worked": {
      "setup": "A strong first screen of the README.",
      "steps": [
       {
        "do": "Title and 2 sentences on what it does and for whom.",
        "why": "The reader decides in 10 seconds."
       },
       {
        "do": "An \"Install and run\" box of 3 commands.",
        "why": "If they can run it fast, they will."
       },
       {
        "do": "A \"Tests\" line: pytest, plus how many pass.",
        "why": "Proof it works."
       }
      ],
      "result": "The reader trusts the project before reading any code."
     },
     "turn": {
      "q": "Which command runs your tests from the terminal? Type the one word.",
      "a": [
       "pytest"
      ],
      "hint": "You installed it with pip in Lesson 6-5.",
      "sol": "Running pytest in the project folder finds test_*.py files and runs every test_ function."
     },
     "field": {
      "client": "Portfolio and client handoff",
      "ask": "The same package, tests plus README plus a clean history, is what you give a real client at the end of an engagement and what you show a recruiter."
     },
     "explain": "In your own words: what would make a stranger trust this repo in 2 minutes?",
     "quiz": [
      {
       "q": "What belongs on a README's first screen?",
       "o": [
        "What it does and how to run it",
        "Your password",
        "A list of bugs",
        "Nothing"
       ],
       "a": 0,
       "why": "Fast to understand, fast to run."
      },
      {
       "q": "How many kinds of test cases should each function have?",
       "o": [
        "Normal, edge and bad-input",
        "Only normal",
        "None",
        "Only bad-input"
       ],
       "a": 0,
       "why": "Each kind catches different bugs."
      },
      {
       "q": "Why open a pull request on your own project?",
       "o": [
        "To practice review and keep a clean history",
        "Because GitHub forces it",
        "To hide changes",
        "To delete branches"
       ],
       "a": 0,
       "why": "It is the same habit teams use."
      },
      {
       "q": "What should never be in the repo?",
       "o": [
        "API keys and real student data",
        "Tests",
        "README",
        "requirements.txt"
       ],
       "a": 0,
       "why": "Secrets and private data stay out."
      },
      {
       "q": "What do hiring managers usually check first?",
       "o": [
        "README, tests and commit history",
        "File sizes",
        "Your wallpaper",
        "The license year"
       ],
       "a": 0,
       "why": "These show how you work."
      }
     ],
     "cards": [
      [
       "README",
       "The front page of a project that explains it."
      ],
      [
       "Portfolio piece",
       "A project you can show to a client or employer."
      ]
     ],
     "best": {
      "t": "pytest docs · Get Started",
      "u": "https://docs.pytest.org/en/stable/getting-started.html",
      "by": "pytest.org",
      "tag": "Official docs",
      "s": "The official pytest start guide: install, first test, run.",
      "yt": {
       "id": "KBMiB-8P4Ns",
       "start": 775,
       "end": 1853,
       "t": "Lecture 6: Packaging and Shipping Code",
       "by": "Missing Semester"
      }
     },
     "lab": {
      "tool": "Your repo Project-1-python",
      "u": "https://github.com/jewlzworld11/Project-1-python",
      "mins": 10,
      "steps": [
       "Open your Project-1-python repo.",
       "Add tests and a README using this lesson.",
       "Commit on a branch and open a pull request."
      ],
      "check": "A stranger can install, run and test it in 5 minutes."
     },
     "refresh": "py.ship"
    }
   ]
  }
 ],
 "mission": {
  "title": "The Gradebook on GitHub",
  "why": "Turn your Fall project into a portfolio piece, the way you would deliver it to a client: planned, tested, documented and reviewed.",
  "steps": [
   "Write a 3-sentence spec: who uses it, what goes in (scores.csv), what comes out. List 3 things it must refuse.",
   "Create a GitHub repo, a virtual environment, a .gitignore and a requirements.txt.",
   "Split the work into functions: load_scores, average, letter_grade, class_stats, write_report, main.",
   "Write at least 8 pytest tests: normal, boundary, empty and bad input.",
   "Add type hints and docstrings. Remove debug prints. Make sure no real student data or secrets are in the repo.",
   "Write the README: what it does, install, run, test, example input and output, what it refuses.",
   "Work on a branch with small commits, then open a pull request and review your own diff."
  ],
  "deliver": "A GitHub repo link where a stranger can install, run and test the Gradebook in 5 minutes.",
  "stretch": "Add a second command that reads trades.csv and prints the average win and loss, reusing your functions."
 },
 "interview": [
  {
   "q": "What is the difference between print and return?",
   "a": "print shows a value to a person. return hands the value back to the code that called the function, so it can be used, saved or tested. I return from functions and print only at the edges of the program."
  },
  {
   "q": "How do you know code you wrote, or an AI wrote, is correct?",
   "a": "I write tests first or alongside: a normal case, edge cases and bad input. I run them with pytest, and I add a test for every bug I find. Tests are my proof, not my confidence."
  },
  {
   "q": "A client file crashes your script on row 4,000. What do you do?",
   "a": "Read the traceback from the bottom, find the row, and look at the data. Decide with the client whether bad rows should be skipped, fixed or stop the job. Catch the specific error, log the row number, and add a test with that row."
  },
  {
   "q": "How do you keep an API key safe?",
   "a": "It lives in an environment variable or a git-ignored .env file, never in code or commits. If one leaks, I revoke it, make a new one, and then fix the code."
  },
  {
   "q": "How would you show a client that an AI feature works?",
   "a": "I build an eval: a fixed set of test cases with known answers, run the model, and report the pass rate with the failures grouped by cause. I keep the cases fixed so changes are measurable."
  }
 ],
 "learner": "Juelz",
 "drill": {
  "u": "python-output.html",
  "t": "Drill Lab"
 },
 "crumb": "Python"
};
