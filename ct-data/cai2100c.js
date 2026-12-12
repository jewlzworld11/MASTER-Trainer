/* CAI 2100C · Machine Learning Foundations · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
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
 "lede": "Where you go from understanding AI to building it. <b>44 lessons in 6 units</b>: Python data tools, real models in scikit-learn, honest evaluation and deployment.",
 "why": [
  {
   "b": "For class",
   "s": "NumPy, pandas, matplotlib, scikit-learn, learning types, data prep, classifiers, evaluation, deployment."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering + Software: turn client data into predictions they can trust."
  },
  {
   "b": "Summer pace",
   "s": "Compressed term. Do one unit every 2–3 days and the Kaggle notebooks alongside."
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
   "t": "Kaggle Learn · Pandas → Intro to ML → Intermediate ML",
   "u": "https://www.kaggle.com/learn",
   "s": "Three short courses, in this order. Hands-on notebooks, free certificates.",
   "tag": "Free"
  },
  {
   "t": "scikit-learn · Getting Started & tutorials",
   "u": "https://scikit-learn.org/stable/getting_started.html",
   "s": "The official guide to the library you'll use all class.",
   "tag": "Free"
  },
  {
   "t": "Google Machine Learning Crash Course",
   "u": "https://developers.google.com/machine-learning/crash-course",
   "s": "Loss, overfitting, train/test splits, classification metrics, with visuals.",
   "tag": "Free"
  },
  {
   "t": "StatQuest with Josh Starmer",
   "u": "https://www.youtube.com/@statquest",
   "s": "The clearest short videos on every ML algorithm. Look up each model as you meet it.",
   "tag": "Free video"
  },
  {
   "t": "Machine Learning Specialization (Andrew Ng)",
   "u": "https://www.coursera.org/specializations/machine-learning-introduction",
   "s": "The classic course, rebuilt in Python. Course 1 pairs perfectly with this class.",
   "tag": "Free to audit"
  }
 ],
 "units": [
  {
   "id": "tools",
   "title": "Python Data Tools",
   "lanes": [
    "S"
   ],
   "sum": "NumPy arrays, pandas DataFrames, matplotlib plots, and scikit-learn.",
   "learn": [
    {
     "h": "The four tools",
     "list": [
      "<b>NumPy</b>: fast math on arrays (grids of numbers).",
      "<b>pandas</b>: tables in code, called DataFrames. <code>pd.read_csv(\"trades.csv\")</code>.",
      "<b>matplotlib</b>: charts.",
      "<b>scikit-learn</b>: ready-made models with the same <code>fit</code> / <code>predict</code> pattern."
     ]
    },
    {
     "h": "Lists vs. arrays",
     "p": [
      "A Python list can hold anything but is slow for math. A NumPy array holds one type and does math on every element at once: <code>prices * 1.01</code>."
     ]
    }
   ],
   "terms": [
    [
     "DataFrame",
     "A pandas table with named columns."
    ],
    [
     "NumPy array",
     "A fast grid of numbers of one type."
    ],
    [
     "fit()",
     "Train a scikit-learn model."
    ],
    [
     "predict()",
     "Get predictions from a trained model."
    ]
   ],
   "fde": "Day one at a client: <code>df = pd.read_csv(...)</code>, <code>df.head()</code>, <code>df.describe()</code>. Five minutes and you know what you're dealing with.",
   "res": [
    {
     "t": "Kaggle · Pandas",
     "u": "https://www.kaggle.com/learn/pandas",
     "s": "Read, select, group and clean data.",
     "tag": "Free"
    },
    {
     "t": "NumPy · Absolute beginners",
     "u": "https://numpy.org/doc/stable/user/absolute_beginners.html",
     "s": "The official starter guide.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which library gives you DataFrames?",
     "o": [
      "pandas",
      "matplotlib",
      "NumPy",
      "requests"
     ],
     "a": 0,
     "why": "pandas = tables in Python."
    },
    {
     "q": "In scikit-learn, training a model is done with…",
     "o": [
      "fit()",
      "predict()",
      "print()",
      "read_csv()"
     ],
     "a": 0,
     "why": "fit trains; predict uses it."
    },
    {
     "q": "<code>prices * 1.01</code> multiplies every element at once when prices is a…",
     "o": [
      "NumPy array",
      "Python string",
      "Dictionary",
      "Tuple of strings"
     ],
     "a": 0,
     "why": "NumPy does element-wise math."
    }
   ],
   "teach": "Explain what pandas and scikit-learn each do, using your trade journal CSV.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Your ML workbench: Colab, Jupyter and Python setup",
     "skill": "Tools",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "NumPy arrays and vectorized math",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "pandas for real datasets",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Plotting with Matplotlib and seaborn",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Reading documentation and debugging",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Git and GitHub for ML projects",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-7",
     "t": "Virtual environments and packages",
     "skill": "Tools",
     "soon": true
    }
   ]
  },
  {
   "id": "paradigms",
   "title": "Learning Paradigms",
   "lanes": [
    "A"
   ],
   "sum": "Supervised, unsupervised and reinforcement learning, with real applications.",
   "learn": [
    {
     "h": "Three ways machines learn",
     "list": [
      "<b>Supervised</b>: learn from labeled examples. Predicting a number = <b>regression</b>. Predicting a category = <b>classification</b>.",
      "<b>Unsupervised</b>: find structure with no labels, like <b>clustering</b> customers.",
      "<b>Reinforcement</b>: learn actions from rewards."
     ]
    },
    {
     "h": "Matching problems to paradigms",
     "list": [
      "Predictive maintenance (\"will this machine fail?\"): supervised classification.",
      "Recommendations (\"people like you bought…\"): often unsupervised similarity.",
      "Price forecast: supervised regression."
     ]
    }
   ],
   "terms": [
    [
     "Regression",
     "Predicting a number."
    ],
    [
     "Classification",
     "Predicting a category."
    ],
    [
     "Clustering",
     "Grouping similar items without labels."
    ],
    [
     "Reinforcement learning",
     "Learning actions from rewards."
    ]
   ],
   "fde": "Your first technical call on any project: \"Is this regression, classification, clustering, or not ML at all?\"",
   "res": [
    {
     "t": "Google ML Crash Course · intro",
     "u": "https://developers.google.com/machine-learning/crash-course",
     "s": "ML problem framing.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Predicting tomorrow's closing price (a number) is…",
     "o": [
      "Regression",
      "Classification",
      "Clustering",
      "Reinforcement learning"
     ],
     "a": 0,
     "why": "A number output = regression."
    },
    {
     "q": "Grouping customers by behavior with no labels is…",
     "o": [
      "Clustering (unsupervised)",
      "Regression",
      "Classification",
      "Deployment"
     ],
     "a": 0,
     "why": "No labels = unsupervised clustering."
    },
    {
     "q": "\"Will this machine fail this month: yes or no?\" is…",
     "o": [
      "Classification",
      "Regression",
      "Clustering",
      "Data cleaning"
     ],
     "a": 0,
     "why": "A yes/no answer = classification."
    }
   ],
   "teach": "Give one client problem for each paradigm and explain why it fits.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Supervised, unsupervised and reinforcement learning, revisited",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Regression vs. classification in code",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "The scikit-learn pattern: fit, predict, score",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Baselines: the dumb model you must beat",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Bias-variance tradeoff",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Choosing a model for a business problem",
     "skill": "Discovery and scoping",
     "soon": true
    }
   ]
  },
  {
   "id": "prep",
   "title": "Data Prep & Exploration",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Missing data, outliers, percentiles, boxplots, histograms, and good charts.",
   "learn": [
    {
     "h": "Explore first",
     "list": [
      "<code>df.info()</code>: column types and missing counts.",
      "<code>df.describe()</code>: mean, min, max, percentiles.",
      "Histograms show a column's shape. Boxplots show the spread and outliers."
     ]
    },
    {
     "h": "Fix the problems",
     "list": [
      "<b>Missing values</b>: drop the rows, or fill them (median is safer than mean with outliers).",
      "<b>Outliers</b>: values far from the rest. Investigate before deleting them. Sometimes they're the story.",
      "<b>Encoding</b>: turn categories into numbers (one-hot encoding)."
     ],
     "ex": "A $50,000 P&L day in your journal: typo, or the best trade ever? Check before you delete."
    }
   ],
   "terms": [
    [
     "Outlier",
     "A value far from the rest."
    ],
    [
     "Percentile",
     "The value below which a % of data falls."
    ],
    [
     "Imputation",
     "Filling in missing values."
    ],
    [
     "One-hot encoding",
     "Turning categories into 0/1 columns."
    ],
    [
     "Boxplot",
     "A chart of median, quartiles and outliers."
    ]
   ],
   "fde": "About 80% of real project time is data prep. Clients judge you by how fast you understand their data.",
   "res": [
    {
     "t": "Kaggle · Data Cleaning",
     "u": "https://www.kaggle.com/learn/data-cleaning",
     "s": "Missing values, scaling, dates, inconsistent entries.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "With big outliers, the safer fill for missing numbers is…",
     "o": [
      "Median",
      "Mean",
      "Zero always",
      "Random values"
     ],
     "a": 0,
     "why": "The median isn't pulled by outliers."
    },
    {
     "q": "Which chart best shows outliers?",
     "o": [
      "Boxplot",
      "Pie chart",
      "Logo",
      "Table of contents"
     ],
     "a": 0,
     "why": "Boxplots mark outliers."
    },
    {
     "q": "Turning \"long/short\" into 0/1 columns is…",
     "o": [
      "One-hot encoding",
      "Imputation",
      "Clustering",
      "Deployment"
     ],
     "a": 0,
     "why": "Categories → 0/1 columns."
    }
   ],
   "teach": "Describe how you'd explore and clean a client CSV you've never seen before.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Exploratory data analysis, step by step",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Missing data strategies",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Encoding categories",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Scaling and normalization",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Feature engineering",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Outliers",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-7",
     "t": "Pipelines in scikit-learn",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-8",
     "t": "Imbalanced classes",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "models",
   "title": "Classification Models",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Linear classifiers, SVMs, k-NN, decision trees and neural networks in code.",
   "learn": [
    {
     "h": "Same pattern, different models",
     "p": [
      "Every scikit-learn model works the same way:",
      "<code>model = DecisionTreeClassifier()</code> → <code>model.fit(X_train, y_train)</code> → <code>model.predict(X_test)</code>.",
      "<b>X</b> = features (inputs). <b>y</b> = labels (answers)."
     ]
    },
    {
     "h": "When to use which",
     "list": [
      "<b>Logistic regression</b> (linear): fast, explainable baseline. Always try it first.",
      "<b>Decision tree / random forest</b>: handles messy data, easy to explain.",
      "<b>k-NN</b>: simple, slow on big data.",
      "<b>SVM</b>: strong on small, clean data sets.",
      "<b>Neural network</b>: powerful, needs lots of data, harder to explain."
     ]
    }
   ],
   "terms": [
    [
     "Feature (X)",
     "Input columns."
    ],
    [
     "Label (y)",
     "The answer column."
    ],
    [
     "Baseline",
     "A simple first model to beat."
    ],
    [
     "Random forest",
     "Many decision trees voting together."
    ],
    [
     "Hyperparameter",
     "A setting you choose before training, like tree depth."
    ]
   ],
   "fde": "Start with a simple baseline. If a fancy model only beats it by 1%, the client usually wants the one they can understand.",
   "res": [
    {
     "t": "Kaggle · Intro to Machine Learning",
     "u": "https://www.kaggle.com/learn/intro-to-machine-learning",
     "s": "Decision trees and random forests in code.",
     "tag": "Free"
    },
    {
     "t": "StatQuest · Decision trees",
     "u": "https://www.youtube.com/@statquest",
     "s": "Search \"StatQuest decision trees\" on the channel.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "In <code>model.fit(X, y)</code>, y is…",
     "o": [
      "The labels/answers",
      "The features",
      "The test score",
      "The learning rate"
     ],
     "a": 0,
     "why": "y = what you're predicting."
    },
    {
     "q": "A good first model to try on a new problem is…",
     "o": [
      "A simple baseline like logistic regression",
      "The biggest neural network",
      "No model",
      "Random guessing only"
     ],
     "a": 0,
     "why": "Baselines tell you what \"good\" means."
    },
    {
     "q": "A random forest is…",
     "o": [
      "Many decision trees voting",
      "One very deep tree",
      "A clustering method",
      "A database"
     ],
     "a": 0,
     "why": "An ensemble of trees."
    }
   ],
   "teach": "Explain why you'd try logistic regression before a neural network for a client.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Linear and logistic regression",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "k-Nearest Neighbors",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Decision trees",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Random forests",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Gradient boosting (XGBoost and friends)",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Support vector machines",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-7",
     "t": "Naive Bayes",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-8",
     "t": "Clustering with k-means",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-9",
     "t": "Neural networks with Keras or PyTorch (intro)",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "eval",
   "title": "Evaluation & Deployment",
   "lanes": [
    "A",
    "I",
    "L"
   ],
   "sum": "Train/test splits, bias vs. variance, metrics, picking a model, and shipping it.",
   "learn": [
    {
     "h": "Honest testing",
     "p": [
      "Split data into <b>train</b> and <b>test</b> (often 80/20). Only the test score tells you how the model will do in real life.",
      "<b>Cross-validation</b>: repeat the split several ways and average."
     ]
    },
    {
     "h": "Bias vs. variance",
     "list": [
      "<b>Underfitting (high bias)</b>: too simple; bad on train and test.",
      "<b>Overfitting (high variance)</b>: memorized training data; great on train, bad on test."
     ],
     "ex": "A trading strategy that crushes the backtest and fails live is overfit."
    },
    {
     "h": "Metrics beyond accuracy",
     "list": [
      "<b>Precision</b>: of the ones flagged, how many were right?",
      "<b>Recall</b>: of the real ones, how many did we catch?",
      "If 99% of emails are fine, a model that says \"fine\" every time is 99% accurate and useless."
     ]
    },
    {
     "h": "Deploying",
     "p": [
      "Save the model (joblib), wrap it in an API (FastAPI) or a small app (Streamlit), and monitor it, because data changes over time (<b>drift</b>)."
     ]
    }
   ],
   "terms": [
    [
     "Overfitting",
     "Memorizing training data; fails on new data."
    ],
    [
     "Cross-validation",
     "Testing across several splits."
    ],
    [
     "Precision",
     "How many flagged items were correct."
    ],
    [
     "Recall",
     "How many real items were caught."
    ],
    [
     "Model drift",
     "Performance drops as real-world data changes."
    ]
   ],
   "fde": "Never tell a client just \"it's 95% accurate.\" Say what it gets wrong and what that costs them. That honesty is what makes them trust you.",
   "res": [
    {
     "t": "Google ML Crash Course · Classification metrics",
     "u": "https://developers.google.com/machine-learning/crash-course",
     "s": "Accuracy, precision, recall, ROC.",
     "tag": "Free"
    },
    {
     "t": "Streamlit docs",
     "u": "https://docs.streamlit.io/",
     "s": "Turn a model into a web app in one Python file.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Great on training data, bad on test data means…",
     "o": [
      "Overfitting",
      "Underfitting",
      "Perfect model",
      "Data drift"
     ],
     "a": 0,
     "why": "It memorized instead of learning."
    },
    {
     "q": "For catching fraud, missing real fraud is worst. Focus on…",
     "o": [
      "Recall",
      "Accuracy only",
      "Training speed",
      "File size"
     ],
     "a": 0,
     "why": "Recall = how many real cases you caught."
    },
    {
     "q": "A model getting worse months after launch because customer behavior changed is…",
     "o": [
      "Model drift",
      "Overfitting at training",
      "Normalization",
      "A join"
     ],
     "a": 0,
     "why": "Real-world data drifted."
    }
   ],
   "teach": "Explain overfitting using a backtest that failed live, then say how you'd prevent it.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Train, validation and test, done right",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Cross-validation",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Accuracy, precision, recall and F1",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "ROC curves and AUC",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Regression metrics: MAE, RMSE, R²",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Hyperparameter tuning",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-7",
     "t": "Saving and loading models",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "5-8",
     "t": "Serving a model as an API",
     "skill": "Cloud and deployment",
     "soon": true
    }
   ]
  },
  {
   "id": "design",
   "title": "Design Thinking & Ethics",
   "lanes": [
    "L"
   ],
   "sum": "Human-centered design, system maps, the entrepreneurial mindset, and AI bias.",
   "learn": [
    {
     "h": "Human-centered design",
     "list": [
      "<b>Empathize</b>: watch how people really work.",
      "<b>Define</b> the real problem.",
      "<b>Ideate</b>, <b>prototype</b>, <b>test</b>, repeat."
     ]
    },
    {
     "h": "System maps",
     "p": [
      "Draw who and what touches the problem: people, tools, data, money. It shows where a model would help, and who it could hurt."
     ]
    },
    {
     "h": "Pitfalls",
     "list": [
      "Biased data → biased model.",
      "Solving a problem nobody has.",
      "No plan for when the model is wrong."
     ]
    }
   ],
   "terms": [
    [
     "Design thinking",
     "Empathize, define, ideate, prototype, test."
    ],
    [
     "System map",
     "A drawing of everyone and everything involved."
    ],
    [
     "Entrepreneurial mindset",
     "Spotting problems as opportunities and testing fast."
    ],
    [
     "AI bias",
     "Unfair model behavior learned from skewed data."
    ]
   ],
   "fde": "Design thinking is the FDE method: embed with the client, find the real problem, prototype fast.",
   "res": [
    {
     "t": "IDEO U · What is design thinking?",
     "u": "https://www.ideou.com/blogs/inspiration/what-is-design-thinking",
     "s": "Plain intro to the method.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The first step of design thinking is…",
     "o": [
      "Empathize",
      "Prototype",
      "Deploy",
      "Scale"
     ],
     "a": 0,
     "why": "Understand people first."
    },
    {
     "q": "A drawing of all the people, tools and data around a problem is a…",
     "o": [
      "System map",
      "Confusion matrix",
      "Histogram",
      "Schema"
     ],
     "a": 0,
     "why": "System maps show the whole picture."
    },
    {
     "q": "Which is a common AI project pitfall?",
     "o": [
      "Solving a problem nobody actually has",
      "Testing on unseen data",
      "Talking to users",
      "Starting with a baseline"
     ],
     "a": 0,
     "why": "Always validate the problem first."
    }
   ],
   "teach": "Use design thinking steps to plan an ML feature for your Pulse app.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Design thinking for AI projects",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Explainability: SHAP and feature importance",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Fairness testing",
     "skill": "Ethics",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Model cards and documentation",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Monitoring models after launch",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Capstone: a model a client can trust",
     "skill": "Building",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Trade Outcome Predictor",
  "why": "Your first end-to-end model on your own data. It shows clients (and yourself) the full cycle.",
  "steps": [
   "Export 100+ trades from your journal to CSV (setup, time, volume, VWAP distance, result).",
   "Explore and clean it in pandas; chart win rate by setup.",
   "Train a logistic regression baseline and a random forest; use a time-based train/test split.",
   "Report precision and recall honestly, including where it fails.",
   "Wrap the best model in a Streamlit app: enter a setup, get a win probability."
  ],
  "deliver": "A notebook + a live Streamlit demo + a one-page \"what the model can and can't tell you.\"",
  "stretch": "Rebuild it for a client data set (sales leads: will this lead buy?)."
 },
 "learner": "Juelz"
};
