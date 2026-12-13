/* STA 2023 · Statistical Methods · Fall 2027 · built to LESSON_STANDARD.md (12/13/2026).
   30 lessons in 8 units from master-trainer-drafts/STA2023 (replaces the old 42-title placeholder map; uncovered topics: chi-square, multiple regression, practice exam).
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys sta2023.*). When the syllabus arrives: set syllabus.loaded = true, fill syllabus.info, add SCHOOL tags. */
window.CT = {
 "id": "sta2023",
 "name": "Statistical Methods",
 "code": "STA 2023",
 "term": "Fall 2027",
 "color": "#FFD25A",
 "bg": "math",
 "title": [
  "Stats",
  "Desk"
 ],
 "lede": "The statistics every AI decision rests on. <b>30 lessons in 8 units</b>: describing data, probability, distributions, confidence intervals, hypothesis tests and regression, with an upgrade of your M2 eval (honest error bars on a pass rate) as the capstone.",
 "why": [
  {
   "b": "For class",
   "s": "Descriptive statistics, counting and probability, distributions and the CLT, confidence intervals, hypothesis tests, correlation and regression."
  },
  {
   "b": "For the FDE job",
   "s": "Answering \"did it work?\": sample sizes, error bars, A/B tests, and whether a difference is real."
  },
  {
   "b": "For trading",
   "s": "Is your edge real or a lucky streak? The same tools answer it."
  }
 ],
 "fde": {
  "big": "Clients ask \"did it work?\" Stats is how you answer with confidence instead of vibes: sample sizes, error bars, and whether a difference is real.",
  "lanes": {
   "A": "Distributions, error and regression inside ML.",
   "L": "Explaining uncertainty honestly to decision-makers."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/STA2023%20Statistical%20Methods.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Prereq",
    "MAT 1033 or MGF 1131 (per program sheet)"
   ],
   [
    "Tech",
    "TBA (often StatCrunch or Excel)"
   ]
  ]
 },
 "path": [
  {
   "t": "OpenStax · Introductory Statistics 2e",
   "u": "https://openstax.org/details/books/introductory-statistics-2e",
   "s": "Free textbook that follows the STA 2023 outline.",
   "tag": "Free"
  },
  {
   "t": "Khan Academy · Statistics and Probability",
   "u": "https://www.khanacademy.org/math/statistics-probability",
   "s": "Practice for every unit with instant feedback.",
   "tag": "Free"
  },
  {
   "t": "Seeing Theory (Brown University)",
   "u": "https://seeing-theory.brown.edu/",
   "s": "Interactive visuals for probability, distributions and inference.",
   "tag": "Free"
  },
  {
   "t": "StatQuest with Josh Starmer",
   "u": "https://www.youtube.com/@statquest",
   "s": "Short clear videos: p-values, the normal distribution, regression.",
   "tag": "Free video"
  }
 ],
 "units": [
  {
   "id": "data",
   "title": "Data",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Population, sample, variable. Types of data, sampling and bias. Tables, graphs and misleading charts.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Population, sample, variable. Types of data, sampling and bias. Tables, graphs and misleading charts."
     ]
    }
   ],
   "terms": [
    [
     "Population",
     "Everyone or everything you want to know about."
    ],
    [
     "Sample",
     "The part of the population you actually measure."
    ],
    [
     "Parameter",
     "A number that describes a population."
    ],
    [
     "Statistic",
     "A number that describes a sample."
    ],
    [
     "Categorical",
     "Data in groups."
    ],
    [
     "Discrete",
     "Counts of whole things."
    ],
    [
     "Continuous",
     "Any value in a range."
    ],
    [
     "Bias",
     "A sample that leans one way."
    ]
   ],
   "fde": "Before you trust any number a client gives you, ask who was measured and who was left out.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 1: Intro to Data (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    },
    {
     "t": "Video: Data displays",
     "u": "https://www.khanacademy.org/math/statistics-probability/displaying-describing-data/quantitative-data-graphs/v/ways-to-represent-data",
     "s": "Khan Academy",
     "tag": "Free"
    },
    {
     "t": "Practice: Data displays",
     "u": "https://www.khanacademy.org/math/statistics-probability/displaying-describing-data/quantitative-data-graphs/e/creating-frequency-tables",
     "s": "Khan Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The group you actually measure is the…",
     "o": [
      "sample",
      "population",
      "parameter",
      "variable"
     ],
     "a": 0,
     "why": "A sample is the part you really look at."
    },
    {
     "q": "Shoe size categories S, M, L are…",
     "o": [
      "discrete numerical",
      "ordinal",
      "nominal",
      "continuous"
     ],
     "a": 1,
     "why": "They are categories with an order."
    },
    {
     "q": "Relative frequency is…",
     "o": [
      "total ÷ count",
      "count − total",
      "count ÷ total",
      "count × total"
     ],
     "a": 2,
     "why": "It shows the share of the whole."
    },
    {
     "q": "A bar chart's axis should normally start at…",
     "o": [
      "the smallest value",
      "the average",
      "any number",
      "zero"
     ],
     "a": 3,
     "why": "Bar length stands for the amount."
    }
   ],
   "teach": "Explain population vs sample to a client in 5 sentences, using their own data.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Terms: population, sample, variable",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data scoping",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "why": "A client says \"our support bot fixes 90% of tickets.\" You find out they checked 200 tickets out of 40,000. Before you believe the 90%, you need three words: <b>population</b> (everything you want to know about), <b>sample</b> (the part you actually looked at) and <b>variable</b> (the thing you measured).",
     "learn": [
      {
       "h": "Population and sample",
       "p": [
        "The <b>population</b> is the whole group you care about: all 40,000 tickets. The <b>sample</b> is the smaller group you really measured: the 200 tickets. Statistics is the craft of using the sample to say something honest about the population."
       ]
      },
      {
       "h": "Parameter and statistic",
       "p": [
        "A number that describes the whole population is a <b>parameter</b>. A number that describes only the sample is a <b>statistic</b>. Memory trick: Population goes with Parameter, Sample goes with Statistic.",
        "Example: the true fix rate of all 40,000 tickets is a parameter (you usually do not know it). The 90% from 200 tickets is a statistic."
       ]
      },
      {
       "h": "Variables",
       "p": [
        "A <b>variable</b> is a characteristic that can change from one member of the group to the next, like ticket type, minutes to fix, or fixed yes/no. One row of your data is one case, and each column is one variable."
       ]
      }
     ],
     "worked": {
      "setup": "A bank has 50,000 customers. You email a survey to 400 of them and 120 say they would use a new app. Name the population, the sample, and the statistic.",
      "steps": [
       {
        "do": "Population: all 50,000 customers.",
        "why": "It is the whole group the bank cares about."
       },
       {
        "do": "Sample: the 400 customers surveyed.",
        "why": "That is the group you actually measured."
       },
       {
        "do": "Statistic: 120 out of 400 = 30%.",
        "why": "It describes only the sample, so it is a statistic, not a parameter."
       }
      ],
      "result": "The 30% is a statistic. The true share for all 50,000 customers is an unknown parameter."
     },
     "turn": {
      "q": "A bank has 50,000 customers. You survey 400 of them. How many are in the <b>sample</b>? Type a number.",
      "a": [
       "400"
      ],
      "hint": "The sample is the part you actually measured, not the whole group.",
      "sol": "The sample is the 400 customers you surveyed. The 50,000 is the population."
     },
     "field": {
      "client": "Estimating a client's real fix rate",
      "ask": "You never see the whole population. You see a sample, and your job is to say how far the sample's number can be trusted."
     },
     "explain": "In your own words: why can the 90% fix rate from 200 tickets be different from the true rate for all 40,000?",
     "quiz": [
      {
       "q": "The group you actually measure is the…",
       "o": [
        "sample",
        "population",
        "parameter",
        "variable"
       ],
       "a": 0,
       "why": "A sample is the part you really look at."
      },
      {
       "q": "A number that describes a whole population is a…",
       "o": [
        "variable",
        "parameter",
        "statistic",
        "sample"
       ],
       "a": 1,
       "why": "Population goes with parameter."
      },
      {
       "q": "The mean of 200 sampled tickets is a…",
       "o": [
        "population",
        "census",
        "statistic",
        "parameter"
       ],
       "a": 2,
       "why": "It describes a sample, so it is a statistic."
      },
      {
       "q": "Which is a variable?",
       "o": [
        "The 40,000 tickets",
        "The 200 sampled tickets",
        "The company name",
        "Minutes to fix a ticket"
       ],
       "a": 3,
       "why": "A variable changes from case to case."
      },
      {
       "q": "You measure every member of the population. That is called a…",
       "o": [
        "census",
        "sample",
        "statistic",
        "bias"
       ],
       "a": 0,
       "why": "A census counts everyone."
      }
     ],
     "cards": [
      [
       "Population",
       "Everyone or everything you want to know about."
      ],
      [
       "Sample",
       "The part of the population you actually measure."
      ],
      [
       "Parameter",
       "A number that describes a population."
      ],
      [
       "Statistic",
       "A number that describes a sample."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 1: Intro to Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "Mb9BuEkbaHQ",
       "t": "Statistic vs Parameter and Population vs Sample",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "sta2023.1_1",
     "img": "media/lesson-sta2023-1-1.jpg",
     "imgAlt": "a brass magnifying glass over a small pile of marbles next to a large leather jar full of marbles"
    },
    {
     "id": "1-2",
     "t": "Types of data and good sampling",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data scoping",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A trading client wants to know which features users like. You have prices (numbers), tickers (labels) and star ratings (1 to 5). Each needs a different summary, and if the sample came from only the loudest users, no summary will save you.",
     "learn": [
      {
       "h": "Categorical or numerical",
       "p": [
        "<b>Categorical</b> data puts things in groups (ticker, yes/no, color). <b>Numerical</b> data is a real quantity you can add and average (price, minutes, profit).",
        "Zip codes look like numbers but are categorical: averaging them means nothing."
       ]
      },
      {
       "h": "Discrete or continuous",
       "p": [
        "Numerical data splits in two. <b>Discrete</b> counts whole things (number of trades: 0, 1, 2…). <b>Continuous</b> can take any value in a range (time to load a page: 1.37 seconds)."
       ]
      },
      {
       "h": "Levels of measurement",
       "p": [
        "<b>Nominal</b> categories have no order (ES, NQ). <b>Ordinal</b> categories have an order but uneven gaps (1 to 5 stars). Numerical data on a scale with equal steps is interval or ratio."
       ]
      },
      {
       "h": "Good and bad sampling",
       "p": [
        "A <b>simple random sample</b> gives every member an equal chance to be picked. A <b>convenience sample</b> is whoever is easy to reach, and it usually has <b>bias</b>, meaning it leans one way on purpose or by accident. Voluntary response (people choose to answer) is biased toward people with strong opinions. Other methods: stratified (random from each group), cluster (random whole groups), systematic (every kth member)."
       ]
      }
     ],
     "worked": {
      "setup": "A client emails an app survey to everyone, and the 150 people who reply say 85% love it. Is that trustworthy? Classify the data and the sampling.",
      "steps": [
       {
        "do": "Loves it: yes/no, so categorical.",
        "why": "It puts people in groups."
       },
       {
        "do": "Sampling: voluntary response.",
        "why": "People chose to answer."
       },
       {
        "do": "Verdict: probably biased.",
        "why": "Happy or angry users answer more than the quiet middle, so 85% may not reflect all users."
       }
      ],
      "result": "Report it as \"85% of the people who replied\", not \"85% of users\", and ask for a random sample."
     },
     "turn": {
      "q": "Number of trades you take in one day. Is that <b>discrete</b> or <b>continuous</b>?",
      "a": [
       "discrete"
      ],
      "hint": "Can you take 2.5 trades?",
      "sol": "You count trades in whole numbers, so it is discrete."
     },
     "field": {
      "client": "Judging whether a client's survey can be trusted",
      "ask": "Before analyzing, ask how the sample was chosen. If it was volunteers, say so in your report."
     },
     "explain": "In your own words: why does a big voluntary survey still not beat a small random one?",
     "quiz": [
      {
       "q": "Shoe size categories S, M, L are…",
       "o": [
        "discrete numerical",
        "ordinal",
        "nominal",
        "continuous"
       ],
       "a": 1,
       "why": "They are categories with an order."
      },
      {
       "q": "Time to load a page, in seconds, is…",
       "o": [
        "nominal",
        "ordinal",
        "continuous numerical",
        "discrete numerical"
       ],
       "a": 2,
       "why": "It can take any value in a range."
      },
      {
       "q": "Picking every 10th customer from a list is…",
       "o": [
        "simple random sampling",
        "cluster sampling",
        "voluntary response",
        "systematic sampling"
       ],
       "a": 3,
       "why": "Every kth member is systematic."
      },
      {
       "q": "A poll where people choose to call in is most likely…",
       "o": [
        "biased",
        "random",
        "a census",
        "a parameter"
       ],
       "a": 0,
       "why": "Voluntary response attracts strong opinions."
      },
      {
       "q": "Which gives every member an equal chance of selection?",
       "o": [
        "Any sample of 1,000",
        "Simple random sample",
        "Convenience sample",
        "Voluntary response"
       ],
       "a": 1,
       "why": "Equal chance is the definition."
      }
     ],
     "cards": [
      [
       "Categorical",
       "Data in groups."
      ],
      [
       "Discrete",
       "Counts of whole things."
      ],
      [
       "Continuous",
       "Any value in a range."
      ],
      [
       "Bias",
       "A sample that leans one way."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 1: Intro to Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.1_2",
     "img": "media/lesson-sta2023-1-2.jpg",
     "imgAlt": "a leather ledger beside colored glass tokens sorted into labeled brass trays, one tray empty"
    },
    {
     "id": "1-3",
     "t": "Tables and graphs",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data presentation",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "You hand a client 500 rows of daily results. They glance at it for three seconds. A frequency table or one clean graph says in that time what the 500 rows cannot.",
     "learn": [
      {
       "h": "Frequency tables",
       "p": [
        "A <b>frequency table</b> counts how many cases fall in each category or range. <b>Relative frequency</b> is the count divided by the total, so it shows a share: 12 out of 40 = 0.30, or 30%.",
        "Check: the relative frequencies must add to 1 (100%)."
       ]
      },
      {
       "h": "Which graph for which data",
       "p": [
        "Bar chart: categories (gaps between bars). Pie chart: parts of one whole that add to 100%. <b>Histogram</b>: numerical data grouped into ranges (bars touch). <b>Stem-and-leaf plot</b>: a small data set split into stems (leading digits) and leaves (last digit), so you keep every value and still see the shape."
       ]
      },
      {
       "h": "Reading the shape",
       "p": [
        "Look for the center, the spread, and whether the shape is <b>symmetric</b> or <b>skewed</b>. Skewed right means a long tail to the high side (a few huge values).",
        "Trade profits are often skewed: many small results and a few big ones."
       ]
      }
     ],
     "worked": {
      "setup": "Stem-and-leaf for the scores 52, 58, 61, 63, 63, 67, 70, 74.",
      "steps": [
       {
        "do": "Stems are the tens digit: 5, 6, 7.",
        "why": "The leaf is the ones digit."
       },
       {
        "do": "5 | 2 8   6 | 1 3 3 7   7 | 0 4",
        "why": "Every original value is still readable."
       },
       {
        "do": "Most scores sit in the 60s.",
        "why": "The longest row shows the center of the data."
       }
      ],
      "result": "Eight values, longest row is the 60s, shape roughly symmetric."
     },
     "turn": {
      "q": "A frequency table shows 12 of 40 customers chose plan B. What is the <b>relative frequency</b> of plan B? Type a decimal.",
      "a": [
       "0.3",
       ".3",
       "30%",
       "12/40",
       "3/10"
      ],
      "hint": "Divide 12 by 40.",
      "sol": "12 ÷ 40 = 0.30, which is 30%."
     },
     "field": {
      "client": "Summarizing a client's data on one page",
      "ask": "A relative-frequency table or histogram is the first thing to put in a report."
     },
     "explain": "In your own words: when would you pick a histogram over a bar chart?",
     "quiz": [
      {
       "q": "Relative frequency is…",
       "o": [
        "total ÷ count",
        "count − total",
        "count ÷ total",
        "count × total"
       ],
       "a": 2,
       "why": "It shows the share of the whole."
      },
      {
       "q": "Bars that touch, for grouped numerical data, make a…",
       "o": [
        "bar chart",
        "pie chart",
        "stem-and-leaf",
        "histogram"
       ],
       "a": 3,
       "why": "Touching bars show a continuous scale."
      },
      {
       "q": "A pie chart works best for…",
       "o": [
        "parts that add to one whole",
        "change over time",
        "two numerical variables",
        "outliers"
       ],
       "a": 0,
       "why": "Slices are shares of 100%."
      },
      {
       "q": "A long tail toward large values means the data is…",
       "o": [
        "uniform",
        "skewed right",
        "skewed left",
        "symmetric"
       ],
       "a": 1,
       "why": "The tail names the skew."
      },
      {
       "q": "A stem-and-leaf plot differs from a histogram because it…",
       "o": [
        "only shows categories",
        "needs 1,000 cases",
        "keeps every value",
        "hides the values"
       ],
       "a": 2,
       "why": "Leaves are the actual last digits."
      }
     ],
     "cards": [
      [
       "Relative frequency",
       "Count divided by total."
      ],
      [
       "Histogram",
       "Bars for ranges of numerical data."
      ],
      [
       "Skewed right",
       "Long tail to the high side."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 2: Summarizing Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.1_3",
     "img": "media/lesson-sta2023-1-3.jpg",
     "imgAlt": "a brass desk set with a stack of ledger sheets and a few small wooden blocks of different heights lined up"
    },
    {
     "id": "1-4",
     "t": "Spotting misleading charts",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Honest reporting",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "why": "A vendor shows you a bar chart: their model's score is clearly towering over the competitor's. Look at the y-axis: it starts at 90. The scores are 95 and 100. A 5% gap just looked like double.",
     "learn": [
      {
       "h": "Truncated axis",
       "p": [
        "If a bar chart's axis does not start at zero, bar heights stop being proportional. The picture shows a bigger difference than the numbers do. Always read the axis labels first."
       ]
      },
      {
       "h": "Other common tricks",
       "p": [
        "<b>Cherry-picked window:</b> showing only the good weeks. <b>Pie chart that adds to more than 100%.</b> <b>Area or 3D effects</b> that make a small change look big. <b>No source or sample size.</b> <b>Dual axes</b> that make two lines seem related."
       ]
      },
      {
       "h": "Your checklist",
       "p": [
        "Check: where does the axis start? What is the sample size? What time window, and why that one? Are the groups comparable? Then re-draw it honestly if you must show it."
       ]
      }
     ],
     "worked": {
      "setup": "Bars show 95 and 100, with the axis starting at 90. How much bigger does the second bar look?",
      "steps": [
       {
        "do": "Visible heights: 95 − 90 = 5 and 100 − 90 = 10.",
        "why": "The axis hides the first 90 units."
       },
       {
        "do": "Looks like 10 ÷ 5 = 2 times as tall.",
        "why": "That is the illusion."
       },
       {
        "do": "Real ratio: 100 ÷ 95 ≈ 1.05.",
        "why": "Only about 5% bigger."
       }
      ],
      "result": "The chart makes a 5% gap look like 100%. Start the axis at zero or label the cut."
     },
     "turn": {
      "q": "A bar chart's axis starts at 90. Bars are 95 and 100. How many <b>times taller</b> does the second bar look than the first? Type a number.",
      "a": [
       "2",
       "2.0"
      ],
      "hint": "Subtract the 90 from both bar values, then divide.",
      "sol": "Visible heights are 5 and 10, so it looks 2 times as tall."
     },
     "field": {
      "client": "Reviewing a vendor's results deck",
      "ask": "FDEs read other people's charts for a living. Catching a truncated axis protects the client's money."
     },
     "explain": "In your own words: name two questions you would ask before trusting any chart in a pitch deck.",
     "quiz": [
      {
       "q": "A bar chart's axis should normally start at…",
       "o": [
        "the smallest value",
        "the average",
        "any number",
        "zero"
       ],
       "a": 3,
       "why": "Bar length stands for the amount."
      },
      {
       "q": "A pie chart whose slices add to 130% is…",
       "o": [
        "wrong",
        "fine",
        "a histogram",
        "a skewed chart"
       ],
       "a": 0,
       "why": "Parts of a whole must add to 100%."
      },
      {
       "q": "Showing only the 5 best weeks of 52 is…",
       "o": [
        "a stratified sample",
        "cherry-picking",
        "random sampling",
        "a census"
       ],
       "a": 1,
       "why": "It hides the rest of the data."
      },
      {
       "q": "The first thing to check on any chart is…",
       "o": [
        "the title font",
        "the legend position",
        "the axis labels and scale",
        "the colors"
       ],
       "a": 2,
       "why": "The scale decides what the bars mean."
      },
      {
       "q": "Which detail is most missing from \"the model is 20% better\"?",
       "o": [
        "The chart color",
        "The vendor's logo",
        "The date it was made",
        "20% better than what, on how many cases"
       ],
       "a": 3,
       "why": "A claim needs a baseline and a sample size."
      }
     ],
     "cards": [
      [
       "Truncated axis",
       "An axis that skips the starting range and exaggerates differences."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 1: Intro to Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "E91bGT9BjYk",
       "t": "How to spot a misleading graph",
       "by": "TED-Ed"
      }
     },
     "refresh": "sta2023.1_4",
     "img": "media/lesson-sta2023-1-4.jpg",
     "imgAlt": "a brass ruler laid across the bottom of a tall and a short leather book stack, the ruler hiding the base of both"
    }
   ]
  },
  {
   "id": "desc",
   "title": "Describing Data",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Mean, median, mode. Range, variance and standard deviation. z-scores. The empirical rule and Chebyshev.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Mean, median, mode. Range, variance and standard deviation. z-scores. The empirical rule and Chebyshev."
     ]
    }
   ],
   "terms": [
    [
     "Mean",
     "Add and divide by the count."
    ],
    [
     "Median",
     "Middle after sorting."
    ],
    [
     "Mode",
     "Most common value."
    ],
    [
     "Standard deviation",
     "Typical distance from the mean."
    ],
    [
     "Variance",
     "SD squared."
    ],
    [
     "n − 1",
     "Divisor for a sample variance."
    ],
    [
     "z-score",
     "How many SDs a value is from the mean."
    ],
    [
     "Empirical rule",
     "68-95-99.7 for bell shapes."
    ]
   ],
   "fde": "Report the median when data has outliers, and always report the spread with the center.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 2: Summarizing Data (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    },
    {
     "t": "Video: Mean, median and mode",
     "u": "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/mean-median-basics/v/statistics-intro-mean-median-and-mode",
     "s": "Khan Academy",
     "tag": "Free"
    },
    {
     "t": "Practice: Mean, median and mode",
     "u": "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/mean-median-basics/e/mean_median_and_mode",
     "s": "Khan Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Mean of 4, 6, 8, 10, 12 is…",
     "o": [
      "40",
      "8",
      "6",
      "10"
     ],
     "a": 1,
     "why": "Sum 40 ÷ 5 = 8."
    },
    {
     "q": "Range of 3, 9, 4, 12, 7 is…",
     "o": [
      "3",
      "5",
      "9",
      "12"
     ],
     "a": 2,
     "why": "12 − 3 = 9."
    },
    {
     "q": "z-score formula is…",
     "o": [
      "(mean − value) × SD",
      "value ÷ mean",
      "SD ÷ value",
      "(value − mean) ÷ SD"
     ],
     "a": 3,
     "why": "Distance from the mean in SD units."
    },
    {
     "q": "Within 2 SDs of the mean in bell-shaped data is about…",
     "o": [
      "95%",
      "68%",
      "99.7%",
      "50%"
     ],
     "a": 0,
     "why": "The 95 in 68-95-99.7."
    }
   ],
   "teach": "Explain why the average response time can hide a problem, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Center: mean, median, mode",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data summary",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "why": "Your five trading days came in at +120, −45, +30, +80 and −45 dollars. A client asks \"so what is a normal day?\" There are three honest answers: the mean, the median and the mode, and they do not always agree.",
     "learn": [
      {
       "h": "Mean",
       "p": [
        "The <b>mean</b> is the average: add everything and divide by how many. It uses every value, so one huge value drags it.",
        "Sum = 140, five days, mean = 28."
       ]
      },
      {
       "h": "Median",
       "p": [
        "The <b>median</b> is the middle value after sorting. With an even count, average the two middle values. A big outlier barely moves it, so it is the safer center for skewed data like profits or salaries."
       ]
      },
      {
       "h": "Mode",
       "p": [
        "The <b>mode</b> is the most common value. A data set can have one mode, several, or none. It is the only center that works for categories."
       ]
      }
     ],
     "worked": {
      "setup": "Find the mean, median and mode of −45, −45, 30, 80, 120 (already sorted).",
      "steps": [
       {
        "do": "Mean: (−45 − 45 + 30 + 80 + 120) ÷ 5 = 140 ÷ 5 = 28.",
        "why": "Add, then divide by the count."
       },
       {
        "do": "Median: the middle of five values is the third: 30.",
        "why": "Sorted order matters."
       },
       {
        "do": "Mode: −45 appears twice.",
        "why": "It is the only repeat."
       }
      ],
      "result": "Mean 28, median 30, mode −45."
     },
     "turn": {
      "q": "What is the <b>median</b> of 2, 4, 10, 20? Type a number.",
      "a": [
       "7",
       "7.0"
      ],
      "hint": "With four values, average the two middle ones.",
      "sol": "The middle two are 4 and 10. (4 + 10) ÷ 2 = 7."
     },
     "field": {
      "client": "Reporting a typical day to a trading client",
      "ask": "If one big win skews the mean, report the median too and say why."
     },
     "explain": "In your own words: when would the median describe a \"typical\" value better than the mean?",
     "quiz": [
      {
       "q": "Mean of 4, 6, 8, 10, 12 is…",
       "o": [
        "40",
        "8",
        "6",
        "10"
       ],
       "a": 1,
       "why": "Sum 40 ÷ 5 = 8."
      },
      {
       "q": "Median of 3, 9, 1, 7, 5 is…",
       "o": [
        "7",
        "9",
        "5",
        "3"
       ],
       "a": 2,
       "why": "Sorted 1, 3, 5, 7, 9, the middle is 5."
      },
      {
       "q": "Mode of 2, 3, 3, 3, 5, 8 is…",
       "o": [
        "5",
        "2",
        "8",
        "3"
       ],
       "a": 3,
       "why": "3 appears most."
      },
      {
       "q": "One value of 1,000,000 added to salaries of about 50,000 most affects the…",
       "o": [
        "mean",
        "median",
        "mode",
        "none"
       ],
       "a": 0,
       "why": "The mean uses every value."
      },
      {
       "q": "Median of 1, 2, 3, 4, 100 is…",
       "o": [
        "100",
        "3",
        "22",
        "4"
       ],
       "a": 1,
       "why": "Sorted middle is 3, not moved by 100."
      }
     ],
     "cards": [
      [
       "Mean",
       "Add and divide by the count."
      ],
      [
       "Median",
       "Middle after sorting."
      ],
      [
       "Mode",
       "Most common value."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 2: Summarizing Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "kn83BA7cRNM",
       "t": "Mean, Median, and Mode: Measures of Central Tendency: Crash Course Statistics",
       "by": "CrashCourse"
      }
     },
     "refresh": "sta2023.2_1",
     "img": "media/lesson-sta2023-2-1.jpg",
     "imgAlt": "a brass balance beam resting on a single central pivot with five wooden weights"
    },
    {
     "id": "2-2",
     "t": "Spread: range, variance, standard deviation",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data summary",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "Two strategies both average +$20 a day. One swings between +$25 and +$15. The other between +$200 and −$160. The center is the same, the risk is not. Spread is how you measure that.",
     "learn": [
      {
       "h": "Range",
       "p": [
        "<b>Range</b> = largest − smallest. Quick, but it only uses two values."
       ]
      },
      {
       "h": "Variance and standard deviation",
       "p": [
        "The <b>standard deviation</b> (SD) is the typical distance of values from the mean. Steps for a sample: (1) find the mean, (2) subtract it from each value, (3) square each difference, (4) add them, (5) divide by <b>n − 1</b>, which gives the <b>variance</b>, (6) take the square root, which gives the SD.",
        "We divide by n − 1 for a sample because a sample tends to understate the spread. Your class may call it s, and the population version σ (divide by n)."
       ]
      },
      {
       "h": "Reading it",
       "p": [
        "A small SD means values hug the mean. A large SD means they scatter. SD has the same units as the data, which makes it easy to explain."
       ]
      }
     ],
     "worked": {
      "setup": "Sample SD of 4, 8, 6, 5, 2.",
      "steps": [
       {
        "do": "Mean = 25 ÷ 5 = 5.",
        "why": "Add and divide."
       },
       {
        "do": "Differences: −1, 3, 1, 0, −3. Squared: 1, 9, 1, 0, 9.",
        "why": "Squaring makes all differences positive."
       },
       {
        "do": "Sum = 20. Variance = 20 ÷ (5 − 1) = 5.",
        "why": "n − 1 for a sample."
       },
       {
        "do": "SD = √5 ≈ 2.24.",
        "why": "Square root brings the units back."
       }
      ],
      "result": "Variance 5, SD ≈ 2.24."
     },
     "turn": {
      "q": "Sample <b>variance</b> of 1, 3, 5. Type a number.",
      "a": [
       "4",
       "4.0"
      ],
      "hint": "Mean is 3. Squared differences are 4, 0, 4. Divide the sum by n − 1.",
      "sol": "Sum of squares 8, divided by 2 = 4."
     },
     "field": {
      "client": "Explaining risk to a trading client",
      "ask": "\"Same average, very different SD\" is the cleanest way to describe risk."
     },
     "explain": "In your own words: why is the standard deviation easier to explain to a client than the variance?",
     "quiz": [
      {
       "q": "Range of 3, 9, 4, 12, 7 is…",
       "o": [
        "3",
        "5",
        "9",
        "12"
       ],
       "a": 2,
       "why": "12 − 3 = 9."
      },
      {
       "q": "The standard deviation is the square root of the…",
       "o": [
        "mean",
        "range",
        "median",
        "variance"
       ],
       "a": 3,
       "why": "SD = √variance."
      },
      {
       "q": "A sample variance divides the squared differences by…",
       "o": [
        "n − 1",
        "n",
        "n + 1",
        "2"
       ],
       "a": 0,
       "why": "Sample uses n − 1."
      },
      {
       "q": "Which has the larger spread?",
       "o": [
        "48, 50, 52",
        "1, 50, 99",
        "49, 50, 51",
        "50, 50, 50"
       ],
       "a": 1,
       "why": "Values far from the mean."
      },
      {
       "q": "If every value in a data set is 7, the SD is…",
       "o": [
        "1",
        "undefined",
        "0",
        "7"
       ],
       "a": 2,
       "why": "No variation at all."
      }
     ],
     "cards": [
      [
       "Standard deviation",
       "Typical distance from the mean."
      ],
      [
       "Variance",
       "SD squared."
      ],
      [
       "n − 1",
       "Divisor for a sample variance."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 2: Summarizing Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "SzZ6GpcfoQY",
       "t": "Calculating the Mean, Variance and Standard Deviation, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.2_2",
     "img": "media/lesson-sta2023-2-2.jpg",
     "imgAlt": "a row of brass pegs where some pegs sit tightly together and others far apart on a walnut board"
    },
    {
     "id": "2-3",
     "t": "z-scores and position",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data summary",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "why": "Two traders: one made $900 on a day when the average day was $600 (SD $200). The other made $90 when the average was $50 (SD $20). Who did better compared to their own normal? A z-score answers that.",
     "learn": [
      {
       "h": "The formula",
       "p": [
        "<b>z = (value − mean) ÷ SD</b>. It says how many standard deviations a value is from the mean. Positive means above, negative means below."
       ]
      },
      {
       "h": "Comparing apples to oranges",
       "p": [
        "Because z removes the units, you can compare a test score to a trade profit. Both traders above: z = (900 − 600) ÷ 200 = 1.5, and z = (90 − 50) ÷ 20 = 2.0. The second did better for their own scale."
       ]
      },
      {
       "h": "Unusual values",
       "p": [
        "A common guide: |z| above 2 is unusual and above 3 is very unusual. It is a flag to look at, not proof of an error."
       ]
      }
     ],
     "worked": {
      "setup": "A score of 85 where the mean is 70 and SD is 10.",
      "steps": [
       {
        "do": "Distance from the mean: 85 − 70 = 15.",
        "why": "Above, so positive."
       },
       {
        "do": "Divide by the SD: 15 ÷ 10 = 1.5.",
        "why": "How many SDs away."
       }
      ],
      "result": "z = 1.5: one and a half SDs above average."
     },
     "turn": {
      "q": "Mean 100, SD 15. What is the z-score of 130? Type a number.",
      "a": [
       "2",
       "2.0"
      ],
      "hint": "(130 − 100) ÷ 15.",
      "sol": "30 ÷ 15 = 2."
     },
     "field": {
      "client": "Flagging a strange day in client data",
      "ask": "A z-score is the standard way to flag an outlier day, a fraud-looking transaction or a sensor spike."
     },
     "explain": "In your own words: why can a z-score compare two things measured in different units?",
     "quiz": [
      {
       "q": "z-score formula is…",
       "o": [
        "(mean − value) × SD",
        "value ÷ mean",
        "SD ÷ value",
        "(value − mean) ÷ SD"
       ],
       "a": 3,
       "why": "Distance from the mean in SD units."
      },
      {
       "q": "Mean 50, SD 5. z of 60 is…",
       "o": [
        "2",
        "10",
        "−2",
        "1.2"
       ],
       "a": 0,
       "why": "10 ÷ 5 = 2."
      },
      {
       "q": "A z-score of −1.5 means the value is…",
       "o": [
        "equal to the mean",
        "1.5 SDs below the mean",
        "1.5 above the mean",
        "1.5 units below the mean"
       ],
       "a": 1,
       "why": "Negative is below, units are SDs."
      },
      {
       "q": "Mean 70, SD 10. Which is more unusual: 95 or 40?",
       "o": [
        "They are equal",
        "Cannot tell",
        "40",
        "95"
       ],
       "a": 2,
       "why": "z for 95 is 2.5, for 40 is −3. 40 is farther from the mean."
      },
      {
       "q": "The z-score of the mean itself is…",
       "o": [
        "1",
        "the SD",
        "−1",
        "0"
       ],
       "a": 3,
       "why": "It is 0 SDs from itself."
      }
     ],
     "cards": [
      [
       "z-score",
       "How many SDs a value is from the mean."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 2: Summarizing Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "uAxyI_XfqXk",
       "t": "Z-Scores and Percentiles: Crash Course Statistics",
       "by": "CrashCourse"
      }
     },
     "refresh": "sta2023.2_3",
     "img": "media/lesson-sta2023-2-3.jpg",
     "imgAlt": "a brass measuring tape stretched from a center mark out to a distant brass pin on walnut"
    },
    {
     "id": "2-4",
     "t": "The empirical rule and Chebyshev",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data summary",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A client's page load time averages 2.0 seconds with an SD of 0.3. They ask \"how many users wait over 2.9 seconds?\" For bell-shaped data you have a shortcut. For any shape you have a guarantee.",
     "learn": [
      {
       "h": "Empirical rule (68-95-99.7)",
       "p": [
        "For data that is roughly bell-shaped: about <b>68%</b> of values fall within 1 SD of the mean, about <b>95%</b> within 2 SDs, and about <b>99.7%</b> within 3 SDs."
       ]
      },
      {
       "h": "Chebyshev's rule",
       "p": [
        "For <b>any</b> shape, at least <b>1 − 1/k²</b> of the values lie within k SDs of the mean (k above 1). With k = 2 that is at least 75%. With k = 3 it is at least 8/9, about 88.9%. It is weaker than the empirical rule, but it never fails."
       ]
      },
      {
       "h": "Which to use",
       "p": [
        "Bell shape? Empirical rule. Skewed or unknown? Chebyshev, and be honest that it is a minimum."
       ]
      }
     ],
     "worked": {
      "setup": "Bell-shaped times, mean 2.0 s, SD 0.3 s. What range holds about 95%?",
      "steps": [
       {
        "do": "95% is within 2 SDs: 2 × 0.3 = 0.6.",
        "why": "Empirical rule."
       },
       {
        "do": "Range: 2.0 − 0.6 to 2.0 + 0.6.",
        "why": "Mean ± 2 SD."
       }
      ],
      "result": "About 95% of loads take between 1.4 and 2.6 seconds, and 2.9 seconds is exactly 3 SDs above the mean, so it is rare (well under 1% of loads if the shape is bell-like)."
     },
     "turn": {
      "q": "Chebyshev with k = 3: what is the <b>minimum</b> proportion within 3 SDs? Type a fraction or a decimal.",
      "a": [
       "8/9",
       "0.889",
       ".889",
       "88.9%",
       "0.8889",
       "89%"
      ],
      "hint": "1 − 1/k² with k = 3.",
      "sol": "1 − 1/9 = 8/9 ≈ 0.889."
     },
     "field": {
      "client": "Setting a service-level promise",
      "ask": "\"95% of requests under 2.6 s\" is an empirical-rule promise. Say the assumption (bell shape) out loud."
     },
     "explain": "In your own words: when would you choose Chebyshev instead of the empirical rule?",
     "quiz": [
      {
       "q": "Within 2 SDs of the mean in bell-shaped data is about…",
       "o": [
        "95%",
        "68%",
        "99.7%",
        "50%"
       ],
       "a": 0,
       "why": "The 95 in 68-95-99.7."
      },
      {
       "q": "Mean 50, SD 5, bell-shaped. About 68% fall between…",
       "o": [
        "48 and 52",
        "45 and 55",
        "40 and 60",
        "35 and 65"
       ],
       "a": 1,
       "why": "Mean ± 1 SD."
      },
      {
       "q": "Chebyshev with k = 2 guarantees at least…",
       "o": [
        "68%",
        "50%",
        "75%",
        "95%"
       ],
       "a": 2,
       "why": "1 − 1/4 = 0.75."
      },
      {
       "q": "Chebyshev works for…",
       "o": [
        "only bell shapes",
        "only symmetric data",
        "only large samples",
        "any distribution shape"
       ],
       "a": 3,
       "why": "That is its point."
      },
      {
       "q": "In bell-shaped data, a value 3 SDs from the mean is…",
       "o": [
        "very rare",
        "typical",
        "impossible",
        "exactly the mean"
       ],
       "a": 0,
       "why": "Only about 0.3% fall outside 3 SDs."
      }
     ],
     "cards": [
      [
       "Empirical rule",
       "68-95-99.7 for bell shapes."
      ],
      [
       "Chebyshev",
       "At least 1 − 1/k² within k SDs, any shape."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 4: Distributions (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "OhRr26AfFBU",
       "t": "Normal distribution problems: Empirical rule",
       "by": "Khan Academy"
      }
     },
     "refresh": "sta2023.2_4",
     "img": "media/lesson-sta2023-2-4.jpg",
     "imgAlt": "a leather bell-shaped mound of brass sand with two nested brass rings around it, side lit"
    }
   ]
  },
  {
   "id": "prob",
   "title": "Counting and Probability",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Counting principle, permutations, combinations. Sample spaces, compound and conditional probability.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Counting principle, permutations, combinations. Sample spaces, compound and conditional probability."
     ]
    }
   ],
   "terms": [
    [
     "Counting principle",
     "Multiply the number of ways for each step."
    ],
    [
     "Permutation",
     "Order matters: nPr."
    ],
    [
     "Combination",
     "Order does not matter: nCr."
    ],
    [
     "Sample space",
     "All possible outcomes."
    ],
    [
     "Event",
     "A group of outcomes."
    ],
    [
     "Complement",
     "The event does not happen."
    ],
    [
     "Mutually exclusive",
     "Cannot both happen."
    ],
    [
     "Independent",
     "One does not change the other."
    ]
   ],
   "fde": "Fraud flags, ticket routing and risk scores are all probabilities. Bayes-style thinking keeps you from misreading a \"positive\".",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    },
    {
     "t": "Video: Probability",
     "u": "https://www.khanacademy.org/math/statistics-probability/probability-library/basic-theoretical-probability/v/basic-probability",
     "s": "Khan Academy",
     "tag": "Free"
    },
    {
     "t": "Practice: Probability",
     "u": "https://www.khanacademy.org/math/statistics-probability/probability-library/basic-theoretical-probability/e/probability_1",
     "s": "Khan Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "3 shirts and 4 pants make how many outfits?",
     "o": [
      "34",
      "1",
      "12",
      "7"
     ],
     "a": 2,
     "why": "3 × 4."
    },
    {
     "q": "5! equals…",
     "o": [
      "25",
      "60",
      "20",
      "120"
     ],
     "a": 3,
     "why": "5 × 4 × 3 × 2 × 1."
    },
    {
     "q": "P of an impossible event is…",
     "o": [
      "0",
      "1",
      "0.5",
      "−1"
     ],
     "a": 0,
     "why": "It never happens."
    },
    {
     "q": "Independent events A and B: P(A and B) =",
     "o": [
      "P(A) ÷ P(B)",
      "P(A) × P(B)",
      "P(A) + P(B)",
      "P(A) − P(B)"
     ],
     "a": 1,
     "why": "Multiply for independent events."
    },
    {
     "q": "P(A | B) is the probability of…",
     "o": [
      "A or B",
      "B given A",
      "A given that B happened",
      "A and B"
     ],
     "a": 2,
     "why": "The vertical bar means given."
    }
   ],
   "teach": "Explain why a 95% accurate fraud flag can still be wrong most of the time, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "The counting principle",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Probability",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "why": "You want to test an AI feature across 3 models, 4 prompt styles and 5 temperature settings. How many test runs is the full grid? Multiplying is faster than listing, and it is the idea behind every probability count.",
     "learn": [
      {
       "h": "Fundamental counting principle",
       "p": [
        "If one choice can be made in <b>a</b> ways and a second choice in <b>b</b> ways, together there are <b>a × b</b> outcomes. It extends to any number of choices: multiply them all."
       ]
      },
      {
       "h": "When it applies",
       "p": [
        "Use it when you make a series of independent choices (the options at one step do not remove options at the next). If choices use up items, you need permutations (next lesson)."
       ]
      },
      {
       "h": "Counting with restrictions",
       "p": [
        "Count the restricted step first. A 3-digit code from digits 0 to 9 that cannot start with 0: 9 × 10 × 10 = 900."
       ]
      }
     ],
     "worked": {
      "setup": "3 models × 4 prompt styles × 5 temperature settings.",
      "steps": [
       {
        "do": "Step 1 has 3 options, step 2 has 4, step 3 has 5.",
        "why": "One choice per step."
       },
       {
        "do": "3 × 4 × 5 = 60.",
        "why": "Multiply."
       }
      ],
      "result": "60 test runs in the full grid."
     },
     "turn": {
      "q": "A shirt comes in 4 sizes, 3 colors and 2 materials. How many different shirts? Type a number.",
      "a": [
       "24"
      ],
      "hint": "Multiply the three counts.",
      "sol": "4 × 3 × 2 = 24."
     },
     "field": {
      "client": "Sizing an evaluation grid",
      "ask": "Before you run anything, multiply to see what the full test costs in time and API calls."
     },
     "explain": "In your own words: why do we multiply the choices instead of adding them?",
     "quiz": [
      {
       "q": "3 shirts and 4 pants make how many outfits?",
       "o": [
        "34",
        "1",
        "12",
        "7"
       ],
       "a": 2,
       "why": "3 × 4."
      },
      {
       "q": "A 4-digit PIN with digits 0 to 9 (repeats allowed) has…",
       "o": [
        "40",
        "9,000",
        "5,040",
        "10,000"
       ],
       "a": 3,
       "why": "10 × 10 × 10 × 10."
      },
      {
       "q": "A plate with 2 letters (26 each) then 3 digits (10 each) has…",
       "o": [
        "676,000",
        "52,000",
        "6,760",
        "260"
       ],
       "a": 0,
       "why": "26 × 26 × 10 × 10 × 10."
      },
      {
       "q": "A 3-digit number cannot start with 0. How many?",
       "o": [
        "999",
        "900",
        "1,000",
        "720"
       ],
       "a": 1,
       "why": "9 × 10 × 10."
      },
      {
       "q": "A menu: 5 mains, 3 sides, 4 drinks. Meals with one of each?",
       "o": [
        "20",
        "15",
        "60",
        "12"
       ],
       "a": 2,
       "why": "5 × 3 × 4."
      }
     ],
     "cards": [
      [
       "Counting principle",
       "Multiply the number of ways for each step."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.3_1",
     "img": "media/lesson-sta2023-3-1.jpg",
     "imgAlt": "three leather satchels, four brass keys and five small wooden boxes arranged in a grid on a desk"
    },
    {
     "id": "3-2",
     "t": "Permutations and combinations",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Probability",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "You can run an experiment on 2 of your 5 test cases. If the order matters (first case, then second) you have one count. If you only care which 2, you have another. Mixing them up is the most common counting error.",
     "learn": [
      {
       "h": "Factorial",
       "p": [
        "<b>n!</b> means n × (n−1) × … × 1. For example 4! = 24. By definition 0! = 1."
       ]
      },
      {
       "h": "Permutations: order matters",
       "p": [
        "Choosing r items out of n and arranging them: <b>nPr = n! ÷ (n−r)!</b>. 5P2 = 5 × 4 = 20."
       ]
      },
      {
       "h": "Combinations: order does not matter",
       "p": [
        "<b>nCr = n! ÷ (r! × (n−r)!)</b>. It equals nPr divided by r! (the ways to reorder the same group). 5C2 = 20 ÷ 2 = 10."
       ]
      },
      {
       "h": "How to choose",
       "p": [
        "Ask: would swapping two picked items give a different outcome? Yes means permutation (president and vice president). No means combination (a committee of 2)."
       ]
      }
     ],
     "worked": {
      "setup": "A team of 5 people. How many ways to pick a president and a vice president, and how many ways to pick a committee of 2?",
      "steps": [
       {
        "do": "Order matters for president then VP: 5P2 = 5 × 4 = 20.",
        "why": "Alice then Bob differs from Bob then Alice."
       },
       {
        "do": "Order does not matter for the committee: 5C2 = 20 ÷ 2 = 10.",
        "why": "{Alice, Bob} is one group."
       }
      ],
      "result": "20 ordered pairs, 10 unordered pairs."
     },
     "turn": {
      "q": "Compute <b>6C2</b>, the number of ways to choose 2 from 6. Type a number.",
      "a": [
       "15"
      ],
      "hint": "6C2 = (6 × 5) ÷ 2.",
      "sol": "30 ÷ 2 = 15."
     },
     "field": {
      "client": "Choosing which cases to test",
      "ask": "When you can only afford k test cases out of n, nCk tells you how many different test sets exist."
     },
     "explain": "In your own words: explain with an example why 5P2 is bigger than 5C2.",
     "quiz": [
      {
       "q": "5! equals…",
       "o": [
        "25",
        "60",
        "20",
        "120"
       ],
       "a": 3,
       "why": "5 × 4 × 3 × 2 × 1."
      },
      {
       "q": "10P2 is…",
       "o": [
        "90",
        "45",
        "20",
        "100"
       ],
       "a": 0,
       "why": "10 × 9."
      },
      {
       "q": "8C3 is…",
       "o": [
        "11",
        "56",
        "336",
        "24"
       ],
       "a": 1,
       "why": "8 × 7 × 6 ÷ 6."
      },
      {
       "q": "A lottery needs 6 numbers from 49, any order. That is a…",
       "o": [
        "factorial",
        "product rule only",
        "combination",
        "permutation"
       ],
       "a": 2,
       "why": "Order does not matter."
      },
      {
       "q": "Ways to rank 4 runners 1st to 3rd:",
       "o": [
        "4",
        "12",
        "64",
        "24"
       ],
       "a": 3,
       "why": "4P3 = 4 × 3 × 2."
      }
     ],
     "cards": [
      [
       "Permutation",
       "Order matters: nPr."
      ],
      [
       "Combination",
       "Order does not matter: nCr."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "XJnIdRXUi7A",
       "t": "Permutations and Combinations Tutorial",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "sta2023.3_2",
     "img": "media/lesson-sta2023-3-2.jpg",
     "imgAlt": "a row of five wooden blocks, two lifted out and placed in front, others waiting behind"
    },
    {
     "id": "3-3",
     "t": "Sample spaces and events",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Probability",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "Before you can say how likely something is, you list everything that could happen. That list is the <b>sample space</b>, and a question about it is an <b>event</b>.",
     "learn": [
      {
       "h": "Sample space and event",
       "p": [
        "The <b>sample space</b> is the set of all possible outcomes. An <b>event</b> is a group of outcomes you care about. Rolling two dice has 6 × 6 = 36 outcomes. The event \"sum is 7\" contains 6 of them."
       ]
      },
      {
       "h": "Basic probability",
       "p": [
        "If outcomes are equally likely, <b>P(event) = (outcomes in the event) ÷ (outcomes in the sample space)</b>. Probability is always between 0 and 1."
       ]
      },
      {
       "h": "Complement rule",
       "p": [
        "The <b>complement</b> of an event is \"it does not happen\". <b>P(not A) = 1 − P(A)</b>. It is often the shortcut: P(at least one) = 1 − P(none)."
       ]
      }
     ],
     "worked": {
      "setup": "Two fair dice. P(sum = 7)?",
      "steps": [
       {
        "do": "List: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).",
        "why": "6 outcomes."
       },
       {
        "do": "Sample space: 36.",
        "why": "6 × 6."
       },
       {
        "do": "6 ÷ 36 = 1/6.",
        "why": "Equally likely outcomes."
       }
      ],
      "result": "P(sum 7) = 1/6 ≈ 0.167."
     },
     "turn": {
      "q": "Two fair dice. P(sum = 11)? Type a fraction or decimal.",
      "a": [
       "1/18",
       "2/36",
       "0.0556",
       "0.056",
       ".0556",
       ".056",
       "0.0555"
      ],
      "hint": "Which pairs add to 11?",
      "sol": "(5,6) and (6,5): 2 ÷ 36 = 1/18 ≈ 0.056."
     },
     "field": {
      "client": "Estimating how often a rare event can happen",
      "ask": "\"At least one failure in 100 runs\" is easiest as 1 minus \"no failures\"."
     },
     "explain": "In your own words: why is \"at least one\" usually easier with the complement rule?",
     "quiz": [
      {
       "q": "P of an impossible event is…",
       "o": [
        "0",
        "1",
        "0.5",
        "−1"
       ],
       "a": 0,
       "why": "It never happens."
      },
      {
       "q": "Flip a coin twice. How many outcomes in the sample space?",
       "o": [
        "8",
        "4",
        "2",
        "3"
       ],
       "a": 1,
       "why": "HH, HT, TH, TT."
      },
      {
       "q": "P(not rain) if P(rain) = 0.3 is…",
       "o": [
        "0.03",
        "1.3",
        "0.7",
        "0.3"
       ],
       "a": 2,
       "why": "1 − 0.3."
      },
      {
       "q": "Roll one die. P(even number) is…",
       "o": [
        "1/6",
        "1/3",
        "2/3",
        "1/2"
       ],
       "a": 3,
       "why": "2, 4, 6 out of 6."
      },
      {
       "q": "Two dice. P(sum = 2)?",
       "o": [
        "1/36",
        "1/18",
        "1/12",
        "1/6"
       ],
       "a": 0,
       "why": "Only (1,1)."
      }
     ],
     "cards": [
      [
       "Sample space",
       "All possible outcomes."
      ],
      [
       "Event",
       "A group of outcomes."
      ],
      [
       "Complement",
       "The event does not happen."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.3_3",
     "img": "media/lesson-sta2023-3-3.jpg",
     "imgAlt": "two ivory dice on green felt beside a small leather cup, no markings readable"
    },
    {
     "id": "3-4",
     "t": "Compound probability",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Probability",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "A client's pipeline fails when step A fails or step B fails. Knowing how to combine probabilities with \"or\" and \"and\" is how you get from small risks to a system-level risk.",
     "learn": [
      {
       "h": "Addition rule (or)",
       "p": [
        "<b>P(A or B) = P(A) + P(B) − P(A and B)</b>. You subtract the overlap so it is not counted twice. If A and B are <b>mutually exclusive</b> (cannot both happen), the overlap is 0."
       ]
      },
      {
       "h": "Multiplication rule (and)",
       "p": [
        "<b>P(A and B) = P(A) × P(B)</b> when A and B are <b>independent</b> (one does not change the other). For dependent events it is P(A) × P(B given A), next lesson."
       ]
      },
      {
       "h": "Careful",
       "p": [
        "\"Independent\" and \"mutually exclusive\" are different. Two events with positive probability that cannot both happen are never independent."
       ]
      }
     ],
     "worked": {
      "setup": "Draw one card from 52. P(heart or king)?",
      "steps": [
       {
        "do": "P(heart) = 13/52. P(king) = 4/52.",
        "why": "Count each."
       },
       {
        "do": "Overlap: the king of hearts, 1/52.",
        "why": "Both a heart and a king."
       },
       {
        "do": "13/52 + 4/52 − 1/52 = 16/52 = 4/13.",
        "why": "Subtract the overlap."
       }
      ],
      "result": "P(heart or king) = 4/13 ≈ 0.308."
     },
     "turn": {
      "q": "P(A) = 0.3, P(B) = 0.5, P(A and B) = 0.1. Find <b>P(A or B)</b>. Type a decimal.",
      "a": [
       "0.7",
       ".7",
       "0.70"
      ],
      "hint": "Add, then subtract the overlap.",
      "sol": "0.3 + 0.5 − 0.1 = 0.7."
     },
     "field": {
      "client": "Estimating system-level failure",
      "ask": "If step failures are independent, P(all work) multiplies. Ten steps at 95% each is only about 60% overall."
     },
     "explain": "In your own words: why do we subtract P(A and B) in the addition rule?",
     "quiz": [
      {
       "q": "Independent events A and B: P(A and B) =",
       "o": [
        "P(A) ÷ P(B)",
        "P(A) × P(B)",
        "P(A) + P(B)",
        "P(A) − P(B)"
       ],
       "a": 1,
       "why": "Multiply for independent events."
      },
      {
       "q": "Flip a fair coin twice. P(two heads) is…",
       "o": [
        "1/3",
        "3/4",
        "1/4",
        "1/2"
       ],
       "a": 2,
       "why": "0.5 × 0.5."
      },
      {
       "q": "P(A)=0.4, P(B)=0.3, mutually exclusive. P(A or B)?",
       "o": [
        "0.12",
        "0.1",
        "0.58",
        "0.7"
       ],
       "a": 3,
       "why": "No overlap to subtract."
      },
      {
       "q": "P(A or B) = P(A) + P(B) − …",
       "o": [
        "P(A and B)",
        "P(A)",
        "P(B)",
        "1"
       ],
       "a": 0,
       "why": "Remove the double count."
      },
      {
       "q": "Two independent steps each work with probability 0.9. P(both work)?",
       "o": [
        "0.99",
        "0.81",
        "0.9",
        "1.8"
       ],
       "a": 1,
       "why": "0.9 × 0.9."
      }
     ],
     "cards": [
      [
       "Mutually exclusive",
       "Cannot both happen."
      ],
      [
       "Independent",
       "One does not change the other."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.3_4",
     "img": "media/lesson-sta2023-3-4.jpg",
     "imgAlt": "two brass rings on green leather, partly overlapping, warm lamp glint where they meet"
    },
    {
     "id": "3-5",
     "t": "Conditional probability and Bayes-style thinking",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Probability",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "why": "A fraud model flags a transaction. The client asks: \"so it is probably fraud, right?\" Not necessarily. The answer depends on how rare fraud is, and learning to reason this way is one of the most useful skills in AI work.",
     "learn": [
      {
       "h": "Conditional probability",
       "p": [
        "<b>P(A | B)</b> is read \"the probability of A given B\". It is P(A and B) ÷ P(B): you shrink the world to only the cases where B happened."
       ]
      },
      {
       "h": "Natural frequencies (the easy way)",
       "p": [
        "Imagine 1,000 people instead of probabilities. Say 1% have a condition (10 people). A test catches 90% of them (9 people) and wrongly flags 10% of the healthy 990 (99 people). Everyone flagged: 9 + 99 = 108. The share of flagged people who really have it: 9 ÷ 108 ≈ 8.3%."
       ]
      },
      {
       "h": "What that shows",
       "p": [
        "Even a decent test gives mostly false alarms when the thing is rare. This is the idea of Bayes' theorem; the formula is the same counting written as P(A | B) = P(B | A) × P(A) ÷ P(B). Your class may stop at tables, so check."
       ]
      }
     ],
     "worked": {
      "setup": "1,000 transactions. 1% are fraud. The model catches 90% of fraud and falsely flags 10% of good transactions. Given a flag, how likely is fraud?",
      "steps": [
       {
        "do": "Fraud: 10. Good: 990.",
        "why": "1% of 1,000."
       },
       {
        "do": "Flagged fraud: 90% × 10 = 9.",
        "why": "True positives."
       },
       {
        "do": "Flagged good: 10% × 990 = 99.",
        "why": "False positives."
       },
       {
        "do": "Total flagged: 108. Fraud share: 9 ÷ 108 ≈ 0.083.",
        "why": "Conditional on the flag."
       }
      ],
      "result": "About 8.3%. Over 9 in 10 flags are false alarms."
     },
     "turn": {
      "q": "Using the example above, how many of the 1,000 transactions get <b>flagged</b> in total (9 true + 99 false)? Type a number.",
      "a": [
       "108"
      ],
      "hint": "Add the true and the false flags.",
      "sol": "9 + 99 = 108."
     },
     "field": {
      "client": "Explaining a classifier's flags to a client",
      "ask": "\"The model is 90% accurate\" is not the same as \"a flag is 90% likely to be real\". Say how rare the thing is."
     },
     "explain": "In your own words: why can a test that catches 90% of cases still give mostly false alarms?",
     "quiz": [
      {
       "q": "P(A | B) is the probability of…",
       "o": [
        "A or B",
        "B given A",
        "A given that B happened",
        "A and B"
       ],
       "a": 2,
       "why": "The vertical bar means given."
      },
      {
       "q": "P(A and B) = 0.2, P(B) = 0.5. P(A | B) is…",
       "o": [
        "0.1",
        "0.7",
        "2.5",
        "0.4"
       ],
       "a": 3,
       "why": "0.2 ÷ 0.5."
      },
      {
       "q": "A test catches 90% of cases, 1% have the condition, 10% of healthy are flagged. Most flags are…",
       "o": [
        "false alarms",
        "true cases",
        "impossible",
        "equal split"
       ],
       "a": 0,
       "why": "9 true vs 99 false per 1,000."
      },
      {
       "q": "Making the condition more common (say 20%) would make a flag…",
       "o": [
        "impossible",
        "more likely real",
        "less likely real",
        "no different"
       ],
       "a": 1,
       "why": "More true cases among the flagged."
      },
      {
       "q": "The conditional probability formula is…",
       "o": [
        "P(A) + P(B)",
        "P(B) ÷ P(A)",
        "P(A and B) ÷ P(B)",
        "P(A) × P(B)"
       ],
       "a": 2,
       "why": "Restrict to the cases where B happened."
      }
     ],
     "cards": [
      [
       "Conditional probability",
       "Probability given another event."
      ],
      [
       "False positive",
       "Flagged but not actually true."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "KqCKZwh5WY8",
       "t": "Conditional Probability",
       "by": "Khan Academy Labs"
      }
     },
     "refresh": "sta2023.3_5",
     "img": "media/lesson-sta2023-3-5.jpg",
     "imgAlt": "a dark leather sieve over a brass tray with a few bright brass beads caught among many dull ones"
    }
   ]
  },
  {
   "id": "dist",
   "title": "Distributions",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Discrete distributions, binomial, normal, the central limit theorem and the normal approximation.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Discrete distributions, binomial, normal, the central limit theorem and the normal approximation."
     ]
    }
   ],
   "terms": [
    [
     "Random variable",
     "A number produced by a random process."
    ],
    [
     "Expected value",
     "Sum of value times probability."
    ],
    [
     "Binomial",
     "Count of successes in n independent yes/no trials."
    ],
    [
     "Normal distribution",
     "Bell-shaped, set by mean and SD."
    ],
    [
     "Standard normal",
     "Mean 0, SD 1."
    ],
    [
     "Standard error",
     "SD of a sample statistic: σ ÷ √n for a mean."
    ],
    [
     "CLT",
     "Sample means become normal for large n."
    ]
   ],
   "fde": "Pass/fail counts are binomial and averages are normal-ish. That is why error bars have the shape they do.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 4: Distributions (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The probabilities of a discrete distribution must add to…",
     "o": [
      "0",
      "100",
      "the mean",
      "1"
     ],
     "a": 3,
     "why": "Something must happen."
    },
    {
     "q": "A binomial needs each trial to be…",
     "o": [
      "independent with the same p",
      "dependent",
      "continuous",
      "different each time"
     ],
     "a": 0,
     "why": "Same p, independent."
    },
    {
     "q": "The total area under any normal curve is…",
     "o": [
      "the mean",
      "1",
      "0",
      "100"
     ],
     "a": 1,
     "why": "Total probability is 1."
    },
    {
     "q": "Standard error of the mean is…",
     "o": [
      "σ ÷ n",
      "σ²",
      "σ ÷ √n",
      "σ × √n"
     ],
     "a": 2,
     "why": "It shrinks with sample size."
    }
   ],
   "teach": "Explain the central limit theorem to a client without a formula, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Discrete distributions",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Distributions",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A model run either returns 0, 1 or 2 bad answers on a small test. If you know how likely each count is, you know what to expect and how surprised to be. That list of values and probabilities is a distribution.",
     "learn": [
      {
       "h": "Random variables",
       "p": [
        "A <b>random variable</b> turns an outcome into a number. <b>Discrete</b> ones take countable values (bad answers: 0, 1, 2). <b>Continuous</b> ones take any value in a range (time, price)."
       ]
      },
      {
       "h": "Probability distribution",
       "p": [
        "A <b>discrete distribution</b> lists each value x with its probability P(x). Rules: every P(x) is between 0 and 1, and all of them add to 1."
       ]
      },
      {
       "h": "Expected value",
       "p": [
        "The <b>mean</b> (expected value) is <b>Σ x · P(x)</b>: multiply each value by its probability and add. It is the long-run average, not a value you must see."
       ]
      }
     ],
     "worked": {
      "setup": "X = number of bad answers: 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find the expected value.",
      "steps": [
       {
        "do": "0 × 0.2 = 0",
        "why": "First term."
       },
       {
        "do": "1 × 0.5 = 0.5",
        "why": "Second term."
       },
       {
        "do": "2 × 0.3 = 0.6",
        "why": "Third term."
       },
       {
        "do": "0 + 0.5 + 0.6 = 1.1",
        "why": "Add."
       }
      ],
      "result": "E(X) = 1.1 bad answers per run, on average."
     },
     "turn": {
      "q": "X takes 1, 2, 3 with probabilities 0.5, 0.3, 0.2. Find the expected value. Type a number.",
      "a": [
       "1.7",
       "1.70"
      ],
      "hint": "Multiply each x by its probability, then add.",
      "sol": "0.5 + 0.6 + 0.6 = 1.7."
     },
     "field": {
      "client": "Expected profit of a bet or a campaign",
      "ask": "Expected value is how you compare uncertain options: sum of outcome times probability."
     },
     "explain": "In your own words: why can the expected value be a number the variable never actually equals?",
     "quiz": [
      {
       "q": "The probabilities of a discrete distribution must add to…",
       "o": [
        "0",
        "100",
        "the mean",
        "1"
       ],
       "a": 3,
       "why": "Something must happen."
      },
      {
       "q": "Which is a discrete random variable?",
       "o": [
        "Number of trades today",
        "Exact time to a fill",
        "Price of ES",
        "Temperature"
       ],
       "a": 0,
       "why": "It counts whole things."
      },
      {
       "q": "X = 0, 1 with P = 0.4, 0.6. E(X) =",
       "o": [
        "0.5",
        "0.6",
        "0.4",
        "1"
       ],
       "a": 1,
       "why": "0 × 0.4 + 1 × 0.6."
      },
      {
       "q": "A bet wins $10 with probability 0.3 and loses $2 with probability 0.7. Expected value:",
       "o": [
        "$8",
        "−$1.40",
        "$1.60",
        "$3"
       ],
       "a": 2,
       "why": "3 − 1.4 = 1.6."
      },
      {
       "q": "Expected value is best described as…",
       "o": [
        "the most likely value",
        "the middle value",
        "the largest value",
        "the long-run average"
       ],
       "a": 3,
       "why": "It averages over many repeats."
      }
     ],
     "cards": [
      [
       "Random variable",
       "A number produced by a random process."
      ],
      [
       "Expected value",
       "Sum of value times probability."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 4: Distributions (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.4_1",
     "img": "media/lesson-sta2023-4-1.jpg",
     "imgAlt": "a brass abacus with uneven rows of wooden beads and a leather notebook"
    },
    {
     "id": "4-2",
     "t": "The binomial distribution",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Distributions",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "You run 3 test cases and each passes with probability 0.8. What is the chance exactly 2 pass? Counting yes/no trials like this is the binomial distribution, and it is behind pass rates and A/B tests.",
     "learn": [
      {
       "h": "When it applies",
       "p": [
        "Four conditions: a fixed number of trials <b>n</b>; each trial is success or failure; the probability of success <b>p</b> is the same each time; trials are independent."
       ]
      },
      {
       "h": "The formula",
       "p": [
        "<b>P(X = k) = nCk × p^k × (1−p)^(n−k)</b>. The nCk counts which trials succeed. The rest is the probability of one such pattern."
       ]
      },
      {
       "h": "Mean and SD",
       "p": [
        "Mean = <b>n × p</b>. SD = <b>√(n × p × (1−p))</b>. Flip 50 fair coins: mean 25, SD about 3.5."
       ]
      }
     ],
     "worked": {
      "setup": "n = 3, p = 0.8. P(exactly 2 pass)?",
      "steps": [
       {
        "do": "nCk = 3C2 = 3.",
        "why": "Three ways to choose which 2 pass."
       },
       {
        "do": "p² = 0.64 and (1−p)¹ = 0.2.",
        "why": "Two passes, one failure."
       },
       {
        "do": "3 × 0.64 × 0.2 = 0.384.",
        "why": "Multiply."
       }
      ],
      "result": "P(X = 2) = 0.384."
     },
     "turn": {
      "q": "A binomial has n = 50 and p = 0.3. What is its <b>mean</b>? Type a number.",
      "a": [
       "15",
       "15.0"
      ],
      "hint": "Mean = n × p.",
      "sol": "50 × 0.3 = 15."
     },
     "field": {
      "client": "Modeling a pass rate",
      "ask": "Each eval case is a pass or fail, so the number of passes is binomial. That is why we can put error bars on pass rates (unit 8)."
     },
     "explain": "In your own words: which of the four binomial conditions could fail when test cases come from the same data source?",
     "quiz": [
      {
       "q": "A binomial needs each trial to be…",
       "o": [
        "independent with the same p",
        "dependent",
        "continuous",
        "different each time"
       ],
       "a": 0,
       "why": "Same p, independent."
      },
      {
       "q": "n = 10, p = 0.5. Mean is…",
       "o": [
        "2.5",
        "5",
        "10",
        "0.5"
       ],
       "a": 1,
       "why": "10 × 0.5."
      },
      {
       "q": "n = 3, p = 0.2. P(exactly 1 success)?",
       "o": [
        "0.6",
        "0.128",
        "0.384",
        "0.2"
       ],
       "a": 2,
       "why": "3 × 0.2 × 0.8²."
      },
      {
       "q": "The binomial's SD formula is…",
       "o": [
        "n p",
        "p (1−p)",
        "n (1−p)",
        "√(n p (1−p))"
       ],
       "a": 3,
       "why": "Square root of the variance."
      },
      {
       "q": "Which is binomial?",
       "o": [
        "Number of heads in 20 flips",
        "Height of a person",
        "Minutes waiting",
        "Price of a stock"
       ],
       "a": 0,
       "why": "Fixed trials, yes/no each."
      }
     ],
     "cards": [
      [
       "Binomial",
       "Count of successes in n independent yes/no trials."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 3: Probability (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "J8jNoF-K8E8",
       "t": "The Binomial Distribution and Test, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.4_2",
     "img": "media/lesson-sta2023-4-2.jpg",
     "imgAlt": "a wooden pegboard where brass balls fall through pegs into slots, forming a mound"
    },
    {
     "id": "4-3",
     "t": "The normal distribution",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Distributions",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "Many things in the world pile up in a bell shape: test scores, measurement errors, daily returns on calm days. The normal distribution gives you a way to say how likely a range of values is.",
     "learn": [
      {
       "h": "The bell curve",
       "p": [
        "A <b>normal distribution</b> is symmetric around its mean μ, with spread set by its SD σ. The total area under the curve is 1, and area means probability."
       ]
      },
      {
       "h": "The standard normal",
       "p": [
        "Convert any value with z = (x − μ) ÷ σ. The result follows the <b>standard normal</b> (mean 0, SD 1). Then use a z-table, a calculator or software to read the area to the left.",
        "Anchors worth memorizing: P(Z < 0) = 0.5, P(Z < 1) ≈ 0.8413, P(Z < 1.96) ≈ 0.975."
       ]
      },
      {
       "h": "Three kinds of questions",
       "p": [
        "Below a value: area to the left. Above: 1 − area to the left. Between two values: subtract the two left areas. And in reverse, finding the value for a given percentile uses the table backwards."
       ]
      }
     ],
     "worked": {
      "setup": "IQ-style scores: mean 100, SD 15. What fraction score below 115?",
      "steps": [
       {
        "do": "z = (115 − 100) ÷ 15 = 1.",
        "why": "One SD above the mean."
       },
       {
        "do": "P(Z < 1) ≈ 0.8413.",
        "why": "From a z-table or calculator."
       }
      ],
      "result": "About 84% score below 115."
     },
     "turn": {
      "q": "What z-score has about <b>97.5%</b> of the standard normal curve below it? Type a number.",
      "a": [
       "1.96",
       "1.960"
      ],
      "hint": "It is the famous 95% interval number.",
      "sol": "P(Z < 1.96) ≈ 0.975."
     },
     "field": {
      "client": "Setting thresholds",
      "ask": "\"Flag the top 2.5% slowest requests\" is a normal-distribution question if the data is bell-shaped."
     },
     "explain": "In your own words: what does the area under part of the curve stand for?",
     "quiz": [
      {
       "q": "The total area under any normal curve is…",
       "o": [
        "the mean",
        "1",
        "0",
        "100"
       ],
       "a": 1,
       "why": "Total probability is 1."
      },
      {
       "q": "P(Z < 0) is…",
       "o": [
        "1",
        "0.25",
        "0.5",
        "0"
       ],
       "a": 2,
       "why": "The curve is symmetric about 0."
      },
      {
       "q": "To find P(X > a) from a table of left areas…",
       "o": [
        "P(X < a) + 1",
        "P(X < a) × 2",
        "P(X < a)",
        "1 − P(X < a)"
       ],
       "a": 3,
       "why": "Total area is 1."
      },
      {
       "q": "Scores: mean 100, SD 15. z of 130 is…",
       "o": [
        "2",
        "30",
        "0.5",
        "15"
       ],
       "a": 0,
       "why": "30 ÷ 15."
      },
      {
       "q": "About what fraction of a normal lies within 1 SD of the mean?",
       "o": [
        "0.997",
        "0.683",
        "0.95",
        "0.5"
       ],
       "a": 1,
       "why": "The 68 in 68-95-99.7."
      }
     ],
     "cards": [
      [
       "Normal distribution",
       "Bell-shaped, set by mean and SD."
      ],
      [
       "Standard normal",
       "Mean 0, SD 1."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 4: Distributions (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "rzFX5NWojp0",
       "t": "The Normal Distribution, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.4_3",
     "img": "media/lesson-sta2023-4-3.jpg",
     "imgAlt": "a smooth bell-shaped hill carved from dark walnut, with brass pins marking its slopes"
    },
    {
     "id": "4-4",
     "t": "The central limit theorem and the normal approximation",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Distributions",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "why": "Even when single results are messy and skewed, the <b>average</b> of many results behaves like a bell curve. This one fact is why confidence intervals and tests work, and why more data shrinks your uncertainty.",
     "learn": [
      {
       "h": "Sampling distribution",
       "p": [
        "Take many samples of size n and compute the mean of each. Those means form the <b>sampling distribution of the mean</b>. It is centered at the population mean μ, and its SD, called the <b>standard error</b>, is <b>σ ÷ √n</b>."
       ]
      },
      {
       "h": "Central limit theorem (CLT)",
       "p": [
        "For large enough n (a common guide is 30 or more, less for symmetric data, more for heavily skewed data), the sampling distribution of the mean is approximately normal, <b>whatever the shape of the original data</b>.",
        "Four times the data cuts the standard error in half, not in quarters. √4 = 2."
       ]
      },
      {
       "h": "Normal approximation to the binomial",
       "p": [
        "When n is large, a binomial looks normal with mean n p and SD √(n p (1−p)). A common check: both n p and n (1−p) are at least 10 (some books use 5, so check your class). Because the binomial counts whole numbers, the exact version adds a 0.5 <b>continuity correction</b>."
       ]
      }
     ],
     "worked": {
      "setup": "Test scores have σ = 20. What is the standard error of the mean for n = 100, and for n = 400?",
      "steps": [
       {
        "do": "n = 100: 20 ÷ √100 = 20 ÷ 10 = 2.",
        "why": "Standard error."
       },
       {
        "do": "n = 400: 20 ÷ √400 = 20 ÷ 20 = 1.",
        "why": "4 times the data, half the error."
       }
      ],
      "result": "SE falls from 2 to 1: quadruple the sample to halve the error."
     },
     "turn": {
      "q": "σ = 30 and n = 36. What is the <b>standard error</b> of the mean? Type a number.",
      "a": [
       "5",
       "5.0"
      ],
      "hint": "σ ÷ √n.",
      "sol": "30 ÷ 6 = 5."
     },
     "field": {
      "client": "Explaining why more test cases helps, but slowly",
      "ask": "Error falls like 1/√n. Going from 10 to 40 cases halves the noise, but you need 100 times as many cases to cut it by 10."
     },
     "explain": "In your own words: why does the average of a skewed data set still look bell-shaped?",
     "quiz": [
      {
       "q": "Standard error of the mean is…",
       "o": [
        "σ ÷ n",
        "σ²",
        "σ ÷ √n",
        "σ × √n"
       ],
       "a": 2,
       "why": "It shrinks with sample size."
      },
      {
       "q": "The CLT says sample means are approximately…",
       "o": [
        "equal to the median",
        "skewed",
        "uniform",
        "normal for large n"
       ],
       "a": 3,
       "why": "Whatever the original shape."
      },
      {
       "q": "Quadruple n and the standard error…",
       "o": [
        "halves",
        "quarters",
        "doubles",
        "stays"
       ],
       "a": 0,
       "why": "√4 = 2."
      },
      {
       "q": "Binomial n = 100, p = 0.5. Normal mean and SD are…",
       "o": [
        "0.5 and 5",
        "50 and 5",
        "50 and 25",
        "100 and 5"
       ],
       "a": 1,
       "why": "np = 50, √25 = 5."
      },
      {
       "q": "The CLT is about the distribution of…",
       "o": [
        "the maximum",
        "the variance only",
        "sample means",
        "individual values"
       ],
       "a": 2,
       "why": "Averages become bell-shaped."
      }
     ],
     "cards": [
      [
       "Standard error",
       "SD of a sample statistic: σ ÷ √n for a mean."
      ],
      [
       "CLT",
       "Sample means become normal for large n."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 4: Distributions (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "YAlJCEDH2uY",
       "t": "The Central Limit Theorem, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.4_4",
     "img": "media/lesson-sta2023-4-4.jpg",
     "imgAlt": "many small wooden bowls each holding a few beads, with one larger brass bowl in front collecting averaged piles"
    }
   ]
  },
  {
   "id": "ci",
   "title": "Estimating",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Confidence intervals for a mean, a proportion and a difference of means.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Confidence intervals for a mean, a proportion and a difference of means."
     ]
    }
   ],
   "terms": [
    [
     "Confidence interval",
     "Estimate ± margin of error."
    ],
    [
     "Margin of error",
     "Half the width of the interval."
    ],
    [
     "Critical value",
     "z* or t* that sets the interval's width."
    ],
    [
     "Degrees of freedom",
     "n − 1 for a one-sample t."
    ],
    [
     "p̂",
     "Sample proportion."
    ],
    [
     "Success-failure check",
     "At least 10 successes and 10 failures."
    ],
    [
     "Paired data",
     "Two measurements on the same cases."
    ]
   ],
   "fde": "A single pass rate with no interval is a guess. The interval is what you can defend in a client meeting.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A CI is estimate ± …",
     "o": [
      "margin of error",
      "the mean",
      "the median",
      "the range"
     ],
     "a": 0,
     "why": "The definition."
    },
    {
     "q": "The 95% critical value z* is about…",
     "o": [
      "1",
      "1.96",
      "1.645",
      "2.576"
     ],
     "a": 1,
     "why": "The famous 1.96."
    },
    {
     "q": "The standard error of p̂ is…",
     "o": [
      "√(p̂/n)",
      "p̂(1−p̂)",
      "√(p̂(1−p̂)/n)",
      "p̂/n"
     ],
     "a": 2,
     "why": "Standard formula."
    },
    {
     "q": "A difference interval entirely above 0 means…",
     "o": [
      "group 2 is higher",
      "no difference",
      "the data are paired",
      "group 1 is higher"
     ],
     "a": 3,
     "why": "The difference is positive throughout."
    }
   ],
   "teach": "Explain a 95% confidence interval to a client in 5 sentences, without saying \"95% probability\".",
   "lessons": [
    {
     "id": "5-1",
     "t": "The confidence interval idea",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Estimation",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A client's model scored 80% on a test set. \"So it is 80% accurate?\" Maybe 80% on this sample. A <b>confidence interval</b> gives a range for the true number, and its width tells the client how much to trust the 80.",
     "learn": [
      {
       "h": "Point estimate and margin of error",
       "p": [
        "A <b>point estimate</b> is your single best guess (the sample statistic). A <b>confidence interval</b> is <b>estimate ± margin of error</b>. The margin of error is how far the interval reaches on each side."
       ]
      },
      {
       "h": "What 95% means",
       "p": [
        "If you repeated the whole study many times, about 95% of the intervals built this way would capture the true value. It is a statement about the method. Do not say \"there is a 95% probability the true value is in this one interval\" in a class that grades wording strictly, though many textbooks allow a looser version."
       ]
      },
      {
       "h": "What changes the width",
       "p": [
        "A <b>higher confidence level</b> (99% instead of 95%) makes the interval wider. A <b>larger sample</b> makes it narrower. More variable data makes it wider."
       ]
      }
     ],
     "worked": {
      "setup": "An interval is 48 to 56. What are the estimate and the margin of error?",
      "steps": [
       {
        "do": "Estimate = the midpoint: (48 + 56) ÷ 2 = 52.",
        "why": "Intervals are symmetric around it."
       },
       {
        "do": "Margin of error = half the width: (56 − 48) ÷ 2 = 4.",
        "why": "Distance from the middle to an end."
       }
      ],
      "result": "52 ± 4."
     },
     "turn": {
      "q": "A confidence interval is 48 to 56. What is the <b>margin of error</b>? Type a number.",
      "a": [
       "4",
       "4.0"
      ],
      "hint": "Half of the width.",
      "sol": "(56 − 48) ÷ 2 = 4."
     },
     "field": {
      "client": "Reporting a model's accuracy",
      "ask": "\"80%, plus or minus 8 points at 95% confidence\" is a client-ready sentence. Bare \"80%\" is not."
     },
     "explain": "In your own words: what two things would make a 95% interval narrower?",
     "quiz": [
      {
       "q": "A CI is estimate ± …",
       "o": [
        "margin of error",
        "the mean",
        "the median",
        "the range"
       ],
       "a": 0,
       "why": "The definition."
      },
      {
       "q": "Moving from 95% to 99% confidence makes the interval…",
       "o": [
        "centered elsewhere",
        "wider",
        "narrower",
        "the same"
       ],
       "a": 1,
       "why": "More confidence needs more room."
      },
      {
       "q": "A bigger sample makes the interval…",
       "o": [
        "the same",
        "biased",
        "narrower",
        "wider"
       ],
       "a": 2,
       "why": "Less sampling error."
      },
      {
       "q": "Interval 10 to 20: the estimate is…",
       "o": [
        "10",
        "20",
        "5",
        "15"
       ],
       "a": 3,
       "why": "The midpoint."
      },
      {
       "q": "A 95% CI is best described as…",
       "o": [
        "a method that captures the truth about 95% of the time",
        "a 95% chance about this one interval, always",
        "the middle 95% of data",
        "95% of the sample"
       ],
       "a": 0,
       "why": "It describes the long-run method."
      }
     ],
     "cards": [
      [
       "Confidence interval",
       "Estimate ± margin of error."
      ],
      [
       "Margin of error",
       "Half the width of the interval."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "TqOeMYtOc1w",
       "t": "Confidence Intervals, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.5_1",
     "img": "media/lesson-sta2023-5-1.jpg",
     "imgAlt": "a brass net held over a dark pond that reflects the lamp, one brass coin glimmering below"
    },
    {
     "id": "5-2",
     "t": "Confidence interval for a mean (z and t)",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Estimation",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "why": "A client's average response time in your sample of 36 requests is 80 ms. How sure are you about the true average? This interval gives the honest range.",
     "learn": [
      {
       "h": "When σ is known: z interval",
       "p": [
        "<b>x̄ ± z* × σ ÷ √n</b>. z* is the critical value: 1.645 for 90%, <b>1.96</b> for 95%, 2.576 for 99%."
       ]
      },
      {
       "h": "When σ is unknown: t interval",
       "p": [
        "In real life you rarely know σ, so use the sample SD s and a <b>t critical value</b>: <b>x̄ ± t* × s ÷ √n</b>, with <b>degrees of freedom = n − 1</b>. The t curve is a bit wider than the normal, more so for small n. For n = 25 (df = 24) and 95%, t* ≈ 2.064."
       ]
      },
      {
       "h": "Conditions",
       "p": [
        "Random sample, independent observations, and either a roughly bell-shaped population or a large sample (the CLT)."
       ]
      }
     ],
     "worked": {
      "setup": "x̄ = 80, σ = 12, n = 36. 95% interval.",
      "steps": [
       {
        "do": "Standard error: 12 ÷ √36 = 12 ÷ 6 = 2.",
        "why": "σ ÷ √n."
       },
       {
        "do": "Margin of error: 1.96 × 2 = 3.92.",
        "why": "z* × SE."
       },
       {
        "do": "Interval: 80 ± 3.92 = 76.08 to 83.92.",
        "why": "Estimate ± margin."
       }
      ],
      "result": "(76.08, 83.92)."
     },
     "turn": {
      "q": "Same problem: what is the <b>margin of error</b>? (95%, z* = 1.96, SE = 2.) Type a number.",
      "a": [
       "3.92"
      ],
      "hint": "Multiply z* by the standard error.",
      "sol": "1.96 × 2 = 3.92."
     },
     "field": {
      "client": "Reporting average latency or average profit",
      "ask": "A mean without an interval invites the client to over-trust it."
     },
     "explain": "In your own words: why does the t critical value exceed the z value, and when do they become almost the same?",
     "quiz": [
      {
       "q": "The 95% critical value z* is about…",
       "o": [
        "1",
        "1.96",
        "1.645",
        "2.576"
       ],
       "a": 1,
       "why": "The famous 1.96."
      },
      {
       "q": "Use t instead of z when…",
       "o": [
        "the data is categorical",
        "the mean is zero",
        "σ is unknown",
        "n is large only"
       ],
       "a": 2,
       "why": "Estimating σ with s adds uncertainty."
      },
      {
       "q": "df for a one-sample t interval is…",
       "o": [
        "n",
        "n + 1",
        "2n",
        "n − 1"
       ],
       "a": 3,
       "why": "Standard rule."
      },
      {
       "q": "x̄ = 50, SE = 2, z* = 1.96. The interval is…",
       "o": [
        "46.08 to 53.92",
        "48 to 52",
        "50 to 52",
        "44 to 56"
       ],
       "a": 0,
       "why": "50 ± 3.92."
      },
      {
       "q": "As n grows, the t critical value gets…",
       "o": [
        "negative",
        "closer to z",
        "farther from z",
        "larger"
       ],
       "a": 1,
       "why": "The t curve approaches the normal."
      }
     ],
     "cards": [
      [
       "Critical value",
       "z* or t* that sets the interval's width."
      ],
      [
       "Degrees of freedom",
       "n − 1 for a one-sample t."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "DT-fPG0Hff8",
       "t": "How To Find The Z Score, Confidence Interval, and Margin of Error",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "sta2023.5_2",
     "img": "media/lesson-sta2023-5-2.jpg",
     "imgAlt": "a brass caliper measuring a small stack of coins, a leather notebook beside"
    },
    {
     "id": "5-3",
     "t": "Confidence interval for a proportion",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Estimation",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "Your classifier passed 120 of 400 test cases. The pass rate is 0.30. That is a proportion, and an interval on it is the first honest thing to say about any pass rate.",
     "learn": [
      {
       "h": "The formula",
       "p": [
        "With sample proportion p̂ (read \"p-hat\"): <b>p̂ ± z* × √(p̂ (1 − p̂) ÷ n)</b>. The square root is the standard error for a proportion."
       ]
      },
      {
       "h": "Conditions",
       "p": [
        "Random sample and enough data: at least 10 successes and 10 failures in the sample (one common check)."
       ]
      },
      {
       "h": "How big a sample?",
       "p": [
        "To get a margin of error E, you need <b>n = (z*)² × p̂(1−p̂) ÷ E²</b>. If you have no guess for p̂, use 0.5 because it gives the biggest (safest) n. For 95% and E = 0.05 that is 385 (round up)."
       ]
      }
     ],
     "worked": {
      "setup": "120 of 400 pass. 95% interval.",
      "steps": [
       {
        "do": "p̂ = 120 ÷ 400 = 0.30.",
        "why": "Sample proportion."
       },
       {
        "do": "SE = √(0.3 × 0.7 ÷ 400) = √0.000525 ≈ 0.0229.",
        "why": "Standard error."
       },
       {
        "do": "ME = 1.96 × 0.0229 ≈ 0.045.",
        "why": "Margin of error."
       },
       {
        "do": "Interval: 0.30 ± 0.045 = 0.255 to 0.345.",
        "why": "Estimate ± margin."
       }
      ],
      "result": "(0.255, 0.345): the true pass rate is plausibly between about 25.5% and 34.5%."
     },
     "turn": {
      "q": "For p̂ = 0.5 and n = 100, what is the <b>standard error</b> √(p̂(1−p̂)/n)? Type a decimal.",
      "a": [
       "0.05",
       ".05"
      ],
      "hint": "0.5 × 0.5 = 0.25. Divide by 100, then take the square root.",
      "sol": "√(0.25 ÷ 100) = √0.0025 = 0.05."
     },
     "field": {
      "client": "Putting error bars on a pass rate",
      "ask": "This exact formula is the first upgrade to an eval script (unit 8)."
     },
     "explain": "In your own words: why use p̂ = 0.5 when you are planning a sample size and know nothing yet?",
     "quiz": [
      {
       "q": "The standard error of p̂ is…",
       "o": [
        "√(p̂/n)",
        "p̂(1−p̂)",
        "√(p̂(1−p̂)/n)",
        "p̂/n"
       ],
       "a": 2,
       "why": "Standard formula."
      },
      {
       "q": "Sample size for E = 0.05, 95%, unknown p̂ is about…",
       "o": [
        "100",
        "1,068",
        "38",
        "385"
       ],
       "a": 3,
       "why": "1.96² × 0.25 ÷ 0.0025 = 384.2, round up."
      },
      {
       "q": "A 95% interval for p̂ = 0.4, n = 100 is about…",
       "o": [
        "0.304 to 0.496",
        "0.35 to 0.45",
        "0.2 to 0.6",
        "0.39 to 0.41"
       ],
       "a": 0,
       "why": "SE = 0.049, ME = 0.096."
      },
      {
       "q": "To halve the margin of error you need about…",
       "o": [
        "the same sample",
        "4 times the sample",
        "2 times the sample",
        "half the sample"
       ],
       "a": 1,
       "why": "ME ∝ 1/√n."
      },
      {
       "q": "A sample proportion is written…",
       "o": [
        "σ",
        "x̄",
        "p̂",
        "μ"
       ],
       "a": 2,
       "why": "\"p-hat\"."
      }
     ],
     "cards": [
      [
       "p̂",
       "Sample proportion."
      ],
      [
       "Success-failure check",
       "At least 10 successes and 10 failures."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 6: Inference for Categorical Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.5_3",
     "img": "media/lesson-sta2023-5-3.jpg",
     "imgAlt": "a jar of red and white wooden beads with a brass scoop holding a sample"
    },
    {
     "id": "5-4",
     "t": "Confidence interval for a difference of means",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Estimation",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "Prompt version A averages 80 points on your test set and version B 75. Is A better, or is that noise? An interval for the difference answers it: if it contains 0, you cannot rule out \"no difference\".",
     "learn": [
      {
       "h": "The formula",
       "p": [
        "<b>(x̄₁ − x̄₂) ± critical × √(s₁²/n₁ + s₂²/n₂)</b>. The square-root part is the standard error of the difference. For small samples use t, with software or a calculator giving the degrees of freedom."
       ]
      },
      {
       "h": "Reading it",
       "p": [
        "If the whole interval is above 0, group 1 is higher. If it is entirely below 0, group 1 is lower. If it contains 0, the data are consistent with no difference."
       ]
      },
      {
       "h": "Independent groups",
       "p": [
        "This is for two separate groups. If the same cases are measured twice (before and after), use <b>paired</b> differences instead: take each difference, then do a one-sample interval."
       ]
      }
     ],
     "worked": {
      "setup": "x̄₁ = 80, x̄₂ = 75, s₁ = s₂ = 10, n₁ = n₂ = 50. 95% interval for the difference (use 1.96 since n is large).",
      "steps": [
       {
        "do": "SE = √(100/50 + 100/50) = √4 = 2.",
        "why": "Combine the two uncertainties."
       },
       {
        "do": "ME = 1.96 × 2 = 3.92.",
        "why": "Critical value times SE."
       },
       {
        "do": "Difference: 5 ± 3.92 = 1.08 to 8.92.",
        "why": "Estimate ± margin."
       }
      ],
      "result": "The interval is above 0, so group 1 is higher, by roughly 1 to 9 points."
     },
     "turn": {
      "q": "Same numbers: what is the <b>standard error</b> of the difference? Type a number.",
      "a": [
       "2",
       "2.0"
      ],
      "hint": "√(10²/50 + 10²/50).",
      "sol": "√(2 + 2) = √4 = 2."
     },
     "field": {
      "client": "Comparing two prompts or two models",
      "ask": "\"A beats B by 5 points, interval 1 to 9\" is a defensible sentence. \"A beats B\" is not."
     },
     "explain": "In your own words: what does it mean when a difference's interval contains 0?",
     "quiz": [
      {
       "q": "A difference interval entirely above 0 means…",
       "o": [
        "group 2 is higher",
        "no difference",
        "the data are paired",
        "group 1 is higher"
       ],
       "a": 3,
       "why": "The difference is positive throughout."
      },
      {
       "q": "An interval from −3 to 9 for a difference means…",
       "o": [
        "cannot rule out no difference",
        "group 1 is clearly higher",
        "group 2 is clearly higher",
        "the test is invalid"
       ],
       "a": 0,
       "why": "0 is inside."
      },
      {
       "q": "Before-and-after on the same cases needs…",
       "o": [
        "no interval",
        "a paired interval",
        "two independent groups",
        "a proportion interval"
       ],
       "a": 1,
       "why": "The cases are linked."
      },
      {
       "q": "SE of a difference for s₁ = s₂ = 6, n₁ = n₂ = 9:",
       "o": [
        "2",
        "4",
        "√8 ≈ 2.83",
        "6"
       ],
       "a": 2,
       "why": "√(4 + 4)."
      },
      {
       "q": "The difference's standard error combines…",
       "o": [
        "only group 1",
        "only the means",
        "the sample sizes only",
        "both groups' variability"
       ],
       "a": 3,
       "why": "Each group adds uncertainty."
      }
     ],
     "cards": [
      [
       "Paired data",
       "Two measurements on the same cases."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 7: Inference for Numerical Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.5_4",
     "img": "media/lesson-sta2023-5-4.jpg",
     "imgAlt": "two brass scales side by side with slightly different stacks of coins, a thin brass ruler between them"
    }
   ]
  },
  {
   "id": "tests",
   "title": "Testing",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Hypothesis test logic, errors, p-values, tests of means and proportions, A/B tests.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Hypothesis test logic, errors, p-values, tests of means and proportions, A/B tests."
     ]
    }
   ],
   "terms": [
    [
     "Null hypothesis",
     "H₀: no effect, has the equals sign."
    ],
    [
     "Alternative",
     "Hₐ: what you suspect."
    ],
    [
     "Test statistic",
     "Distance from H₀ in standard errors."
    ],
    [
     "Type I",
     "False alarm, probability α."
    ],
    [
     "Type II",
     "Miss, probability β."
    ],
    [
     "Power",
     "1 − β."
    ],
    [
     "p-value",
     "Chance of results this extreme if H₀ is true."
    ],
    [
     "Significant",
     "p ≤ α."
    ]
   ],
   "fde": "A/B tests and \"did the new prompt help?\" are hypothesis tests. Know what a p-value does not tell you.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The null hypothesis usually says…",
     "o": [
      "the data are normal",
      "there is no effect or difference",
      "there is a big effect",
      "the sample is biased"
     ],
     "a": 1,
     "why": "It is the default claim."
    },
    {
     "q": "A Type I error is…",
     "o": [
      "a calculation mistake",
      "a biased sample",
      "rejecting a true H₀",
      "failing to reject a false H₀"
     ],
     "a": 2,
     "why": "False alarm."
    },
    {
     "q": "The p-value is the probability of results this extreme, assuming…",
     "o": [
      "Hₐ is true",
      "the sample is biased",
      "α is zero",
      "H₀ is true"
     ],
     "a": 3,
     "why": "That is its definition."
    },
    {
     "q": "The one-sample t statistic is…",
     "o": [
      "(x̄ − μ₀) ÷ (s/√n)",
      "(x̄ − μ₀) × (s/√n)",
      "x̄ ÷ s",
      "s ÷ √n"
     ],
     "a": 0,
     "why": "Distance from H₀ in SEs."
    },
    {
     "q": "The null in an A/B test is usually…",
     "o": [
      "p̂ = 0",
      "p₁ = p₂",
      "p₁ > p₂",
      "p₁ < p₂"
     ],
     "a": 1,
     "why": "No difference between versions."
    }
   ],
   "teach": "Explain a p-value and what it is not, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "The logic of a hypothesis test",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "A client says their new prompt \"improved\" scores. The skeptic's question: could that gap just be luck? A hypothesis test is a structured way to answer it.",
     "learn": [
      {
       "h": "Two hypotheses",
       "p": [
        "The <b>null hypothesis H₀</b> is the boring \"nothing is going on\" claim (no difference, no effect). It always contains the equals sign. The <b>alternative Hₐ</b> is what you suspect: higher, lower, or just different."
       ]
      },
      {
       "h": "The steps",
       "p": [
        "1) State H₀ and Hₐ. 2) Choose the significance level α (often 0.05). 3) Compute a <b>test statistic</b> (how far the sample is from H₀, in standard errors). 4) Find the p-value. 5) Decide: reject H₀ or fail to reject it. 6) Say it in plain words."
       ]
      },
      {
       "h": "Careful wording",
       "p": [
        "You never \"prove\" H₀. If the evidence is weak you <b>fail to reject</b> it. That means \"not enough evidence\", not \"no effect\"."
       ]
      }
     ],
     "worked": {
      "setup": "A prompt change should raise the average score above the old average of 70. Write the hypotheses.",
      "steps": [
       {
        "do": "H₀: μ = 70.",
        "why": "No improvement: the average is still 70."
       },
       {
        "do": "Hₐ: μ > 70.",
        "why": "You suspect an increase, so the test is one-sided (right-tailed)."
       }
      ],
      "result": "H₀: μ = 70 versus Hₐ: μ > 70."
     },
     "turn": {
      "q": "Which hypothesis always contains the equals sign: the <b>null</b> or the <b>alternative</b>? Type one word.",
      "a": [
       "null",
       "thenull",
       "nullhypothesis"
      ],
      "hint": "It is the \"nothing is going on\" claim.",
      "sol": "The null hypothesis H₀ always has the equals sign."
     },
     "field": {
      "client": "Framing a client's \"did it work?\" question",
      "ask": "Write H₀ and Hₐ before you look at the data. Doing it after is how people fool themselves."
     },
     "explain": "In your own words: why do we say \"fail to reject\" instead of \"accept\" the null hypothesis?",
     "quiz": [
      {
       "q": "The null hypothesis usually says…",
       "o": [
        "the data are normal",
        "there is no effect or difference",
        "there is a big effect",
        "the sample is biased"
       ],
       "a": 1,
       "why": "It is the default claim."
      },
      {
       "q": "Weak evidence against H₀ leads to…",
       "o": [
        "accepting Hₐ",
        "a bigger α",
        "failing to reject H₀",
        "proving H₀"
       ],
       "a": 2,
       "why": "Not enough evidence is not proof."
      },
      {
       "q": "A test checking if a mean is different from 50 (either way) is…",
       "o": [
        "right-tailed",
        "left-tailed",
        "paired",
        "two-sided"
       ],
       "a": 3,
       "why": "Hₐ: μ ≠ 50."
      },
      {
       "q": "The significance level α is usually set…",
       "o": [
        "before looking at the data",
        "after the p-value",
        "equal to the p-value",
        "to 1"
       ],
       "a": 0,
       "why": "Choosing it later invites cheating."
      },
      {
       "q": "A test statistic measures…",
       "o": [
        "α",
        "how far the sample is from H₀ in standard errors",
        "the sample size",
        "the population mean"
       ],
       "a": 1,
       "why": "It is a standardized distance."
      }
     ],
     "cards": [
      [
       "Null hypothesis",
       "H₀: no effect, has the equals sign."
      ],
      [
       "Alternative",
       "Hₐ: what you suspect."
      ],
      [
       "Test statistic",
       "Distance from H₀ in standard errors."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "0oc49DyA3hU",
       "t": "Hypothesis Testing and The Null Hypothesis, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.6_1",
     "img": "media/lesson-sta2023-6-1.jpg",
     "imgAlt": "a brass gavel and a leather book on a walnut desk, a lamp behind"
    },
    {
     "id": "6-2",
     "t": "Type I and Type II errors",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A test can be wrong in two ways. A false alarm: you say the new model is better and it is not. A miss: you say \"not shown\" and it really was better. Knowing which cost is bigger sets how strict you should be.",
     "learn": [
      {
       "h": "The two errors",
       "p": [
        "<b>Type I error</b>: reject H₀ when H₀ is actually true (a false alarm). Its probability is α. <b>Type II error</b>: fail to reject H₀ when H₀ is actually false (a miss). Its probability is β."
       ]
      },
      {
       "h": "Power",
       "p": [
        "<b>Power = 1 − β</b>: the chance a test catches a real effect. More data and bigger real effects raise power."
       ]
      },
      {
       "h": "The trade-off",
       "p": [
        "Lowering α makes false alarms rarer but misses more likely, unless you also add data. Choose α by asking which mistake is more expensive."
       ]
      }
     ],
     "worked": {
      "setup": "A fraud team tests \"this new rule catches more fraud\". Describe each error.",
      "steps": [
       {
        "do": "Type I: you roll out a rule that does nothing special.",
        "why": "H₀ (no improvement) was true but you rejected it."
       },
       {
        "do": "Type II: you shelve a rule that really helps.",
        "why": "H₀ was false but you did not reject it."
       }
      ],
      "result": "The costs differ: wasted engineering time versus missed fraud. That should guide α."
     },
     "turn": {
      "q": "You reject H₀, but H₀ was actually true. Which type of error is that? Type 1 or 2.",
      "a": [
       "1",
       "i",
       "typei",
       "type1",
       "one",
       "typeone"
      ],
      "hint": "Think false alarm.",
      "sol": "Rejecting a true null is a Type I error."
     },
     "field": {
      "client": "Choosing how strict to be",
      "ask": "In medicine or safety, a miss is costly; in a cheap A/B test, a false alarm is cheap. State which one you are protecting against."
     },
     "explain": "In your own words: give a client example where a Type II error is worse than a Type I error.",
     "quiz": [
      {
       "q": "A Type I error is…",
       "o": [
        "a calculation mistake",
        "a biased sample",
        "rejecting a true H₀",
        "failing to reject a false H₀"
       ],
       "a": 2,
       "why": "False alarm."
      },
      {
       "q": "The probability of a Type I error is…",
       "o": [
        "β",
        "1 − α",
        "the p-value",
        "α"
       ],
       "a": 3,
       "why": "α is the false-alarm rate you accept."
      },
      {
       "q": "Power equals…",
       "o": [
        "1 − β",
        "β",
        "α",
        "1 − α"
       ],
       "a": 0,
       "why": "The chance to catch a real effect."
      },
      {
       "q": "A larger sample, same α, makes power…",
       "o": [
        "zero",
        "higher",
        "lower",
        "unchanged"
       ],
       "a": 1,
       "why": "More data finds real effects."
      },
      {
       "q": "Failing to reject a false H₀ is a…",
       "o": [
        "correct decision",
        "p-value",
        "Type II error",
        "Type I error"
       ],
       "a": 2,
       "why": "A miss."
      }
     ],
     "cards": [
      [
       "Type I",
       "False alarm, probability α."
      ],
      [
       "Type II",
       "Miss, probability β."
      ],
      [
       "Power",
       "1 − β."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "7mE-K_w1v90",
       "t": "Type I Errors, Type II Errors, and the Power of the Test",
       "by": "jbstatistics"
      }
     },
     "refresh": "sta2023.6_2",
     "img": "media/lesson-sta2023-6-2.jpg",
     "imgAlt": "two brass keys, one fitting a lock and one not, beside an open padlock"
    },
    {
     "id": "6-3",
     "t": "p-values: read them correctly",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "A vendor says \"p = 0.03, so there is a 97% chance our model really helps\". That is wrong, and it is the most common misreading in the field. Learn the right sentence.",
     "learn": [
      {
       "h": "Definition",
       "p": [
        "The <b>p-value</b> is the probability of seeing results at least as extreme as yours <b>if H₀ were true</b>. Small p means your data would be surprising under H₀."
       ]
      },
      {
       "h": "The decision rule",
       "p": [
        "If <b>p ≤ α</b>, reject H₀ (the result is called <b>statistically significant</b>). If p > α, fail to reject."
       ]
      },
      {
       "h": "What it is not",
       "p": [
        "It is not the probability that H₀ is true. It is not the probability the result is a fluke. It says nothing about how big or important the effect is. And p = 0.049 versus 0.051 is not a meaningful difference."
       ]
      }
     ],
     "worked": {
      "setup": "p = 0.03 with α = 0.05. Decide and state it.",
      "steps": [
       {
        "do": "Compare: 0.03 ≤ 0.05.",
        "why": "The p-value is below α."
       },
       {
        "do": "Reject H₀.",
        "why": "The data would be unusual if H₀ were true."
       },
       {
        "do": "Say it: \"If there were no real change, results this extreme would show up about 3% of the time.\"",
        "why": "The correct plain sentence."
       }
      ],
      "result": "Reject H₀: statistically significant at the 5% level."
     },
     "turn": {
      "q": "p = 0.03 and α = 0.05. Do you <b>reject</b> or <b>fail to reject</b> H₀? Type reject or fail.",
      "a": [
       "reject"
      ],
      "hint": "Is p less than α?",
      "sol": "0.03 is below 0.05, so reject."
     },
     "field": {
      "client": "Pushing back on a p-value claim",
      "ask": "Ask: what was the sample size, how big is the effect, and how many things were tested?"
     },
     "explain": "In your own words: say what p = 0.03 means without saying \"97% chance\".",
     "quiz": [
      {
       "q": "The p-value is the probability of results this extreme, assuming…",
       "o": [
        "Hₐ is true",
        "the sample is biased",
        "α is zero",
        "H₀ is true"
       ],
       "a": 3,
       "why": "That is its definition."
      },
      {
       "q": "p = 0.20, α = 0.05. Decision:",
       "o": [
        "fail to reject H₀",
        "reject H₀",
        "accept H₀",
        "use a bigger sample only"
       ],
       "a": 0,
       "why": "p is above α."
      },
      {
       "q": "A small p-value shows…",
       "o": [
        "a good model",
        "data surprising under H₀",
        "H₀ is false for certain",
        "a large effect"
       ],
       "a": 1,
       "why": "Surprise, not certainty or size."
      },
      {
       "q": "Which is a wrong reading of p = 0.03?",
       "o": [
        "\"Reject at α = 0.05\"",
        "\"Evidence against H₀\"",
        "\"97% chance the effect is real\"",
        "\"Results this extreme are rare if H₀ is true\""
       ],
       "a": 2,
       "why": "The p-value is not the probability H₀ is false."
      },
      {
       "q": "Testing 20 things at α = 0.05, you expect about how many false positives if nothing is real?",
       "o": [
        "0",
        "5",
        "20",
        "1"
       ],
       "a": 3,
       "why": "20 × 0.05."
      }
     ],
     "cards": [
      [
       "p-value",
       "Chance of results this extreme if H₀ is true."
      ],
      [
       "Significant",
       "p ≤ α."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "vemZtEM63GY",
       "t": "p-values: What they are and how to interpret them",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.6_3",
     "img": "media/lesson-sta2023-6-3.jpg",
     "imgAlt": "a tall stack of leather books with a single book far over to one side, warm side light"
    },
    {
     "id": "6-4",
     "t": "Tests of means",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "why": "The old model averaged 70 on your test. The new one averaged 74 over 100 cases. Is 74 really different from 70, or could luck do that? This is the one-sample test of a mean.",
     "learn": [
      {
       "h": "The test statistic",
       "p": [
        "<b>t = (x̄ − μ₀) ÷ (s ÷ √n)</b>, where μ₀ is the value in H₀. Notice it is the distance from H₀ measured in standard errors. With σ known you use z; otherwise use t with df = n − 1."
       ]
      },
      {
       "h": "From t to p",
       "p": [
        "Look up or compute the tail area. For a two-sided test, double the one tail. The tools may be a table, a TI-84 or software, so ask your class."
       ]
      },
      {
       "h": "Compare two means",
       "p": [
        "For two independent groups the statistic is (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂), the same standard error as the interval last unit."
       ]
      }
     ],
     "worked": {
      "setup": "H₀: μ = 50, x̄ = 52, s = 8, n = 64. Find t and read the result (two-sided, α = 0.05).",
      "steps": [
       {
        "do": "SE = 8 ÷ √64 = 8 ÷ 8 = 1.",
        "why": "Standard error."
       },
       {
        "do": "t = (52 − 50) ÷ 1 = 2.0, df = 63.",
        "why": "Two SEs above 50."
       },
       {
        "do": "Two-sided p ≈ 0.050.",
        "why": "From a t table or software. It sits right on the line."
       }
      ],
      "result": "t = 2.0, p ≈ 0.05: borderline. Report the number honestly, not just \"significant\"."
     },
     "turn": {
      "q": "H₀: μ = 100, x̄ = 106, s = 20, n = 100. What is the <b>t</b> statistic? Type a number.",
      "a": [
       "3",
       "3.0"
      ],
      "hint": "SE = 20 ÷ 10 = 2. Then (106 − 100) ÷ SE.",
      "sol": "SE = 2, so t = 6 ÷ 2 = 3."
     },
     "field": {
      "client": "Checking whether a new version changed the average",
      "ask": "The same arithmetic decides whether an average latency really moved."
     },
     "explain": "In your own words: what does a t of 3 tell you in plain English?",
     "quiz": [
      {
       "q": "The one-sample t statistic is…",
       "o": [
        "(x̄ − μ₀) ÷ (s/√n)",
        "(x̄ − μ₀) × (s/√n)",
        "x̄ ÷ s",
        "s ÷ √n"
       ],
       "a": 0,
       "why": "Distance from H₀ in SEs."
      },
      {
       "q": "Degrees of freedom for a one-sample t with n = 25:",
       "o": [
        "5",
        "24",
        "25",
        "26"
       ],
       "a": 1,
       "why": "n − 1."
      },
      {
       "q": "x̄ = 54, μ₀ = 50, SE = 2. t is…",
       "o": [
        "0.5",
        "8",
        "2",
        "4"
       ],
       "a": 2,
       "why": "4 ÷ 2."
      },
      {
       "q": "A two-sided p-value is…",
       "o": [
        "half the one-tail area",
        "the same as one tail",
        "1 − one tail",
        "twice the one-tail area"
       ],
       "a": 3,
       "why": "Both tails count."
      },
      {
       "q": "t = 0.4 suggests the sample is…",
       "o": [
        "very close to H₀",
        "far from H₀",
        "biased",
        "invalid"
       ],
       "a": 0,
       "why": "Less than one SE away."
      }
     ],
     "cards": [
      [
       "t statistic",
       "(x̄ − μ₀) ÷ SE."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 7: Inference for Numerical Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.6_4",
     "img": "media/lesson-sta2023-6-4.jpg",
     "imgAlt": "a brass scale weighing a small walnut block against a reference brass weight, ruler beside"
    },
    {
     "id": "6-5",
     "t": "Tests of proportions and A/B tests",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Testing",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 40,
     "why": "A client changes a checkout button. Version A converts 200 of 2,000 visitors (10%). Version B converts 250 of 2,000 (12.5%). Is B really better? This test, in thousands of products, is the A/B test. (A/B tests are not on MDC's competency sheet; this lesson is Bachelor's and FDE depth.)",
     "learn": [
      {
       "h": "One proportion",
       "p": [
        "<b>z = (p̂ − p₀) ÷ √(p₀(1 − p₀) ÷ n)</b>. In a test, use p₀ from H₀ for the standard error."
       ]
      },
      {
       "h": "Two proportions (A/B)",
       "p": [
        "H₀: p₁ = p₂. Pool the groups: <b>p̂ = (x₁ + x₂) ÷ (n₁ + n₂)</b>. Then <b>z = (p̂₁ − p̂₂) ÷ √(p̂(1 − p̂)(1/n₁ + 1/n₂))</b>."
       ]
      },
      {
       "h": "A/B pitfalls",
       "p": [
        "<b>Peeking:</b> checking daily and stopping when p dips below 0.05 inflates false alarms. Decide the sample size first. <b>Multiple tests:</b> 20 variants at α = 0.05 will crown a fake winner. <b>Significant is not big:</b> report the effect size with an interval. <b>Not random:</b> assign visitors randomly."
       ]
      }
     ],
     "worked": {
      "setup": "A: 200/2,000 convert. B: 250/2,000. Test H₀: p_A = p_B (two-sided).",
      "steps": [
       {
        "do": "p̂_A = 0.10, p̂_B = 0.125, pooled p̂ = 450 ÷ 4,000 = 0.1125.",
        "why": "Pool under H₀."
       },
       {
        "do": "SE = √(0.1125 × 0.8875 × (1/2000 + 1/2000)) ≈ 0.00999.",
        "why": "Standard error."
       },
       {
        "do": "z = (0.125 − 0.10) ÷ 0.00999 ≈ 2.50. Two-sided p ≈ 0.012.",
        "why": "From the normal curve."
       }
      ],
      "result": "p ≈ 0.012: unlikely if both buttons were equal. B looks better, by about 2.5 points; give an interval on that."
     },
     "turn": {
      "q": "One-proportion test: p₀ = 0.5, p̂ = 0.55, n = 100. What is z? Type a number.",
      "a": [
       "1",
       "1.0"
      ],
      "hint": "SE = √(0.5 × 0.5 ÷ 100) = 0.05.",
      "sol": "z = 0.05 ÷ 0.05 = 1."
     },
     "field": {
      "client": "Running an A/B test for a client",
      "ask": "Pre-register the sample size, split randomly, test once, and report the effect with its interval."
     },
     "explain": "In your own words: why is \"stop when p < 0.05\" a bad plan?",
     "quiz": [
      {
       "q": "The null in an A/B test is usually…",
       "o": [
        "p̂ = 0",
        "p₁ = p₂",
        "p₁ > p₂",
        "p₁ < p₂"
       ],
       "a": 1,
       "why": "No difference between versions."
      },
      {
       "q": "The pooled proportion combines…",
       "o": [
        "only group B",
        "the p-values",
        "both groups' successes and sizes",
        "only group A"
       ],
       "a": 2,
       "why": "Under H₀ both share one p."
      },
      {
       "q": "Peeking until p < 0.05 and stopping…",
       "o": [
        "is the best practice",
        "raises power with no cost",
        "gives exact p-values",
        "inflates false alarms"
       ],
       "a": 3,
       "why": "Repeated looks add chances to be fooled."
      },
      {
       "q": "Test 20 variants at α = 0.05. If none really work, expect about…",
       "o": [
        "1 false winner",
        "0",
        "10",
        "20"
       ],
       "a": 0,
       "why": "20 × 0.05."
      },
      {
       "q": "A statistically significant lift of 0.01 points…",
       "o": [
        "proves causation",
        "may not matter in practice",
        "is always valuable",
        "is impossible"
       ],
       "a": 1,
       "why": "Significant is not important."
      }
     ],
     "cards": [
      [
       "Pooled proportion",
       "Combined successes ÷ combined n under H₀."
      ],
      [
       "Peeking",
       "Checking results repeatedly and stopping early."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 6: Inference for Categorical Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "76VruarGn2Q",
       "t": "Hypothesis Testing: Solving Problems With Proportions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "sta2023.6_5",
     "img": "media/lesson-sta2023-6-5.jpg",
     "imgAlt": "two identical wooden boxes with brass hinges side by side, each with a different color ribbon, on a leather blotter"
    }
   ]
  },
  {
   "id": "rel",
   "title": "Relationships (Bachelor's+)",
   "lanes": [
    "A"
   ],
   "sum": "Scatter plots, correlation and a first look at regression.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Scatter plots, correlation and a first look at regression."
     ]
    }
   ],
   "terms": [
    [
     "Correlation r",
     "−1 to 1, strength of a straight-line link."
    ],
    [
     "Least squares",
     "Line that minimizes squared residuals."
    ],
    [
     "Residual",
     "Actual minus predicted."
    ],
    [
     "R²",
     "Fraction of variation explained."
    ]
   ],
   "fde": "Clients love a trend line. You are the one who says \"correlation is not cause\" and shows how wide the error is.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 8: Introduction to Linear Regression (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "r = 1 means…",
     "o": [
      "a perfect negative line",
      "a causal link",
      "a perfect positive line",
      "no relationship"
     ],
     "a": 2,
     "why": "All points on an upward line."
    },
    {
     "q": "A residual is…",
     "o": [
      "predicted − actual squared",
      "the slope",
      "the intercept",
      "actual − predicted"
     ],
     "a": 3,
     "why": "y minus ŷ."
    }
   ],
   "teach": "Explain why a strong correlation does not prove cause, in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Scatter plots and correlation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Relationships",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "Does a model's confidence relate to how often it is right? Do hours of practice relate to scores? A scatter plot draws it, and the correlation coefficient puts one number on it.",
     "learn": [
      {
       "h": "Scatter plots",
       "p": [
        "Plot each case as a point: one variable on the x axis, one on the y axis. Look for direction (up or down), form (straight or curved), strength (tight or loose), and outliers."
       ]
      },
      {
       "h": "Correlation r",
       "p": [
        "<b>r</b> runs from −1 to +1. Positive means both rise together, negative means one rises as the other falls, near 0 means no straight-line pattern. The closer to ±1, the tighter the line. It only measures <b>straight-line</b> relationships, and one outlier can swing it."
       ]
      },
      {
       "h": "Correlation is not causation",
       "p": [
        "Two variables can move together because of a third (ice cream sales and swimming accidents both rise in summer). Only a well-designed experiment supports a cause claim."
       ]
      }
     ],
     "worked": {
      "setup": "x = 1, 2, 3, 4, 5 and y = 2, 4, 5, 4, 5. Describe the relationship (software gives r ≈ 0.77).",
      "steps": [
       {
        "do": "Points drift up and to the right.",
        "why": "Positive direction."
       },
       {
        "do": "r ≈ 0.77.",
        "why": "Fairly strong, not perfect."
       },
       {
        "do": "It could be a straight line plus noise.",
        "why": "The form looks linear."
       }
      ],
      "result": "A fairly strong positive straight-line relationship."
     },
     "turn": {
      "q": "r = −0.9. Is the relationship <b>positive</b> or <b>negative</b>, and strong or weak? Type positive or negative.",
      "a": [
       "negative"
      ],
      "hint": "Look at the sign.",
      "sol": "The sign is negative, and 0.9 is strong."
     },
     "field": {
      "client": "Checking whether two client metrics move together",
      "ask": "Always plot before computing r."
     },
     "explain": "In your own words: name two things that are correlated but where neither causes the other.",
     "quiz": [
      {
       "q": "r = 1 means…",
       "o": [
        "a perfect negative line",
        "a causal link",
        "a perfect positive line",
        "no relationship"
       ],
       "a": 2,
       "why": "All points on an upward line."
      },
      {
       "q": "r = 0 means…",
       "o": [
        "no relationship of any kind",
        "causation",
        "a perfect line",
        "no straight-line relationship"
       ],
       "a": 3,
       "why": "A curve can still exist."
      },
      {
       "q": "Which r is the strongest?",
       "o": [
        "−0.95",
        "0.5",
        "−0.2",
        "0.8"
       ],
       "a": 0,
       "why": "Distance from 0 is what matters."
      },
      {
       "q": "Correlation between two variables shows…",
       "o": [
        "the slope",
        "they move together",
        "one causes the other",
        "they are independent"
       ],
       "a": 1,
       "why": "Not causation."
      },
      {
       "q": "A single extreme outlier can…",
       "o": [
        "make r exactly 1",
        "only affect the mean",
        "change r a lot",
        "never change r"
       ],
       "a": 2,
       "why": "r is sensitive to outliers."
      }
     ],
     "cards": [
      [
       "Correlation r",
       "−1 to 1, strength of a straight-line link."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 8: Introduction to Linear Regression (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "xZ_z8KWkhXE",
       "t": "Pearson's Correlation, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.7_1",
     "img": "media/lesson-sta2023-7-1.jpg",
     "imgAlt": "a leather corkboard-like surface with brass pins forming a loose diagonal band, strings not connected"
    },
    {
     "id": "7-2",
     "t": "Linear regression: a first look",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Relationships",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 40,
     "why": "Fitting a line to data is the simplest machine learning model. Everything bigger, from forecasts to neural networks, builds on the idea of choosing parameters that shrink the prediction errors. This lesson goes past the MDC outline (Bachelor's+).",
     "learn": [
      {
       "h": "The line",
       "p": [
        "The <b>least-squares line</b> is ŷ = b₀ + b₁x. It is the line that makes the sum of squared vertical errors as small as possible. <b>Slope</b> b₁ = r × (s_y ÷ s_x). <b>Intercept</b> b₀ = ȳ − b₁ x̄. The line always passes through (x̄, ȳ)."
       ]
      },
      {
       "h": "Residuals",
       "p": [
        "A <b>residual</b> is actual y − predicted ŷ. Plot residuals: if they show a pattern, a straight line is the wrong model."
       ]
      },
      {
       "h": "Cautions",
       "p": [
        "<b>Extrapolation</b> (predicting far outside your data) is risky. R² is the fraction of variation in y the line explains (for one predictor, it is r²). A line says nothing about cause."
       ]
      }
     ],
     "worked": {
      "setup": "x = 1..5, y = 2, 4, 5, 4, 5. Fit the line, then predict at x = 4.",
      "steps": [
       {
        "do": "x̄ = 3, ȳ = 4.",
        "why": "Means."
       },
       {
        "do": "Slope = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)² = 6 ÷ 10 = 0.6.",
        "why": "Standard least squares."
       },
       {
        "do": "Intercept = 4 − 0.6 × 3 = 2.2.",
        "why": "So ŷ = 2.2 + 0.6x."
       },
       {
        "do": "Prediction at x = 4: 2.2 + 2.4 = 4.6. Actual 4, residual −0.6.",
        "why": "Actual minus predicted."
       }
      ],
      "result": "ŷ = 2.2 + 0.6x, and the residual at x = 4 is −0.6."
     },
     "turn": {
      "q": "Using ŷ = 2.2 + 0.6x, what is the prediction at x = 6? Type a number.",
      "a": [
       "5.8",
       "5.80"
      ],
      "hint": "Plug 6 in for x.",
      "sol": "2.2 + 0.6 × 6 = 2.2 + 3.6 = 5.8. Note x = 6 is outside the data (1 to 5), a small extrapolation."
     },
     "field": {
      "client": "Forecasting and calibration",
      "ask": "Regression is the first model you try, and the baseline every fancier model must beat."
     },
     "explain": "In your own words: what does a residual tell you, and what would a curved pattern in the residuals mean?",
     "quiz": [
      {
       "q": "A residual is…",
       "o": [
        "predicted − actual squared",
        "the slope",
        "the intercept",
        "actual − predicted"
       ],
       "a": 3,
       "why": "y minus ŷ."
      },
      {
       "q": "The least-squares line minimizes…",
       "o": [
        "the sum of squared residuals",
        "the sum of residuals",
        "the range",
        "the largest residual"
       ],
       "a": 0,
       "why": "Squares, not plain sums."
      },
      {
       "q": "The line passes through…",
       "o": [
        "(median x, median y)",
        "(x̄, ȳ)",
        "(0, 0)",
        "the first point"
       ],
       "a": 1,
       "why": "A property of least squares."
      },
      {
       "q": "Predicting far outside your data is…",
       "o": [
        "a residual",
        "an average",
        "extrapolation, and risky",
        "interpolation, and safe"
       ],
       "a": 2,
       "why": "The pattern may not hold there."
      },
      {
       "q": "For one predictor, R² equals…",
       "o": [
        "r",
        "1 − r",
        "2r",
        "r²"
       ],
       "a": 3,
       "why": "The square of the correlation."
      }
     ],
     "cards": [
      [
       "Least squares",
       "Line that minimizes squared residuals."
      ],
      [
       "Residual",
       "Actual minus predicted."
      ],
      [
       "R²",
       "Fraction of variation explained."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 8: Introduction to Linear Regression (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9).",
      "yt": {
       "id": "7ArmBVF2dCs",
       "t": "Linear Regression, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "sta2023.7_2",
     "img": "media/lesson-sta2023-7-2.jpg",
     "imgAlt": "a single taut brass wire stretched through a loose cloud of brass pins on walnut"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: Is the Pass Rate Real?",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Plan the eval size, then upgrade the M2 eval with confidence intervals.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Plan the eval size, then upgrade the M2 eval with confidence intervals."
     ]
    }
   ],
   "terms": [
    [
     "Margin vs n",
     "Worst case about 0.98 ÷ √n."
    ],
    [
     "Wilson interval",
     "Better interval for small n or extreme p̂."
    ],
    [
     "Ship check",
     "Compare the interval's lower end to the bar."
    ]
   ],
   "fde": "Upgrading your M2 eval with honest intervals is portfolio proof you can answer \"did it work?\" with evidence.",
   "res": [
    {
     "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
     "u": "https://www.openintro.org/book/os/",
     "s": "OpenIntro Statistics",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Worst-case 95% margin of error for n = 100 is about…",
     "o": [
      "±5 points",
      "±31 points",
      "±1 point",
      "±10 points"
     ],
     "a": 3,
     "why": "0.98 ÷ 10."
    },
    {
     "q": "The lower end of the interval should be compared to the ship bar because…",
     "o": [
      "it is the most you can safely claim",
      "it is the biggest number",
      "it is easy to compute",
      "the bar is always lower"
     ],
     "a": 0,
     "why": "It is the conservative claim."
    }
   ],
   "teach": "Walk a client through your pass rate and its interval in 5 sentences, including what it cannot prove.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Plan: how many cases before a pass rate means something",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Evals and measurement",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 40,
     "why": "Your M2 eval has 10 cases. It passes 8. \"80% pass rate!\" But with only 10 cases, the 95% interval runs from about 55% to 100% by the quick formula. The number is too soft to ship on. This lesson turns that gut feeling into a table you can show a client.",
     "learn": [
      {
       "h": "Pass rate is a proportion",
       "p": [
        "Each case passes or fails, so the pass rate is p̂ = passes ÷ n, and unit 5's interval applies: p̂ ± 1.96 × √(p̂(1−p̂) ÷ n)."
       ]
      },
      {
       "h": "The worst-case margin of error",
       "p": [
        "With p̂ = 0.5 the margin is 1.96 × 0.5 ÷ √n ≈ <b>0.98 ÷ √n</b>. That gives: n = 10 → ±31 points. n = 30 → ±18. n = 100 → ±10. n = 385 → ±5. n = 1,068 → ±3.",
        "Quadruple the cases to halve the margin."
       ]
      },
      {
       "h": "Small-sample warning",
       "p": [
        "The simple formula misbehaves near 0% or 100% and with small n. A better choice is the <b>Wilson interval</b> (Bachelor's+). For 8 of 10 it gives about 49% to 94%, and for 80 of 100 about 71% to 87%. Use software for it; report that you did."
       ]
      },
      {
       "h": "Setting a ship bar",
       "p": [
        "A bar like \"90% or better\" should be checked against the <b>lower end</b> of the interval, not the point estimate. If the lower end is below the bar, you cannot claim it."
       ]
      }
     ],
     "worked": {
      "setup": "M2-style eval: 8 of 10 pass. How many cases would give a margin of about ±5 points at 95%?",
      "steps": [
       {
        "do": "Worst case margin: 0.98 ÷ √n.",
        "why": "Using p̂ = 0.5."
       },
       {
        "do": "Solve 0.98 ÷ √n = 0.05, so √n = 19.6.",
        "why": "Rearrange."
       },
       {
        "do": "n = 19.6² ≈ 384, so 385 cases.",
        "why": "Round up: n = 1.96² × 0.25 ÷ 0.05²."
       }
      ],
      "result": "About 385 cases. With 10 cases, the pass rate cannot support a precise claim."
     },
     "turn": {
      "q": "How many cases for a worst-case 95% margin of <b>±10 points</b> (E = 0.10)? Use n = 1.96² × 0.25 ÷ E², round up. Type a number.",
      "a": [
       "97"
      ],
      "hint": "1.96² × 0.25 = 0.9604. Divide by 0.01.",
      "sol": "0.9604 ÷ 0.01 = 96.04, round up to 97."
     },
     "field": {
      "client": "Telling a client how much an eval proves",
      "ask": "\"Passes 8 of 10\" is a demo. \"Passes 90% on 400 cases, interval 87 to 93\" is evidence."
     },
     "explain": "In your own words: explain to a client why a 10-case eval cannot prove a 90% ship bar.",
     "quiz": [
      {
       "q": "Worst-case 95% margin of error for n = 100 is about…",
       "o": [
        "±5 points",
        "±31 points",
        "±1 point",
        "±10 points"
       ],
       "a": 3,
       "why": "0.98 ÷ 10."
      },
      {
       "q": "To halve the margin of error you need…",
       "o": [
        "4 times the cases",
        "2 times the cases",
        "10 times the cases",
        "the same cases"
       ],
       "a": 0,
       "why": "Margin ∝ 1/√n."
      },
      {
       "q": "Ship bar 90%. Interval 82% to 96%. Can you claim you meet it?",
       "o": [
        "Only with 10 cases",
        "No: the lower end is below 90%",
        "Yes: the point estimate is above",
        "Yes: 96 is above 90"
       ],
       "a": 1,
       "why": "Check the lower end."
      },
      {
       "q": "For a given n, the margin of error is largest when p̂ is…",
       "o": [
        "0.1",
        "1",
        "0.5",
        "0.9"
       ],
       "a": 2,
       "why": "p̂(1−p̂) peaks at 0.5."
      },
      {
       "q": "The simple interval is least reliable when…",
       "o": [
        "n is large",
        "p̂ is 0.5",
        "there are many cases",
        "n is small or p̂ is near 0 or 1"
       ],
       "a": 3,
       "why": "That is where the Wilson interval helps."
      }
     ],
     "cards": [
      [
       "Margin vs n",
       "Worst case about 0.98 ÷ √n."
      ],
      [
       "Wilson interval",
       "Better interval for small n or extreme p̂."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 5: Foundations for Inference (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.8_1",
     "img": "media/lesson-sta2023-8-1.jpg",
     "imgAlt": "a leather notebook open to graph paper with no readable marks, a stack of small paper slips beside it, a brass pencil"
    },
    {
     "id": "8-2",
     "t": "Upgrade M2 with confidence intervals",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Evals and measurement",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 45,
     "why": "You now add error bars to the M2 eval so every pass rate it prints carries its own honesty check. This is the capstone: a small, real piece of Applied AI work you can show a hiring manager.",
     "learn": [
      {
       "h": "What to add",
       "p": [
        "Three small pieces of code in the M2 eval: (1) a function that takes passes and total and returns the pass rate with a 95% interval, (2) a ship check that compares the <b>lower</b> end to the bar, (3) a compare function for two prompt versions (two-proportion z-test or an interval on the difference)."
       ]
      },
      {
       "h": "Report format",
       "p": [
        "Print one line like: pass rate 84.0% (95% CI 79.6% to 87.7%), n = 250, bar 90%: NOT MET. Then list failures grouped by cause."
       ]
      },
      {
       "h": "Prove it",
       "p": [
        "Add offline tests with known answers: 120 of 400 gives about (0.255, 0.345). Use pytest in the same style as the existing M2 tests."
       ]
      }
     ],
     "worked": {
      "setup": "Plan the function before writing it.",
      "steps": [
       {
        "do": "Inputs: passes (int), n (int), z = 1.96.",
        "why": "Keep z a parameter."
       },
       {
        "do": "Compute p̂ = passes ÷ n and SE = √(p̂(1−p̂) ÷ n).",
        "why": "Unit 5 formula."
       },
       {
        "do": "Return (p̂, p̂ − z·SE, p̂ + z·SE), clipped to 0 and 1.",
        "why": "A rate cannot leave 0 to 1."
       }
      ],
      "result": "You can now write it yourself and test it against 120 of 400."
     },
     "turn": {
      "q": "An eval passes 15 of 20 cases. What is the <b>pass rate</b> as a decimal? Type a number.",
      "a": [
       "0.75",
       ".75",
       "75%"
      ],
      "hint": "Passes divided by total.",
      "sol": "15 ÷ 20 = 0.75."
     },
     "field": {
      "client": "Delivering a measured eval to a client",
      "ask": "A deliverable that says \"here is the pass rate, the interval, and how many more cases we need\" is the kind of work FDEs get hired for."
     },
     "explain": "In your own words: write the two sentences you would put at the top of a client eval report.",
     "quiz": [
      {
       "q": "The lower end of the interval should be compared to the ship bar because…",
       "o": [
        "it is the most you can safely claim",
        "it is the biggest number",
        "it is easy to compute",
        "the bar is always lower"
       ],
       "a": 0,
       "why": "It is the conservative claim."
      },
      {
       "q": "A pass rate with n = 20 and p̂ = 0.75 has SE about…",
       "o": [
        "0.5",
        "0.097",
        "0.75",
        "0.05"
       ],
       "a": 1,
       "why": "√(0.75 × 0.25 ÷ 20) ≈ 0.0968."
      },
      {
       "q": "Clipping the interval to 0 and 1 is needed because…",
       "o": [
        "z is too big",
        "n is small",
        "a rate cannot be below 0 or above 1",
        "the formula breaks"
       ],
       "a": 2,
       "why": "The simple formula can overshoot."
      },
      {
       "q": "Comparing two prompt versions needs…",
       "o": [
        "just the higher pass rate",
        "the mean of the two",
        "no tests",
        "a test or interval for a difference of proportions"
       ],
       "a": 3,
       "why": "Differences can be noise."
      },
      {
       "q": "A good offline test for the CI function uses…",
       "o": [
        "a case with a known answer",
        "a call to the live API",
        "random numbers only",
        "no assertions"
       ],
       "a": 0,
       "why": "Known inputs give known outputs."
      }
     ],
     "cards": [
      [
       "Ship check",
       "Compare the interval's lower end to the bar."
      ]
     ],
     "best": {
      "t": "OpenIntro Statistics · Chapter 6: Inference for Categorical Data (free book)",
      "u": "https://www.openintro.org/book/os/",
      "by": "OpenIntro Statistics",
      "tag": "Free",
      "s": "Official book page. Open the chapter named in the title from the free PDF (the page lists chapters 1 to 9)."
     },
     "refresh": "sta2023.8_2",
     "img": "media/lesson-sta2023-8-2.jpg",
     "imgAlt": "a brass magnifier resting on top of an open leather folder, a small brass lock and a pen beside"
    }
   ]
  }
 ],
 "mission": {
  "title": "Is the Pass Rate Real?",
  "why": "Turn stats into a decision tool: put honest error bars on your M2 eval.",
  "steps": [
   "For your M2 eval, write pass_rate_ci(passes, n) that returns the pass rate and a 95% interval.",
   "Print a ship check that compares the interval's lower end to the 90% bar.",
   "Make a table: how many cases for a margin of 10, 5 and 3 points.",
   "Compare two prompt versions with a two-proportion test or an interval on the difference.",
   "Add pytest tests with known answers, then write 2 plain sentences for a client."
  ],
  "deliver": "An upgraded M2 eval on GitHub with tests, the sample-size table and a client summary.",
  "stretch": "Add the Wilson interval and show where it differs from the simple one."
 },
 "learner": "Juelz",
 "crumb": "Stats"
};
