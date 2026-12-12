/* STA 2023 · Statistical Methods · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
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
 "lede": "The statistics every AI decision rests on. <b>42 lessons in 7 units</b>, plain English first, with type-in answers and real data.",
 "why": [
  {
   "b": "For class",
   "s": "Descriptive stats, probability, distributions, CLT, confidence intervals, hypothesis tests, regression."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering + Liaison: proving a model or A/B test actually worked."
  },
  {
   "b": "For trading",
   "s": "Is your edge real or a lucky streak? This class answers that."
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
   "id": "desc",
   "title": "Describing Data",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Tables, charts, center (mean/median/mode), spread (range, variance, SD).",
   "learn": [
    {
     "h": "Center",
     "list": [
      "<b>Mean</b>: the average. Pulled by outliers.",
      "<b>Median</b>: the middle value. Resists outliers.",
      "<b>Mode</b>: the most common value."
     ],
     "ex": "P&L days: 50, 60, 40, 55, 2000. Mean 441, median 55. Which tells the truth about a typical day?"
    },
    {
     "h": "Spread",
     "p": [
      "<b>Standard deviation (SD)</b>: the typical distance from the mean. Small SD = consistent; big SD = all over the place.",
      "Variance = SD²."
     ]
    }
   ],
   "terms": [
    [
     "Mean",
     "The average."
    ],
    [
     "Median",
     "The middle value."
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
     "Histogram",
     "Bar chart of how often values occur."
    ]
   ],
   "fde": "Report the median when data has outliers (incomes, house prices, P&L). Clients get misled by averages all the time.",
   "res": [
    {
     "t": "Khan · Summarizing quantitative data",
     "u": "https://www.khanacademy.org/math/statistics-probability",
     "s": "Center and spread practice.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "With a huge outlier, which best shows a \"typical\" value?",
     "o": [
      "Median",
      "Mean",
      "Range",
      "Max"
     ],
     "a": 0,
     "why": "The median resists outliers."
    },
    {
     "q": "A small standard deviation means data is…",
     "o": [
      "Clustered near the mean",
      "Very spread out",
      "Always wrong",
      "Missing"
     ],
     "a": 0,
     "why": "Small SD = consistent."
    },
    {
     "q": "Variance equals…",
     "o": [
      "SD squared",
      "The mean",
      "The median",
      "SD times 2"
     ],
     "a": 0,
     "why": "Variance = SD²."
    }
   ],
   "teach": "Explain mean vs. median and SD using a week of your trading P&L.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Types of data and studies",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Sampling methods and bias",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Frequency tables and histograms",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Mean, median and mode",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Spread: range, variance, standard deviation",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Percentiles and box plots",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "z",
   "title": "Z-Scores & the Normal Curve",
   "lanes": [
    "A"
   ],
   "sum": "Z-scores, the empirical rule, Chebyshev, the normal distribution.",
   "learn": [
    {
     "h": "Z-scores",
     "p": [
      "z = (value − mean) / SD: how many SDs from the mean. z = 2 means 2 SDs above average, which is unusual."
     ]
    },
    {
     "h": "The 68-95-99.7 rule",
     "p": [
      "For bell-shaped (normal) data: ~68% within 1 SD, ~95% within 2, ~99.7% within 3.",
      "<b>Chebyshev's rule</b> works for any shape: at least 75% within 2 SDs."
     ]
    }
   ],
   "terms": [
    [
     "Z-score",
     "How many SDs a value is from the mean."
    ],
    [
     "Normal distribution",
     "The symmetric bell curve."
    ],
    [
     "Empirical rule",
     "68-95-99.7 within 1, 2, 3 SDs."
    ],
    [
     "Chebyshev's rule",
     "A spread guarantee for any distribution."
    ]
   ],
   "fde": "Z-scores are a quick anomaly detector: flag any day, transaction or reading with |z| > 3 for a human to check.",
   "res": [
    {
     "t": "Seeing Theory · Probability distributions",
     "u": "https://seeing-theory.brown.edu/",
     "s": "Play with the normal curve.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Mean 100, SD 10. The z-score of 120 is…",
     "o": [
      "2",
      "20",
      "1.2",
      "0.5"
     ],
     "a": 0,
     "why": "(120−100)/10 = 2."
    },
    {
     "q": "About what % of normal data is within 2 SDs?",
     "o": [
      "95%",
      "68%",
      "50%",
      "99.7%"
     ],
     "a": 0,
     "why": "Empirical rule."
    },
    {
     "q": "Flagging values with |z| > 3 is a simple form of…",
     "o": [
      "Anomaly detection",
      "Tokenization",
      "Clustering",
      "Encryption"
     ],
     "a": 0,
     "why": "Very rare values get flagged."
    }
   ],
   "teach": "Explain how you'd use z-scores to flag unusual transactions for a client.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Z-scores",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "The normal curve",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Finding areas under the normal curve",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "The empirical rule (68-95-99.7)",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Spotting outliers with z-scores",
     "skill": "Quality control",
     "soon": true
    }
   ]
  },
  {
   "id": "prob",
   "title": "Probability & Counting",
   "lanes": [
    "A"
   ],
   "sum": "Counting, combinations, permutations, sample spaces, compound and conditional probability.",
   "learn": [
    {
     "h": "Probability basics",
     "p": [
      "P(event) = favorable outcomes / total outcomes, between 0 and 1.",
      "<b>And</b> (independent): multiply. <b>Or</b> (no overlap): add.",
      "<b>Conditional</b> P(A|B): probability of A given B already happened."
     ]
    },
    {
     "h": "Counting",
     "list": [
      "<b>Permutations</b>: order matters (podium finishes).",
      "<b>Combinations</b>: order doesn't (a poker hand)."
     ],
     "ex": "Win rate 60%: P(two wins in a row) = 0.6 × 0.6 = 0.36, if trades are independent."
    }
   ],
   "terms": [
    [
     "Sample space",
     "All possible outcomes."
    ],
    [
     "Independent events",
     "One doesn't affect the other."
    ],
    [
     "Conditional probability",
     "Probability given something else happened."
    ],
    [
     "Permutation",
     "An arrangement where order matters."
    ],
    [
     "Combination",
     "A selection where order doesn't matter."
    ]
   ],
   "fde": "Model outputs are probabilities. Explaining \"70% likely\" correctly (and that 30% still happens a lot) is a client skill.",
   "res": [
    {
     "t": "Khan · Probability",
     "u": "https://www.khanacademy.org/math/statistics-probability",
     "s": "Basic, compound and conditional probability.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Win rate 60%, independent trades. P(win, win)?",
     "o": [
      "0.36",
      "1.2",
      "0.6",
      "0.06"
     ],
     "a": 0,
     "why": "0.6 × 0.6."
    },
    {
     "q": "Choosing 3 toppings where order doesn't matter uses…",
     "o": [
      "Combinations",
      "Permutations",
      "Z-scores",
      "Regression"
     ],
     "a": 0,
     "why": "Order doesn't matter."
    },
    {
     "q": "P(A|B) means…",
     "o": [
      "Probability of A given B happened",
      "A times B",
      "A or B",
      "A minus B"
     ],
     "a": 0,
     "why": "Conditional probability."
    }
   ],
   "teach": "Explain what a 60% win rate means for streaks of losses, using probability.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Probability basics",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Addition and multiplication rules",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Conditional probability",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Bayes' theorem",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Counting: permutations and combinations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Probability in trading and risk",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "dist",
   "title": "Random Variables & the CLT",
   "lanes": [
    "A"
   ],
   "sum": "Discrete vs. continuous, binomial and normal distributions, the central limit theorem.",
   "learn": [
    {
     "h": "Two kinds of random variables",
     "list": [
      "<b>Discrete</b>: countable (number of wins in 10 trades). Binomial fits yes/no trials.",
      "<b>Continuous</b>: any value in a range (time, price). Normal is the classic."
     ]
    },
    {
     "h": "Central limit theorem (CLT)",
     "p": [
      "Averages of big enough samples are roughly normal, even when the original data isn't. That's why so many statistical tests work."
     ]
    }
   ],
   "terms": [
    [
     "Random variable",
     "A number that comes from a random process."
    ],
    [
     "Binomial distribution",
     "Number of successes in fixed yes/no trials."
    ],
    [
     "Expected value",
     "The long-run average outcome."
    ],
    [
     "Central limit theorem",
     "Sample averages become normal as samples grow."
    ]
   ],
   "fde": "Expected value is how you compare client options: (chance of win × value) − (chance of loss × cost). It's also your trading expectancy.",
   "res": [
    {
     "t": "Seeing Theory · Probability distributions",
     "u": "https://seeing-theory.brown.edu/",
     "s": "See the CLT happen.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Number of wins in 20 trades is a ___ random variable.",
     "o": [
      "Discrete",
      "Continuous",
      "Normal only",
      "Categorical"
     ],
     "a": 0,
     "why": "Countable."
    },
    {
     "q": "The CLT says sample averages become…",
     "o": [
      "Approximately normal",
      "Always zero",
      "Uniform",
      "Exactly the max"
     ],
     "a": 0,
     "why": "They tend to a bell curve."
    },
    {
     "q": "40% chance to win $300, 60% chance to lose $100. Expected value?",
     "o": [
      "+$60",
      "−$60",
      "+$200",
      "$0"
     ],
     "a": 0,
     "why": "0.4×300 − 0.6×100 = 60."
    }
   ],
   "teach": "Explain expected value using your own setups, then explain the CLT in one sentence.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Random variables",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Binomial distribution",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Expected value",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Sampling distributions",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "The Central Limit Theorem",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Simulation with Python",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "ci",
   "title": "Confidence Intervals",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Estimating means and proportions, and differences of two means.",
   "learn": [
    {
     "h": "A range, not a point",
     "p": [
      "A <b>95% confidence interval</b> is a range built so that 95% of intervals made this way would catch the true value.",
      "Bigger samples → narrower intervals."
     ],
     "ex": "Win rate 58% ± 6% (95% CI) from 250 trades: your true edge is likely 52–64%."
    }
   ],
   "terms": [
    [
     "Confidence interval",
     "A range likely to contain the true value."
    ],
    [
     "Margin of error",
     "The ± part of the interval."
    ],
    [
     "Sample size (n)",
     "How many observations."
    ],
    [
     "Point estimate",
     "The single best guess, like the sample mean."
    ]
   ],
   "fde": "Give clients ranges, not single numbers: \"the model saves 8–12 hours a week\" builds more trust than \"10.\"",
   "res": [
    {
     "t": "Khan · Confidence intervals",
     "u": "https://www.khanacademy.org/math/statistics-probability",
     "s": "Build and read intervals.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "To make a confidence interval narrower, you can…",
     "o": [
      "Increase the sample size",
      "Use fewer data points",
      "Ignore outliers always",
      "Round the numbers"
     ],
     "a": 0,
     "why": "More data = less uncertainty."
    },
    {
     "q": "\"58% ± 6%\": the ±6% is the…",
     "o": [
      "Margin of error",
      "Point estimate",
      "Median",
      "Z-score"
     ],
     "a": 0,
     "why": "The ± part."
    },
    {
     "q": "The single best guess from a sample is the…",
     "o": [
      "Point estimate",
      "Margin of error",
      "Variance",
      "p-value"
     ],
     "a": 0,
     "why": "E.g., the sample mean."
    }
   ],
   "teach": "Explain a confidence interval for your win rate, and why 20 trades isn't enough.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Estimating with confidence",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Confidence intervals for a mean",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Confidence intervals for a proportion",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Margin of error and sample size",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Reading confidence intervals in the news",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "tests",
   "title": "Hypothesis Testing",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Null and alternative hypotheses, p-values, Type I and II errors, tests for means and proportions.",
   "learn": [
    {
     "h": "The logic",
     "list": [
      "<b>Null hypothesis (H₀)</b>: nothing special is happening (no edge, no effect).",
      "Collect data, compute a <b>p-value</b>: how surprising this data would be if H₀ were true.",
      "p < 0.05 → reject H₀ (evidence of an effect)."
     ]
    },
    {
     "h": "Errors",
     "list": [
      "<b>Type I</b>: false alarm. You say there's an effect, but there isn't.",
      "<b>Type II</b>: miss. There's an effect, but you didn't detect it."
     ],
     "ex": "A/B test of a new chatbot: H₀ = no change in resolved tickets."
    }
   ],
   "terms": [
    [
     "Null hypothesis",
     "The \"no effect\" assumption."
    ],
    [
     "p-value",
     "How surprising the data is if the null is true."
    ],
    [
     "Significance level (α)",
     "The cutoff, often 0.05."
    ],
    [
     "Type I error",
     "False positive."
    ],
    [
     "Type II error",
     "False negative."
    ],
    [
     "A/B test",
     "Comparing two versions to see which wins."
    ]
   ],
   "fde": "A/B tests are how you prove your AI improved a client's numbers. Stats is your receipt.",
   "res": [
    {
     "t": "StatQuest · p-values",
     "u": "https://www.youtube.com/@statquest",
     "s": "Search \"StatQuest p-values\" on the channel.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "p = 0.01 with α = 0.05. You…",
     "o": [
      "Reject the null",
      "Accept the null as proven",
      "Need a new dataset always",
      "Ignore the result"
     ],
     "a": 0,
     "why": "p < α → reject H₀."
    },
    {
     "q": "Saying a strategy has an edge when it doesn't is a…",
     "o": [
      "Type I error",
      "Type II error",
      "Confidence interval",
      "Median"
     ],
     "a": 0,
     "why": "False positive."
    },
    {
     "q": "Comparing two chatbot versions on live users is an…",
     "o": [
      "A/B test",
      "Embedding",
      "Index",
      "Census"
     ],
     "a": 0,
     "why": "A/B testing."
    }
   ],
   "teach": "Design an A/B test that proves (or disproves) a client chatbot reduced support tickets.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Hypothesis testing logic",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "p-values in plain English",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Type I and Type II errors",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "t-tests",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Chi-square tests",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "A/B testing for products",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "6-7",
     "t": "Statistical vs. practical significance",
     "skill": "Client communication",
     "soon": true
    }
   ]
  },
  {
   "id": "reg",
   "title": "Correlation & Regression",
   "lanes": [
    "A"
   ],
   "sum": "Scatter plots, linear correlation, and linear regression.",
   "learn": [
    {
     "h": "Correlation",
     "p": [
      "<b>r</b> runs from −1 to 1. Near 1 = strong positive, near −1 = strong negative, near 0 = no straight-line link.",
      "<b>Correlation isn't causation</b>: ice cream sales and shark attacks both rise in summer."
     ]
    },
    {
     "h": "Linear regression",
     "p": [
      "Fits the line y = a + bx that best predicts y from x. The slope b says how much y changes per 1 unit of x.",
      "This is the simplest machine learning model, and you met it in CAI 2100C."
     ]
    }
   ],
   "terms": [
    [
     "Correlation (r)",
     "Strength and direction of a straight-line relationship."
    ],
    [
     "Scatter plot",
     "Points showing two variables together."
    ],
    [
     "Linear regression",
     "Best-fit line for prediction."
    ],
    [
     "Slope",
     "Change in y per unit of x."
    ],
    [
     "Residual",
     "Actual minus predicted."
    ]
   ],
   "fde": "Always ask \"could something else explain this?\" before telling a client X causes Y.",
   "res": [
    {
     "t": "Khan · Exploring bivariate data",
     "u": "https://www.khanacademy.org/math/statistics-probability",
     "s": "Scatter plots, r and regression.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "r = −0.9 means…",
     "o": [
      "Strong negative relationship",
      "No relationship",
      "Weak positive",
      "Causation"
     ],
     "a": 0,
     "why": "Close to −1."
    },
    {
     "q": "Two things moving together proves causation?",
     "o": [
      "No, correlation isn't causation",
      "Yes, always",
      "Only with big data",
      "Only if r = 1"
     ],
     "a": 0,
     "why": "A third factor may drive both."
    },
    {
     "q": "Actual minus predicted is the…",
     "o": [
      "Residual",
      "Slope",
      "Intercept",
      "p-value"
     ],
     "a": 0,
     "why": "Residual = error."
    }
   ],
   "teach": "Explain correlation vs. causation with a client example where it matters.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Scatter plots and correlation",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "7-2",
     "t": "Correlation is not causation",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "7-3",
     "t": "Least-squares regression",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-4",
     "t": "Residuals and fit",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "7-5",
     "t": "Prediction with regression",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-6",
     "t": "Multiple regression (preview)",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-7",
     "t": "Final review and practice exam",
     "skill": "Quality control",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Is My Edge Real?",
  "why": "Turn stats into a decision tool, first on your own trading, then as a reusable client analysis.",
  "steps": [
   "Pull your last 100+ trades: win rate, average win, average loss.",
   "Compute expectancy (expected value per trade) and its 95% confidence interval.",
   "Test H₀: \"expectancy = 0\" and report the p-value.",
   "Chart P&L distribution and flag outlier days with z-scores.",
   "Write a plain-English verdict: real edge, not enough data, or no edge."
  ],
  "deliver": "A one-page stats report you could rebuild for any client's A/B test or campaign.",
  "stretch": "Automate it in Python so it updates every week from your journal."
 },
 "learner": "Juelz"
};
