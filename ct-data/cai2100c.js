/* CAI 2100C · Machine Learning Foundations · Summer 2027 · built to LESSON_STANDARD.md (12/13/2026).
   36 lessons in 9 units from the drafted set in master-trainer-drafts/CAI2100C (replaces the old 44-lesson placeholder map; the old Trade Outcome Predictor is now the capstone stretch).
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cai2100c.*). When the syllabus arrives: set syllabus.loaded = true and fill syllabus.info. */
window.CT = {
 "id": "cai2100c",
 "name": "Machine Learning Foundations",
 "code": "CAI 2100C",
 "term": "Summer 2027",
 "color": "#FF4FB0",
 "bg": "python",
 "title": [
  "ML",
  "Foundations"
 ],
 "lede": "Where you go from understanding AI to building it. <b>36 lessons in 9 units</b>: Python data tools, regression, classification, honest evaluation, unsupervised learning, ethics and deployment, with a Bachelor’s+ unit on PCA and backpropagation, and a lead-scoring capstone.",
 "why": [
  {
   "b": "For class",
   "s": "NumPy, pandas, matplotlib, learning types, regression, classifiers, evaluation, clustering, ethics and deploying a model."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering + Software: turn client data into predictions they can trust, and prove it."
  },
  {
   "b": "Summer pace",
   "s": "Compressed term. Do one unit every 2 to 3 days. The phone covers the lessons; the capstone code is built on the Mac."
  }
 ],
 "fde": {
  "big": "This is the core of the job: take messy client data, pick a sensible model, prove it works on data it never saw, and ship it. Everything after this class builds on it.",
  "lanes": {
   "A": "Choosing, training and evaluating models.",
   "S": "Python data tools: pandas, NumPy, scikit-learn.",
   "L": "Explaining accuracy and limits to a client honestly."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CAI2100C%20Machine%20Learning%20Foundations.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Prereqs",
    "CAI 1001C + COP 1047C"
   ],
   [
    "Tools",
    "Python, Jupyter/Colab, scikit-learn"
   ]
  ]
 },
 "path": [
  {
   "t": "Kaggle Learn: Intro to Machine Learning",
   "u": "https://www.kaggle.com/code/dansbecker/how-models-work",
   "s": "Short hands-on notebooks: models, validation, forests. Free account needed.",
   "tag": "Free",
   "start": {
    "u": "https://www.kaggle.com/code/dansbecker/how-models-work",
    "t": "Start lesson 1 ›"
   }
  },
  {
   "t": "Google Machine Learning Crash Course",
   "u": "https://developers.google.com/machine-learning/crash-course",
   "s": "Loss, overfitting, splits, classification metrics, with visuals. The Go deeper links open its exact pages.",
   "tag": "Free",
   "start": {
    "u": "https://developers.google.com/machine-learning/crash-course/linear-regression",
    "t": "Start with linear regression ›"
   }
  },
  {
   "t": "scikit-learn user guide",
   "u": "https://scikit-learn.org/stable/modules/linear_model.html",
   "s": "The official guide to the library you use all class. Each lesson links to its exact page.",
   "tag": "Free"
  },
  {
   "t": "StatQuest with Josh Starmer",
   "u": "https://www.youtube.com/@statquest",
   "s": "Clear short videos on every algorithm; the lessons link the exact ones.",
   "tag": "Free video"
  },
  {
   "t": "Machine Learning Specialization (Andrew Ng)",
   "u": "https://www.deeplearning.ai/specializations/machine-learning",
   "s": "The classic course this class follows. The outline page lists weeks; check at enrollment what is free to audit.",
   "tag": "Check at enrollment"
  }
 ],
 "units": [
  {
   "id": "tools",
   "title": "Python data toolkit",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "NumPy, pandas, cleaning, describing and plotting data. Everything later in the class sits on these five lessons.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "NumPy, pandas, cleaning, describing and plotting data. Everything later in the class sits on these five lessons."
     ]
    }
   ],
   "terms": [
    [
     "list",
     "A list can hold anything: numbers, words, other lists."
    ],
    [
     "array",
     "An array holds one type, so NumPy can do math on the whole thing at once."
    ],
    [
     "Shape",
     "Shape is the size of each direction: (3, 4) means 3 rows and 4 columns."
    ],
    [
     "boolean indexing",
     "This row filter is called boolean indexing."
    ],
    [
     "Drop",
     "Drop the row when little is missing."
    ],
    [
     "Fill",
     "Fill (impute) with the median or a typical value when dropping would lose too much."
    ],
    [
     "median",
     "The median is the middle value and the mean is the average."
    ],
    [
     "IQR",
     "The IQR (interquartile range) is the 75th percentile minus the 25th percentile and shows the spread of the middle half."
    ]
   ],
   "fde": "Every client project starts with their messy spreadsheet. You load it, clean it and describe it before anyone says the word model.",
   "res": [
    {
     "t": "NumPy: the absolute basics for beginners",
     "u": "https://numpy.org/doc/stable/user/absolute_beginners.html",
     "s": "NumPy docs",
     "tag": "Free"
    },
    {
     "t": "10 minutes to pandas",
     "u": "https://pandas.pydata.org/docs/user_guide/10min.html",
     "s": "pandas docs",
     "tag": "Free"
    },
    {
     "t": "Working with missing data: dropping",
     "u": "https://pandas.pydata.org/docs/user_guide/missing_data.html#dropping-missing-data",
     "s": "pandas docs",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What does np.array([1,2,3]) * 3 give?",
     "o": [
      "[3 6 9]",
      "[1 2 3 1 2 3 1 2 3]",
      "[1 2 3 3]",
      "An error"
     ],
     "a": 0,
     "why": "Arrays multiply item by item."
    },
    {
     "q": "What is a CSV file?",
     "o": [
      "A type of model",
      "Plain text with values separated by commas",
      "A picture of a table",
      "A Python program"
     ],
     "a": 1,
     "why": "It is text, easy to move between tools."
    },
    {
     "q": "df.isna().sum() tells you...",
     "o": [
      "The column types",
      "The row count",
      "How many blanks each column has",
      "The average"
     ],
     "a": 2,
     "why": "isna marks blanks; sum counts them."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "1-1",
     "t": "NumPy arrays vs lists",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A client sends 50,000 daily sales numbers and asks for each one with 8% tax added. With a plain Python list you write a loop. With a <b>NumPy array</b> (a grid of same-type numbers built for fast math) you write one line.",
     "learn": [
      {
       "h": "Lists vs arrays",
       "p": [
        "A <b>list</b> can hold anything: numbers, words, other lists. An <b>array</b> holds one type, so NumPy can do math on the whole thing at once.",
        "Multiply a list by 2 and it repeats the list. Multiply an array by 2 and every number doubles."
       ]
      },
      {
       "h": "Shape and indexing",
       "p": [
        "<b>Shape</b> is the size of each direction: (3, 4) means 3 rows and 4 columns. Pick a value with a[row, col]. Counting starts at 0."
       ]
      }
     ],
     "worked": {
      "setup": "Given a = np.array([10, 20, 30]), what is a * 2, and what is [10, 20, 30] * 2 for the plain list?",
      "steps": [
       {
        "do": "a * 2 doubles each value: [20 40 60].",
        "why": "NumPy applies the math to every item. This is called vectorized math."
       },
       {
        "do": "The list [10,20,30] * 2 repeats the list: [10,20,30,10,20,30].",
        "why": "On a list, * means repeat."
       }
      ],
      "result": "Array: [20 40 60]. List: [10, 20, 30, 10, 20, 30]."
     },
     "turn": {
      "q": "A NumPy array has shape (2, 3). How many values does it hold in total? Type a number.",
      "a": [
       "6"
      ],
      "hint": "Rows times columns: 2 times 3.",
      "sol": "2 rows × 3 columns = 6 values."
     },
     "field": {
      "client": "Sales clean-up for a small business",
      "ask": "You apply tax, discounts or unit changes to thousands of rows at once and the client sees one fast result."
     },
     "explain": "In your own words: why is an array faster and safer for math than a list?",
     "quiz": [
      {
       "q": "What does np.array([1,2,3]) * 3 give?",
       "o": [
        "[3 6 9]",
        "[1 2 3 1 2 3 1 2 3]",
        "[1 2 3 3]",
        "An error"
       ],
       "a": 0,
       "why": "Arrays multiply item by item."
      },
      {
       "q": "A list can hold mixed types. An array...",
       "o": [
        "Must be empty",
        "Holds one type",
        "Holds only text",
        "Cannot be changed"
       ],
       "a": 1,
       "why": "One type is what makes array math fast."
      },
      {
       "q": "Shape (4, 5) means...",
       "o": [
        "20 rows",
        "4 columns only",
        "4 rows, 5 columns",
        "5 rows, 4 columns"
       ],
       "a": 2,
       "why": "Shape lists rows first."
      },
      {
       "q": "In a = np.array([7, 8, 9]), a[0] is...",
       "o": [
        "8",
        "9",
        "0",
        "7"
       ],
       "a": 3,
       "why": "Python counts from 0."
      },
      {
       "q": "Why use NumPy for a million numbers?",
       "o": [
        "Whole-array math is much faster than a Python loop",
        "Lists cannot hold numbers",
        "It prints prettier",
        "It needs no import"
       ],
       "a": 0,
       "why": "Speed is the main reason."
      }
     ],
     "cards": [
      [
       "list",
       "A list can hold anything: numbers, words, other lists."
      ],
      [
       "array",
       "An array holds one type, so NumPy can do math on the whole thing at once."
      ],
      [
       "Shape",
       "Shape is the size of each direction: (3, 4) means 3 rows and 4 columns."
      ]
     ],
     "best": {
      "t": "NumPy: the absolute basics for beginners",
      "u": "https://numpy.org/doc/stable/user/absolute_beginners.html",
      "by": "NumPy docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 25,
      "yt": {
       "id": "QUT1VHiLmmI",
       "t": "Python NumPy Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "img": "media/lesson-cai2100c-1-1.jpg",
     "imgAlt": "Brass abacus and ruler on a desk",
     "refresh": "cai2100c.numpy"
    },
    {
     "id": "1-2",
     "t": "pandas: from CSV to data frame",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "The client's leads live in a spreadsheet exported as <b>CSV</b> (plain text, values separated by commas). Your first move on every job is to load it into a <b>data frame</b>, which is a table with named columns.",
     "learn": [
      {
       "h": "Load and look",
       "p": [
        "pd.read_csv('leads.csv') loads the file. Then look before you trust it: df.head() shows the first 5 rows, df.shape gives (rows, columns), df.info() lists columns and types."
       ]
      },
      {
       "h": "Pick columns and rows",
       "p": [
        "df['age'] gets one column. df[df['age'] > 30] keeps only rows where the test is true. This row filter is called <b>boolean indexing</b>."
       ]
      }
     ],
     "worked": {
      "setup": "A data frame df has 200 rows and 6 columns. What does df.shape return, and which call shows only the first 5 rows?",
      "steps": [
       {
        "do": "df.shape returns (200, 6): rows first.",
        "why": "Same rule as NumPy."
       },
       {
        "do": "df.head() shows the first 5 rows.",
        "why": "Always look before you trust."
       }
      ],
      "result": "(200, 6) and df.head()."
     },
     "turn": {
      "q": "Which call loads a file called leads.csv into a data frame? Type the call, like pd.read_csv('x.csv').",
      "a": [
       "pd.read_csv('leads.csv')",
       "pd.read_csv(\"leads.csv\")"
      ],
      "hint": "It starts with pd. and the word read.",
      "sol": "pd.read_csv('leads.csv')"
     },
     "field": {
      "client": "Lead list for a client",
      "ask": "You load the client's export, check its shape and head, and tell them what you see before modeling anything."
     },
     "explain": "Why look at df.head() and df.info() before doing any math?",
     "quiz": [
      {
       "q": "What is a CSV file?",
       "o": [
        "A type of model",
        "Plain text with values separated by commas",
        "A picture of a table",
        "A Python program"
       ],
       "a": 1,
       "why": "It is text, easy to move between tools."
      },
      {
       "q": "df.head() shows...",
       "o": [
        "The last row",
        "A chart",
        "The first 5 rows",
        "The column names only"
       ],
       "a": 2,
       "why": "head() = top rows."
      },
      {
       "q": "df['price'] gives you...",
       "o": [
        "One row",
        "The whole table",
        "The row count",
        "One column"
       ],
       "a": 3,
       "why": "Square brackets with a name pick a column."
      },
      {
       "q": "df[df['age'] > 30] returns...",
       "o": [
        "Rows where age is over 30",
        "Only the age column",
        "Rows under 30",
        "The average age"
       ],
       "a": 0,
       "why": "The inner test makes a true/false list that filters rows."
      },
      {
       "q": "df.shape of (200, 6) means...",
       "o": [
        "Six files",
        "200 rows, 6 columns",
        "6 rows, 200 columns",
        "1,200 rows"
       ],
       "a": 1,
       "why": "Rows first."
      }
     ],
     "cards": [
      [
       "boolean indexing",
       "This row filter is called boolean indexing."
      ]
     ],
     "best": {
      "t": "10 minutes to pandas",
      "u": "https://pandas.pydata.org/docs/user_guide/10min.html",
      "by": "pandas docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20,
      "yt": {
       "id": "ZyhVh-qRZPA",
       "t": "Python Pandas Tutorial (Part 1): Getting Started with Data Analysis",
       "by": "Corey Schafer"
      }
     },
     "img": "media/lesson-cai2100c-1-2.jpg",
     "imgAlt": "Open card-catalog drawer",
     "refresh": "cai2100c.pandas"
    },
    {
     "id": "1-3",
     "t": "Cleaning: missing data, errors and outliers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "A real client file has blanks, a customer aged 240 and a price of -5. <b>Missing data</b> (blank values, shown as NaN), <b>errors</b> (impossible values) and <b>outliers</b> (real but extreme values) will quietly wreck a model if you skip cleaning.",
     "learn": [
      {
       "h": "Find it first",
       "p": [
        "df.isna().sum() counts blanks per column. df.describe() shows min and max, which exposes impossible values fast."
       ]
      },
      {
       "h": "Choose a fix and write it down",
       "p": [
        "<b>Drop</b> the row when little is missing. <b>Fill</b> (impute) with the median or a typical value when dropping would lose too much. Never fix silently: tell the client what you changed.",
        "An outlier is not always wrong. A $50,000 order may be real. Check the source before you delete it."
       ]
      }
     ],
     "worked": {
      "setup": "A column of ages has these values: 25, 31, 29, 240, 33. Which value is an error, and would you fill it with the mean or the median of the others?",
      "steps": [
       {
        "do": "240 is not a possible human age, so it is an error.",
        "why": "Impossible values are errors, not outliers."
       },
       {
        "do": "Use the median of the others: 25, 29, 31, 33 gives (29+31)/2 = 30.",
        "why": "The median ignores extremes, so it is the safer fill."
       }
      ],
      "result": "240 is the error. Fill with 30."
     },
     "turn": {
      "q": "Values: 10, 12, 11, 13, and one blank. You fill the blank with the median of the four known values. What number do you use? (Average the middle two.)",
      "a": [
       "11.5"
      ],
      "hint": "Sort first: 10, 11, 12, 13. The middle two are 11 and 12.",
      "sol": "(11 + 12) / 2 = 11.5."
     },
     "field": {
      "client": "Messy sales export",
      "ask": "You return a short cleaning log: what was missing, what you filled, what you dropped and why."
     },
     "explain": "Explain the difference between an error and an outlier in your own words.",
     "quiz": [
      {
       "q": "df.isna().sum() tells you...",
       "o": [
        "The column types",
        "The row count",
        "How many blanks each column has",
        "The average"
       ],
       "a": 2,
       "why": "isna marks blanks; sum counts them."
      },
      {
       "q": "An age of 240 is best called...",
       "o": [
        "A normal outlier",
        "A correct value",
        "A category",
        "An error"
       ],
       "a": 3,
       "why": "Impossible values are errors."
      },
      {
       "q": "Why is the median often better than the mean for filling?",
       "o": [
        "Extreme values do not pull it",
        "It is always larger",
        "It needs no math",
        "It is always a whole number"
       ],
       "a": 0,
       "why": "Outliers drag the mean but barely move the median."
      },
      {
       "q": "Before deleting an outlier you should...",
       "o": [
        "Rename it",
        "Check whether it is real",
        "Delete it at once",
        "Multiply it by 2"
       ],
       "a": 1,
       "why": "A big real order is still real."
      },
      {
       "q": "A good cleaning habit is...",
       "o": [
        "Delete all blanks always",
        "Never look at the data",
        "Write down every change",
        "Fix silently"
       ],
       "a": 2,
       "why": "The client must be able to audit what you did."
      }
     ],
     "cards": [
      [
       "Drop",
       "Drop the row when little is missing."
      ],
      [
       "Fill",
       "Fill (impute) with the median or a typical value when dropping would lose too much."
      ]
     ],
     "best": {
      "t": "Working with missing data: dropping",
      "u": "https://pandas.pydata.org/docs/user_guide/missing_data.html#dropping-missing-data",
      "by": "pandas docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "KdmPHEnPJPs",
       "t": "Python Pandas Tutorial (Part 9): Cleaning Data",
       "by": "Corey Schafer"
      }
     },
     "img": "media/lesson-cai2100c-1-3.jpg",
     "imgAlt": "Sieve separating stones from coins",
     "refresh": "cai2100c.clean"
    },
    {
     "id": "1-4",
     "t": "Describing data: percentiles, boxplots, histograms",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "Before any model you can answer a client with just a summary: \"half your orders are under $40, and the top 10% are over $200.\" That sentence uses a <b>percentile</b> (the value below which a given share of the data falls).",
     "learn": [
      {
       "h": "Center and spread",
       "p": [
        "The <b>median</b> is the middle value and the <b>mean</b> is the average. The <b>IQR</b> (interquartile range) is the 75th percentile minus the 25th percentile and shows the spread of the middle half."
       ]
      },
      {
       "h": "Boxplot and histogram",
       "p": [
        "A <b>boxplot</b> draws the median, the box from the 25th to 75th percentile and dots for far-out points. A <b>histogram</b> counts how many values fall in each bin so you see the shape: bunched, skewed or two humps."
       ]
      }
     ],
     "worked": {
      "setup": "Data sorted: 2, 4, 6, 8, 10, 12, 14, 16, 18. Find the median.",
      "steps": [
       {
        "do": "There are 9 values, so the median is the 5th one.",
        "why": "(9 + 1) / 2 = 5th."
       },
       {
        "do": "The 5th value is 10.",
        "why": "Median = 10."
       }
      ],
      "result": "10"
     },
     "turn": {
      "q": "Data: 1, 3, 5, 7, 9, 11, 13. Find the median. Type a number.",
      "a": [
       "7"
      ],
      "hint": "Seven values, so take the 4th.",
      "sol": "The 4th of 7 sorted values is 7."
     },
     "field": {
      "client": "Order amounts for an online shop",
      "ask": "You report median and IQR so one huge order does not mislead the client."
     },
     "explain": "When would you report the median instead of the mean?",
     "quiz": [
      {
       "q": "The 50th percentile equals the...",
       "o": [
        "Mean",
        "Maximum",
        "Mode",
        "Median"
       ],
       "a": 3,
       "why": "Half the data is below the median."
      },
      {
       "q": "The box in a boxplot runs from the...",
       "o": [
        "25th to the 75th percentile",
        "Minimum to maximum",
        "Mean to median",
        "0th to 50th percentile"
       ],
       "a": 0,
       "why": "That box is the IQR."
      },
      {
       "q": "A histogram shows...",
       "o": [
        "Model accuracy",
        "How many values fall in each bin",
        "Only the average",
        "Row names"
       ],
       "a": 1,
       "why": "It shows the shape of the data."
      },
      {
       "q": "A few huge values pull up the...",
       "o": [
        "IQR",
        "Minimum",
        "Mean",
        "Median"
       ],
       "a": 2,
       "why": "The mean uses every value, so extremes drag it."
      },
      {
       "q": "Values 4, 6, 8, 10: IQR needs which two numbers?",
       "o": [
        "Min and max",
        "Mean and median",
        "First and last row",
        "25th and 75th percentiles"
       ],
       "a": 3,
       "why": "IQR = Q3 minus Q1."
      }
     ],
     "cards": [
      [
       "median",
       "The median is the middle value and the mean is the average."
      ],
      [
       "IQR",
       "The IQR (interquartile range) is the 75th percentile minus the 25th percentile and shows the spread of the middle half."
      ],
      [
       "boxplot",
       "A boxplot draws the median, the box from the 25th to 75th percentile and dots for far-out points."
      ],
      [
       "histogram",
       "A histogram counts how many values fall in each bin so you see the shape: bunched, skewed or two humps."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics: book page (chapters on summarizing data)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics (free book)",
      "tag": "Free",
      "s": "Official page for this topic (course outline, starts partway in)."
     },
     "img": "media/lesson-cai2100c-1-4.jpg",
     "imgAlt": "Dividers measuring marks on a ledger",
     "refresh": "cai2100c.describe"
    },
    {
     "id": "1-5",
     "t": "matplotlib charts that tell the truth",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A chart can mislead without a single wrong number: cut the y-axis and a 2% rise looks like a tripling. In client work a chart is a promise, so it needs honest axes, labels and the right type.",
     "learn": [
      {
       "h": "Pick the right chart",
       "p": [
        "<b>Line</b> for change over time. <b>Bar</b> to compare categories. <b>Scatter</b> to see if two numbers move together. <b>Histogram</b> for the shape of one number."
       ]
      },
      {
       "h": "Honesty checklist",
       "p": [
        "Label both axes with units, give a title, start bar charts at zero, and do not use more colors than you need. In matplotlib: plt.plot(x, y), plt.xlabel('...'), plt.title('...'), plt.show()."
       ]
      }
     ],
     "worked": {
      "setup": "You want to show whether ad spend and sales rise together across 40 stores. Which chart type fits?",
      "steps": [
       {
        "do": "Two numbers per store, and you want to see whether they move together.",
        "why": "That is a relationship question."
       },
       {
        "do": "A scatter plot fits.",
        "why": "Each dot is one store."
       }
      ],
      "result": "Scatter plot."
     },
     "turn": {
      "q": "Which matplotlib function sets the label under the horizontal axis? Type its name with the plt. prefix and no brackets.",
      "a": [
       "plt.xlabel"
      ],
      "hint": "It starts with plt.x",
      "sol": "plt.xlabel sets the horizontal (x) axis label; plt.ylabel does the vertical one."
     },
     "field": {
      "client": "Monthly report charts",
      "ask": "You hand the client a chart with units and a zero baseline so nobody reads a small change as a big one."
     },
     "explain": "Name two ways a chart can mislead while every number in it is correct.",
     "quiz": [
      {
       "q": "To compare sales across 5 regions, use a...",
       "o": [
        "Bar chart",
        "Pie of 40 slices",
        "Scatter of dates",
        "Histogram of names"
       ],
       "a": 0,
       "why": "Bars compare categories."
      },
      {
       "q": "Bar charts should start at...",
       "o": [
        "The mean",
        "Zero",
        "The smallest value",
        "Any number"
       ],
       "a": 1,
       "why": "A cut baseline exaggerates differences."
      },
      {
       "q": "plt.show() does what?",
       "o": [
        "Trains a model",
        "Deletes a plot",
        "Displays the figure",
        "Saves a CSV"
       ],
       "a": 2,
       "why": "It draws the chart."
      },
      {
       "q": "A scatter plot is for...",
       "o": [
        "Counting words",
        "Showing one category",
        "Naming columns",
        "Seeing if two numbers move together"
       ],
       "a": 3,
       "why": "Each dot has an x and a y."
      },
      {
       "q": "Every client chart needs...",
       "o": [
        "Labeled axes with units",
        "A rainbow of colors",
        "No title",
        "A cut-off y-axis"
       ],
       "a": 0,
       "why": "Labels make it checkable."
      }
     ],
     "cards": [
      [
       "Line",
       "Line for change over time."
      ],
      [
       "Bar",
       "Bar to compare categories."
      ],
      [
       "Scatter",
       "Scatter to see if two numbers move together."
      ],
      [
       "Histogram",
       "Histogram for the shape of one number."
      ]
     ],
     "best": {
      "t": "Quick start: labelling plots",
      "u": "https://matplotlib.org/stable/users/explain/quick_start.html#labelling-plots",
      "by": "Matplotlib docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "UO98lJQ3QGI",
       "t": "Matplotlib Tutorial (Part 1): Creating and Customizing Our First Plots",
       "by": "Corey Schafer"
      }
     },
     "img": "media/lesson-cai2100c-1-5.jpg",
     "imgAlt": "Pantograph drawing on graph paper",
     "refresh": "cai2100c.plot"
    }
   ]
  },
  {
   "id": "big",
   "title": "ML big picture",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Frame the problem, know the three kinds of learning, follow the workflow and map the system around a model.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Frame the problem, know the three kinds of learning, follow the workflow and map the system around a model."
     ]
    }
   ],
   "terms": [
    [
     "target",
     "1) The target: the thing you predict."
    ],
    [
     "inputs",
     "2) The inputs (features) you have at prediction time."
    ],
    [
     "decision",
     "3) The decision the prediction changes."
    ],
    [
     "success measure",
     "4) The success measure in plain numbers."
    ],
    [
     "labels",
     "The data has the right answers (labels)."
    ],
    [
     "regression",
     "Two flavors: regression predicts a number, classification predicts a category."
    ],
    [
     "Unsupervised",
     "Unsupervised: no labels; find structure such as groups (clustering)."
    ],
    [
     "Reinforcement",
     "Reinforcement: an agent acts, gets rewards or penalties and learns a policy over time."
    ]
   ],
   "fde": "You write the problem in one line and map the people around the model before building anything.",
   "res": [
    {
     "t": "User Needs + Defining Success",
     "u": "https://pair.withgoogle.com/chapter/user-needs/",
     "s": "Google People + AI Guidebook",
     "tag": "Free"
    },
    {
     "t": "The types of machine learning",
     "u": "https://course.elementsofai.com/4/1",
     "s": "Elements of AI (Univ. of Helsinki)",
     "tag": "Free"
    },
    {
     "t": "ML Phase I: your first pipeline",
     "u": "https://developers.google.com/machine-learning/guides/rules-of-ml#ml_phase_i_your_first_pipeline",
     "s": "Google Rules of Machine Learning",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The target is...",
     "o": [
      "The chart type",
      "What the model predicts",
      "The input columns",
      "The client's name"
     ],
     "a": 1,
     "why": "Target = answer column."
    },
    {
     "q": "Regression predicts...",
     "o": [
      "A group",
      "A reward",
      "A number",
      "A category"
     ],
     "a": 2,
     "why": "Number in, number out."
    },
    {
     "q": "What comes right after cleaning and exploring?",
     "o": [
      "Deploying",
      "Monitoring",
      "Celebrating",
      "Splitting the data"
     ],
     "a": 3,
     "why": "Split before you train."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Problem statement and scope",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A client says \"use AI to grow sales.\" That is not a problem yet. A <b>problem statement</b> says what you predict, from what data, for whom, and how you will know it works.",
     "learn": [
      {
       "h": "The four parts",
       "p": [
        "1) The <b>target</b>: the thing you predict. 2) The <b>inputs</b> (features) you have at prediction time. 3) The <b>decision</b> the prediction changes. 4) The <b>success measure</b> in plain numbers."
       ]
      },
      {
       "h": "Scope means saying no",
       "p": [
        "Write what is out of scope. A model that ranks leads is not a model that writes emails. A small clear scope ships; a vague one stalls."
       ]
      }
     ],
     "worked": {
      "setup": "Rewrite \"use AI to grow sales\" as a target, inputs, decision and success measure for a lead-scoring model.",
      "steps": [
       {
        "do": "Target: will this lead buy within 30 days (yes/no).",
        "why": "One yes/no column."
       },
       {
        "do": "Inputs: source, company size, pages visited. Decision: which leads the sales rep calls first. Success: more of the leads called first actually buy.",
        "why": "Each part is checkable."
       }
      ],
      "result": "Target = buys in 30 days; inputs = lead facts known today; decision = call order; success = higher buy rate among top-ranked leads."
     },
     "turn": {
      "q": "In a lead-scoring model, what is the target? Type one word: the thing the model predicts, a yes/no about the lead (hint: buy).",
      "a": [
       "buy",
       "buys",
       "purchase"
      ],
      "hint": "What does the sales team want to know about each lead?",
      "sol": "The target is whether the lead buys (yes or no) in a set time."
     },
     "field": {
      "client": "Lead scoring for a service business",
      "ask": "The first call with a client is spent turning a wish into these four parts before any code."
     },
     "explain": "Pick any app idea and write its target and success measure in two sentences.",
     "quiz": [
      {
       "q": "The target is...",
       "o": [
        "The chart type",
        "What the model predicts",
        "The input columns",
        "The client's name"
       ],
       "a": 1,
       "why": "Target = answer column."
      },
      {
       "q": "A feature is...",
       "o": [
        "A bug",
        "A file name",
        "An input the model uses",
        "The final answer"
       ],
       "a": 2,
       "why": "Features go in; the target comes out."
      },
      {
       "q": "Why list what is out of scope?",
       "o": [
        "It adds work",
        "It hides risks",
        "It is only for legal",
        "It keeps the project finishable"
       ],
       "a": 3,
       "why": "Clear limits ship faster."
      },
      {
       "q": "A success measure must be...",
       "o": [
        "Checkable with numbers",
        "A feeling",
        "Secret",
        "Decided after launch"
       ],
       "a": 0,
       "why": "Otherwise you cannot know if it worked."
      },
      {
       "q": "Inputs must be known...",
       "o": [
        "Next year",
        "At the time of prediction",
        "Only after the outcome",
        "Never"
       ],
       "a": 1,
       "why": "Using future facts is leakage; see lesson 21."
      }
     ],
     "cards": [
      [
       "target",
       "1) The target: the thing you predict."
      ],
      [
       "inputs",
       "2) The inputs (features) you have at prediction time."
      ],
      [
       "decision",
       "3) The decision the prediction changes."
      ],
      [
       "success measure",
       "4) The success measure in plain numbers."
      ]
     ],
     "best": {
      "t": "User Needs + Defining Success",
      "u": "https://pair.withgoogle.com/chapter/user-needs/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "img": "media/lesson-cai2100c-2-1.jpg",
     "imgAlt": "Notebook with empty frame and ruler",
     "refresh": "cai2100c.problem"
    },
    {
     "id": "2-2",
     "t": "Supervised, unsupervised and reinforcement learning",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "Your client has past sales with outcomes, a pile of untagged customer notes, and a delivery robot. Those are three different kinds of problem, so they need three kinds of learning.",
     "learn": [
      {
       "h": "Supervised",
       "p": [
        "The data has the right answers (<b>labels</b>). The model learns to predict them. Two flavors: <b>regression</b> predicts a number, <b>classification</b> predicts a category."
       ]
      },
      {
       "h": "Unsupervised and reinforcement",
       "p": [
        "<b>Unsupervised</b>: no labels; find structure such as groups (clustering). <b>Reinforcement</b>: an agent acts, gets rewards or penalties and learns a policy over time."
       ]
      }
     ],
     "worked": {
      "setup": "Classify: (a) predict next month's revenue, (b) group customers by behavior with no labels, (c) a program learns to play a game from points scored.",
      "steps": [
       {
        "do": "(a) has a numeric answer to learn from past data: supervised regression.",
        "why": "Number target."
       },
       {
        "do": "(b) no labels: unsupervised. (c) reward from actions: reinforcement.",
        "why": "Match the data to the method."
       }
      ],
      "result": "(a) supervised regression, (b) unsupervised clustering, (c) reinforcement learning."
     },
     "turn": {
      "q": "Spam or not spam: is this supervised, unsupervised or reinforcement? Type one word.",
      "a": [
       "supervised"
      ],
      "hint": "Do past emails come with the right answer attached?",
      "sol": "Past emails are labeled spam or not, so it is supervised (classification)."
     },
     "field": {
      "client": "Predictive maintenance for a factory",
      "ask": "You decide which kind of learning fits before you choose any tool."
     },
     "explain": "Give one business example for each of the three kinds of learning.",
     "quiz": [
      {
       "q": "Regression predicts...",
       "o": [
        "A group",
        "A reward",
        "A number",
        "A category"
       ],
       "a": 2,
       "why": "Number in, number out."
      },
      {
       "q": "Classification predicts...",
       "o": [
        "A mean",
        "A slope",
        "A time",
        "A category"
       ],
       "a": 3,
       "why": "Like spam or not spam."
      },
      {
       "q": "Clustering is...",
       "o": [
        "Unsupervised",
        "Supervised",
        "Reinforcement",
        "Cleaning"
       ],
       "a": 0,
       "why": "No labels needed."
      },
      {
       "q": "Reinforcement learning learns from...",
       "o": [
        "Averages",
        "Rewards and penalties",
        "Labels only",
        "Pictures only"
       ],
       "a": 1,
       "why": "An agent tries things and is scored."
      },
      {
       "q": "Labels are...",
       "o": [
        "The chart",
        "The test set",
        "The known right answers",
        "The column names"
       ],
       "a": 2,
       "why": "Supervised learning needs them."
      }
     ],
     "cards": [
      [
       "labels",
       "The data has the right answers (labels)."
      ],
      [
       "regression",
       "Two flavors: regression predicts a number, classification predicts a category."
      ],
      [
       "Unsupervised",
       "Unsupervised: no labels; find structure such as groups (clustering)."
      ],
      [
       "Reinforcement",
       "Reinforcement: an agent acts, gets rewards or penalties and learns a policy over time."
      ]
     ],
     "best": {
      "t": "The types of machine learning",
      "u": "https://course.elementsofai.com/4/1",
      "by": "Elements of AI (Univ. of Helsinki)",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "Gv9_4yMHFhI",
       "t": "A Gentle Introduction to Machine Learning",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-2-2.jpg",
     "imgAlt": "Brass track fork with signal lamps",
     "refresh": "cai2100c.paradigms"
    },
    {
     "id": "2-3",
     "t": "The ML workflow",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A model is maybe 10% of the work. The rest is a loop: frame, get data, clean, split, train, evaluate, deploy, monitor. Skipping a step is how clients end up with a model that looks great and fails in real life.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "1 Frame the problem. 2 Collect data. 3 Clean and explore. 4 Split into train/validation/test. 5 Train. 6 Evaluate on data the model never saw. 7 Deploy. 8 Monitor and repeat."
       ]
      },
      {
       "h": "Baseline first",
       "p": [
        "A <b>baseline</b> is the dumb answer you must beat, like always predicting the most common class or the average. If the model barely beats it, you may not need ML."
       ]
      }
     ],
     "worked": {
      "setup": "99 of 100 emails are not spam. A model that always says \"not spam\" has what accuracy, and why is it a useful baseline?",
      "steps": [
       {
        "do": "It is right on 99 of 100: accuracy 99%.",
        "why": "Count the right answers."
       },
       {
        "do": "Any real model must beat 99% to be worth shipping.",
        "why": "That is the baseline's job."
       }
      ],
      "result": "99%; it shows how high the bar already is."
     },
     "turn": {
      "q": "A baseline predicts the average sale of $50 for every customer. Real sales are 40, 50, 60. How far off is the baseline on the 60 sale? Type a number.",
      "a": [
       "10"
      ],
      "hint": "Subtract.",
      "sol": "60 - 50 = 10."
     },
     "field": {
      "client": "Any client project",
      "ask": "You show the baseline first so the client sees what the model actually adds."
     },
     "explain": "Why must you evaluate on data the model never saw?",
     "quiz": [
      {
       "q": "What comes right after cleaning and exploring?",
       "o": [
        "Deploying",
        "Monitoring",
        "Celebrating",
        "Splitting the data"
       ],
       "a": 3,
       "why": "Split before you train."
      },
      {
       "q": "A baseline is...",
       "o": [
        "The simple answer you must beat",
        "The final model",
        "The test set",
        "A chart"
       ],
       "a": 0,
       "why": "It sets the bar."
      },
      {
       "q": "Monitoring after deployment is needed because...",
       "o": [
        "It is optional always",
        "Data changes over time",
        "Models never break",
        "Clients like emails"
       ],
       "a": 1,
       "why": "Real data drifts."
      },
      {
       "q": "Evaluation uses...",
       "o": [
        "Only labels",
        "No data",
        "Data the model did not train on",
        "Only training data"
       ],
       "a": 2,
       "why": "Otherwise it is cheating."
      },
      {
       "q": "ML work is mostly...",
       "o": [
        "Choosing the color",
        "Typing one line",
        "Waiting",
        "Data work around the model"
       ],
       "a": 3,
       "why": "The model is the smaller part."
      }
     ],
     "cards": [
      [
       "baseline",
       "A baseline is the dumb answer you must beat, like always predicting the most common class or the average."
      ]
     ],
     "best": {
      "t": "ML Phase I: your first pipeline",
      "u": "https://developers.google.com/machine-learning/guides/rules-of-ml#ml_phase_i_your_first_pipeline",
      "by": "Google Rules of Machine Learning",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15
     },
     "img": "media/lesson-cai2100c-2-3.jpg",
     "imgAlt": "Coiled brass chain on desk",
     "refresh": "cai2100c.workflow"
    },
    {
     "id": "2-4",
     "t": "Systems maps and human-centered design",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A model never works alone. It sits among people, data feeds, rules and decisions. A <b>system map</b> (a simple diagram of those parts and arrows between them) shows who is affected before you build.",
     "learn": [
      {
       "h": "Draw the system",
       "p": [
        "List: who provides data, who uses the prediction, who is affected by it, what happens when it is wrong. Draw boxes and arrows. You can do this with pen and paper."
       ]
      },
      {
       "h": "Human-centered design",
       "p": [
        "Ask the people who will use it. A rep who ignores a lead score is a failed system even if accuracy is high. Test with real users early."
       ]
      }
     ],
     "worked": {
      "setup": "Sketch the system for a lead-scoring model in four boxes.",
      "steps": [
       {
        "do": "Boxes: CRM data, model, sales rep, lead.",
        "why": "Data in, prediction out, human acts, person is affected."
       },
       {
        "do": "Arrows: CRM → model → rep → lead, plus a feedback arrow from outcome back to CRM.",
        "why": "Feedback is how the model improves."
       }
      ],
      "result": "CRM → model → rep → lead, with outcomes feeding back."
     },
     "turn": {
      "q": "In the system above, who makes the final call about a lead? Type one word.",
      "a": [
       "rep",
       "salesrep",
       "human",
       "person"
      ],
      "hint": "Does the model decide or the person?",
      "sol": "The sales rep decides; the model only advises."
     },
     "field": {
      "client": "Discovery call with a client",
      "ask": "You map the system on the first call so you learn who really uses the output."
     },
     "explain": "Who could be harmed if a lead-scoring model is wrong, and how?",
     "quiz": [
      {
       "q": "A system map shows...",
       "o": [
        "Parts and their links",
        "Only code",
        "Only data",
        "Only the model"
       ],
       "a": 0,
       "why": "The model is one box."
      },
      {
       "q": "Human-centered design means...",
       "o": [
        "Only use averages",
        "Involve users early",
        "Hide the model",
        "Skip testing"
       ],
       "a": 1,
       "why": "Users decide if it works."
      },
      {
       "q": "A feedback loop sends...",
       "o": [
        "Data to the user",
        "Nothing",
        "Outcomes back to improve the system",
        "Errors to the trash"
       ],
       "a": 2,
       "why": "New outcomes become new data."
      },
      {
       "q": "Who is 'affected' in a system map?",
       "o": [
        "Only developers",
        "Only the client's CEO",
        "Nobody",
        "Everyone the prediction touches"
       ],
       "a": 3,
       "why": "Include the people on the receiving end."
      },
      {
       "q": "A high-accuracy model users ignore is...",
       "o": [
        "A failed system",
        "A success",
        "A baseline",
        "An outlier"
       ],
       "a": 0,
       "why": "Adoption matters."
      }
     ],
     "cards": [],
     "best": {
      "t": "Explainability + Trust",
      "u": "https://pair.withgoogle.com/chapter/explainability-trust/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "img": "media/lesson-cai2100c-2-4.jpg",
     "imgAlt": "Pins and cords joining blocks",
     "refresh": "cai2100c.sysmap"
    }
   ]
  },
  {
   "id": "regress",
   "title": "Regression",
   "lanes": [
    "A"
   ],
   "sum": "Predict a number: the line, the cost, gradient descent, many features and scaling. This is Course 1 of the Ng specialization in plain words.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Predict a number: the line, the cost, gradient descent, many features and scaling. This is Course 1 of the Ng specialization in plain words."
     ]
    }
   ],
   "terms": [
    [
     "parameters",
     "w and b are the parameters the training finds."
    ],
    [
     "Mean squared error (MSE)",
     "Mean squared error (MSE) averages the squares."
    ],
    [
     "learning rate",
     "α (alpha) is the learning rate, the step size."
    ],
    [
     "dot product",
     "The prediction is the dot product w·x plus b: multiply pairs, then add."
    ],
    [
     "Min-max",
     "Min-max: (x − min) / (max − min) puts values between 0 and 1."
    ],
    [
     "Standardizing",
     "Standardizing (z-score): (x − mean) / std puts the mean at 0 and spread at 1."
    ]
   ],
   "fde": "Predicting a number (a price, a count, a delay) is the most common first model you ship.",
   "res": [
    {
     "t": "Linear regression",
     "u": "https://developers.google.com/machine-learning/crash-course/linear-regression",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "Lecture 4: Regression",
     "u": "https://www.youtube.com/watch?v=-g0iJjnO2_w&t=2371s",
     "s": "Harvard CS50 AI",
     "tag": "Free"
    },
    {
     "t": "Linear regression: gradient descent",
     "u": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
     "s": "Google ML Crash Course",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "In y = w·x + b, w is the...",
     "o": [
      "Target",
      "Cost",
      "Slope",
      "Intercept"
     ],
     "a": 2,
     "why": "w scales x."
    },
    {
     "q": "Cost function measures...",
     "o": [
      "Server price",
      "Chart size",
      "Data size",
      "How wrong predictions are"
     ],
     "a": 3,
     "why": "Lower is better."
    },
    {
     "q": "α is called the...",
     "o": [
      "Learning rate",
      "Slope",
      "Cost",
      "Label"
     ],
     "a": 0,
     "why": "The size of each step."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Linear regression",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A shop owner asks: \"If I spend $10 more on ads, how many more sales?\" <b>Linear regression</b> fits a straight line through past points so you can answer with a number.",
     "learn": [
      {
       "h": "The line",
       "p": [
        "The model is y = w·x + b. <b>x</b> is the input, <b>y</b> the prediction, <b>w</b> the slope (how much y changes per 1 of x) and <b>b</b> the intercept (y when x is 0). w and b are the <b>parameters</b> the training finds."
       ]
      },
      {
       "h": "Fit means close to the points",
       "p": [
        "A good line passes near the data, not necessarily through every point. The next lesson shows how to measure 'near'."
       ]
      }
     ],
     "worked": {
      "setup": "A model has w = 2 and b = 5. What does it predict for x = 10?",
      "steps": [
       {
        "do": "Plug in: y = 2 × 10 + 5.",
        "why": "Multiply first."
       },
       {
        "do": "20 + 5 = 25.",
        "why": "Prediction is 25."
       }
      ],
      "result": "25"
     },
     "turn": {
      "q": "A model has w = 3 and b = 4. What does it predict for x = 5? Type a number.",
      "a": [
       "19"
      ],
      "hint": "3 times 5, then add 4.",
      "sol": "3 × 5 + 4 = 19."
     },
     "field": {
      "client": "Ad spend vs sales for a shop",
      "ask": "You give the owner a plain sentence: each extra $10 of ads goes with about w more sales, within the data range."
     },
     "explain": "In your own words, what do w and b mean in y = w·x + b?",
     "quiz": [
      {
       "q": "In y = w·x + b, w is the...",
       "o": [
        "Target",
        "Cost",
        "Slope",
        "Intercept"
       ],
       "a": 2,
       "why": "w scales x."
      },
      {
       "q": "b is the value of y when...",
       "o": [
        "x is 1",
        "w is 0 and x is 1",
        "y is 0",
        "x is 0"
       ],
       "a": 3,
       "why": "That is what intercept means."
      },
      {
       "q": "Linear regression predicts...",
       "o": [
        "A number",
        "A category",
        "A cluster",
        "A reward"
       ],
       "a": 0,
       "why": "Regression is for numbers."
      },
      {
       "q": "Does the best line pass through every point?",
       "o": [
        "Only with 2 points",
        "No, just near them",
        "Always",
        "Only if w is 0"
       ],
       "a": 1,
       "why": "Real data is noisy."
      },
      {
       "q": "w=0.5, b=1, x=4 gives...",
       "o": [
        "4.5",
        "1.5",
        "3",
        "2"
       ],
       "a": 2,
       "why": "0.5×4+1 = 3."
      }
     ],
     "cards": [
      [
       "parameters",
       "w and b are the parameters the training finds."
      ]
     ],
     "best": {
      "t": "Linear regression",
      "u": "https://developers.google.com/machine-learning/crash-course/linear-regression",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "PaFPbb66DxQ",
       "t": "The Main Ideas of Fitting a Line to Data",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-3-1.jpg",
     "imgAlt": "Taut wire across scattered beads",
     "refresh": "cai2100c.linreg"
    },
    {
     "id": "3-2",
     "t": "The cost function",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "\"Is this line good?\" needs a number. The <b>cost function</b> adds up how wrong the predictions are, so training can try to make it smaller.",
     "learn": [
      {
       "h": "Error and squared error",
       "p": [
        "Error = prediction minus actual. Squaring makes every error positive and punishes big misses more. <b>Mean squared error (MSE)</b> averages the squares."
       ]
      },
      {
       "h": "A note on the 1/2",
       "p": [
        "Andrew Ng's course writes the cost with an extra 1/2 for cleaner math later. It does not change which line is best, only the scale. We use plain MSE here."
       ]
      }
     ],
     "worked": {
      "setup": "Actual y = [3, 5]. Predictions = [2, 7]. Find the MSE.",
      "steps": [
       {
        "do": "Errors: 2−3 = −1 and 7−5 = 2.",
        "why": "Prediction minus actual."
       },
       {
        "do": "Squares: 1 and 4. Average: (1+4)/2 = 2.5.",
        "why": "MSE = 2.5."
       }
      ],
      "result": "2.5"
     },
     "turn": {
      "q": "Actual y = [10, 20]. Predictions = [12, 16]. Find the MSE. Type a number.",
      "a": [
       "10"
      ],
      "hint": "Errors are 2 and −4. Square each.",
      "sol": "Squares 4 and 16, sum 20, mean 10."
     },
     "field": {
      "client": "Quality check on a price predictor",
      "ask": "You show the client the average miss in dollars, not just a score."
     },
     "explain": "Why square the errors instead of just averaging them?",
     "quiz": [
      {
       "q": "Cost function measures...",
       "o": [
        "Server price",
        "Chart size",
        "Data size",
        "How wrong predictions are"
       ],
       "a": 3,
       "why": "Lower is better."
      },
      {
       "q": "Squaring errors...",
       "o": [
        "Makes all positive and punishes big misses",
        "Makes them smaller",
        "Removes outliers",
        "Doubles them"
       ],
       "a": 0,
       "why": "Big misses count much more."
      },
      {
       "q": "Errors of +3 and −3 averaged without squaring give...",
       "o": [
        "9",
        "0, hiding the misses",
        "6",
        "3"
       ],
       "a": 1,
       "why": "They cancel."
      },
      {
       "q": "MSE of a perfect model is...",
       "o": [
        "100",
        "Undefined",
        "0",
        "1"
       ],
       "a": 2,
       "why": "No error."
      },
      {
       "q": "Training tries to make cost...",
       "o": [
        "Larger",
        "Negative",
        "Constant",
        "Smaller"
       ],
       "a": 3,
       "why": "That is the goal."
      }
     ],
     "cards": [
      [
       "Mean squared error (MSE)",
       "Mean squared error (MSE) averages the squares."
      ]
     ],
     "best": {
      "t": "Lecture 4: Regression",
      "u": "https://www.youtube.com/watch?v=-g0iJjnO2_w&t=2371s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 39:31. Linked and credited, never copied.",
      "mins": 3,
      "yt": {
       "id": "-g0iJjnO2_w",
       "t": "Lecture 4: Regression",
       "by": "Harvard CS50 AI",
       "start": 2371
      }
     },
     "img": "media/lesson-cai2100c-3-2.jpg",
     "imgAlt": "Brass balance scale with weights",
     "refresh": "cai2100c.cost"
    },
    {
     "id": "3-3",
     "t": "Gradient descent",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "How does the computer find the best w? It does not guess. <b>Gradient descent</b> starts anywhere, checks which direction lowers the cost (the slope), and takes a small step downhill, again and again.",
     "learn": [
      {
       "h": "The update rule",
       "p": [
        "w_new = w − α × slope. α (alpha) is the <b>learning rate</b>, the step size. The slope is the derivative of the cost with respect to w."
       ]
      },
      {
       "h": "Step size matters",
       "p": [
        "Too small: slow. Too big: you jump over the bottom and the cost can grow. Watch the cost fall; if it rises, lower α."
       ]
      }
     ],
     "worked": {
      "setup": "Cost J(w) = w². The slope is 2w. Start at w = 4 with α = 0.1. Find the next w.",
      "steps": [
       {
        "do": "Slope at 4 is 2 × 4 = 8.",
        "why": "Plug into the slope."
       },
       {
        "do": "w_new = 4 − 0.1 × 8 = 3.2.",
        "why": "A step toward 0, the minimum."
       }
      ],
      "result": "3.2"
     },
     "turn": {
      "q": "Same cost J = w², slope 2w. Start at w = 5 with α = 0.1. Find the next w. Type a number.",
      "a": [
       "4"
      ],
      "hint": "Slope = 2 × 5 = 10, then multiply by 0.1.",
      "sol": "5 − 0.1 × 10 = 4."
     },
     "field": {
      "client": "Tuning a forecast",
      "ask": "If training diverges, you cut the learning rate and tell the client why the first run failed."
     },
     "explain": "What happens if the learning rate is far too big?",
     "quiz": [
      {
       "q": "α is called the...",
       "o": [
        "Learning rate",
        "Slope",
        "Cost",
        "Label"
       ],
       "a": 0,
       "why": "The size of each step."
      },
      {
       "q": "Gradient descent moves...",
       "o": [
        "Sideways",
        "Downhill on the cost",
        "Uphill",
        "Randomly"
       ],
       "a": 1,
       "why": "It minimizes cost."
      },
      {
       "q": "If cost keeps rising, try...",
       "o": [
        "No data",
        "More outliers",
        "A smaller α",
        "A bigger α"
       ],
       "a": 2,
       "why": "You are overshooting."
      },
      {
       "q": "At the minimum the slope is...",
       "o": [
        "1",
        "Largest",
        "Negative",
        "0"
       ],
       "a": 3,
       "why": "Flat bottom, no direction to improve."
      },
      {
       "q": "Update rule is...",
       "o": [
        "w − α × slope",
        "w + slope",
        "α ÷ w",
        "slope × slope"
       ],
       "a": 0,
       "why": "Minus because you go downhill."
      }
     ],
     "cards": [
      [
       "learning rate",
       "α (alpha) is the learning rate, the step size."
      ]
     ],
     "best": {
      "t": "Linear regression: gradient descent",
      "u": "https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "sDv4f4s2SB8",
       "t": "Gradient Descent, Step-by-Step",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-3-3.jpg",
     "imgAlt": "Brass ball rolling down wooden ramp",
     "refresh": "cai2100c.gradient"
    },
    {
     "id": "3-4",
     "t": "Multiple features",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A house price depends on size, bedrooms and age, not just one thing. With more than one input, the line becomes a weighted sum: each feature gets its own weight.",
     "learn": [
      {
       "h": "The formula",
       "p": [
        "y = w₁·x₁ + w₂·x₂ + … + b. Each w says how much its feature matters, holding the others fixed."
       ]
      },
      {
       "h": "Vectors make it short",
       "p": [
        "Write the weights as a list <b>w</b> and the features as a list <b>x</b>. The prediction is the <b>dot product</b> w·x plus b: multiply pairs, then add. NumPy does it with np.dot(w, x) + b."
       ]
      }
     ],
     "worked": {
      "setup": "w = [2, 3], b = 1, x = [4, 5]. Find the prediction.",
      "steps": [
       {
        "do": "Multiply pairs: 2×4 = 8 and 3×5 = 15.",
        "why": "Pair by pair."
       },
       {
        "do": "Add them and b: 8 + 15 + 1 = 24.",
        "why": "Prediction is 24."
       }
      ],
      "result": "24"
     },
     "turn": {
      "q": "w = [1, 2], b = 3, x = [5, 4]. Find the prediction. Type a number.",
      "a": [
       "16"
      ],
      "hint": "1×5 and 2×4, then add 3.",
      "sol": "5 + 8 + 3 = 16."
     },
     "field": {
      "client": "House price estimator",
      "ask": "You explain each feature's weight in plain words so the client sees what drives the price."
     },
     "explain": "What does the dot product do, in plain words?",
     "quiz": [
      {
       "q": "With 3 features you need how many weights?",
       "o": [
        "0",
        "3",
        "1",
        "6"
       ],
       "a": 1,
       "why": "One per feature, plus b."
      },
      {
       "q": "Dot product of [1,2] and [3,4] is...",
       "o": [
        "7",
        "14",
        "11",
        "10"
       ],
       "a": 2,
       "why": "1×3 + 2×4 = 11."
      },
      {
       "q": "b is...",
       "o": [
        "Added per feature",
        "Multiplied by x",
        "Always 1",
        "Added once"
       ],
       "a": 3,
       "why": "One intercept."
      },
      {
       "q": "np.dot(w, x) + b gives...",
       "o": [
        "The prediction",
        "The cost",
        "The slope",
        "The label"
       ],
       "a": 0,
       "why": "Weighted sum plus intercept."
      },
      {
       "q": "A weight tells you...",
       "o": [
        "The file size",
        "How much that feature moves the prediction",
        "The row count",
        "The data type"
       ],
       "a": 1,
       "why": "Holding the others fixed."
      }
     ],
     "cards": [
      [
       "dot product",
       "The prediction is the dot product w·x plus b: multiply pairs, then add."
      ]
     ],
     "best": {
      "t": "NumPy: the absolute basics for beginners",
      "u": "https://numpy.org/doc/stable/user/absolute_beginners.html",
      "by": "NumPy docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 25,
      "yt": {
       "id": "EkAQAi3a4js",
       "t": "Multiple Regression, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-3-4.jpg",
     "imgAlt": "Brass instrument with several gauges",
     "refresh": "cai2100c.multi"
    },
    {
     "id": "3-5",
     "t": "Scaling and feature choices",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "House size is in thousands of square feet and age is 0 to 100. When features live on very different scales, gradient descent zigzags and trains slowly. <b>Scaling</b> puts them on a similar footing.",
     "learn": [
      {
       "h": "Two common ways",
       "p": [
        "<b>Min-max</b>: (x − min) / (max − min) puts values between 0 and 1. <b>Standardizing</b> (z-score): (x − mean) / std puts the mean at 0 and spread at 1."
       ]
      },
      {
       "h": "Choosing features",
       "p": [
        "Keep features that help and are known at prediction time. Drop duplicates. Text categories like 'red' need turning into numbers (one-hot encoding). Fit the scaler on the training data only."
       ]
      }
     ],
     "worked": {
      "setup": "Values range from 10 to 30. Min-max scale x = 20.",
      "steps": [
       {
        "do": "(20 − 10) = 10 and (30 − 10) = 20.",
        "why": "Top and bottom."
       },
       {
        "do": "10 / 20 = 0.5.",
        "why": "Halfway, as expected."
       }
      ],
      "result": "0.5"
     },
     "turn": {
      "q": "Values range from 0 to 50. Min-max scale x = 10. Type a number (decimal).",
      "a": [
       "0.2",
       ".2"
      ],
      "hint": "(10 − 0) divided by (50 − 0).",
      "sol": "10 / 50 = 0.2."
     },
     "field": {
      "client": "Mixed-unit client data",
      "ask": "You scale features before training and record the scaler so production data gets the same treatment."
     },
     "explain": "Why must the scaler be fit on training data only?",
     "quiz": [
      {
       "q": "Min-max scaling gives values between...",
       "o": [
        "0 and 100",
        "Any number",
        "0 and 1",
        "−1 and 1 only"
       ],
       "a": 2,
       "why": "By design."
      },
      {
       "q": "A z-score of 2 means...",
       "o": [
        "2 above the min",
        "Twice the mean",
        "Error",
        "2 standard deviations above the mean"
       ],
       "a": 3,
       "why": "It is distance in spreads."
      },
      {
       "q": "Why scale features?",
       "o": [
        "Helps training converge",
        "Makes data smaller on disk",
        "Removes labels",
        "Adds rows"
       ],
       "a": 0,
       "why": "Even steps for all features."
      },
      {
       "q": "Fit the scaler on...",
       "o": [
        "Nothing",
        "Training data",
        "Test data",
        "Everything"
       ],
       "a": 1,
       "why": "Using test data leaks information."
      },
      {
       "q": "Turning 'red/blue' into 0/1 columns is called...",
       "o": [
        "Clustering",
        "Pruning",
        "One-hot encoding",
        "Scaling"
       ],
       "a": 2,
       "why": "One column per category."
      }
     ],
     "cards": [
      [
       "Min-max",
       "Min-max: (x − min) / (max − min) puts values between 0 and 1."
      ],
      [
       "Standardizing",
       "Standardizing (z-score): (x − mean) / std puts the mean at 0 and spread at 1."
      ]
     ],
     "best": {
      "t": "Preprocessing data (scaling)",
      "u": "https://scikit-learn.org/stable/modules/preprocessing.html",
      "by": "scikit-learn docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15
     },
     "img": "media/lesson-cai2100c-3-5.jpg",
     "imgAlt": "Two rulers with slide between",
     "refresh": "cai2100c.scale"
    }
   ]
  },
  {
   "id": "classify",
   "title": "Classification",
   "lanes": [
    "A"
   ],
   "sum": "Predict a category: logistic regression, boundaries, k-NN, trees and ensembles, SVMs, and a first neural network.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Predict a category: logistic regression, boundaries, k-NN, trees and ensembles, SVMs, and a first neural network."
     ]
    }
   ],
   "terms": [
    [
     "sigmoid",
     "Then pass it through the sigmoid: σ(z) = 1 / (1 + e^(−z))."
    ],
    [
     "threshold",
     "Pick a threshold, usually 0.5: at or above it predict 1 (yes), below predict 0."
    ],
    [
     "scale features first",
     "Distance depends on units, so scale features first."
    ],
    [
     "Gini impurity",
     "Gini impurity = 1 − (sum of squared class shares)."
    ],
    [
     "random forest",
     "A random forest trains many trees on random slices of the data and takes the majority vote."
    ],
    [
     "Boosting",
     "Boosting trains trees one after another, each fixing the last one's mistakes."
    ],
    [
     "SVM",
     "An SVM draws the boundary with the widest possible margin (empty space) between classes."
    ],
    [
     "support vectors",
     "The points that touch the margin are the support vectors; only they define the boundary."
    ]
   ],
   "fde": "You pick the simplest classifier that meets the business number, and say why.",
   "res": [
    {
     "t": "StatQuest: Logistic Regression",
     "u": "https://www.youtube.com/watch?v=yIYKR4sgzI8",
     "s": "StatQuest",
     "tag": "Free"
    },
    {
     "t": "Lecture 4: Perceptron learning",
     "u": "https://www.youtube.com/watch?v=-g0iJjnO2_w&t=750s",
     "s": "Harvard CS50 AI",
     "tag": "Free"
    },
    {
     "t": "StatQuest: K-nearest neighbors",
     "u": "https://www.youtube.com/watch?v=HVXime0nQeI",
     "s": "StatQuest",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Sigmoid outputs are between...",
     "o": [
      "−1 and 1",
      "0 and 100",
      "Any number",
      "0 and 1"
     ],
     "a": 3,
     "why": "So they read as probabilities."
    },
    {
     "q": "The boundary for logistic regression is where...",
     "o": [
      "w·x + b = 0",
      "w = 0",
      "x = 0",
      "cost = 0"
     ],
     "a": 0,
     "why": "Probability is exactly 0.5 there."
    },
    {
     "q": "k-NN predicts by...",
     "o": [
      "A tree",
      "Majority label of the closest points",
      "A fitted line",
      "A sigmoid"
     ],
     "a": 1,
     "why": "Neighbors vote."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Logistic regression",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "Will this lead buy: yes or no? A straight line gives numbers like 3.7, which are useless for yes/no. <b>Logistic regression</b> squeezes the line's output into a probability between 0 and 1.",
     "learn": [
      {
       "h": "The sigmoid",
       "p": [
        "First compute z = w·x + b. Then pass it through the <b>sigmoid</b>: σ(z) = 1 / (1 + e^(−z)). Big positive z gives close to 1, big negative close to 0, and z = 0 gives exactly 0.5."
       ]
      },
      {
       "h": "From probability to a decision",
       "p": [
        "Pick a <b>threshold</b>, usually 0.5: at or above it predict 1 (yes), below predict 0. The threshold can move; lesson 24 shows why."
       ]
      }
     ],
     "worked": {
      "setup": "A model outputs probability 0.8 for a lead. With threshold 0.5, what class (1 = buys, 0 = does not)?",
      "steps": [
       {
        "do": "0.8 is at or above 0.5.",
        "why": "Compare to the threshold."
       },
       {
        "do": "So predict class 1.",
        "why": "The lead is likely to buy."
       }
      ],
      "result": "1"
     },
     "turn": {
      "q": "What does the sigmoid give when z = 0? Type a number.",
      "a": [
       "0.5",
       ".5"
      ],
      "hint": "e to the power 0 is 1.",
      "sol": "σ(0) = 1 / (1 + 1) = 0.5."
     },
     "field": {
      "client": "Lead scoring",
      "ask": "You hand the sales team a probability per lead, not just yes/no, so they can sort the list."
     },
     "explain": "Why can't plain linear regression be used for yes/no outputs?",
     "quiz": [
      {
       "q": "Sigmoid outputs are between...",
       "o": [
        "−1 and 1",
        "0 and 100",
        "Any number",
        "0 and 1"
       ],
       "a": 3,
       "why": "So they read as probabilities."
      },
      {
       "q": "Logistic regression is used for...",
       "o": [
        "Classification",
        "Regression only",
        "Clustering",
        "Cleaning"
       ],
       "a": 0,
       "why": "Despite the name."
      },
      {
       "q": "sigmoid(0) =",
       "o": [
        "−1",
        "0.5",
        "0",
        "1"
       ],
       "a": 1,
       "why": "Halfway."
      },
      {
       "q": "Threshold 0.5, probability 0.3 gives class...",
       "o": [
        "Undefined",
        "2",
        "0",
        "1"
       ],
       "a": 2,
       "why": "Below the threshold."
      },
      {
       "q": "Large positive z gives probability near...",
       "o": [
        "0",
        "0.5",
        "−1",
        "1"
       ],
       "a": 3,
       "why": "The curve flattens at 1."
      }
     ],
     "cards": [
      [
       "sigmoid",
       "Then pass it through the sigmoid: σ(z) = 1 / (1 + e^(−z))."
      ],
      [
       "threshold",
       "Pick a threshold, usually 0.5: at or above it predict 1 (yes), below predict 0."
      ]
     ],
     "best": {
      "t": "StatQuest: Logistic Regression",
      "u": "https://www.youtube.com/watch?v=yIYKR4sgzI8",
      "by": "StatQuest",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 9,
      "yt": {
       "id": "yIYKR4sgzI8",
       "t": "StatQuest: Logistic Regression",
       "by": "StatQuest",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-4-1.jpg",
     "imgAlt": "S-curved brass rail between low and high track",
     "refresh": "cai2100c.logreg"
    },
    {
     "id": "4-2",
     "t": "Decision boundaries",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A classifier splits the space of inputs into zones: 'buys' on one side, 'does not' on the other. The line between them is the <b>decision boundary</b>.",
     "learn": [
      {
       "h": "Where the boundary is",
       "p": [
        "For logistic regression the boundary is where w·x + b = 0 (where sigmoid gives 0.5). Positive side is class 1, negative side class 0."
       ]
      },
      {
       "h": "Straight or curved",
       "p": [
        "A straight boundary cannot separate data shaped like rings. Other models (trees, k-NN, neural nets, kernel SVMs) can bend the boundary."
       ]
      }
     ],
     "worked": {
      "setup": "w = [1, 1], b = −10. Which side is the point (4, 3)?",
      "steps": [
       {
        "do": "1×4 + 1×3 − 10 = −3.",
        "why": "Plug in."
       },
       {
        "do": "Negative means class 0.",
        "why": "The 'does not buy' side."
       }
      ],
      "result": "Class 0 (value −3)."
     },
     "turn": {
      "q": "Same w = [1, 1], b = −10. Point (6, 5). Which class, 0 or 1? Type the digit.",
      "a": [
       "1"
      ],
      "hint": "6 + 5 − 10.",
      "sol": "6 + 5 − 10 = 1, positive, so class 1."
     },
     "field": {
      "client": "Choosing a model for a client",
      "ask": "You plot the boundary on two features so the client can see what the model does."
     },
     "explain": "Describe a data shape that a straight boundary cannot separate.",
     "quiz": [
      {
       "q": "The boundary for logistic regression is where...",
       "o": [
        "w·x + b = 0",
        "w = 0",
        "x = 0",
        "cost = 0"
       ],
       "a": 0,
       "why": "Probability is exactly 0.5 there."
      },
      {
       "q": "A point with w·x+b = 4 is class...",
       "o": [
        "Both",
        "1",
        "0",
        "Unknown"
       ],
       "a": 1,
       "why": "Positive side."
      },
      {
       "q": "A straight boundary fails on...",
       "o": [
        "Few points",
        "Scaled data",
        "Ring-shaped data",
        "Two clear blobs"
       ],
       "a": 2,
       "why": "One group surrounds the other."
      },
      {
       "q": "Boundaries live in...",
       "o": [
        "The database",
        "The test set only",
        "The log file",
        "Feature space"
       ],
       "a": 3,
       "why": "Space of inputs."
      },
      {
       "q": "A model that bends the boundary is...",
       "o": [
        "A decision tree",
        "Only logistic regression",
        "A mean",
        "A histogram"
       ],
       "a": 0,
       "why": "Trees split into boxes."
      }
     ],
     "cards": [],
     "best": {
      "t": "Lecture 4: Perceptron learning",
      "u": "https://www.youtube.com/watch?v=-g0iJjnO2_w&t=750s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 12:30. Linked and credited, never copied.",
      "mins": 20,
      "yt": {
       "id": "-g0iJjnO2_w",
       "t": "Lecture 4: Perceptron learning",
       "by": "Harvard CS50 AI",
       "start": 750
      }
     },
     "img": "media/lesson-cai2100c-4-2.jpg",
     "imgAlt": "Chalk line separating wooden pieces",
     "refresh": "cai2100c.boundary"
    },
    {
     "id": "4-3",
     "t": "k-nearest neighbors (k-NN)",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "The simplest idea in ML: to label a new customer, find the most similar past customers and copy their majority label. No training step, just memory and a distance.",
     "learn": [
      {
       "h": "How it works",
       "p": [
        "Pick k (like 3). Measure the distance from the new point to every stored point. Take the k closest. The most common label among them wins."
       ]
      },
      {
       "h": "Cautions",
       "p": [
        "Distance depends on units, so <b>scale features first</b>. k=1 follows noise (overfits); a huge k blurs everything. Pick k with validation data (lesson 21)."
       ]
      }
     ],
     "worked": {
      "setup": "Stored: (1,1) red, (2,2) red, (8,8) blue. New point (3,3), k = 1. Predict.",
      "steps": [
       {
        "do": "Nearest is (2,2), distance √2 ≈ 1.4.",
        "why": "The others are farther."
       },
       {
        "do": "It is red, so predict red.",
        "why": "k = 1 copies the single nearest."
       }
      ],
      "result": "red"
     },
     "turn": {
      "q": "Same data, new point (7,7), k = 1. Predict the color in lowercase.",
      "a": [
       "blue"
      ],
      "hint": "Which stored point is closest to (7,7)?",
      "sol": "(8,8) is closest (about 1.4), and it is blue."
     },
     "field": {
      "client": "Recommending similar customers",
      "ask": "You scale first, then check k on held-out data so it is not just memorizing."
     },
     "explain": "Why must features be scaled before k-NN?",
     "quiz": [
      {
       "q": "k-NN predicts by...",
       "o": [
        "A tree",
        "Majority label of the closest points",
        "A fitted line",
        "A sigmoid"
       ],
       "a": 1,
       "why": "Neighbors vote."
      },
      {
       "q": "k = 1 is likely to...",
       "o": [
        "Be perfect",
        "Ignore data",
        "Overfit noise",
        "Underfit"
       ],
       "a": 2,
       "why": "One odd neighbor decides."
      },
      {
       "q": "Large units dominate distance, so you...",
       "o": [
        "Delete them",
        "Use k=0",
        "Ignore them",
        "Scale features"
       ],
       "a": 3,
       "why": "Keep them comparable."
      },
      {
       "q": "k-NN needs a training step that...",
       "o": [
        "Mostly just stores the data",
        "Runs gradient descent",
        "Builds a tree",
        "Fits a line"
       ],
       "a": 0,
       "why": "It is lazy: the work happens at prediction time."
      },
      {
       "q": "How to choose k?",
       "o": [
        "Random",
        "Try several on validation data",
        "Always 3",
        "Always 1"
       ],
       "a": 1,
       "why": "Let held-out data decide."
      }
     ],
     "cards": [
      [
       "scale features first",
       "Distance depends on units, so scale features first."
      ]
     ],
     "best": {
      "t": "StatQuest: K-nearest neighbors",
      "u": "https://www.youtube.com/watch?v=HVXime0nQeI",
      "by": "StatQuest",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 6,
      "yt": {
       "id": "HVXime0nQeI",
       "t": "StatQuest: K-nearest neighbors",
       "by": "StatQuest",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-4-3.jpg",
     "imgAlt": "Pins with thread to nearest neighbors",
     "refresh": "cai2100c.knn"
    },
    {
     "id": "4-4",
     "t": "Decision trees and ensembles",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "A <b>decision tree</b> asks a chain of yes/no questions: 'visited pricing page? yes. Company size over 50? yes. Predict: buys.' Humans can read it, which clients love.",
     "learn": [
      {
       "h": "Picking the question",
       "p": [
        "The tree chooses splits that make groups purer. <b>Gini impurity</b> = 1 − (sum of squared class shares). A 50/50 group scores 0.5 (mixed); a one-class group scores 0 (pure)."
       ]
      },
      {
       "h": "Ensembles",
       "p": [
        "One tree overfits easily. A <b>random forest</b> trains many trees on random slices of the data and takes the majority vote. <b>Boosting</b> trains trees one after another, each fixing the last one's mistakes. Both are strong on tables of data."
       ]
      }
     ],
     "worked": {
      "setup": "A group has 4 'yes' and 0 'no'. Find the Gini impurity.",
      "steps": [
       {
        "do": "Shares: yes = 1, no = 0.",
        "why": "Four of four."
       },
       {
        "do": "1 − (1² + 0²) = 0.",
        "why": "Pure group."
       }
      ],
      "result": "0"
     },
     "turn": {
      "q": "A group has 2 'yes' and 2 'no'. Find the Gini impurity. Type a decimal.",
      "a": [
       "0.5",
       ".5"
      ],
      "hint": "Each share is 0.5; square each.",
      "sol": "1 − (0.25 + 0.25) = 0.5."
     },
     "field": {
      "client": "Why did this lead not convert?",
      "ask": "You show the client the tree's questions so they can sanity check the rules."
     },
     "explain": "Why is a forest of trees usually better than a single tree?",
     "quiz": [
      {
       "q": "Gini impurity of a pure group is...",
       "o": [
        "1",
        "2",
        "0",
        "0.5"
       ],
       "a": 2,
       "why": "Nothing mixed."
      },
      {
       "q": "A random forest...",
       "o": [
        "Uses one tree",
        "Uses k-NN",
        "Has no randomness",
        "Averages many trees by voting"
       ],
       "a": 3,
       "why": "Many trees, one vote."
      },
      {
       "q": "A single deep tree tends to...",
       "o": [
        "Overfit",
        "Underfit always",
        "Be impossible to read",
        "Need scaling"
       ],
       "a": 0,
       "why": "It memorizes."
      },
      {
       "q": "Do trees need feature scaling?",
       "o": [
        "Only for text",
        "Generally no",
        "Always",
        "Only for k"
       ],
       "a": 1,
       "why": "They split on thresholds."
      },
      {
       "q": "Boosting builds trees...",
       "o": [
        "Never",
        "Only on test data",
        "One after another, fixing errors",
        "All at once, independent"
       ],
       "a": 2,
       "why": "Sequential correction."
      }
     ],
     "cards": [
      [
       "Gini impurity",
       "Gini impurity = 1 − (sum of squared class shares)."
      ],
      [
       "random forest",
       "A random forest trains many trees on random slices of the data and takes the majority vote."
      ],
      [
       "Boosting",
       "Boosting trains trees one after another, each fixing the last one's mistakes."
      ]
     ],
     "best": {
      "t": "Decision and Classification Trees, Clearly Explained",
      "u": "https://www.youtube.com/watch?v=_L39rN6gz7Y",
      "by": "StatQuest",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 18,
      "yt": {
       "id": "_L39rN6gz7Y",
       "t": "Decision and Classification Trees, Clearly Explained",
       "by": "StatQuest",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-4-4.jpg",
     "imgAlt": "Branching brass tree with tags",
     "refresh": "cai2100c.trees"
    },
    {
     "id": "4-5",
     "t": "SVMs and quadratic classifiers (overview)",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 15,
     "why": "The college sheet names SVMs and quadratic classifiers. This is an overview: know what they do and when to try them, not the full math.",
     "learn": [
      {
       "h": "Support vector machines",
       "p": [
        "An <b>SVM</b> draws the boundary with the widest possible <b>margin</b> (empty space) between classes. The points that touch the margin are the <b>support vectors</b>; only they define the boundary. A <b>kernel</b> lets it bend the boundary."
       ]
      },
      {
       "h": "Quadratic classifiers",
       "p": [
        "A <b>quadratic</b> boundary is a curve like an ellipse or parabola, allowing different spreads per class. Use them when a straight line is clearly not enough but you want a simple, smooth curve."
       ]
      }
     ],
     "worked": {
      "setup": "Which points define an SVM's boundary?",
      "steps": [
       {
        "do": "The ones closest to the boundary, sitting on the margin.",
        "why": "Far-away points do not matter."
       },
       {
        "do": "They are the support vectors.",
        "why": "Remove other points and the boundary stays the same."
       }
      ],
      "result": "The support vectors."
     },
     "turn": {
      "q": "Which points define an SVM's boundary? Type the two-word name.",
      "a": [
       "supportvectors",
       "supportvector"
      ],
      "hint": "They 'support' the margin.",
      "sol": "Support vectors: the points on the margin."
     },
     "field": {
      "client": "Small tricky dataset",
      "ask": "You try an SVM as one of three candidates and let held-out data pick the winner."
     },
     "explain": "Explain margin in one sentence.",
     "quiz": [
      {
       "q": "An SVM looks for the boundary with the...",
       "o": [
        "Smallest margin",
        "Most points",
        "Fewest classes",
        "Widest margin"
       ],
       "a": 3,
       "why": "More room for error."
      },
      {
       "q": "Support vectors are...",
       "o": [
        "Points on the margin",
        "Random points",
        "The test set",
        "Weights"
       ],
       "a": 0,
       "why": "They define the boundary."
      },
      {
       "q": "A kernel lets an SVM...",
       "o": [
        "Cluster",
        "Bend its boundary",
        "Run faster only",
        "Skip labels"
       ],
       "a": 1,
       "why": "Non-straight boundaries."
      },
      {
       "q": "A quadratic boundary is...",
       "o": [
        "A bar chart",
        "A tree",
        "A curve like an ellipse",
        "A straight line"
       ],
       "a": 2,
       "why": "Degree-2 shape."
      },
      {
       "q": "Best way to pick between SVM and a tree?",
       "o": [
        "Coin flip",
        "Always SVM",
        "Always tree",
        "Compare on validation data"
       ],
       "a": 3,
       "why": "Evidence beats habit."
      }
     ],
     "cards": [
      [
       "SVM",
       "An SVM draws the boundary with the widest possible margin (empty space) between classes."
      ],
      [
       "support vectors",
       "The points that touch the margin are the support vectors; only they define the boundary."
      ],
      [
       "kernel",
       "A kernel lets it bend the boundary."
      ],
      [
       "quadratic",
       "A quadratic boundary is a curve like an ellipse or parabola, allowing different spreads per class."
      ]
     ],
     "best": {
      "t": "Support Vector Machines Part 1: Main Ideas",
      "u": "https://www.youtube.com/watch?v=efR1C6CvhmE",
      "by": "StatQuest",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 21,
      "yt": {
       "id": "efR1C6CvhmE",
       "t": "Support Vector Machines Part 1: Main Ideas",
       "by": "StatQuest",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-4-5.jpg",
     "imgAlt": "Parallel rails with marbles on the edges",
     "refresh": "cai2100c.svm"
    },
    {
     "id": "4-6",
     "t": "Neural networks from the ground up",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "A <b>neural network</b> is many small logistic-style units stacked in layers. Each unit does the same little job: weighted sum, then a bend.",
     "learn": [
      {
       "h": "One neuron",
       "p": [
        "a = f(w·x + b). f is the <b>activation function</b>. <b>ReLU</b> is common: ReLU(z) = max(0, z), so negatives become 0. Without a bend, stacked layers collapse into one straight line."
       ]
      },
      {
       "h": "Layers",
       "p": [
        "Inputs go into a <b>hidden layer</b> of neurons; their outputs feed the next layer; the last layer gives the answer (sigmoid for yes/no). More layers and units can learn more complex patterns but need more data and can overfit."
       ]
      }
     ],
     "worked": {
      "setup": "w = [2, −1], b = 1, x = [3, 4], activation ReLU. Find the output.",
      "steps": [
       {
        "do": "z = 2×3 + (−1)×4 + 1 = 3.",
        "why": "Weighted sum."
       },
       {
        "do": "ReLU(3) = 3.",
        "why": "Positive stays."
       }
      ],
      "result": "3"
     },
     "turn": {
      "q": "w = [1, −2], b = 0, x = [2, 3], activation ReLU. Find the output. Type a number.",
      "a": [
       "0"
      ],
      "hint": "z = 2 − 6.",
      "sol": "z = −4, and ReLU(−4) = max(0, −4) = 0."
     },
     "field": {
      "client": "Choosing complexity for a client",
      "ask": "You start with a simple model, and only reach for a network if the simple one is clearly not enough."
     },
     "explain": "Why does a network need an activation function between layers?",
     "quiz": [
      {
       "q": "ReLU(−5) =",
       "o": [
        "0",
        "−5",
        "5",
        "1"
       ],
       "a": 0,
       "why": "Negatives become 0."
      },
      {
       "q": "A neuron computes...",
       "o": [
        "A distance",
        "Weighted sum then activation",
        "Only a sum",
        "A tree split"
       ],
       "a": 1,
       "why": "f(w·x+b)."
      },
      {
       "q": "Without activations, many layers act like...",
       "o": [
        "A cluster",
        "Nothing",
        "One linear model",
        "A forest"
       ],
       "a": 2,
       "why": "Linear of linear is linear."
      },
      {
       "q": "Hidden layer means...",
       "o": [
        "A secret file",
        "The labels",
        "A bug",
        "Layer between input and output"
       ],
       "a": 3,
       "why": "Not visible as input or output."
      },
      {
       "q": "Bigger networks need...",
       "o": [
        "More data and care about overfitting",
        "Less data",
        "No testing",
        "No scaling"
       ],
       "a": 0,
       "why": "More capacity, more risk."
      }
     ],
     "cards": [
      [
       "activation function",
       "f is the activation function."
      ],
      [
       "ReLU",
       "ReLU is common: ReLU(z) = max(0, z), so negatives become 0."
      ],
      [
       "hidden layer",
       "Inputs go into a hidden layer of neurons; their outputs feed the next layer; the last layer gives the answer (sigmoid for yes/no)."
      ]
     ],
     "best": {
      "t": "But what is a neural network? (Ch. 1)",
      "u": "https://www.youtube.com/watch?v=aircAruvnKk",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 19,
      "yt": {
       "id": "aircAruvnKk",
       "t": "But what is a neural network? (Ch. 1)",
       "by": "3Blue1Brown",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-4-6.jpg",
     "imgAlt": "Brass loom with three rows of rings",
     "refresh": "cai2100c.nn"
    }
   ]
  },
  {
   "id": "right",
   "title": "Doing it right",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Honest evaluation: splits, overfitting, bias and variance, precision and recall, and writing an eval. This is the unit that separates a demo from a deliverable.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Honest evaluation: splits, overfitting, bias and variance, precision and recall, and writing an eval. This is the unit that separates a demo from a deliverable."
     ]
    }
   ],
   "terms": [
    [
     "Train",
     "Train: the model learns from it."
    ],
    [
     "Validation",
     "Validation: you tune choices (like k or α) with it."
    ],
    [
     "Test",
     "Test: touched once at the end for the honest final score."
    ],
    [
     "Data leakage",
     "Data leakage is when information the model should not have sneaks in: test rows in training, a feature that includes the answer, or a scaler fit on all data."
    ],
    [
     "Overfitting",
     "Overfitting: very good on training data, much worse on validation."
    ],
    [
     "Underfitting",
     "Underfitting: poor on both, because the model is too simple."
    ],
    [
     "regularization",
     "Overfit: more data, simpler model, regularization (a penalty that discourages huge weights), fewer features, stop early."
    ],
    [
     "High bias",
     "High bias: the model is too simple, so error is high on training and validation (underfitting)."
    ]
   ],
   "fde": "This unit separates a demo from a deliverable: a clean split, honest metrics and an eval you can rerun.",
   "res": [
    {
     "t": "Datasets: dividing the original dataset",
     "u": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "Overfitting: model complexity",
     "u": "https://developers.google.com/machine-learning/crash-course/overfitting/model-complexity",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "Machine Learning Fundamentals: Bias and Variance",
     "u": "https://www.youtube.com/watch?v=EuBBz3bI-aA",
     "s": "StatQuest",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The test set is used...",
     "o": [
      "Once, at the end",
      "Every epoch",
      "To tune k",
      "To fix labels"
     ],
     "a": 0,
     "why": "Otherwise it stops being honest."
    },
    {
     "q": "Overfitting shows as...",
     "o": [
      "Low train, high validation",
      "High train, low validation",
      "Low both",
      "High both"
     ],
     "a": 1,
     "why": "Memorized, did not learn."
    },
    {
     "q": "High bias means...",
     "o": [
      "Perfect",
      "Unlucky test set",
      "Too simple a model",
      "Too complex"
     ],
     "a": 2,
     "why": "Underfitting."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Train, validation and test splits",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A model scores 99% on the data it trained on and 70% on new data. If you only checked the first number, you would have promised the client the wrong thing. Splitting your data protects you from that.",
     "learn": [
      {
       "h": "Three piles",
       "p": [
        "<b>Train</b>: the model learns from it. <b>Validation</b>: you tune choices (like k or α) with it. <b>Test</b>: touched once at the end for the honest final score. Typical split: 70/15/15 or 80/10/10."
       ]
      },
      {
       "h": "Leakage",
       "p": [
        "<b>Data leakage</b> is when information the model should not have sneaks in: test rows in training, a feature that includes the answer, or a scaler fit on all data. It makes scores fake. In scikit-learn, train_test_split(X, y, test_size=0.2, random_state=42) does the split."
       ]
      }
     ],
     "worked": {
      "setup": "You have 1,000 rows and split 70/15/15. How many rows are in the test set?",
      "steps": [
       {
        "do": "Test share is 15%.",
        "why": "Read the split."
       },
       {
        "do": "0.15 × 1000 = 150.",
        "why": "150 test rows."
       }
      ],
      "result": "150"
     },
     "turn": {
      "q": "You have 2,000 rows and split 80/10/10 (train/validation/test). How many rows are in the test set? Type a number.",
      "a": [
       "200"
      ],
      "hint": "10% of 2,000.",
      "sol": "0.10 × 2000 = 200."
     },
     "field": {
      "client": "Any model you hand over",
      "ask": "You keep the test set sealed and report only its score, so the client number is trustworthy."
     },
     "explain": "Explain data leakage with one example from lead scoring.",
     "quiz": [
      {
       "q": "The test set is used...",
       "o": [
        "Once, at the end",
        "Every epoch",
        "To tune k",
        "To fix labels"
       ],
       "a": 0,
       "why": "Otherwise it stops being honest."
      },
      {
       "q": "Validation data is for...",
       "o": [
        "Labels",
        "Tuning choices",
        "Final report",
        "Cleaning"
       ],
       "a": 1,
       "why": "Pick models and settings."
      },
      {
       "q": "Leakage is...",
       "o": [
        "Slow code",
        "Missing data",
        "Information the model should not have",
        "A memory bug"
       ],
       "a": 2,
       "why": "It inflates scores."
      },
      {
       "q": "random_state=42 does what?",
       "o": [
        "Picks the best model",
        "Sets k",
        "Scales data",
        "Makes the split repeatable"
       ],
       "a": 3,
       "why": "Same seed, same split."
      },
      {
       "q": "A feature that includes the final outcome is...",
       "o": [
        "Leakage",
        "Fine",
        "A baseline",
        "A threshold"
       ],
       "a": 0,
       "why": "It would not exist at prediction time."
      }
     ],
     "cards": [
      [
       "Train",
       "Train: the model learns from it."
      ],
      [
       "Validation",
       "Validation: you tune choices (like k or α) with it."
      ],
      [
       "Test",
       "Test: touched once at the end for the honest final score."
      ],
      [
       "Data leakage",
       "Data leakage is when information the model should not have sneaks in: test rows in training, a feature that includes the answer, or a scaler fit on all data."
      ]
     ],
     "best": {
      "t": "Datasets: dividing the original dataset",
      "u": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8,
      "yt": {
       "id": "fSytzGwwBVw",
       "t": "Machine Learning Fundamentals: Cross Validation",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-5-1.jpg",
     "imgAlt": "Three trays, smallest with brass padlock",
     "refresh": "cai2100c.splits"
    },
    {
     "id": "5-2",
     "t": "Overfitting and underfitting",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A model that memorizes the training data is like a student who memorized last year's answers: great on those, lost on new questions. That is <b>overfitting</b>.",
     "learn": [
      {
       "h": "The two failures",
       "p": [
        "<b>Overfitting</b>: very good on training data, much worse on validation. <b>Underfitting</b>: poor on both, because the model is too simple. The gap between training and validation tells you which."
       ]
      },
      {
       "h": "Fixes",
       "p": [
        "Overfit: more data, simpler model, <b>regularization</b> (a penalty that discourages huge weights), fewer features, stop early. Underfit: add useful features, use a more flexible model, train longer."
       ]
      }
     ],
     "worked": {
      "setup": "Training accuracy 99%, validation 70%. Overfit or underfit?",
      "steps": [
       {
        "do": "Big gap between the two scores.",
        "why": "Look at the gap."
       },
       {
        "do": "That is overfitting.",
        "why": "It memorized training data."
       }
      ],
      "result": "Overfit"
     },
     "turn": {
      "q": "Training accuracy 60%, validation 58%. Overfit or underfit? Type one word: overfit or underfit.",
      "a": [
       "underfit",
       "underfitting"
      ],
      "hint": "Is the model good even on its own training data?",
      "sol": "Both are low, so the model is too simple: underfit."
     },
     "field": {
      "client": "Model review with a client",
      "ask": "You show training and validation scores side by side before anyone gets excited."
     },
     "explain": "Which is the easier fix to explain to a client: more data or a simpler model? Why?",
     "quiz": [
      {
       "q": "Overfitting shows as...",
       "o": [
        "Low train, high validation",
        "High train, low validation",
        "Low both",
        "High both"
       ],
       "a": 1,
       "why": "Memorized, did not learn."
      },
      {
       "q": "Underfitting means the model is...",
       "o": [
        "Perfect",
        "Cheating",
        "Too simple",
        "Too complex"
       ],
       "a": 2,
       "why": "It misses the pattern."
      },
      {
       "q": "Regularization...",
       "o": [
        "Adds rows",
        "Shrinks the test set",
        "Removes labels",
        "Penalizes large weights"
       ],
       "a": 3,
       "why": "Keeps the model modest."
      },
      {
       "q": "A quick fix for overfitting is...",
       "o": [
        "More training data",
        "A bigger network",
        "Fewer validation rows",
        "Hiding the gap"
       ],
       "a": 0,
       "why": "Memorizing is harder with more varied data."
      },
      {
       "q": "Which compares train and validation?",
       "o": [
        "A word list",
        "A learning curve",
        "A scatter of ids",
        "A pie"
       ],
       "a": 1,
       "why": "Plot score against data size."
      }
     ],
     "cards": [
      [
       "Overfitting",
       "Overfitting: very good on training data, much worse on validation."
      ],
      [
       "Underfitting",
       "Underfitting: poor on both, because the model is too simple."
      ],
      [
       "regularization",
       "Overfit: more data, simpler model, regularization (a penalty that discourages huge weights), fewer features, stop early."
      ]
     ],
     "best": {
      "t": "Overfitting: model complexity",
      "u": "https://developers.google.com/machine-learning/crash-course/overfitting/model-complexity",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8,
      "yt": {
       "id": "EuBBz3bI-aA",
       "t": "Machine Learning Fundamentals: Bias and Variance",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-5-2.jpg",
     "imgAlt": "Tight-fit jacket on a mannequin",
     "refresh": "cai2100c.overfit"
    },
    {
     "id": "5-3",
     "t": "Bias vs variance",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "Two ways to be wrong: miss the pattern entirely, or chase noise. Data scientists call these <b>bias</b> and <b>variance</b>, and the course asks you to diagnose which one you have.",
     "learn": [
      {
       "h": "Definitions",
       "p": [
        "<b>High bias</b>: the model is too simple, so error is high on training and validation (underfitting). <b>High variance</b>: the model is too sensitive to the training set, so training error is low but validation error is high (overfitting)."
       ]
      },
      {
       "h": "The tradeoff",
       "p": [
        "More flexible models lower bias but raise variance. The best model sits between. A rule of thumb from Ng's course: compare training error to a baseline, then validation error to training error."
       ]
      }
     ],
     "worked": {
      "setup": "Training error 2%, validation error 15%. High bias or high variance?",
      "steps": [
       {
        "do": "Training error is low.",
        "why": "So the model is flexible enough."
       },
       {
        "do": "Validation error is much higher: high variance.",
        "why": "It is overfitting."
       }
      ],
      "result": "High variance"
     },
     "turn": {
      "q": "Training error 20%, validation error 21%, and a human gets 3%. High bias or high variance? Type one word: bias or variance.",
      "a": [
       "bias",
       "highbias"
      ],
      "hint": "Is the model even good on the data it saw?",
      "sol": "Both errors are high and close together, so the problem is bias."
     },
     "field": {
      "client": "Diagnosing a weak model",
      "ask": "You tell the client whether to buy more data (variance) or improve the features (bias)."
     },
     "explain": "Describe how you would decide between 'get more data' and 'add better features'.",
     "quiz": [
      {
       "q": "High bias means...",
       "o": [
        "Perfect",
        "Unlucky test set",
        "Too simple a model",
        "Too complex"
       ],
       "a": 2,
       "why": "Underfitting."
      },
      {
       "q": "High variance gives...",
       "o": [
        "High both",
        "Low both",
        "Negative error",
        "Low train error, high validation error"
       ],
       "a": 3,
       "why": "Overfitting."
      },
      {
       "q": "More data mostly helps...",
       "o": [
        "High variance",
        "High bias",
        "Neither",
        "Cost"
       ],
       "a": 0,
       "why": "Bias needs a better model or features."
      },
      {
       "q": "Making a model more flexible tends to...",
       "o": [
        "Lower both",
        "Lower bias, raise variance",
        "Raise bias",
        "Raise both"
       ],
       "a": 1,
       "why": "The tradeoff."
      },
      {
       "q": "To diagnose, compare...",
       "o": [
        "Rows vs columns",
        "Charts",
        "Train vs validation error",
        "Names vs ids"
       ],
       "a": 2,
       "why": "The gap tells the story."
      }
     ],
     "cards": [
      [
       "High bias",
       "High bias: the model is too simple, so error is high on training and validation (underfitting)."
      ],
      [
       "High variance",
       "High variance: the model is too sensitive to the training set, so training error is low but validation error is high (overfitting)."
      ]
     ],
     "best": {
      "t": "Machine Learning Fundamentals: Bias and Variance",
      "u": "https://www.youtube.com/watch?v=EuBBz3bI-aA",
      "by": "StatQuest",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 7,
      "yt": {
       "id": "EuBBz3bI-aA",
       "t": "Machine Learning Fundamentals: Bias and Variance",
       "by": "StatQuest",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-5-3.jpg",
     "imgAlt": "Brass seesaw with wooden blocks",
     "refresh": "cai2100c.biasvar"
    },
    {
     "id": "5-4",
     "t": "Error analysis and skewed data: precision and recall",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "Fraud is 1% of transactions. A model that says 'never fraud' is 99% accurate and completely useless. Accuracy misleads when classes are skewed, so we use <b>precision</b> and <b>recall</b>.",
     "learn": [
      {
       "h": "The four counts",
       "p": [
        "<b>TP</b> true positive (said yes, was yes). <b>FP</b> false positive (said yes, was no). <b>FN</b> false negative (said no, was yes). <b>TN</b> true negative."
       ]
      },
      {
       "h": "Two questions",
       "p": [
        "<b>Precision</b> = TP / (TP + FP): of the ones I flagged, how many were right? <b>Recall</b> = TP / (TP + FN): of the real ones, how many did I catch? <b>F1</b> combines them. Lowering the threshold raises recall and lowers precision."
       ]
      }
     ],
     "worked": {
      "setup": "TP = 8, FP = 2, FN = 4. Find precision.",
      "steps": [
       {
        "do": "Flagged = TP + FP = 10.",
        "why": "Everything it said yes to."
       },
       {
        "do": "8 / 10 = 0.8.",
        "why": "Precision is 0.8."
       }
      ],
      "result": "0.8"
     },
     "turn": {
      "q": "TP = 6, FN = 6. Find recall. Type a decimal.",
      "a": [
       "0.5",
       ".5"
      ],
      "hint": "Real positives = TP + FN.",
      "sol": "6 / (6 + 6) = 0.5."
     },
     "field": {
      "client": "Fraud or churn detection",
      "ask": "You ask the client which mistake costs more: a missed case (recall) or a false alarm (precision)."
     },
     "explain": "When would you choose recall over precision? Give an example.",
     "quiz": [
      {
       "q": "Precision answers...",
       "o": [
        "Of real cases, how many caught",
        "How big the data is",
        "How fast",
        "Of those flagged, how many were right"
       ],
       "a": 3,
       "why": "Quality of the flags."
      },
      {
       "q": "Recall answers...",
       "o": [
        "Of real cases, how many caught",
        "Of flags, how many right",
        "Test size",
        "Cost"
       ],
       "a": 0,
       "why": "Coverage."
      },
      {
       "q": "A model that always says 'no fraud' at 1% fraud has accuracy...",
       "o": [
        "0%",
        "99%",
        "1%",
        "50%"
       ],
       "a": 1,
       "why": "But recall is 0."
      },
      {
       "q": "Lowering the threshold usually...",
       "o": [
        "Lowers recall",
        "Changes nothing",
        "Raises recall, lowers precision",
        "Raises both"
       ],
       "a": 2,
       "why": "More flags, more catches, more false alarms."
      },
      {
       "q": "A false negative is...",
       "o": [
        "A false alarm",
        "A correct no",
        "A bug",
        "A missed real case"
       ],
       "a": 3,
       "why": "Said no, was yes."
      }
     ],
     "cards": [
      [
       "TP",
       "TP true positive (said yes, was yes)."
      ],
      [
       "FP",
       "FP false positive (said yes, was no)."
      ],
      [
       "FN",
       "FN false negative (said no, was yes)."
      ],
      [
       "TN",
       "TN true negative."
      ],
      [
       "Precision",
       "Precision = TP / (TP + FP): of the ones I flagged, how many were right?"
      ]
     ],
     "best": {
      "t": "Accuracy, recall, precision and related metrics",
      "u": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "Kdsp6soqA7o",
       "t": "Machine Learning Fundamentals: The Confusion Matrix",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-5-4.jpg",
     "imgAlt": "Sorting tray with coins and stones",
     "refresh": "cai2100c.prf"
    },
    {
     "id": "5-5",
     "t": "Evaluating output and writing an eval for ML",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "The college asks you to judge model output, and your FDE work asks you to prove a system works. An <b>eval</b> is a repeatable test: fixed cases, expected results, and a score, so you can compare changes honestly.",
     "learn": [
      {
       "h": "Build the eval set",
       "p": [
        "Collect 20 to 100 realistic cases with the right answer. Include easy ones and the hard edge cases. Freeze the set; never tune on the cases you report. Score with a metric from lesson 24 plus a per-case pass/fail list."
       ]
      },
      {
       "h": "Read the failures",
       "p": [
        "The score is the start. Read every failed case, group them by cause (bad data, missing feature, threshold) and fix the biggest group first. Rerun the same eval after each change. This is the same habit as your M2 Claude eval."
       ]
      }
     ],
     "worked": {
      "setup": "An eval has 10 cases and the model passes 8. What is the pass rate?",
      "steps": [
       {
        "do": "Passes divided by cases: 8 / 10.",
        "why": "Simple ratio."
       },
       {
        "do": "0.8, or 80%.",
        "why": "Report it with the failures listed."
       }
      ],
      "result": "80%"
     },
     "turn": {
      "q": "An eval has 20 cases and the model passes 17. What is the pass rate as a percent? Type a number, like 70.",
      "a": [
       "85",
       "85%"
      ],
      "hint": "17 divided by 20.",
      "sol": "17 / 20 = 0.85, so 85%."
     },
     "field": {
      "client": "Handing over a model",
      "ask": "You give the client the eval file, the score and the failure list, so they can rerun it later."
     },
     "explain": "Why must the eval cases stay fixed while you improve the model?",
     "quiz": [
      {
       "q": "An eval is...",
       "o": [
        "A repeatable test with expected results",
        "A chart",
        "A cleaning step",
        "A model type"
       ],
       "a": 0,
       "why": "Same cases each time."
      },
      {
       "q": "Tuning on your reported eval cases...",
       "o": [
        "Lowers variance",
        "Inflates the score",
        "Is the best practice",
        "Is required"
       ],
       "a": 1,
       "why": "It is a form of leakage."
      },
      {
       "q": "After a score, you should...",
       "o": [
        "Delete them",
        "Hide them",
        "Read the failed cases",
        "Ignore them"
       ],
       "a": 2,
       "why": "Failures show what to fix."
      },
      {
       "q": "Include edge cases because...",
       "o": [
        "They are shorter",
        "They raise the score",
        "They are easier",
        "Real data has them"
       ],
       "a": 3,
       "why": "Clients meet them in production."
      },
      {
       "q": "Pass rate for 9 of 12 is...",
       "o": [
        "75%",
        "9%",
        "12%",
        "90%"
       ],
       "a": 0,
       "why": "9/12 = 0.75."
      }
     ],
     "cards": [],
     "best": {
      "t": "Introduction to evals (course)",
      "u": "https://academy.claude.com/courses/introduction-to-evals",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Official page for this topic (course outline, starts partway in)."
     },
     "img": "media/lesson-cai2100c-5-5.jpg",
     "imgAlt": "Inspection bench with numbered parts",
     "refresh": "cai2100c.evalml"
    }
   ]
  },
  {
   "id": "beyond",
   "title": "Beyond supervised",
   "lanes": [
    "A"
   ],
   "sum": "No labels, recommendations and learning by reward: Course 3 of the Ng specialization in plain words.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "No labels, recommendations and learning by reward: Course 3 of the Ng specialization in plain words."
     ]
    }
   ],
   "terms": [
    [
     "mean",
     "Repeat: assign each point to its nearest center, then move each center to the mean of its points."
    ],
    [
     "Collaborative filtering",
     "Collaborative filtering: find users or items with similar behavior and borrow from them."
    ],
    [
     "Content-based",
     "Content-based: match the item's own features to what the user liked before."
    ],
    [
     "State",
     "State: the current situation."
    ],
    [
     "Action",
     "Action: a choice."
    ],
    [
     "Reward",
     "Reward: a number after each action."
    ],
    [
     "Return",
     "Return: the total reward, where later rewards are shrunk by a discount factor γ (gamma, between 0 and 1) so sooner is worth more."
    ]
   ],
   "fde": "Clients often have no labels at all. Grouping, recommending and reward-based tools cover those cases.",
   "res": [
    {
     "t": "Clustering",
     "u": "https://scikit-learn.org/stable/modules/clustering.html",
     "s": "scikit-learn docs",
     "tag": "Free"
    },
    {
     "t": "Machine Learning Specialization: course outline (Andrew Ng)",
     "u": "https://www.deeplearning.ai/specializations/machine-learning",
     "s": "DeepLearning.AI",
     "tag": "Free"
    },
    {
     "t": "Lecture 4: Q-learning",
     "u": "https://www.youtube.com/watch?v=-g0iJjnO2_w&t=4796s",
     "s": "Harvard CS50 AI",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Clustering uses...",
     "o": [
      "Sigmoid",
      "No labels",
      "Labels only",
      "A test set only"
     ],
     "a": 1,
     "why": "Unsupervised."
    },
    {
     "q": "Collaborative filtering uses...",
     "o": [
      "A tree",
      "Pixels",
      "Behavior of similar users",
      "Item text only"
     ],
     "a": 2,
     "why": "Borrows from others."
    },
    {
     "q": "A policy is...",
     "o": [
      "The reward",
      "The test set",
      "A cost",
      "What to do in each state"
     ],
     "a": 3,
     "why": "Behavior."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Clustering and anomaly detection",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A client has 20,000 customers and no labels. <b>Clustering</b> groups similar customers so you can name segments. <b>Anomaly detection</b> flags the one that does not look like the rest.",
     "learn": [
      {
       "h": "k-means",
       "p": [
        "Pick k groups. Place k centers. Repeat: assign each point to its nearest center, then move each center to the <b>mean</b> of its points. Stop when nothing moves. You choose k by trying several and asking if the groups make business sense."
       ]
      },
      {
       "h": "Anomalies",
       "p": [
        "Learn what normal looks like, then flag points that are very unlikely under it (for example, a z-score far from 0). Always have a human review the flags."
       ]
      }
     ],
     "worked": {
      "setup": "A cluster has points at 2 and 4 on one number line. Where does k-means move the center?",
      "steps": [
       {
        "do": "The new center is the mean of the points.",
        "why": "Not the median."
       },
       {
        "do": "(2 + 4) / 2 = 3.",
        "why": "Center moves to 3."
       }
      ],
      "result": "3"
     },
     "turn": {
      "q": "A cluster has points 10, 20 and 30. Where does k-means move the center? Type a number.",
      "a": [
       "20"
      ],
      "hint": "Add them, divide by 3.",
      "sol": "(10 + 20 + 30) / 3 = 20."
     },
     "field": {
      "client": "Customer segments and fraud flags",
      "ask": "You name the segments with the client, because the algorithm only finds groups, not meaning."
     },
     "explain": "Why is choosing k a business decision as well as a math one?",
     "quiz": [
      {
       "q": "Clustering uses...",
       "o": [
        "Sigmoid",
        "No labels",
        "Labels only",
        "A test set only"
       ],
       "a": 1,
       "why": "Unsupervised."
      },
      {
       "q": "k-means moves a center to...",
       "o": [
        "A random point",
        "The first point",
        "The mean of its points",
        "The maximum"
       ],
       "a": 2,
       "why": "Hence 'means'."
      },
      {
       "q": "Anomaly detection flags points that are...",
       "o": [
        "The average",
        "The labels",
        "Duplicates only",
        "Very unlike normal"
       ],
       "a": 3,
       "why": "Rare or odd."
      },
      {
       "q": "A human should review anomaly flags because...",
       "o": [
        "Rare is not always bad",
        "Models are always right",
        "Flags are free",
        "It is law"
       ],
       "a": 0,
       "why": "A big real order is rare, not wrong."
      },
      {
       "q": "To choose k you...",
       "o": [
        "Use the labels",
        "Try several and judge usefulness",
        "Always use 3",
        "Use the row count"
       ],
       "a": 1,
       "why": "No label to score against."
      }
     ],
     "cards": [
      [
       "mean",
       "Repeat: assign each point to its nearest center, then move each center to the mean of its points."
      ]
     ],
     "best": {
      "t": "Clustering",
      "u": "https://scikit-learn.org/stable/modules/clustering.html",
      "by": "scikit-learn docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15,
      "yt": {
       "id": "4b5d3muPQmA",
       "t": "StatQuest: K-means clustering",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-6-1.jpg",
     "imgAlt": "Brass compass circling groups of beads",
     "refresh": "cai2100c.clustering"
    },
    {
     "id": "6-2",
     "t": "Recommenders",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "'People who bought this also bought that.' A <b>recommender</b> ranks items for each user, and a small shop can run one on its own order history.",
     "learn": [
      {
       "h": "Two approaches",
       "p": [
        "<b>Collaborative filtering</b>: find users or items with similar behavior and borrow from them. <b>Content-based</b>: match the item's own features to what the user liked before."
       ]
      },
      {
       "h": "Scoring with a dot product",
       "p": [
        "Represent a user and an item as lists of numbers. Their dot product is a match score: higher means a better fit. Cold start (a new user with no history) needs content-based or a default list."
       ]
      }
     ],
     "worked": {
      "setup": "User = [1, 2], item = [3, 1]. Find the match score (dot product).",
      "steps": [
       {
        "do": "Multiply pairs: 1×3 = 3 and 2×1 = 2.",
        "why": "Pair by pair."
       },
       {
        "do": "3 + 2 = 5.",
        "why": "Score 5."
       }
      ],
      "result": "5"
     },
     "turn": {
      "q": "User = [2, 1], item = [3, 4]. Find the dot product. Type a number.",
      "a": [
       "10"
      ],
      "hint": "2×3 and 1×4.",
      "sol": "6 + 4 = 10."
     },
     "field": {
      "client": "Product suggestions for a small online store",
      "ask": "You start with simple 'also bought' counts before reaching for a complicated model."
     },
     "explain": "What is the cold-start problem and one way to handle it?",
     "quiz": [
      {
       "q": "Collaborative filtering uses...",
       "o": [
        "A tree",
        "Pixels",
        "Behavior of similar users",
        "Item text only"
       ],
       "a": 2,
       "why": "Borrows from others."
      },
      {
       "q": "Content-based uses...",
       "o": [
        "Other users only",
        "Random picks",
        "Nothing",
        "Item features and the user's past likes"
       ],
       "a": 3,
       "why": "Matches features."
      },
      {
       "q": "A higher dot product means...",
       "o": [
        "A better match",
        "A worse match",
        "Same",
        "An error"
       ],
       "a": 0,
       "why": "More alignment."
      },
      {
       "q": "Cold start is...",
       "o": [
        "A cooling bug",
        "No history for a new user or item",
        "A slow server",
        "Missing columns"
       ],
       "a": 1,
       "why": "Nothing to learn from yet."
      },
      {
       "q": "A sensible first recommender is...",
       "o": [
        "No data",
        "Random",
        "Simple co-purchase counts",
        "A giant network"
       ],
       "a": 2,
       "why": "Beat a baseline first."
      }
     ],
     "cards": [
      [
       "Collaborative filtering",
       "Collaborative filtering: find users or items with similar behavior and borrow from them."
      ],
      [
       "Content-based",
       "Content-based: match the item's own features to what the user liked before."
      ]
     ],
     "best": {
      "t": "Machine Learning Specialization: course outline (Andrew Ng)",
      "u": "https://www.deeplearning.ai/specializations/machine-learning",
      "by": "DeepLearning.AI",
      "tag": "Free",
      "s": "Official page for this topic (course outline, starts partway in).",
      "yt": {
       "id": "gEdePRsDACc",
       "t": "What is an AI Recommendation Engine?",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2100c-6-2.jpg",
     "imgAlt": "Fanned cards with one lifted",
     "refresh": "cai2100c.recsys"
    },
    {
     "id": "6-3",
     "t": "Reinforcement learning intro",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "No answer key here. An <b>agent</b> acts in an <b>environment</b>, gets a <b>reward</b>, and learns a <b>policy</b> (what to do in each state) that earns the most reward over time.",
     "learn": [
      {
       "h": "The parts",
       "p": [
        "<b>State</b>: the current situation. <b>Action</b>: a choice. <b>Reward</b>: a number after each action. <b>Return</b>: the total reward, where later rewards are shrunk by a <b>discount factor</b> γ (gamma, between 0 and 1) so sooner is worth more."
       ]
      },
      {
       "h": "Where it fits",
       "p": [
        "Good for sequences of decisions: games, robots, scheduling. Hard to do safely in real business settings, so most client work uses supervised learning. Know it exists and what it needs: a clear reward."
       ]
      }
     ],
     "worked": {
      "setup": "Rewards over three steps are 10, 10, 0 with γ = 0.5. Find the return (r1 + γ·r2 + γ²·r3).",
      "steps": [
       {
        "do": "10 + 0.5×10 + 0.25×0.",
        "why": "Apply γ more each step."
       },
       {
        "do": "10 + 5 + 0 = 15.",
        "why": "Return is 15."
       }
      ],
      "result": "15"
     },
     "turn": {
      "q": "Rewards are 4 then 4 with γ = 0.5. Find the return (r1 + γ·r2). Type a number.",
      "a": [
       "6"
      ],
      "hint": "4 + 0.5×4.",
      "sol": "4 + 2 = 6."
     },
     "field": {
      "client": "Explaining RL to a client",
      "ask": "You say plainly: it needs a safe simulator and a clear reward, or it is the wrong tool."
     },
     "explain": "Give an example of a reward that could be gamed by a bad policy.",
     "quiz": [
      {
       "q": "A policy is...",
       "o": [
        "The reward",
        "The test set",
        "A cost",
        "What to do in each state"
       ],
       "a": 3,
       "why": "Behavior."
      },
      {
       "q": "A discount factor below 1 means...",
       "o": [
        "Sooner rewards count more",
        "Later count more",
        "No rewards",
        "Fixed state"
       ],
       "a": 0,
       "why": "Future is shrunk."
      },
      {
       "q": "Reinforcement learning needs...",
       "o": [
        "A boxplot",
        "A reward signal",
        "Labels for every example",
        "A CSV only"
       ],
       "a": 1,
       "why": "It learns from reward."
      },
      {
       "q": "State means...",
       "o": [
        "A weight",
        "A file",
        "The current situation",
        "The final score"
       ],
       "a": 2,
       "why": "Where the agent is."
      },
      {
       "q": "Most client business problems use...",
       "o": [
        "Only RL",
        "No ML",
        "Only clustering",
        "Supervised learning"
       ],
       "a": 3,
       "why": "Cheaper and safer."
      }
     ],
     "cards": [
      [
       "State",
       "State: the current situation."
      ],
      [
       "Action",
       "Action: a choice."
      ],
      [
       "Reward",
       "Reward: a number after each action."
      ],
      [
       "Return",
       "Return: the total reward, where later rewards are shrunk by a discount factor γ (gamma, between 0 and 1) so sooner is worth more."
      ]
     ],
     "best": {
      "t": "Lecture 4: Q-learning",
      "u": "https://www.youtube.com/watch?v=-g0iJjnO2_w&t=4796s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 1:19:56. Linked and credited, never copied.",
      "mins": 22,
      "yt": {
       "id": "-g0iJjnO2_w",
       "t": "Lecture 4: Q-learning",
       "by": "Harvard CS50 AI",
       "start": 4796
      }
     },
     "img": "media/lesson-cai2100c-6-3.jpg",
     "imgAlt": "Brass maze with marble and bell",
     "refresh": "cai2100c.rl"
    }
   ]
  },
  {
   "id": "people",
   "title": "Ethics and people",
   "lanes": [
    "L"
   ],
   "sum": "Bias in data and models, emotional intelligence in AI work, and the pitfalls and social effects the college sheet names. Your own words and judgment matter most here.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Bias in data and models, emotional intelligence in AI work, and the pitfalls and social effects the college sheet names. Your own words and judgment matter most here."
     ]
    }
   ],
   "terms": [
    [
     "Sampling",
     "Sampling (some groups are missing or rare), labels (past human decisions were unfair), and proxies (a feature like postal code that stands in for a protected trait)."
    ],
    [
     "1 Acknowledge",
     "This is a simple habit, not a formal theory: 1 Acknowledge the impact in their words."
    ],
    [
     "2 Explain",
     "2 Explain plainly what happened."
    ],
    [
     "3 Plan",
     "3 Plan the fix and the next check."
    ],
    [
     "Drift",
     "Drift: real data changes over time, so accuracy slips."
    ],
    [
     "Leakage",
     "Leakage: fake scores."
    ],
    [
     "Feedback loops",
     "Feedback loops: the model's output changes the data it later trains on."
    ],
    [
     "Over-trust",
     "Over-trust: people stop checking."
    ]
   ],
   "fde": "You explain limits and bias to a client in plain words, and you check results per group before you ship.",
   "res": [
    {
     "t": "Fairness: types of bias",
     "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "Explainability + Trust",
     "u": "https://pair.withgoogle.com/chapter/explainability-trust/",
     "s": "Google People + AI Guidebook",
     "tag": "Free"
    },
    {
     "t": "Production ML: monitoring pipelines",
     "u": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring",
     "s": "Google ML Crash Course",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Bias in AI often starts in...",
     "o": [
      "The font",
      "The server",
      "The data",
      "The monitor"
     ],
     "a": 2,
     "why": "Garbage in, bias out."
    },
    {
     "q": "The first step in the response is...",
     "o": [
      "Explain",
      "Plan",
      "Defend",
      "Acknowledge"
     ],
     "a": 3,
     "why": "People listen after they feel heard."
    },
    {
     "q": "Drift means...",
     "o": [
      "Real data changes over time",
      "The model trains faster",
      "A bug in pandas",
      "Missing columns"
     ],
     "a": 0,
     "why": "Performance slips."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Bias in data and models",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A model learns from the past. If the past treated groups unequally, the model copies that, and then looks objective. Bias in AI usually starts in the data.",
     "learn": [
      {
       "h": "Where bias enters",
       "p": [
        "<b>Sampling</b> (some groups are missing or rare), <b>labels</b> (past human decisions were unfair), and <b>proxies</b> (a feature like postal code that stands in for a protected trait)."
       ]
      },
      {
       "h": "Check it with numbers",
       "p": [
        "Compare outcomes per group: approval rate, error rate, recall. A big gap is a signal to investigate, not proof of cause. Report it to the client either way."
       ]
      }
     ],
     "worked": {
      "setup": "Group A is approved 60 of 100 times, group B 30 of 100. What is the gap in percentage points?",
      "steps": [
       {
        "do": "A: 60%. B: 30%.",
        "why": "Rate = approved / total."
       },
       {
        "do": "60 − 30 = 30 points.",
        "why": "A large gap to investigate."
       }
      ],
      "result": "30"
     },
     "turn": {
      "q": "Group A approved 45 of 50, group B 20 of 50. What is the gap in percentage points? Type a number.",
      "a": [
       "50"
      ],
      "hint": "A is 90%, B is 40%.",
      "sol": "90 − 40 = 50 points."
     },
     "field": {
      "client": "Loan, hiring or lead-ranking models",
      "ask": "You test results per group before launch and give the client the gap table."
     },
     "explain": "Name one proxy feature and the trait it could stand in for.",
     "quiz": [
      {
       "q": "Bias in AI often starts in...",
       "o": [
        "The font",
        "The server",
        "The data",
        "The monitor"
       ],
       "a": 2,
       "why": "Garbage in, bias out."
      },
      {
       "q": "A proxy feature is...",
       "o": [
        "The label",
        "A scaler",
        "A cluster",
        "A stand-in for a sensitive trait"
       ],
       "a": 3,
       "why": "Removing the trait does not remove the effect."
      },
      {
       "q": "A gap between groups is...",
       "o": [
        "A signal to investigate",
        "Proof of intent",
        "Irrelevant",
        "A bug in NumPy"
       ],
       "a": 0,
       "why": "Cause needs more work."
      },
      {
       "q": "Per-group checking means...",
       "o": [
        "Shuffle",
        "Compare metrics for each group",
        "Delete groups",
        "Average all"
       ],
       "a": 1,
       "why": "Aggregate scores can hide gaps."
      },
      {
       "q": "If you find a gap, you...",
       "o": [
        "Ignore it",
        "Delete the test set",
        "Report it and fix or limit the use",
        "Hide it"
       ],
       "a": 2,
       "why": "Honesty is part of the deliverable."
      }
     ],
     "cards": [
      [
       "Sampling",
       "Sampling (some groups are missing or rare), labels (past human decisions were unfair), and proxies (a feature like postal code that stands in for a protected trait)."
      ]
     ],
     "best": {
      "t": "Fairness: types of bias",
      "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "gV0_raKR2UQ",
       "t": "Algorithmic Bias and Fairness: Crash Course AI #18",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-cai2100c-7-1.jpg",
     "imgAlt": "Tipped brass scale with coin stacks",
     "refresh": "cai2100c.bias"
    },
    {
     "id": "7-2",
     "t": "Emotional intelligence in AI work",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 15,
     "why": "The sheet lists social-emotional skills for a reason. A client who just saw a wrong prediction is not asking for a lecture on variance. How you respond decides whether they trust the next model.",
     "learn": [
      {
       "h": "Three-step response",
       "p": [
        "This is a simple habit, not a formal theory: <b>1 Acknowledge</b> the impact in their words. <b>2 Explain</b> plainly what happened. <b>3 Plan</b> the fix and the next check. Do them in that order."
       ]
      },
      {
       "h": "Listen for the real question",
       "p": [
        "'The score is wrong' might mean 'my boss is angry.' Ask what decision they were making. Keep numbers short and honest; say what you do not know yet."
       ]
      }
     ],
     "worked": {
      "setup": "A client says: 'The model told me a good lead was bad and we lost the deal.' Draft the first sentence.",
      "steps": [
       {
        "do": "Acknowledge: 'I am sorry we lost that deal. I know that was a good lead.'",
        "why": "Impact first."
       },
       {
        "do": "Then explain and plan.",
        "why": "In that order."
       }
      ],
      "result": "Acknowledge first."
     },
     "turn": {
      "q": "In the three-step response, which step comes first: acknowledge, explain or plan? Type one word.",
      "a": [
       "acknowledge"
      ],
      "hint": "Feelings before facts.",
      "sol": "Acknowledge first, then explain, then plan."
     },
     "field": {
      "client": "Client call after a bad prediction",
      "ask": "You keep trust by owning the miss before explaining the cause."
     },
     "explain": "Write your own two-sentence reply to the client in the exercise.",
     "quiz": [
      {
       "q": "The first step in the response is...",
       "o": [
        "Explain",
        "Plan",
        "Defend",
        "Acknowledge"
       ],
       "a": 3,
       "why": "People listen after they feel heard."
      },
      {
       "q": "A good plan names...",
       "o": [
        "The fix and the next check",
        "Who to blame",
        "A new tool only",
        "Nothing"
       ],
       "a": 0,
       "why": "Concrete next steps."
      },
      {
       "q": "If you do not know the cause yet, say...",
       "o": [
        "It is the client's fault",
        "That you do not know yet and when you will",
        "A guess as fact",
        "Nothing"
       ],
       "a": 1,
       "why": "Honesty keeps trust."
      },
      {
       "q": "Ask what decision they were making because...",
       "o": [
        "It is polite only",
        "It is required by law",
        "It reveals the real need",
        "It delays"
       ],
       "a": 2,
       "why": "The score serves a decision."
      },
      {
       "q": "Technical detail is best...",
       "o": [
        "Maximum at first",
        "Hidden",
        "Only in email",
        "Short and plain at first"
       ],
       "a": 3,
       "why": "Offer more if they ask."
      }
     ],
     "cards": [
      [
       "1 Acknowledge",
       "This is a simple habit, not a formal theory: 1 Acknowledge the impact in their words."
      ],
      [
       "2 Explain",
       "2 Explain plainly what happened."
      ],
      [
       "3 Plan",
       "3 Plan the fix and the next check."
      ]
     ],
     "best": {
      "t": "Explainability + Trust",
      "u": "https://pair.withgoogle.com/chapter/explainability-trust/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "img": "media/lesson-cai2100c-7-2.jpg",
     "imgAlt": "Two armchairs facing each other",
     "refresh": "cai2100c.eq"
    },
    {
     "id": "7-3",
     "t": "Pitfalls and societal impact",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "Models fail in the quiet ways: the world changes, someone games the system, or a tool built for one job is used for another. Knowing the usual pitfalls lets you warn the client in advance.",
     "learn": [
      {
       "h": "Common pitfalls",
       "p": [
        "<b>Drift</b>: real data changes over time, so accuracy slips. <b>Leakage</b>: fake scores. <b>Feedback loops</b>: the model's output changes the data it later trains on. <b>Over-trust</b>: people stop checking. <b>Scope creep</b>: using it for something it was not tested for."
       ]
      },
      {
       "h": "Societal effects",
       "p": [
        "Models can affect jobs, privacy and access to services. A good FDE asks: who is helped, who could be harmed, and who can appeal a bad decision? Put the answers in your report."
       ]
      }
     ],
     "worked": {
      "setup": "A model trained on 2024 shopping habits is used in 2027 and gets worse. What is this called?",
      "steps": [
       {
        "do": "The world changed after training.",
        "why": "Data moved away from the training set."
       },
       {
        "do": "This is called drift.",
        "why": "Fix by monitoring and retraining."
       }
      ],
      "result": "Drift"
     },
     "turn": {
      "q": "A model trained on old data slowly gets worse because the real world changed. Type the one-word name from this lesson.",
      "a": [
       "drift",
       "datadrift",
       "conceptdrift"
      ],
      "hint": "It starts with d.",
      "sol": "That is drift."
     },
     "field": {
      "client": "Handing over a live model",
      "ask": "You add a monitoring plan and a 'who can appeal' note to every deliverable."
     },
     "explain": "Pick one pitfall and say how you would watch for it.",
     "quiz": [
      {
       "q": "Drift means...",
       "o": [
        "Real data changes over time",
        "The model trains faster",
        "A bug in pandas",
        "Missing columns"
       ],
       "a": 0,
       "why": "Performance slips."
      },
      {
       "q": "A feedback loop is when...",
       "o": [
        "The CSV grows",
        "The model's output changes its own future data",
        "The model is copied",
        "Labels vanish"
       ],
       "a": 1,
       "why": "Self-reinforcing."
      },
      {
       "q": "Over-trust is...",
       "o": [
        "A kind of scaling",
        "A cluster",
        "People stop checking the model",
        "Too many features"
       ],
       "a": 2,
       "why": "Keep humans in the loop for big decisions."
      },
      {
       "q": "Scope creep with a model means...",
       "o": [
        "A longer project",
        "More rows",
        "Higher cost",
        "Using it for jobs it was not tested on"
       ],
       "a": 3,
       "why": "Retest before reuse."
      },
      {
       "q": "A good societal question is...",
       "o": [
        "Who can appeal a bad decision?",
        "What font is used?",
        "How many tabs?",
        "Is it fast?"
       ],
       "a": 0,
       "why": "Affected people need a path."
      }
     ],
     "cards": [
      [
       "Drift",
       "Drift: real data changes over time, so accuracy slips."
      ],
      [
       "Leakage",
       "Leakage: fake scores."
      ],
      [
       "Feedback loops",
       "Feedback loops: the model's output changes the data it later trains on."
      ],
      [
       "Over-trust",
       "Over-trust: people stop checking."
      ],
      [
       "Scope creep",
       "Scope creep: using it for something it was not tested for."
      ]
     ],
     "best": {
      "t": "Production ML: monitoring pipelines",
      "u": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8,
      "yt": {
       "id": "02nFRuEo0bc",
       "t": "The Societal Impacts of AI",
       "by": "Anthropic"
      }
     },
     "img": "media/lesson-cai2100c-7-3.jpg",
     "imgAlt": "Brass weathervane at window",
     "refresh": "cai2100c.pitfalls"
    }
   ]
  },
  {
   "id": "deploy",
   "title": "Deploy and Bachelor's+",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Ship a model, then go past the syllabus: PCA and backpropagation. The last two are marked Bachelor's+ (backpropagation is optional in the Ng course too).",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Ship a model, then go past the syllabus: PCA and backpropagation. The last two are marked Bachelor's+ (backpropagation is optional in the Ng course too)."
     ]
    }
   ],
   "terms": [
    [
     "components",
     "PCA finds new directions (components) along which the data varies most."
    ],
    [
     "explained variance ratio",
     "Each has an explained variance ratio; they add to 1."
    ]
   ],
   "fde": "A model nobody can run is not a deliverable. You save it, pin versions and show how to call it.",
   "res": [
    {
     "t": "Model persistence (read the security warning)",
     "u": "https://scikit-learn.org/stable/model_persistence.html",
     "s": "scikit-learn docs",
     "tag": "Free"
    },
    {
     "t": "Decomposing signals in components (PCA)",
     "u": "https://scikit-learn.org/stable/modules/decomposition.html",
     "s": "scikit-learn docs",
     "tag": "Free"
    },
    {
     "t": "Gradient descent, how neural networks learn (Ch. 2)",
     "u": "https://www.youtube.com/watch?v=IHZwWFHWa-w",
     "s": "3Blue1Brown",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Persistence means...",
     "o": [
      "Training faster",
      "Cleaning data",
      "Splitting",
      "Saving a trained model"
     ],
     "a": 3,
     "why": "So you can reuse it."
    },
    {
     "q": "PCA creates...",
     "o": [
      "Fewer new combined columns",
      "More rows",
      "Labels",
      "A tree"
     ],
     "a": 0,
     "why": "Dimensionality reduction."
    },
    {
     "q": "Backprop applies the...",
     "o": [
      "Median",
      "Chain rule backward",
      "Mean",
      "Sigmoid only"
     ],
     "a": 1,
     "why": "Layer by layer."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Deploying a model: save, load, serve",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "A model in a notebook helps nobody. Deploying means saving the trained model, loading it somewhere else, and giving people a way to ask it questions (a script, a form or an API).",
     "learn": [
      {
       "h": "Save and load, with a warning",
       "p": [
        "scikit-learn's own docs list pickle, joblib, skops and ONNX. They note that <b>loading a pickle or joblib file can run arbitrary code</b> and needs the same environment as training. So: only load files you made or trust, and record library versions. Safer formats exist (skops, ONNX)."
       ]
      },
      {
       "h": "Serve it",
       "p": [
        "Wrap the loaded model in a small function that takes the same columns as training, applies the same scaling, and returns a prediction plus a confidence. Log inputs and outputs so you can monitor drift. A Pipeline keeps scaler and model together."
       ]
      }
     ],
     "worked": {
      "setup": "Name the one risk the scikit-learn docs give for loading a pickle file you did not create.",
      "steps": [
       {
        "do": "The docs say loading can execute arbitrary code.",
        "why": "So it is not just a data file."
       },
       {
        "do": "Only load files you trust.",
        "why": "Record versions too."
       }
      ],
      "result": "It can run arbitrary code."
     },
     "turn": {
      "q": "Per scikit-learn's docs, loading a pickle file from an unknown source can execute arbitrary what? Type one word: code.",
      "a": [
       "code"
      ],
      "hint": "The risk is not to your data but to what runs.",
      "sol": "Arbitrary code."
     },
     "field": {
      "client": "Giving a client a working predictor",
      "ask": "You ship the model, a pinned requirements file and a README with the exact input columns."
     },
     "explain": "List three things the person who runs your saved model must also have.",
     "quiz": [
      {
       "q": "Persistence means...",
       "o": [
        "Training faster",
        "Cleaning data",
        "Splitting",
        "Saving a trained model"
       ],
       "a": 3,
       "why": "So you can reuse it."
      },
      {
       "q": "Loading an untrusted pickle...",
       "o": [
        "Can run arbitrary code",
        "Is always safe",
        "Only reads",
        "Fixes bugs"
       ],
       "a": 0,
       "why": "Straight from the official docs."
      },
      {
       "q": "The loader needs...",
       "o": [
        "No data",
        "The same library environment",
        "Nothing",
        "A new model"
       ],
       "a": 1,
       "why": "Versions matter."
      },
      {
       "q": "A Pipeline helps by...",
       "o": [
        "Removing labels",
        "Making it slower",
        "Keeping scaling and model together",
        "Hiding data"
       ],
       "a": 2,
       "why": "Same steps in training and serving."
      },
      {
       "q": "Logging predictions helps...",
       "o": [
        "Delete features",
        "Raise cost",
        "Skip testing",
        "Spot drift"
       ],
       "a": 3,
       "why": "You can see inputs change."
      }
     ],
     "cards": [],
     "best": {
      "t": "Model persistence (read the security warning)",
      "u": "https://scikit-learn.org/stable/model_persistence.html",
      "by": "scikit-learn docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "img": "media/lesson-cai2100c-8-1.jpg",
     "imgAlt": "Brass trunk with wax seal",
     "refresh": "cai2100c.deploy"
    },
    {
     "id": "8-2",
     "t": "PCA and dimensionality (Bachelor's+)",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "A client table has 200 columns and many of them say the same thing. <b>PCA</b> (principal component analysis) builds fewer new columns that keep most of the information, so charts are possible and models train faster.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "PCA finds new directions (<b>components</b>) along which the data varies most. Component 1 holds the most variation, component 2 the next, and so on. Each has an <b>explained variance ratio</b>; they add to 1."
       ]
      },
      {
       "h": "Use with care",
       "p": [
        "Scale first. PCA columns are hard to explain to a client, so use it for visualizing or speed, not when you must explain each input."
       ]
      }
     ],
     "worked": {
      "setup": "Explained variance ratios are [0.70, 0.20, 0.10]. How much do the first two keep?",
      "steps": [
       {
        "do": "Add the first two: 0.70 + 0.20.",
        "why": "Cumulative."
       },
       {
        "do": "0.90, or 90%.",
        "why": "Dropping the third loses 10%."
       }
      ],
      "result": "0.90"
     },
     "turn": {
      "q": "Ratios are [0.60, 0.25, 0.10, 0.05]. How much do the first two keep? Type a decimal.",
      "a": [
       "0.85",
       ".85"
      ],
      "hint": "0.60 + 0.25.",
      "sol": "0.85."
     },
     "field": {
      "client": "Wide survey data",
      "ask": "You compress the columns to plot the customers in 2D, then go back to original features to explain results."
     },
     "explain": "Why is PCA a poor choice when the client needs to know which original column drives the result?",
     "quiz": [
      {
       "q": "PCA creates...",
       "o": [
        "Fewer new combined columns",
        "More rows",
        "Labels",
        "A tree"
       ],
       "a": 0,
       "why": "Dimensionality reduction."
      },
      {
       "q": "Component 1 holds...",
       "o": [
        "The mean",
        "The most variation",
        "The least",
        "The labels"
       ],
       "a": 1,
       "why": "Ordered by variance."
      },
      {
       "q": "Explained variance ratios sum to...",
       "o": [
        "100",
        "10",
        "1",
        "0"
       ],
       "a": 2,
       "why": "All the variance."
      },
      {
       "q": "Scale before PCA because...",
       "o": [
        "It is optional always",
        "It adds rows",
        "It removes labels",
        "Big units would dominate"
       ],
       "a": 3,
       "why": "Variance depends on units."
      },
      {
       "q": "A good use of PCA is...",
       "o": [
        "Plotting many columns in 2D",
        "Explaining each input",
        "Cleaning typos",
        "Setting a threshold"
       ],
       "a": 0,
       "why": "Visualization and speed."
      }
     ],
     "cards": [
      [
       "components",
       "PCA finds new directions (components) along which the data varies most."
      ],
      [
       "explained variance ratio",
       "Each has an explained variance ratio; they add to 1."
      ]
     ],
     "best": {
      "t": "Decomposing signals in components (PCA)",
      "u": "https://scikit-learn.org/stable/modules/decomposition.html",
      "by": "scikit-learn docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15,
      "yt": {
       "id": "FgakZw6K1QQ",
       "t": "StatQuest: Principal Component Analysis (PCA), Step-by-Step",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2100c-8-2.jpg",
     "imgAlt": "Lamp casting shadow of wire sculpture",
     "refresh": "cai2100c.pca"
    },
    {
     "id": "8-3",
     "t": "Backpropagation (Bachelor's+, optional)",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "Gradient descent needs the slope of the cost for every weight in a network. <b>Backpropagation</b> is the efficient way to get all of them: apply the chain rule backward, from the output to the first layer. The Ng course marks this optional, and it is a Bachelor's+ lesson here.",
     "learn": [
      {
       "h": "The chain rule",
       "p": [
        "If a change in x moves u, and u moves the cost J, then dJ/dx = (dJ/du) × (du/dx). Backprop does exactly this, layer by layer, reusing results."
       ]
      },
      {
       "h": "Why care",
       "p": [
        "Frameworks (PyTorch, TensorFlow) do it for you. Knowing it explains why training can stall (vanishing slopes) and why Karpathy's course builds it from scratch."
       ]
      }
     ],
     "worked": {
      "setup": "J = (2x + 1)². Use the chain rule to find dJ/dx at x = 1. (Let u = 2x + 1.)",
      "steps": [
       {
        "do": "dJ/du = 2u = 2×3 = 6, and du/dx = 2.",
        "why": "u = 3 at x = 1."
       },
       {
        "do": "6 × 2 = 12.",
        "why": "dJ/dx = 12."
       }
      ],
      "result": "12"
     },
     "turn": {
      "q": "J = (3x + 1)². Find dJ/dx at x = 1 (u = 3x + 1). Type a number.",
      "a": [
       "24"
      ],
      "hint": "dJ/du = 2u and du/dx = 3.",
      "sol": "u = 4, so 2×4 = 8; 8 × 3 = 24."
     },
     "field": {
      "client": "Understanding why training fails",
      "ask": "When a network will not learn, you know to look at the slopes, not just the data."
     },
     "explain": "Explain the chain rule in your own words with an everyday example.",
     "quiz": [
      {
       "q": "Backprop applies the...",
       "o": [
        "Median",
        "Chain rule backward",
        "Mean",
        "Sigmoid only"
       ],
       "a": 1,
       "why": "Layer by layer."
      },
      {
       "q": "Backprop computes...",
       "o": [
        "Labels",
        "Averages",
        "Slopes of cost for all weights",
        "Test accuracy"
       ],
       "a": 2,
       "why": "Used by gradient descent."
      },
      {
       "q": "d/dx of x² is...",
       "o": [
        "x",
        "x²",
        "2",
        "2x"
       ],
       "a": 3,
       "why": "Power rule."
      },
      {
       "q": "Frameworks like PyTorch...",
       "o": [
        "Compute it automatically",
        "Skip it",
        "Use only k-NN",
        "Need no cost"
       ],
       "a": 0,
       "why": "You rarely code it by hand."
      },
      {
       "q": "A vanishing slope makes training...",
       "o": [
        "Reset",
        "Stall",
        "Speed up",
        "Finish"
       ],
       "a": 1,
       "why": "Tiny updates."
      }
     ],
     "cards": [],
     "best": {
      "t": "Gradient descent, how neural networks learn (Ch. 2)",
      "u": "https://www.youtube.com/watch?v=IHZwWFHWa-w",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 21,
      "yt": {
       "id": "IHZwWFHWa-w",
       "t": "Gradient descent, how neural networks learn (Ch. 2)",
       "by": "3Blue1Brown",
       "start": 0
      }
     },
     "img": "media/lesson-cai2100c-8-3.jpg",
     "imgAlt": "Brass gear chain running along a bench",
     "refresh": "cai2100c.backprop"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: lead-scoring model",
   "lanes": [
    "S",
    "A",
    "L"
   ],
   "sum": "Plan, build, evaluate and explain a lead-scoring model on SAMPLE data, then write the plain-English client report. See the capstone spec.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Plan, build, evaluate and explain a lead-scoring model on SAMPLE data, then write the plain-English client report. See the capstone spec."
     ]
    }
   ],
   "terms": [],
   "fde": "A scored lead model with a plain-English report is portfolio proof of the whole FDE loop.",
   "res": [
    {
     "t": "Before machine learning",
     "u": "https://developers.google.com/machine-learning/guides/rules-of-ml#before_machine_learning",
     "s": "Google Rules of Machine Learning",
     "tag": "Free"
    },
    {
     "t": "Metrics and scoring",
     "u": "https://scikit-learn.org/stable/modules/model_evaluation.html",
     "s": "scikit-learn docs",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The plan comes before...",
     "o": [
      "Training",
      "Everything else",
      "Naming",
      "The invoice"
     ],
     "a": 0,
     "why": "Plan, then build."
    },
    {
     "q": "Pick the final model using...",
     "o": [
      "The label",
      "Validation data",
      "Test data",
      "Training data only"
     ],
     "a": 1,
     "why": "Test is for the final report."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "9-1",
     "t": "Capstone part 1: plan the lead-scoring model",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 40,
     "why": "Your first FDE-style deliverable: a lead-scoring model for a pretend client. Every number is made-up sample data, never a real client's.",
     "learn": [
      {
       "h": "What you plan",
       "p": [
        "Write the problem statement (lesson 2-1), pick the baseline, list features, decide the split and the metric you will report, and list risks (leakage, bias, drift). One page."
       ]
      },
      {
       "h": "The sample data",
       "p": [
        "Use the generated sample file from the capstone spec (made by a script, not a real company). 500 leads with source, company size, pages viewed, emails opened and whether the lead bought."
       ]
      }
     ],
     "worked": {
      "setup": "500 leads, 80/20 split. How many rows go to the training set?",
      "steps": [
       {
        "do": "Training share is 80%.",
        "why": "Read the split."
       },
       {
        "do": "0.8 × 500 = 400.",
        "why": "400 train, 100 test."
       }
      ],
      "result": "400"
     },
     "turn": {
      "q": "1,000 leads, 70/30 split. How many go to the test set? Type a number.",
      "a": [
       "300"
      ],
      "hint": "30% of 1,000.",
      "sol": "0.30 × 1000 = 300."
     },
     "field": {
      "client": "First week on a client project",
      "ask": "You turn a loose request into a one-page plan the client can approve before any model exists."
     },
     "explain": "Write your one-page plan's problem statement in three sentences.",
     "quiz": [
      {
       "q": "The plan comes before...",
       "o": [
        "Training",
        "Everything else",
        "Naming",
        "The invoice"
       ],
       "a": 0,
       "why": "Plan, then build."
      },
      {
       "q": "A baseline here could be...",
       "o": [
        "PCA",
        "Always predict the most common outcome",
        "A random forest",
        "A neural net"
       ],
       "a": 1,
       "why": "The dumb answer to beat."
      },
      {
       "q": "Sample data means...",
       "o": [
        "Test set",
        "Cleaned only",
        "Made-up, not a real client",
        "Real client"
       ],
       "a": 2,
       "why": "Never put real client data in a class project."
      },
      {
       "q": "The metric you report should...",
       "o": [
        "Be the biggest number",
        "Be accuracy always",
        "Be hidden",
        "Match the client's cost of mistakes"
       ],
       "a": 3,
       "why": "Precision vs recall (24)."
      },
      {
       "q": "A risk list includes...",
       "o": [
        "Leakage, bias and drift",
        "Colors",
        "File names",
        "Fonts"
       ],
       "a": 0,
       "why": "Warn in advance."
      }
     ],
     "cards": [],
     "best": {
      "t": "Before machine learning",
      "u": "https://developers.google.com/machine-learning/guides/rules-of-ml#before_machine_learning",
      "by": "Google Rules of Machine Learning",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "img": "media/lesson-cai2100c-9-1.jpg",
     "imgAlt": "Drafting table with plan and compass",
     "refresh": "cai2100c.cap1"
    },
    {
     "id": "9-2",
     "t": "Capstone part 2: build, evaluate and write the client report",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 60,
     "why": "Now build it: baseline, then two models, compare on validation, report the winner once on the test set, and write the report a non-technical client can act on.",
     "learn": [
      {
       "h": "Build and compare",
       "p": [
        "Load data, clean, split, scale, train the baseline, logistic regression and a random forest. Pick on validation. Report the test score once. List the 5 worst misses."
       ]
      },
      {
       "h": "The report",
       "p": [
        "One page: the question, what you did in plain words, the result (precision and recall at your chosen threshold), the limits and risks, the monitoring plan, and the next step. No jargon without a definition."
       ]
      }
     ],
     "worked": {
      "setup": "Final model on 100 test leads: it flags 50, and 40 of those bought. Find precision.",
      "steps": [
       {
        "do": "Precision = correct flags / all flags.",
        "why": "TP over TP + FP."
       },
       {
        "do": "40 / 50 = 0.8.",
        "why": "Precision 0.8."
       }
      ],
      "result": "0.8"
     },
     "turn": {
      "q": "A model flags 25 leads and 20 of them bought. Find precision. Type a decimal.",
      "a": [
       "0.8",
       ".8"
      ],
      "hint": "20 divided by 25.",
      "sol": "20 / 25 = 0.8."
     },
     "field": {
      "client": "Delivering to the client",
      "ask": "You hand over the model file, the eval, the one-page report and the monitoring plan."
     },
     "explain": "Draft the 'limits and risks' paragraph of your report.",
     "quiz": [
      {
       "q": "Pick the final model using...",
       "o": [
        "The label",
        "Validation data",
        "Test data",
        "Training data only"
       ],
       "a": 1,
       "why": "Test is for the final report."
      },
      {
       "q": "The test set is reported...",
       "o": [
        "Never",
        "Every run",
        "Once",
        "Often"
       ],
       "a": 2,
       "why": "Otherwise it is not honest."
      },
      {
       "q": "The client report should avoid...",
       "o": [
        "Numbers",
        "A plan",
        "Limits",
        "Undefined jargon"
       ],
       "a": 3,
       "why": "Define terms or leave them out."
      },
      {
       "q": "Listing the worst misses helps you...",
       "o": [
        "Find causes to fix",
        "Hide errors",
        "Raise accuracy",
        "Skip testing"
       ],
       "a": 0,
       "why": "Error analysis."
      },
      {
       "q": "Include in handover...",
       "o": [
        "Only a bill",
        "Model, eval, report, monitoring plan",
        "Only the model",
        "Only the chart"
       ],
       "a": 1,
       "why": "The whole package."
      }
     ],
     "cards": [],
     "best": {
      "t": "Metrics and scoring",
      "u": "https://scikit-learn.org/stable/modules/model_evaluation.html",
      "by": "scikit-learn docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "img": "media/lesson-cai2100c-9-2.jpg",
     "imgAlt": "Brass instrument in case beside sealed scroll",
     "refresh": "cai2100c.cap2"
    }
   ]
  }
 ],
 "mission": {
  "title": "Lead-scoring model, eval and plain-English report",
  "why": "The core FDE loop in miniature: data in, a model, proof it works, and a report a client can read. Uses SAMPLE data only (500 invented rows). Never use a real client’s data in a class project.",
  "steps": [
   "Get the sample data: run make_leads.py (in the MASTER-Trainer repo under capstone/cai2100c/). It writes sample_leads.csv with blanks and impossible values to clean. Log each fix.",
   "Write PLAN.md (lesson 9-1): target, inputs, decision, success measure, baseline, split, risks.",
   "Describe the data (median, IQR, a histogram of pages_viewed) and make two honest charts.",
   "Baseline: always predict the most common outcome, and write its accuracy.",
   "Split 70/15/15 with a fixed random_state; fit any scaler on train only.",
   "Train logistic regression and a random forest, choose on validation, and pick a threshold for a stated reason.",
   "Report the test score once. List the 5 worst misses and group the causes. Check results per lead source.",
   "Write eval.csv (20+ labeled cases) and eval.py that reruns with one command.",
   "Save model.joblib, pin versions in requirements.txt, write predict.py, then REPORT.md for a non-technical reader."
  ],
  "deliver": "A repo with PLAN.md, leads.py, eval.csv + eval.py, model.joblib + predict.py + requirements.txt, and a one-page REPORT.md. The model beats the baseline on the test set, or the report honestly says it does not.",
  "stretch": "Rebuild it on your own trade journal: Trade Outcome Predictor with a time-based split and a small Streamlit demo."
 },
 "learner": "Juelz",
 "crumb": "ML"
};
