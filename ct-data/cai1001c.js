/* CAI 1001C · AI Thinking · Spring 2027 · built to LESSON_STANDARD.md (12/12/2026).
   50 lessons in 8 units: 34 new lessons drafted from the topic map, 6 kept from the old outline (history II, regression, gradient descent, data sources and licenses, judging a classifier, comparing models), 10 written for topics only the old outline named.
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cai1001c.*). When the syllabus arrives: set syllabus.loaded = true and fill syllabus.info. */
window.CT = {
 "id": "cai1001c",
 "name": "AI Thinking",
 "code": "CAI 1001C",
 "term": "Spring 2027",
 "color": "#E84BFF",
 "bg": "fde",
 "crumb": "AI Thinking",
 "title": [
  "AI",
  "Thinking"
 ],
 "lede": "Your first real AI class, and the first link in the CAI chain: pass it and Machine Learning opens in the summer. <b>50 lessons in 8 units</b>, covering all 7 MDC competencies, then a Bachelor's+ unit on building with Claude and an M3 capstone. An FDE has to <b>explain AI to people who do not code</b> and <b>spot where it fits in a business</b>. This trainer builds both.",
 "why": [
  {
   "b": "For class",
   "s": "All 7 MDC competencies: the AI field, ethics and law, data, classification, vision, language, robotics."
  },
  {
   "b": "For the FDE job",
   "s": "Discovery calls start here: \"Is this business ready for AI, and what kind?\""
  },
  {
   "b": "How each lesson works",
   "s": "Why it matters → lesson → worked example → lab → best outside lesson → client scenario → explain it back → quiz → flashcards → exam tie-in."
  }
 ],
 "fde": {
  "big": "Forward Deployed Engineers sit with a client, find the problem worth solving, and ship something that works. This class gives you the map: which kind of AI fits which problem, what data it needs, and what can go wrong.",
  "lanes": {
   "A": "Classification, vision and language basics, the menu of what AI can do.",
   "L": "Explaining AI plainly and judging if a business is AI-ready.",
   "S": "First Python model builds in class labs."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CAI1001C%20Artificial%20Intelligence%20(AI)%20Thinking.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Textbook",
    "TBA"
   ],
   [
    "Recommended prep",
    "CGS 1060C and MAT 1033 (not required)"
   ]
  ]
 },
 "path": [
  {
   "t": "Elements of AI",
   "u": "https://www.elementsofai.com/",
   "start": {
    "u": "https://course.elementsofai.com/1/1",
    "t": "Start Chapter 1 ›"
   },
   "s": "Free University of Helsinki course. The friendliest \"what is AI\" intro. Chapter 1 starts at \"How should we define AI?\".",
   "tag": "Free · ~30 hrs"
  },
  {
   "t": "Harvard CS50 AI with Python",
   "u": "https://cs50.harvard.edu/ai/",
   "start": {
    "u": "https://cs50.harvard.edu/ai/weeks/0/",
    "t": "Start Week 0 ›"
   },
   "s": "Search, learning, neural networks and language, with video lectures. Weeks 0, 4, 5 and 6 match this class.",
   "tag": "Free"
  },
  {
   "t": "Google Machine Learning Crash Course",
   "u": "https://developers.google.com/machine-learning/crash-course",
   "start": {
    "u": "https://developers.google.com/machine-learning/crash-course/linear-regression",
    "t": "Start the first module ›"
   },
   "s": "Short visual lessons on how models learn. Use it alongside the classification unit.",
   "tag": "Free"
  },
  {
   "t": "3Blue1Brown: Neural networks",
   "u": "https://www.3blue1brown.com/topics/neural-networks",
   "start": {
    "u": "https://www.youtube.com/watch?v=aircAruvnKk",
    "t": "Watch Chapter 1 ›"
   },
   "s": "The best animated explanation of neural networks. Watch chapters 1 and 2.",
   "tag": "Free video"
  },
  {
   "t": "Kaggle Learn: Intro to Machine Learning",
   "u": "https://www.kaggle.com/learn/intro-to-machine-learning",
   "start": {
    "u": "https://www.kaggle.com/code/dansbecker/how-models-work",
    "t": "Start lesson 1 ›"
   },
   "s": "Build your first decision tree in Python in a browser notebook. Free account needed.",
   "tag": "Free · certificate"
  },
  {
   "t": "Claude Academy: Building with the Claude API",
   "u": "https://academy.claude.com/courses/building-with-the-claude-api",
   "start": {
    "u": "https://academy.claude.com/courses/building-with-the-claude-api/accessing-the-api",
    "t": "Start lesson 1 ›"
   },
   "s": "Pairs with Unit 7. 67 lessons; this class uses the API, prompting, evals, tools, RAG, MCP and agents modules.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "what",
   "title": "What AI is and where it came from",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "AI, machine learning and deep learning, the history of AI up to agents, the project cycle, the three kinds of learning, and judging sources and AI output.",
   "learn": [
    {
     "h": "The map",
     "p": [
      "AI is the big circle, machine learning sits inside it, deep learning inside that. Most AI you will deploy is narrow: one trained job.",
      "A project runs problem, data, train, test, deploy, monitor, and loops back. Judge every source and every AI answer before you rely on it."
     ]
    }
   ],
   "terms": [
    [
     "Artificial intelligence (AI)",
     "Artificial intelligence (AI) means software that does a task we normally say needs human judgment, like spotting spam or reading a photo."
    ],
    [
     "Machine learning (ML)",
     "Machine learning (ML) is the part of AI where the computer finds its own rules from example data instead of a person writing every rule."
    ],
    [
     "AI winters",
     "Progress came in waves."
    ],
    [
     "data",
     "huge amounts of data, powerful chips for the math (compute), and better algorithms, meaning the step-by-step methods models use to learn."
    ],
    [
     "GPU",
     "A graphics chip that turned out to be perfect for neural network math."
    ],
    [
     "AlexNet (2012)",
     "The deep network whose ImageNet win kicked off the deep learning era."
    ],
    [
     "Problem.",
     "Problem."
    ],
    [
     "Data.",
     "Data."
    ]
   ],
   "fde": "Discovery calls start here: \"is this business ready for AI, and what kind?\"",
   "res": [
    {
     "t": "Lecture 0: What is AI (intro)",
     "u": "https://www.youtube.com/watch?v=WbzNRTTrX0g&t=15s",
     "s": "Harvard CS50 AI",
     "tag": "Free"
    },
    {
     "t": "Philosophy of AI (Turing test, general vs narrow AI)",
     "u": "https://course.elementsofai.com/1/3",
     "s": "Elements of AI (Univ. of Helsinki)",
     "tag": "Free"
    },
    {
     "t": "Transformers, the tech behind LLMs (Deep Learning Ch. 5)",
     "u": "https://www.youtube.com/watch?v=wjZofJX0v4M",
     "s": "3Blue1Brown",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which statement is correct?",
     "o": [
      "Machine learning is a kind of deep learning",
      "Deep learning is a kind of machine learning",
      "AI and ML are always different things",
      "Deep learning does not use data"
     ],
     "a": 1,
     "why": "Deep learning sits inside ML, which sits inside AI."
    },
    {
     "q": "What is an \"AI winter\"?",
     "o": [
      "A cold-weather data center",
      "A new kind of chip",
      "A law about AI",
      "A period of cooled interest and funding after unmet hopes"
     ],
     "a": 3,
     "why": "It names the quiet periods after hype ran ahead of results."
    },
    {
     "q": "Which three ingredients made modern deep learning take off?",
     "o": [
      "Huge data, GPU computing power, and better methods",
      "Faster Wi-Fi, more programmers, and smaller phones",
      "Rules, experts, and spreadsheets",
      "Cheaper laptops, social media, and email"
     ],
     "a": 0,
     "why": "Data plus compute plus new methods turned an old idea into a powerful one."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "1-1",
     "t": "AI, machine learning and deep learning in plain terms",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-1-1.jpg",
     "imgAlt": "Three nested brass picture frames on a dark walnut desk",
     "why": "A shop owner says, \"We need AI.\" Before you can price or scope anything, you have to know which kind they mean: a fixed rule, a model that learned from examples, or a chatbot. This lesson gives you that sorting skill.",
     "learn": [
      {
       "h": "Three nested ideas",
       "p": [
        "<b>Artificial intelligence (AI)</b> means software that does a task we normally say needs human judgment, like spotting spam or reading a photo.",
        "<b>Machine learning (ML)</b> is the part of AI where the computer finds its own rules from example data instead of a person writing every rule.",
        "<b>Deep learning</b> is the part of ML that uses neural networks with many layers. It shines on messy inputs like pictures, sound and text."
       ]
      },
      {
       "h": "Rules versus learning",
       "p": [
        "A <b>rule-based</b> system follows rules a person typed, for example \"if the order is over $500, flag it.\" A <b>learning</b> system gets thousands of past orders marked \"fraud\" or \"fine\" and works out the pattern itself.",
        "Rules are cheap, clear and easy to explain. Learning wins when the pattern is too tangled to write down."
       ]
      },
      {
       "h": "Narrow AI",
       "p": [
        "Every AI you will build for a client is <b>narrow AI</b>: it does one job it was trained for. A model that reads invoices cannot drive a car."
       ]
      }
     ],
     "worked": {
      "setup": "A client lists four tools. Which are machine learning?",
      "steps": [
       {
        "do": "Spreadsheet formula that highlights unpaid bills older than 30 days.",
        "why": "A person wrote the rule. No learning, so it is not ML."
       },
       {
        "do": "Email spam filter trained on messages users marked as spam.",
        "why": "It learned from labeled examples, so it is ML."
       },
       {
        "do": "Phone face unlock.",
        "why": "It reads pixels with a deep neural network, so it is deep learning, a kind of ML."
       },
       {
        "do": "A calculator app.",
        "why": "Fixed math, nothing learned."
       }
      ]
     },
     "turn": {
      "q": "A bank flags any transfer over $10,000 using a rule a clerk typed. Is this machine learning? Answer yes or no.",
      "a": [
       "no"
      ],
      "hint": "Who wrote the rule, a person or the data?",
      "sol": "No. A person wrote the rule, so it is rule-based software, not ML."
     },
     "field": {
      "client": "In client work",
      "ask": "On a discovery call, the first useful question is \"Is this a rule problem or a pattern problem?\" Many requests for AI are really rules, and saying so earns trust."
     },
     "quiz": [
      {
       "q": "Which statement is correct?",
       "o": [
        "Machine learning is a kind of deep learning",
        "Deep learning is a kind of machine learning",
        "AI and ML are always different things",
        "Deep learning does not use data"
       ],
       "a": 1,
       "why": "Deep learning sits inside ML, which sits inside AI."
      },
      {
       "q": "What makes a system \"machine learning\"?",
       "o": [
        "It finds rules from example data",
        "It runs on a fast computer",
        "It uses a lot of if statements",
        "It was built by a big company"
       ],
       "a": 0,
       "why": "Learning rules from examples is the defining idea."
      },
      {
       "q": "A spreadsheet rule that colors cells red when sales drop below 100 is:",
       "o": [
        "Deep learning",
        "Narrow ML",
        "A neural network",
        "Rule-based, not ML"
       ],
       "a": 3,
       "why": "A person typed the exact threshold; nothing was learned."
      },
      {
       "q": "Narrow AI means:",
       "o": [
        "It can do any human task",
        "It uses little data",
        "It does one trained job",
        "It is only for small companies"
       ],
       "a": 2,
       "why": "Narrow AI is specialized for one task."
      },
      {
       "q": "Deep learning is usually the best fit for:",
       "o": [
        "A tax rate lookup table",
        "Photos, audio and free text",
        "Adding two columns",
        "Sorting names A to Z"
       ],
       "a": 1,
       "why": "Messy, high-detail inputs are where deep networks beat hand-written rules."
      }
     ],
     "cards": [
      [
       "Artificial intelligence (AI)",
       "Artificial intelligence (AI) means software that does a task we normally say needs human judgment, like spotting spam or reading a photo."
      ],
      [
       "Machine learning (ML)",
       "Machine learning (ML) is the part of AI where the computer finds its own rules from example data instead of a person writing every rule."
      ],
      [
       "Deep learning",
       "Deep learning is the part of ML that uses neural networks with many layers."
      ],
      [
       "rule-based",
       "A rule-based system follows rules a person typed, for example \"if the order is over $500, flag it.\" A learning system gets thousands of past orders marked \"fraud\" or \"fine\" and works out the pattern itself."
      ],
      [
       "narrow AI",
       "it does one job it was trained for."
      ]
     ],
     "best": {
      "t": "Lecture 0: What is AI (intro)",
      "u": "https://www.youtube.com/watch?v=WbzNRTTrX0g&t=15s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 0:15. Linked and credited, never copied.",
      "mins": 3,
      "yt": {
       "id": "WbzNRTTrX0g",
       "t": "Lecture 0: What is AI (intro)",
       "by": "Harvard CS50 AI",
       "start": 15
      }
     },
     "refresh": "cai1001c.defs"
    },
    {
     "id": "1-2",
     "t": "A short history of AI",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-1-2.jpg",
     "imgAlt": "An old brass pocket watch and a worn timeline map on a leather desk",
     "why": "Clients hear that AI is brand new, or that it will take over everything. Knowing that AI has had waves of hype and disappointment before lets you set calm, honest expectations.",
     "learn": [
      {
       "h": "The idea is old",
       "p": [
        "The name \"artificial intelligence\" was used for a 1956 summer research workshop at Dartmouth College. Researchers then believed human-level machines were only a few decades away. They were wrong about the timing."
       ]
      },
      {
       "h": "Waves of hype",
       "p": [
        "Progress came in waves. Excitement rose, results fell short, and funding dried up. These quiet stretches are called <b>AI winters</b>. Each new wave brought better ideas, more data and faster computers."
       ]
      },
      {
       "h": "Why now",
       "p": [
        "Today's progress rests on three things arriving together: huge amounts of <b>data</b>, powerful chips for the math (<b>compute</b>), and better <b>algorithms</b>, meaning the step-by-step methods models use to learn."
       ]
      },
      {
       "h": "What to remember",
       "p": [
        "Do not memorize every date. Remember the pattern: big promises, limits discovered, quiet period, new ingredient, new wave. That pattern is useful when a client asks, \"Is this hype?\""
       ]
      }
     ],
     "worked": {
      "setup": "A client says, \"AI will be able to do everything by next year.\" Reply using history.",
      "steps": [
       {
        "do": "Name the pattern: early researchers in 1956 also predicted fast progress.",
        "why": "It shows overconfident timelines have happened before."
       },
       {
        "do": "Name the ingredients: data, compute, algorithms.",
        "why": "Today's gains are real because all three improved."
       },
       {
        "do": "Bring it back to their job: \"What one task could we test this month?\"",
        "why": "A small test beats a big forecast."
       }
      ]
     },
     "turn": {
      "q": "Name the three ingredients behind today's AI progress (data, compute and one more word).",
      "a": [
       "algorithms",
       "algorithm"
      ],
      "hint": "Step-by-step methods models use to learn.",
      "sol": "Data, compute and algorithms."
     },
     "field": {
      "client": "In client work",
      "ask": "FDEs get asked \"Is this hype?\" constantly. A calm one-minute history plus a proposed small pilot is a strong answer."
     },
     "quiz": [
      {
       "q": "What is an \"AI winter\"?",
       "o": [
        "A cold-weather data center",
        "A new kind of chip",
        "A law about AI",
        "A period of cooled interest and funding after unmet hopes"
       ],
       "a": 3,
       "why": "It names the quiet periods after hype ran ahead of results."
      },
      {
       "q": "The 1956 Dartmouth workshop is remembered for:",
       "o": [
        "Releasing the first chatbot app",
        "Inventing the internet",
        "Using the name \"artificial intelligence\"",
        "Banning AI research"
       ],
       "a": 2,
       "why": "It is the event tied to the name for the field."
      },
      {
       "q": "Which is NOT one of the three ingredients named in this lesson?",
       "o": [
        "Data",
        "Free electricity",
        "Compute",
        "Algorithms"
       ],
       "a": 1,
       "why": "The three were data, compute and algorithms."
      },
      {
       "q": "Past AI waves teach us to:",
       "o": [
        "Be careful with big timeline promises",
        "Ignore AI completely",
        "Assume AI cannot improve",
        "Trust any forecast"
       ],
       "a": 0,
       "why": "Hype has outrun results before, so test small first."
      },
      {
       "q": "Why is a small test a good answer to hype?",
       "o": [
        "It costs nothing ever",
        "It guarantees success",
        "It avoids all data",
        "It shows real results on the client's own task"
       ],
       "a": 3,
       "why": "A small test answers the real question: does it work here?"
      }
     ],
     "cards": [
      [
       "AI winters",
       "Progress came in waves."
      ],
      [
       "data",
       "huge amounts of data, powerful chips for the math (compute), and better algorithms, meaning the step-by-step methods models use to learn."
      ]
     ],
     "best": {
      "t": "Philosophy of AI (Turing test, general vs narrow AI)",
      "u": "https://course.elementsofai.com/1/3",
      "by": "Elements of AI (Univ. of Helsinki)",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "UFJQV5Jb0pY",
       "t": "The History of AI Explained: Crash Course Futures",
       "by": "CrashCourse"
      }
     },
     "refresh": "cai1001c.history"
    },
    {
     "id": "1-3",
     "t": "AI history II: deep learning, transformers, generative AI and agents (2012 to now)",
     "skill": "Applied AI",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "links": [
      {
       "c": "cai2840c",
       "u": "cnn",
       "code": "CAI 2840C",
       "t": "Convolutional neural networks (Fall)"
      },
      {
       "c": "cai2300c",
       "u": "llm",
       "code": "CAI 2300C",
       "t": "Transformers, BERT & GPT (Fall)"
      }
     ],
     "why": "The FDE job exists because of this decade: companies suddenly have powerful models but need people to make them work in messy real businesses. When a client asks \"why is AI suddenly everywhere?\" or \"should we wait?\", this lesson is your answer.",
     "learn": [
      {
       "h": "Three ingredients finally showed up",
       "list": [
        "<b>Data</b>: the internet produced oceans of text, photos and video to learn from.",
        "<b>Compute</b>: <b>GPUs</b> (graphics chips built for video games) turned out to be perfect for neural network math.",
        "<b>Better methods</b>: new network designs and training tricks."
       ],
       "p": [
        "Neural networks were invented in the 1950s. They didn't get good until all three ingredients arrived together."
       ]
      },
      {
       "h": "The milestones",
       "list": [
        "<b>2012</b>: AlexNet, a deep network trained on GPUs, crushes an image-recognition contest (ImageNet). The deep learning era begins.",
        "<b>2016</b>: DeepMind's AlphaGo beats world champion Lee Sedol at Go, a game far harder for computers than chess.",
        "<b>2017</b>: Google researchers publish \"Attention Is All You Need,\" introducing the <b>transformer</b>, a network design that reads whole passages at once and weighs which words matter most. Almost every modern language model is built on it.",
        "<b>2018 to 2020</b>: BERT and the GPT models show that pre-training on huge amounts of text works.",
        "<b>Nov 2022</b>: ChatGPT launches, and AI goes mainstream overnight.",
        "<b>2023 to now</b>: models that see, hear and speak; \"reasoning\" models that work through problems step by step; and <b>AI agents</b>, models that use tools, browse, write code and take actions."
       ]
      },
      {
       "h": "What it means for your job",
       "p": [
        "Models are now a commodity you can rent by the call. The hard part moved to the <b>last mile</b>: the client's messy data, their workflows, their risks and their people. That last mile is exactly what a forward deployed engineer does."
       ]
      }
     ],
     "analogy": "Cooking. The recipe (neural networks) existed since the 1950s, but chefs had a hot plate and a handful of ingredients. Then they got a full commercial kitchen (GPUs) and a warehouse of ingredients (internet data), and the same basic recipe became a five-star meal.",
     "worked": {
      "setup": "A client asks: \"Why did AI suddenly get good in 2022? Is it a fad?\" Answer in three steps.",
      "steps": [
       {
        "do": "The ideas are old: neural networks date to 1958.",
        "why": "It shows this isn't a fad built overnight. It's 60+ years of work."
       },
       {
        "do": "Three things lined up after 2012: huge data, GPU computing power, and the transformer design in 2017.",
        "why": "It explains the \"sudden\" jump with causes they can understand."
       },
       {
        "do": "ChatGPT in 2022 put it in everyone's hands with a chat box.",
        "why": "The tech got good before 2022. The interface is what made it mainstream."
       }
      ],
      "result": "You sound like an expert, you've calmed the fad worry, and you've set up your pitch: \"Now let's apply it to your business.\""
     },
     "lab": {
      "tool": "TensorFlow Playground",
      "u": "https://playground.tensorflow.org/",
      "mins": 15,
      "steps": [
       "Open TensorFlow Playground on your Mac.",
       "Pick the <b>spiral</b> dataset (bottom right of the data options).",
       "Set 1 hidden layer with 2 neurons and press play. Watch it fail to separate the colors.",
       "Add hidden layers and neurons (try 3 layers of 6) and press play again.",
       "Write down how many layers it took before the spiral got separated."
      ],
      "check": "The bigger network separates the spiral and the small one can't. That's \"deep\" learning in one picture: more layers can learn more complex patterns."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner asks: \"AI changes every month. Should we wait a year until it's better?\"",
      "you": [
       "Explain the trend: models keep improving, so design the system so the model can be swapped later.",
       "Point out what's actually slowing them down: messy lead data and no follow-up process, not the model.",
       "Start now on the part that won't go out of date: clean data and a clear workflow."
      ],
      "say": "The models will keep getting better, and that's good news if we build it right. The part that holds you back is your data and process, and that work pays off no matter which model we plug in."
     },
     "explain": "Explain to a client why AI \"suddenly\" got good after 2012 and went mainstream in 2022. Use the three ingredients, and keep it under 6 sentences.",
     "quiz": [
      {
       "q": "Which three ingredients made modern deep learning take off?",
       "o": [
        "Huge data, GPU computing power, and better methods",
        "Faster Wi-Fi, more programmers, and smaller phones",
        "Rules, experts, and spreadsheets",
        "Cheaper laptops, social media, and email"
       ],
       "a": 0,
       "why": "Data plus compute plus new methods turned an old idea into a powerful one."
      },
      {
       "q": "What happened in 2012 with AlexNet?",
       "o": [
        "A deep network trained on GPUs won an image-recognition contest by a wide margin",
        "ChatGPT launched",
        "The Turing test was passed",
        "The transformer was invented"
       ],
       "a": 0,
       "why": "AlexNet's ImageNet win kicked off the deep learning era."
      },
      {
       "q": "The <b>transformer</b> (2017) matters because…",
       "o": [
        "Almost every modern language model is built on it",
        "It made phones faster",
        "It replaced the internet",
        "It was the first chatbot"
       ],
       "a": 0,
       "why": "Its attention design powers GPT, Claude and BERT."
      },
      {
       "q": "Why were GPUs such a big deal for AI?",
       "o": [
        "They're built for the kind of parallel math neural networks need",
        "They store more files",
        "They make the internet faster",
        "They replace the need for data"
       ],
       "a": 0,
       "why": "Graphics chips do many small calculations at once, which is exactly what training needs."
      },
      {
       "q": "An <b>AI agent</b> is a model that…",
       "o": [
        "Uses tools and takes actions, like browsing, writing code or filling forms",
        "Only labels photos",
        "Works without electricity",
        "Only plays games"
       ],
       "a": 0,
       "why": "Agents go beyond answering. They act."
      },
      {
       "q": "What made AI go mainstream in late 2022?",
       "o": [
        "ChatGPT put a powerful model behind a simple chat box anyone could use",
        "Neural networks were invented",
        "Deep Blue won at chess",
        "The first GPU was made"
       ],
       "a": 0,
       "why": "The tech was ready. An easy interface brought it to everyone."
      },
      {
       "q": "Now that models can be rented by the call, the hard part of most AI projects is…",
       "o": [
        "The last mile: the client's data, workflows, risks and people",
        "Inventing a new model",
        "Buying GPUs",
        "Writing the model from scratch"
       ],
       "a": 0,
       "why": "That last mile is the forward deployed engineer's job."
      },
      {
       "q": "A client asks if they should wait a year for better AI. The best FDE answer is…",
       "o": [
        "Start now on data and process, and build so the model can be swapped later",
        "Yes, wait until AI is perfect",
        "No, and lock into one model forever",
        "AI has stopped improving, so it doesn't matter"
       ],
       "a": 0,
       "why": "Clean data and workflows pay off with any model. Swappable design protects them."
      },
      {
       "q": "In TensorFlow Playground, the spiral only got separated when you…",
       "o": [
        "Added more layers and neurons",
        "Removed all the layers",
        "Changed the colors",
        "Used less data"
       ],
       "a": 0,
       "why": "Deeper networks can learn more complex shapes."
      },
      {
       "q": "AlphaGo beating Lee Sedol in 2016 was notable because…",
       "o": [
        "Go is far harder for computers than chess",
        "It was the first computer game ever",
        "It used no data at all",
        "It was a chatbot"
       ],
       "a": 0,
       "why": "Go's huge number of possible moves made it a major AI milestone."
      }
     ],
     "cards": [
      [
       "GPU",
       "A graphics chip that turned out to be perfect for neural network math."
      ],
      [
       "AlexNet (2012)",
       "The deep network whose ImageNet win kicked off the deep learning era."
      ],
      [
       "Transformer",
       "The 2017 network design behind almost every modern language model."
      ],
      [
       "ChatGPT (Nov 2022)",
       "The launch that took AI mainstream."
      ],
      [
       "AI agent",
       "A model that uses tools and takes actions."
      ],
      [
       "Last mile",
       "Making a model work inside a real business: the FDE's job."
      ]
     ],
     "exam": {
      "comp": "Competency 1: the history and evolution of the AI field, through today",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 2, Fundamentals of GenAI (24%): foundation models, transformers and what GenAI can do",
      "tip": "If a question asks what architecture modern LLMs use, the answer is the transformer."
     },
     "teacher": {
      "notes": [
       "Start with the three ingredients as a recipe card on the board.",
       "Run TensorFlow Playground on the projector and let students call out how many layers to add.",
       "Close with \"what's the last mile?\" Students name one business problem where the model isn't the hard part."
      ]
     },
     "tags": [
      "BACHELOR'S"
     ],
     "turn": {
      "q": "In what year did the transformer paper \"Attention Is All You Need\" appear? Type the year.",
      "a": [
       "2017"
      ],
      "hint": "It is after AlexNet (2012) and AlphaGo (2016).",
      "sol": "2017. It introduced the transformer, the design behind modern language models."
     },
     "img": "media/lesson-cai1001c-1-3.jpg",
     "imgAlt": "Brass desk objects for ai history ii: deep learning, transformers, generative ai and agents (2012 to now), dark walnut study desk",
     "best": {
      "t": "Transformers, the tech behind LLMs (Deep Learning Ch. 5)",
      "u": "https://www.youtube.com/watch?v=wjZofJX0v4M",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 27,
      "yt": {
       "id": "wjZofJX0v4M",
       "t": "Transformers, the tech behind LLMs (Deep Learning Ch. 5)",
       "by": "3Blue1Brown",
       "start": 0
      }
     },
     "refresh": "cai1001c.history2"
    },
    {
     "id": "1-4",
     "t": "The AI project cycle",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-1-4.jpg",
     "imgAlt": "A brass compass and five labeled index cards in a circle on a walnut desk",
     "why": "A gallery owner wants a model to predict which visitors buy art. If you jump straight to building, you will waste weeks. A fixed cycle keeps every AI job on track.",
     "learn": [
      {
       "h": "The five steps",
       "list": [
        "<b>Problem.</b> Say in one sentence what you want predicted or decided and how you will know it worked.",
        "<b>Data.</b> Find and prepare the examples the model will learn from.",
        "<b>Train.</b> Let the algorithm learn patterns from part of the data.",
        "<b>Test.</b> Check it on data it has never seen.",
        "<b>Deploy.</b> Put it to work for real users, then keep watching it."
       ]
      },
      {
       "h": "It is a loop",
       "p": [
        "Testing often shows the data was weak, so you go back a step. After deploying, the world changes and results drift, so you go back again. The cycle repeats."
       ]
      },
      {
       "h": "Most time goes to data",
       "p": [
        "In real projects, finding, cleaning and checking data usually takes more time than choosing a model."
       ]
      }
     ],
     "worked": {
      "setup": "Plan a \"will this visitor buy?\" project for the gallery.",
      "steps": [
       {
        "do": "Problem: predict whether a visitor buys within 30 days. Success: right at least 80 of 100 times on new visitors.",
        "why": "A measurable goal makes testing possible."
       },
       {
        "do": "Data: past visitor records with a yes/no for purchase.",
        "why": "The model needs examples with the answer attached."
       },
       {
        "do": "Train on 80 percent, test on the other 20 percent.",
        "why": "Testing on unseen data shows whether it really learned."
       },
       {
        "do": "Deploy to the front desk tablet and review monthly.",
        "why": "Monitoring catches drift."
       }
      ]
     },
     "turn": {
      "q": "Which step comes right after Train? Type one word.",
      "a": [
       "test",
       "testing"
      ],
      "hint": "Check on data it has never seen.",
      "sol": "Test."
     },
     "field": {
      "client": "In client work",
      "ask": "The first week of any client AI job is the problem and data steps. Writing \"how we will know it worked\" into the plan prevents later arguments."
     },
     "quiz": [
      {
       "q": "What is the first step of the cycle?",
       "o": [
        "Deploy",
        "Define the problem",
        "Buy more computers",
        "Collect any data"
       ],
       "a": 1,
       "why": "You cannot choose data or a model before you know the goal."
      },
      {
       "q": "Why test on data the model has not seen?",
       "o": [
        "To check it learned a real pattern",
        "To make training faster",
        "To hide mistakes",
        "Because it is required by law"
       ],
       "a": 0,
       "why": "Memorizing training data is not learning."
      },
      {
       "q": "After deployment you should:",
       "o": [
        "Stop and never look again",
        "Delete the data",
        "Retrain every minute",
        "Keep monitoring results"
       ],
       "a": 3,
       "why": "The world changes and models can drift."
      },
      {
       "q": "Which usually takes the most time?",
       "o": [
        "Picking a model name",
        "Writing the slide deck",
        "Working with data",
        "Saving the file"
       ],
       "a": 2,
       "why": "Data finding and cleaning dominates real projects."
      },
      {
       "q": "A good problem statement includes:",
       "o": [
        "The model brand",
        "A way to measure success",
        "The server price",
        "The logo"
       ],
       "a": 1,
       "why": "Without a measure you cannot tell if it worked."
      }
     ],
     "cards": [
      [
       "Problem.",
       "Problem."
      ],
      [
       "Data.",
       "Data."
      ],
      [
       "Train.",
       "Train."
      ],
      [
       "Test.",
       "Test."
      ],
      [
       "Deploy.",
       "Deploy."
      ]
     ],
     "best": {
      "t": "Before machine learning",
      "u": "https://developers.google.com/machine-learning/guides/rules-of-ml#before_machine_learning",
      "by": "Google Rules of Machine Learning",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "f-Ly6qMETDY",
       "t": "Machine learning on Google Cloud",
       "by": "Google Cloud Tech"
      }
     },
     "refresh": "cai1001c.cycle"
    },
    {
     "id": "1-5",
     "t": "Supervised, unsupervised and reinforcement learning",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-1-5.jpg",
     "imgAlt": "Three brass keys of different shapes on a leather desk mat",
     "why": "A client has years of sales records and asks, \"Can AI tell us something?\" The right kind of learning depends on whether the data comes with answers.",
     "learn": [
      {
       "h": "Supervised learning",
       "p": [
        "The examples come with answers, called <b>labels</b>. A photo marked \"cat\" is a labeled example. The model learns to predict the label for new inputs. Examples: spam or not spam, house price."
       ]
      },
      {
       "h": "Unsupervised learning",
       "p": [
        "The examples have no labels. The model looks for structure on its own, such as <b>clustering</b> customers into groups that behave alike."
       ]
      },
      {
       "h": "Reinforcement learning",
       "p": [
        "An <b>agent</b> (the learner) acts in a setting and gets a <b>reward</b> or penalty for what it does. Over many tries it learns which actions earn the most reward. Examples: game players, robot movement."
       ]
      },
      {
       "h": "Quick test",
       "p": [
        "Ask: do I have answers? Yes means supervised. No answers and I want groups means unsupervised. A learner that acts and gets scored means reinforcement."
       ]
      }
     ],
     "worked": {
      "setup": "Match each job to a type.",
      "steps": [
       {
        "do": "Predict if a loan will be repaid, using past loans marked repaid or not.",
        "why": "Labels exist, so supervised."
       },
       {
        "do": "Group a gallery's visitors into similar types with no preset groups.",
        "why": "No labels, find structure, so unsupervised."
       },
       {
        "do": "Teach a robot arm to stack boxes by scoring each attempt.",
        "why": "Actions and rewards, so reinforcement."
       }
      ]
     },
     "turn": {
      "q": "You have customer records with no labels and want natural groups. Which type of learning? (one word)",
      "a": [
       "unsupervised"
      ],
      "hint": "No answers attached.",
      "sol": "Unsupervised learning, using clustering."
     },
     "field": {
      "client": "In client work",
      "ask": "Most client problems are supervised, because clients have history with outcomes. Saying \"do you have past examples with the result recorded?\" scopes it fast."
     },
     "quiz": [
      {
       "q": "What is a label?",
       "o": [
        "A file name",
        "A model setting",
        "A chart color",
        "The correct answer attached to an example"
       ],
       "a": 3,
       "why": "Labels are the answers the model learns from in supervised learning."
      },
      {
       "q": "Clustering is an example of:",
       "o": [
        "Supervised learning",
        "Reinforcement learning",
        "Unsupervised learning",
        "Rule writing"
       ],
       "a": 2,
       "why": "It finds groups without labels."
      },
      {
       "q": "Rewards are central to:",
       "o": [
        "Supervised learning",
        "Reinforcement learning",
        "Clustering",
        "Spreadsheets"
       ],
       "a": 1,
       "why": "The agent learns from reward signals."
      },
      {
       "q": "Predicting a house price from past sales with prices is:",
       "o": [
        "Supervised",
        "Unsupervised",
        "Reinforcement",
        "None"
       ],
       "a": 0,
       "why": "Past sales have the price as the label."
      },
      {
       "q": "First question to pick a type of learning:",
       "o": [
        "Which laptop do I own?",
        "What color is the chart?",
        "Is it Monday?",
        "Do I have labeled answers?"
       ],
       "a": 3,
       "why": "Labels decide between supervised and the rest."
      }
     ],
     "cards": [
      [
       "labels",
       "The examples come with answers, called labels."
      ],
      [
       "clustering",
       "The examples have no labels."
      ],
      [
       "agent",
       "An agent (the learner) acts in a setting and gets a reward or penalty for what it does."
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
     "refresh": "cai1001c.paradigms"
    },
    {
     "id": "1-6",
     "t": "Digital literacy: judging sources and AI output",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-1-6.jpg",
     "imgAlt": "A brass magnifying glass over a printed page on a walnut desk",
     "why": "A chatbot hands you a confident paragraph with a statistic. A client will paste it into a report. If you cannot check it, you pass along errors.",
     "learn": [
      {
       "h": "AI can sound sure and be wrong",
       "p": [
        "A language model produces likely-sounding text. Sometimes it states a false fact or invents a source. This is called a <b>hallucination</b>."
       ]
      },
      {
       "h": "A quick check routine",
       "list": [
        "<b>Who</b> is the source, and why would they know?",
        "<b>When</b> was it published? Is it still current?",
        "<b>Evidence:</b> can I find the same fact somewhere reliable?",
        "<b>Check the links.</b> Does the cited page really exist and say that?"
       ]
      },
      {
       "h": "Data sources",
       "p": [
        "Devices that sense and send data over the internet, called the <b>Internet of Things (IoT)</b>, now produce huge amounts of data. More data is not always better data. Ask where it came from and who is missing from it."
       ]
      }
     ],
     "worked": {
      "setup": "A chatbot says \"73 percent of small shops use AI\" and cites a report.",
      "steps": [
       {
        "do": "Search for the report title.",
        "why": "Invented sources often do not exist."
       },
       {
        "do": "If it exists, open it and find the number.",
        "why": "The number may be different or out of context."
       },
       {
        "do": "If you cannot confirm it, leave it out or label it unverified.",
        "why": "Unchecked claims damage trust."
       }
      ]
     },
     "turn": {
      "q": "What do we call a confident false statement produced by an AI model? (one word)",
      "a": [
       "hallucination"
      ],
      "hint": "It starts with h.",
      "sol": "A hallucination."
     },
     "field": {
      "client": "In client work",
      "ask": "Every FDE deliverable gets an accuracy pass. Say how you verified numbers in the handoff so the client knows what to trust."
     },
     "quiz": [
      {
       "q": "A hallucination is:",
       "o": [
        "A slow computer",
        "A false statement the model presents as fact",
        "A kind of chart",
        "A security patch"
       ],
       "a": 1,
       "why": "The model can produce likely-sounding but wrong content."
      },
      {
       "q": "What should you do with a statistic from a chatbot?",
       "o": [
        "Find the original source before using it",
        "Use it as is",
        "Round it up",
        "Ask the chatbot to agree"
       ],
       "a": 0,
       "why": "Chatbots can invent numbers and sources."
      },
      {
       "q": "IoT stands for:",
       "o": [
        "Input Output Table",
        "Index of Tools",
        "Intelligent Online Test",
        "Internet of Things"
       ],
       "a": 3,
       "why": "Connected sensors and devices that send data."
      },
      {
       "q": "More data always means better results.",
       "o": [
        "True always",
        "True only on Mondays",
        "False, quality and coverage matter",
        "False, data is useless"
       ],
       "a": 2,
       "why": "Biased or messy data gives biased or messy models."
      },
      {
       "q": "Which is a source check?",
       "o": [
        "How long the title is",
        "Who published it and when",
        "The font",
        "The page color"
       ],
       "a": 1,
       "why": "Source and date are basic credibility checks."
      }
     ],
     "cards": [
      [
       "hallucination",
       "A language model produces likely-sounding text."
      ],
      [
       "Who",
       "Who is the source, and why would they know?"
      ],
      [
       "When",
       "When was it published? Is it still current?"
      ],
      [
       "Evidence:",
       "can I find the same fact somewhere reliable?"
      ],
      [
       "Check the links.",
       "Check the links."
      ]
     ],
     "best": {
      "t": "Intro to Lateral Reading",
      "u": "https://cor.inquirygroup.org/curriculum/lessons/intro-to-lateral-reading/",
      "by": "Stanford Civic Online Reasoning",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15,
      "yt": {
       "id": "Fm0MpfKIs5w",
       "t": "Evaluating Sources and Fact Checking: Crash Course Navigating Digital Information",
       "by": "CrashCourse"
      }
     },
     "refresh": "cai1001c.literacy"
    }
   ]
  },
  {
   "id": "data",
   "title": "Data",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Where data comes from, licenses and consent, cleaning with pandas, charts with matplotlib, and splitting data to train and test.",
   "learn": [
    {
     "h": "Data is the project",
     "p": [
      "Most time goes to getting, checking and cleaning data. Know where it came from, what the license allows, and who agreed to its use.",
      "Always hold back data the model has never seen to test it honestly."
     ]
    }
   ],
   "terms": [
    [
     "Records the business already keeps",
     "sales, tickets, emails."
    ],
    [
     "Sensors",
     "door counters, temperature, GPS."
    ],
    [
     "Public dataset",
     "Free data from places like Kaggle or government portals."
    ],
    [
     "API",
     "A service that sends data on request, usually JSON."
    ],
    [
     "Missing values",
     "fill them with a sensible value, or drop the row."
    ],
    [
     "Duplicates",
     "remove repeated rows."
    ],
    [
     "Histogram",
     "how values are spread."
    ],
    [
     "Bar chart",
     "compare categories."
    ]
   ],
   "fde": "Most client AI problems are data problems first.",
   "res": [
    {
     "t": "Datasets: data characteristics",
     "u": "https://developers.google.com/machine-learning/crash-course/overfitting/data-characteristics",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "About CC licenses",
     "u": "https://creativecommons.org/cc-licenses/",
     "s": "Creative Commons",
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
     "q": "A door counter that sends numbers to a server is an example of:",
     "o": [
      "Public data",
      "IoT sensor data",
      "Survey data",
      "Unstructured text"
     ],
     "a": 1,
     "why": "Connected sensors produce IoT data."
    },
    {
     "q": "A dataset's <b>license</b> tells you…",
     "o": [
      "What you're allowed to do with it",
      "How big it is",
      "How old it is",
      "Which model to use"
     ],
     "a": 0,
     "why": "Licenses set the rules of use."
    },
    {
     "q": "What does drop_duplicates do?",
     "o": [
      "Deletes the file",
      "Sorts columns",
      "Adds a column",
      "Removes repeated rows"
     ],
     "a": 3,
     "why": "It keeps one copy of identical rows."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Where data comes from",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-2-1.jpg",
     "imgAlt": "Brass filing drawers and a loose stack of paper receipts on a dark desk",
     "why": "A gallery has years of paper receipts, a ticket scanner and a website. Before any model, you must know what data exists and whether it is usable.",
     "learn": [
      {
       "h": "Common sources",
       "list": [
        "<b>Records the business already keeps</b>: sales, tickets, emails.",
        "<b>Sensors</b> (IoT): door counters, temperature, GPS.",
        "<b>Public data</b>: government and research data sets you can download.",
        "<b>Collected on purpose</b>: surveys and forms."
       ]
      },
      {
       "h": "Questions to ask of any data",
       "list": [
        "Who or what is missing from it?",
        "How old is it, and has the world changed?",
        "Are we allowed to use it? (privacy and permission come first)"
       ]
      },
      {
       "h": "Structured and unstructured",
       "p": [
        "<b>Structured</b> data fits tidy rows and columns, like a sales table. <b>Unstructured</b> data does not, like emails, photos and recordings."
       ]
      }
     ],
     "worked": {
      "setup": "List data a gallery could use to predict visitors.",
      "steps": [
       {
        "do": "Ticket scanner logs (structured).",
        "why": "Rows with date, time, ticket type."
       },
       {
        "do": "Visitor survey free-text comments (unstructured).",
        "why": "Needs language tools to analyze."
       },
       {
        "do": "Weather history (public).",
        "why": "Outside data that may explain attendance."
       }
      ]
     },
     "turn": {
      "q": "Photos and emails are structured or unstructured data? (one word)",
      "a": [
       "unstructured"
      ],
      "hint": "They do not fit rows and columns.",
      "sol": "Unstructured."
     },
     "field": {
      "client": "In client work",
      "ask": "Data discovery is a client meeting task: walk their folders and systems and write down what exists, who owns it and what you may use."
     },
     "quiz": [
      {
       "q": "A door counter that sends numbers to a server is an example of:",
       "o": [
        "Public data",
        "IoT sensor data",
        "Survey data",
        "Unstructured text"
       ],
       "a": 1,
       "why": "Connected sensors produce IoT data."
      },
      {
       "q": "First question before using any data:",
       "o": [
        "Are we allowed to use it?",
        "What color is it?",
        "How big is the file name?",
        "Who has the newest laptop?"
       ],
       "a": 0,
       "why": "Permission and privacy come first."
      },
      {
       "q": "A table of sales with columns is:",
       "o": [
        "Unstructured",
        "Audio",
        "Video",
        "Structured"
       ],
       "a": 3,
       "why": "Rows and columns are structured."
      },
      {
       "q": "Old data can mislead because:",
       "o": [
        "Numbers expire",
        "Old data is always wrong",
        "The world may have changed",
        "It uses less memory"
       ],
       "a": 2,
       "why": "Patterns from years ago may no longer hold."
      },
      {
       "q": "Public data sets are:",
       "o": [
        "Always private",
        "Shared openly for anyone to download",
        "Always paid",
        "Only images"
       ],
       "a": 1,
       "why": "They are published for public use, often by governments or researchers."
      }
     ],
     "cards": [
      [
       "Records the business already keeps",
       "sales, tickets, emails."
      ],
      [
       "Sensors",
       "door counters, temperature, GPS."
      ],
      [
       "Public data",
       "government and research data sets you can download."
      ],
      [
       "Collected on purpose",
       "surveys and forms."
      ],
      [
       "Structured",
       "Structured data fits tidy rows and columns, like a sales table."
      ]
     ],
     "best": {
      "t": "Datasets: data characteristics",
      "u": "https://developers.google.com/machine-learning/crash-course/overfitting/data-characteristics",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8
     },
     "refresh": "cai1001c.sources"
    },
    {
     "id": "2-2",
     "t": "Getting data: datasets, APIs, licenses and consent",
     "skill": "Data, compliance",
     "lanes": [
      "S",
      "L"
     ],
     "mins": 35,
     "links": [
      {
       "c": "cts1145",
       "u": "vendors",
       "code": "CTS 1145",
       "t": "Vendors & shared responsibility (this semester)"
      }
     ],
     "why": "Pulling data is easy. Pulling data you're <b>allowed</b> to use is the real skill. FDEs get data from client systems, public datasets and APIs every week, and one unlicensed dataset or one scraped site can sink a project or a client relationship.",
     "learn": [
      {
       "h": "Where data comes from",
       "list": [
        "<b>The client's own systems</b>: CRM, POS, spreadsheets, databases. Usually the most valuable.",
        "<b>Public datasets</b>: Kaggle, government open-data portals (like data.gov or Miami-Dade's open data), research collections.",
        "<b>APIs</b>: a service sends data on request, usually as JSON. Many need a key (a password-like code that identifies your app).",
        "<b>Scraping</b>: pulling data off web pages with code. Often against a site's terms; check before you ever do it."
       ]
      },
      {
       "h": "Licenses: can you use it?",
       "p": [
        "Every dataset has rules. A <b>license</b> says what you're allowed to do with it: some allow anything (public domain), some require credit (attribution), some ban commercial use. \"It was free to download\" doesn't mean \"free to use in a client product.\""
       ]
      },
      {
       "h": "Consent and personal data",
       "p": [
        "If data is about people, ask: did they agree to this use? Privacy laws (like the EU's GDPR and several U.S. state laws) give people rights over their data. The safe habits: collect only what you need, remove PII when you can, and get the client's data permissions in writing."
       ]
      }
     ],
     "analogy": "Music samples. You can hear any song for free, but putting a sample in your track and selling it needs clearance. Some sounds are royalty-free, some need credit, some need a paid license. Data works the same way: being able to download it isn't the same as being allowed to use it.",
     "worked": {
      "setup": "You want Miami home-sale data to improve a client's price estimator.",
      "steps": [
       {
        "do": "Option 1: the client's own closed deals from their CRM.",
        "why": "They own it. Get written permission covering this use, and remove buyer names."
       },
       {
        "do": "Option 2: a Kaggle housing dataset. Open its <b>License</b> section.",
        "why": "If it says \"non-commercial,\" you can practice on it but not ship it in a client product."
       },
       {
        "do": "Option 3: a county open-data portal with public property records.",
        "why": "Usually free to use. Still read the terms and note the date it was pulled."
       },
       {
        "do": "Option 4: scrape a listings site.",
        "why": "Most listing sites ban scraping in their terms of service. Skip it."
       },
       {
        "do": "Write down each source, its license and the date pulled.",
        "why": "When the client or a lawyer asks, you have an answer."
       }
      ],
      "result": "You built from sources you can defend: the client's own data plus public records, with the paperwork to show it."
     },
     "lab": {
      "tool": "Google Colab",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "In Colab, load a public practice dataset straight from the web: <code>tips = pd.read_csv(\"https://raw.githubusercontent.com/mwaskom/seaborn-data/master/tips.csv\")</code> (restaurant bills and tips).",
       "Run <code>tips.head()</code> to see the first rows.",
       "Pull data from a practice API: <code>import requests</code> then <code>users = requests.get(\"https://jsonplaceholder.typicode.com/users\").json()</code>",
       "Turn the JSON into a table: <code>pd.json_normalize(users).head()</code>",
       "Open kaggle.com/datasets, pick any housing dataset, and find its license. Write it in a comment."
      ],
      "check": "You loaded a CSV from a link, turned API JSON into a table, and found a real dataset's license, which is three ways of getting data plus the rule check."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "Marketing wants you to \"grab all the listings from Zillow\" to train a pricing model.",
      "you": [
       "Explain that most listing sites ban scraping in their terms.",
       "Offer legal options: their own closed deals, the MLS feed they already pay for (check its terms), and public county records.",
       "Get the data permissions in writing before you start."
      ],
      "say": "Scraping Zillow would break their terms and put your brand at risk. Let's use your own closed deals and public county records instead. Same idea, no legal headache."
     },
     "explain": "Explain to a client why \"we downloaded it for free\" doesn't mean \"we can use it in our product.\" Use a music sampling example and name two safe data sources.",
     "quiz": [
      {
       "q": "A dataset's <b>license</b> tells you…",
       "o": [
        "What you're allowed to do with it",
        "How big it is",
        "How old it is",
        "Which model to use"
       ],
       "a": 0,
       "why": "Licenses set the rules of use."
      },
      {
       "q": "A Kaggle dataset is marked \"non-commercial.\" You can…",
       "o": [
        "Practice and learn with it, but not ship it in a paid client product",
        "Use it anywhere",
        "Sell it",
        "Ignore the license if you credit it"
       ],
       "a": 0,
       "why": "Non-commercial means no business use."
      },
      {
       "q": "An API key is…",
       "o": [
        "A password-like code that identifies your app to a service",
        "A type of dataset",
        "A chart",
        "A keyboard shortcut"
       ],
       "a": 0,
       "why": "Many APIs require a key to track and limit use."
      },
      {
       "q": "Scraping a listings site is risky mainly because…",
       "o": [
        "Most sites ban it in their terms of service",
        "It's too slow",
        "The data is always fake",
        "Python can't do it"
       ],
       "a": 0,
       "why": "Breaking terms can bring legal and reputation trouble."
      },
      {
       "q": "Usually the most valuable data in a client project is…",
       "o": [
        "The client's own systems (CRM, POS, sales)",
        "Random internet data",
        "Scraped competitor data",
        "Synthetic data only"
       ],
       "a": 0,
       "why": "It's specific to their business, and they own it."
      },
      {
       "q": "Which is a good habit with personal data?",
       "o": [
        "Collect only what you need and remove PII when you can",
        "Keep everything forever",
        "Share it with every vendor",
        "Store it in a public folder"
       ],
       "a": 0,
       "why": "Less personal data means less risk."
      },
      {
       "q": "<code>pd.json_normalize(users)</code> does what?",
       "o": [
        "Turns JSON from an API into a table",
        "Deletes the data",
        "Trains a model",
        "Draws a chart"
       ],
       "a": 0,
       "why": "It flattens labeled JSON into rows and columns."
      },
      {
       "q": "Why write down each data source, its license and the date pulled?",
       "o": [
        "So you can prove you had the right to use it",
        "To make the file bigger",
        "Because models need it",
        "It's not useful"
       ],
       "a": 0,
       "why": "It protects you and the client if anyone asks."
      },
      {
       "q": "GDPR is…",
       "o": [
        "An EU privacy law giving people rights over their data",
        "A Python library",
        "A type of GPU",
        "A data format"
       ],
       "a": 0,
       "why": "It's Europe's main privacy law; many U.S. states have their own."
      }
     ],
     "cards": [
      [
       "Public dataset",
       "Free data from places like Kaggle or government portals."
      ],
      [
       "API",
       "A service that sends data on request, usually JSON."
      ],
      [
       "API key",
       "A password-like code that identifies your app."
      ],
      [
       "License",
       "The rules for what you may do with data."
      ],
      [
       "Scraping",
       "Pulling data off web pages with code. Check the terms first."
      ],
      [
       "Consent",
       "People agreeing to how their data is used."
      ]
     ],
     "exam": {
      "comp": "Competency 3: acquire data sets ethically and legally",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 5 (14%): data governance, data lineage and source citation; Domain 4: legal risks of using data",
      "tip": "\"Data lineage\" means tracking where data came from: exactly the source log you built here."
     },
     "teacher": {
      "notes": [
       "Compare a music sample license with a dataset license.",
       "Live-load the tips CSV and the practice API in Colab.",
       "Have students find and read one Kaggle license."
      ]
     },
     "tags": [
      "BACHELOR'S"
     ],
     "turn": {
      "q": "A dataset license says \"non-commercial use only\". Can you use it in a paid client product? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Paid client work is commercial.",
      "sol": "No. A non-commercial license does not allow commercial use. Ask the owner or find another dataset."
     },
     "img": "media/lesson-cai1001c-2-2.jpg",
     "imgAlt": "Brass desk objects for getting data: datasets, apis, licenses and consent, dark walnut study desk",
     "best": {
      "t": "About CC licenses",
      "u": "https://creativecommons.org/cc-licenses/",
      "by": "Creative Commons",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8
     },
     "refresh": "cai1001c.getdata"
    },
    {
     "id": "2-3",
     "t": "Cleaning and transforming data",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-2-3.jpg",
     "imgAlt": "A soft brass brush and a ledger with crossed-out lines on a walnut desk",
     "why": "The gallery sales table has blank prices, \"N/A\", and a ticket type spelled three ways. A model fed that will learn nonsense.",
     "learn": [
      {
       "h": "Common clean-up",
       "list": [
        "<b>Missing values</b>: fill them with a sensible value, or drop the row.",
        "<b>Duplicates</b>: remove repeated rows.",
        "<b>Inconsistent text</b>: \"VIP\", \"vip\" and \"Vip \" should match.",
        "<b>Outliers</b>: values far from the rest. Check if they are errors or real."
       ]
      },
      {
       "h": "Transforming",
       "p": [
        "Models need numbers. Turning a category such as ticket type into numbers is called <b>encoding</b>. Putting numbers on a similar scale is <b>scaling</b>."
       ]
      },
      {
       "h": "In Python with pandas",
       "p": [
        "<code>pandas</code> is a library for tables. A table in it is a <b>DataFrame</b>. Handy calls: <code>df.isna().sum()</code> counts missing values, <code>df.drop_duplicates()</code> removes repeats, <code>df[\"type\"].str.lower()</code> makes text consistent."
       ]
      }
     ],
     "worked": {
      "setup": "Clean a tiny table.",
      "steps": [
       {
        "do": "df[\"type\"] = df[\"type\"].str.strip().str.lower()",
        "why": "Makes \"VIP \" and \"vip\" the same."
       },
       {
        "do": "df = df.drop_duplicates()",
        "why": "Removes repeated rows."
       },
       {
        "do": "df[\"price\"] = df[\"price\"].fillna(df[\"price\"].median())",
        "why": "Fills blanks with the middle price, which outliers distort less than the average."
       }
      ]
     },
     "turn": {
      "q": "Type the pandas call that counts missing values per column of df.",
      "a": [
       "df.isna().sum()",
       "df.isnull().sum()"
      ],
      "hint": "isna then sum.",
      "sol": "df.isna().sum()"
     },
     "field": {
      "client": "In client work",
      "ask": "Most client data is messy. Showing a before-and-after of the cleaned table builds trust and documents what you changed."
     },
     "quiz": [
      {
       "q": "What does drop_duplicates do?",
       "o": [
        "Deletes the file",
        "Sorts columns",
        "Adds a column",
        "Removes repeated rows"
       ],
       "a": 3,
       "why": "It keeps one copy of identical rows."
      },
      {
       "q": "Why make text lowercase before counting categories?",
       "o": [
        "To save disk space",
        "To encrypt it",
        "So \"VIP\" and \"vip\" count together",
        "To hide errors"
       ],
       "a": 2,
       "why": "Different spellings split one category."
      },
      {
       "q": "Encoding means:",
       "o": [
        "Encrypting data",
        "Turning categories into numbers",
        "Deleting rows",
        "Making charts"
       ],
       "a": 1,
       "why": "Models need numeric input."
      },
      {
       "q": "An outlier is:",
       "o": [
        "A value far from the rest",
        "A missing value",
        "A duplicate row",
        "A column name"
       ],
       "a": 0,
       "why": "Check if it is an error or a real extreme."
      },
      {
       "q": "A pandas table is called a:",
       "o": [
        "DataBook",
        "Sheetlist",
        "Cellmap",
        "DataFrame"
       ],
       "a": 3,
       "why": "DataFrame is the pandas table type."
      }
     ],
     "cards": [
      [
       "Missing values",
       "fill them with a sensible value, or drop the row."
      ],
      [
       "Duplicates",
       "remove repeated rows."
      ],
      [
       "Inconsistent text",
       "\"VIP\", \"vip\" and \"Vip \" should match."
      ],
      [
       "Outliers",
       "values far from the rest."
      ],
      [
       "encoding",
       "Models need numbers."
      ]
     ],
     "best": {
      "t": "Working with missing data: dropping",
      "u": "https://pandas.pydata.org/docs/user_guide/missing_data.html#dropping-missing-data",
      "by": "pandas docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.clean"
    },
    {
     "id": "2-4",
     "t": "Visualizing data",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-2-4.jpg",
     "imgAlt": "A hand-drawn bar chart on graph paper beside a brass ruler on a walnut desk",
     "why": "Before any model, a chart often reveals the problem: a spike, a gap, a column that is almost all one value.",
     "learn": [
      {
       "h": "Pick the chart for the question",
       "list": [
        "<b>Histogram</b>: how values are spread.",
        "<b>Bar chart</b>: compare categories.",
        "<b>Line chart</b>: change over time.",
        "<b>Scatter plot</b>: relationship between two numbers."
       ]
      },
      {
       "h": "Matplotlib in Python",
       "p": [
        "<code>matplotlib</code> draws charts. Example: <code>import matplotlib.pyplot as plt</code> then <code>plt.hist(df[\"price\"])</code> then <code>plt.show()</code>."
       ]
      },
      {
       "h": "Label everything",
       "p": [
        "Give a title and axis labels so a reader knows what they see: <code>plt.title(\"Ticket prices\")</code>."
       ]
      }
     ],
     "worked": {
      "setup": "See if visitors rise with temperature.",
      "steps": [
       {
        "do": "plt.scatter(df[\"temp\"], df[\"visitors\"])",
        "why": "A scatter plot shows relationship between two numbers."
       },
       {
        "do": "plt.xlabel(\"Temperature\"); plt.ylabel(\"Visitors\")",
        "why": "Labels make it readable."
       },
       {
        "do": "plt.show()",
        "why": "Draws the chart."
       }
      ]
     },
     "turn": {
      "q": "Which chart type shows change over time? (two words)",
      "a": [
       "linechart",
       "line chart",
       "line"
      ],
      "hint": "Time on the bottom axis, a connected path.",
      "sol": "A line chart."
     },
     "field": {
      "client": "In client work",
      "ask": "One clear chart in a client meeting often does more than a page of numbers. Keep the title plain: what the chart answers."
     },
     "quiz": [
      {
       "q": "To see how prices are spread, use a:",
       "o": [
        "Pie of dates",
        "Histogram",
        "Line to nowhere",
        "Table of names"
       ],
       "a": 1,
       "why": "A histogram shows the distribution of values."
      },
      {
       "q": "A scatter plot shows:",
       "o": [
        "Relationship between two numbers",
        "Only one category",
        "File sizes",
        "Text meaning"
       ],
       "a": 0,
       "why": "Each point is one example with two values."
      },
      {
       "q": "Matplotlib call to display a chart:",
       "o": [
        "plt.hide()",
        "plt.open()",
        "plt.clean()",
        "plt.show()"
       ],
       "a": 3,
       "why": "show() draws it."
      },
      {
       "q": "Why add axis labels?",
       "o": [
        "To make the file bigger",
        "To fix missing data",
        "So readers know what is measured",
        "They are required to run"
       ],
       "a": 2,
       "why": "Unlabeled charts get misread."
      },
      {
       "q": "Comparing sales across ticket types fits a:",
       "o": [
        "Scatter of one value",
        "Bar chart",
        "Heat of nothing",
        "Word cloud only"
       ],
       "a": 1,
       "why": "Bars compare categories."
      }
     ],
     "cards": [
      [
       "Histogram",
       "how values are spread."
      ],
      [
       "Bar chart",
       "compare categories."
      ],
      [
       "Line chart",
       "change over time."
      ],
      [
       "Scatter plot",
       "relationship between two numbers."
      ]
     ],
     "best": {
      "t": "Quick start: labelling plots",
      "u": "https://matplotlib.org/stable/users/explain/quick_start.html#labelling-plots",
      "by": "Matplotlib docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.viz"
    },
    {
     "id": "2-5",
     "t": "Splitting data into train and test",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-2-5.jpg",
     "imgAlt": "A stack of cards split into two piles with a brass divider on a walnut desk",
     "why": "A model that scores 100 percent on data it has already seen may fail on a new customer. You need honest scoring.",
     "learn": [
      {
       "h": "Two piles",
       "p": [
        "The <b>training set</b> is the data the model learns from. The <b>test set</b> is held back and used only once, at the end, to score it."
       ]
      },
      {
       "h": "Overfitting",
       "p": [
        "<b>Overfitting</b> means the model memorized the training examples, noise included, so it does worse on new data. A big gap between training score and test score is the warning sign."
       ]
      },
      {
       "h": "In scikit-learn",
       "p": [
        "<code>scikit-learn</code> is a popular Python library for classic ML. Splitting: <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)</code>. Here <code>X</code> holds the inputs and <code>y</code> holds the answers. The <code>random_state</code> makes the split repeatable."
       ]
      }
     ],
     "worked": {
      "setup": "Split 1,000 rows 80/20.",
      "steps": [
       {
        "do": "train_test_split(X, y, test_size=0.2, random_state=42)",
        "why": "800 rows to train, 200 to test."
       },
       {
        "do": "Train on X_train, y_train only.",
        "why": "The test rows must stay unseen."
       },
       {
        "do": "Score on X_test, y_test once.",
        "why": "That score estimates real-world performance."
       }
      ]
     },
     "turn": {
      "q": "What word describes a model that memorized training data and fails on new data? (one word)",
      "a": [
       "overfitting",
       "overfit",
       "overfitted"
      ],
      "hint": "Starts with over.",
      "sol": "Overfitting."
     },
     "field": {
      "client": "In client work",
      "ask": "Always ask a client for fresh examples to test on. A score from data the model trained on is not proof."
     },
     "quiz": [
      {
       "q": "The test set is used to:",
       "o": [
        "Train the model",
        "Clean data",
        "Draw charts",
        "Score the model on unseen data"
       ],
       "a": 3,
       "why": "It is held back for an honest score."
      },
      {
       "q": "Overfitting shows up as:",
       "o": [
        "Low on both",
        "Equal on both",
        "High training score, low test score",
        "No scores"
       ],
       "a": 2,
       "why": "The model memorized the training set."
      },
      {
       "q": "In X and y, y holds:",
       "o": [
        "The inputs",
        "The answers (labels)",
        "File names",
        "Chart colors"
       ],
       "a": 1,
       "why": "X is inputs, y is the labels."
      },
      {
       "q": "random_state=42 does what?",
       "o": [
        "Makes the split repeatable",
        "Adds noise",
        "Doubles the data",
        "Speeds up training"
       ],
       "a": 0,
       "why": "A fixed seed gives the same split each run."
      },
      {
       "q": "Common test size:",
       "o": [
        "100 percent",
        "0 percent",
        "Exactly 3 rows",
        "About 20 percent"
       ],
       "a": 3,
       "why": "80/20 is a common starting split."
      }
     ],
     "cards": [
      [
       "training set",
       "The training set is the data the model learns from."
      ],
      [
       "Overfitting",
       "Overfitting means the model memorized the training examples, noise included, so it does worse on new data."
      ]
     ],
     "best": {
      "t": "Datasets: dividing the original dataset",
      "u": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8
     },
     "refresh": "cai1001c.split"
    }
   ]
  },
  {
   "id": "classify",
   "title": "How machines learn and classify",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "What a classifier does, judging it, regression, loss and gradient descent, then linear models, k-nearest neighbors, trees, SVMs, quadratic classifiers and neural networks, all in Python.",
   "learn": [
    {
     "h": "One idea, many models",
     "p": [
      "A classifier learns from labeled examples and predicts a label for new ones. Models differ in the shape of the boundary they draw: a line, a vote of neighbors, a tree, a margin, a curve, or a network.",
      "Compare them on the same split with the same metric, and prefer the simplest one that works."
     ]
    }
   ],
   "terms": [
    [
     "classifier",
     "A classifier is a model that puts each input into one of several named groups called classes."
    ],
    [
     "Features",
     "Features are the measurable inputs about each example (age, price, word counts)."
    ],
    [
     "Accuracy",
     "Right answers ÷ all answers. Misleading with imbalance."
    ],
    [
     "Confusion matrix",
     "A 2×2 table of predictions vs. truth: TP, FP, FN, TN."
    ],
    [
     "Supervised learning",
     "Learning from examples that have the right answer attached."
    ],
    [
     "Classification",
     "Predicting a category: spam/not spam, hot/cold lead."
    ],
    [
     "Loss function",
     "One number for how wrong the model is."
    ],
    [
     "Gradient descent",
     "Small steps downhill to lower the loss."
    ]
   ],
   "fde": "You choose and defend the simplest model that meets the business number.",
   "res": [
    {
     "t": "Classification: thresholds and the confusion matrix",
     "u": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "Accuracy, recall, precision and related metrics",
     "u": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "Linear regression",
     "u": "https://developers.google.com/machine-learning/crash-course/linear-regression",
     "s": "Google ML Crash Course",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A class is:",
     "o": [
      "A school course",
      "One of the groups the model can output",
      "A Python file",
      "A chart type"
     ],
     "a": 1,
     "why": "Classification chooses among classes."
    },
    {
     "q": "95 of 100 leads never buy. A model that always says \"won't buy\" is how accurate?",
     "o": [
      "95%",
      "5%",
      "50%",
      "100%"
     ],
     "a": 0,
     "why": "It's right about the 95 non-buyers. That's why accuracy alone can lie."
    },
    {
     "q": "Predicting whether an email is spam is…",
     "o": [
      "Classification",
      "Regression",
      "Clustering",
      "Reinforcement learning"
     ],
     "a": 0,
     "why": "The answer is a category: spam or not."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "What a classifier does",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-3-1.jpg",
     "imgAlt": "Sorting trays with brass labels and small wooden tokens on a walnut desk",
     "why": "A client wants support emails sorted into billing, shipping and complaints. That is classification.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "A <b>classifier</b> is a model that puts each input into one of several named groups called <b>classes</b>. Two classes (yes/no) is <b>binary</b> classification."
       ]
      },
      {
       "h": "Features and labels",
       "p": [
        "<b>Features</b> are the measurable inputs about each example (age, price, word counts). The <b>label</b> is the class we want to predict."
       ]
      },
      {
       "h": "The usual code shape",
       "p": [
        "In scikit-learn nearly every model follows three steps: <code>model = SomeModel()</code>, <code>model.fit(X_train, y_train)</code>, then <code>model.predict(X_test)</code>. Score with <code>accuracy_score(y_test, predictions)</code> from <code>sklearn.metrics</code>."
       ]
      },
      {
       "h": "Accuracy is not everything",
       "p": [
        "If 99 of 100 emails are not fraud, a model that always says \"not fraud\" is 99 percent accurate and useless. Look at which mistakes the model makes."
       ]
      }
     ],
     "worked": {
      "setup": "Classify iris flowers (a small built-in practice data set).",
      "steps": [
       {
        "do": "from sklearn.datasets import load_iris; X, y = load_iris(return_X_y=True)",
        "why": "Loads measurements (features) and species (labels)."
       },
       {
        "do": "Split with train_test_split.",
        "why": "Keep a test pile unseen."
       },
       {
        "do": "model.fit(X_train, y_train); model.predict(X_test)",
        "why": "Learn, then predict."
       }
      ]
     },
     "turn": {
      "q": "Type the method that makes a scikit-learn model learn from training data (include the dot).",
      "a": [
       ".fit",
       "model.fit",
       "fit",
       "model.fit(x_train,y_train)"
      ],
      "hint": "Three verbs in the pattern: fit, predict, score.",
      "sol": "model.fit(X_train, y_train)"
     },
     "field": {
      "client": "In client work",
      "ask": "Always ask what a wrong answer costs. A missed fraud and a false alarm are different costs, so accuracy alone is not the metric."
     },
     "quiz": [
      {
       "q": "A class is:",
       "o": [
        "A school course",
        "One of the groups the model can output",
        "A Python file",
        "A chart type"
       ],
       "a": 1,
       "why": "Classification chooses among classes."
      },
      {
       "q": "Features are:",
       "o": [
        "The measurable inputs",
        "The answers",
        "The test set",
        "The accuracy score"
       ],
       "a": 0,
       "why": "Labels are the answers; features are inputs."
      },
      {
       "q": "predict() is used to:",
       "o": [
        "Train the model",
        "Split the data",
        "Draw a chart",
        "Output classes for new inputs"
       ],
       "a": 3,
       "why": "After fit, predict applies what was learned."
      },
      {
       "q": "Why can 99 percent accuracy mislead?",
       "o": [
        "Accuracy is always wrong",
        "It means overfitting",
        "If one class is rare, always guessing the common one scores high",
        "It is a typo"
       ],
       "a": 2,
       "why": "Class imbalance hides useless models."
      },
      {
       "q": "Binary classification has:",
       "o": [
        "One class",
        "Two classes",
        "Ten classes",
        "No labels"
       ],
       "a": 1,
       "why": "Yes/no style."
      }
     ],
     "cards": [
      [
       "classifier",
       "A classifier is a model that puts each input into one of several named groups called classes."
      ],
      [
       "Features",
       "Features are the measurable inputs about each example (age, price, word counts)."
      ]
     ],
     "best": {
      "t": "Classification: thresholds and the confusion matrix",
      "u": "https://developers.google.com/machine-learning/crash-course/classification/thresholding",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.classifier"
    },
    {
     "id": "3-2",
     "t": "Judging a classifier: accuracy, confusion matrix, precision and recall",
     "skill": "Quality control",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 40,
     "links": [
      {
       "c": "cai2100c",
       "u": "eval",
       "code": "CAI 2100C",
       "t": "Evaluation & deployment (Summer)"
      },
      {
       "c": "sta2023",
       "u": "tests",
       "code": "STA 2023",
       "t": "Type I and II errors (Fall)"
      }
     ],
     "why": "Before you build classifiers, you need to know how to <b>grade</b> them, because \"95% accurate\" can be a total lie. Clients don't care about accuracy; they care about which mistakes cost money. This lesson is how you translate a model's mistakes into dollars.",
     "learn": [
      {
       "h": "Accuracy and its trap",
       "p": [
        "<b>Accuracy</b> = right answers ÷ all answers. Sounds perfect, but if 95 of 100 leads never buy, a model that says \"nobody buys\" every time is 95% accurate and completely useless. Lopsided data like that is called <b>class imbalance</b>."
       ]
      },
      {
       "h": "The confusion matrix",
       "p": [
        "A <b>confusion matrix</b> is a 2×2 table of every prediction vs. the truth:"
       ],
       "list": [
        "<b>True positive (TP)</b>: said \"will buy,\" and they bought.",
        "<b>False positive (FP)</b>: said \"will buy,\" but they didn't. A false alarm.",
        "<b>False negative (FN)</b>: said \"won't buy,\" but they did. A missed opportunity.",
        "<b>True negative (TN)</b>: said \"won't buy,\" and they didn't."
       ]
      },
      {
       "h": "Precision and recall",
       "list": [
        "<b>Precision</b> = TP ÷ (TP + FP). \"When the model says yes, how often is it right?\" High precision = few false alarms.",
        "<b>Recall</b> = TP ÷ (TP + FN). \"Of all the real yeses, how many did we catch?\" High recall = few misses.",
        "<b>F1 score</b> blends the two into one number."
       ],
       "p": [
        "You usually trade one for the other. The business decides which mistake hurts more."
       ]
      }
     ],
     "analogy": "A trade alert system. <b>Precision</b> is how many alerts were real setups: low precision means you're spammed with fakes and stop trusting it. <b>Recall</b> is how many real setups it caught: low recall means you missed the big move. A scalper who acts on every alert wants precision; someone who can't afford to miss a breakout wants recall.",
     "worked": {
      "setup": "A lead model scored 1,000 leads. 100 actually bought. The model said \"will buy\" for 80 leads, and 60 of those really bought.",
      "steps": [
       {
        "do": "TP = 60 (said yes, bought). FP = 80 − 60 = <b>20</b> (said yes, didn't).",
        "why": "Split the model's \"yes\" pile into right and wrong."
       },
       {
        "do": "FN = 100 − 60 = <b>40</b> (bought, but model said no).",
        "why": "100 real buyers, the model caught 60, so it missed 40."
       },
       {
        "do": "TN = 1,000 − 60 − 20 − 40 = <b>880</b>.",
        "why": "Everything left is a correct \"no.\""
       },
       {
        "do": "Accuracy = (60 + 880) ÷ 1,000 = <b>94%</b>. Precision = 60 ÷ 80 = <b>75%</b>. Recall = 60 ÷ 100 = <b>60%</b>.",
        "why": "94% sounds great, but the model misses 4 in 10 real buyers."
       },
       {
        "do": "Ask the client: is a missed buyer (FN) or a wasted call (FP) more expensive?",
        "why": "A missed $15,000 commission beats a 5-minute call, so push recall up even if precision drops."
       }
      ],
      "result": "You turned \"94% accurate\" into a business decision: tune for recall, because missed buyers cost the most."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Make fake predictions: <code>y_true = [1]*10 + [0]*90</code> and <code>y_pred = [1]*6 + [0]*4 + [1]*5 + [0]*85</code>",
       "<code>from sklearn.metrics import confusion_matrix, accuracy_score, precision_score, recall_score</code>",
       "Print <code>confusion_matrix(y_true, y_pred)</code> and find TP, FP, FN and TN in the grid.",
       "Print accuracy, precision and recall for the same pair.",
       "Now try the lazy model: <code>y_lazy = [0]*100</code>. Check its accuracy and recall. Write a comment on what this proves."
      ],
      "check": "Your real model shows 6 TP, 5 FP, 4 FN and 85 TN, with precision 0.55 and recall 0.6. The lazy model is 90% accurate with 0 recall: accuracy alone lies."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "A vendor brags their lead scorer is \"96% accurate.\"",
      "you": [
       "Ask what share of leads actually buy (if only 4% do, 96% is the lazy model).",
       "Ask for the confusion matrix, precision and recall.",
       "Ask which mistake costs the brokerage more, and score the model on that."
      ],
      "say": "If only 4% of your leads buy, a model that says \"no\" to everyone is 96% accurate. Let's see how many real buyers it actually catches."
     },
     "explain": "Explain precision vs. recall to a brokerage owner using missed buyers and wasted calls. Then say which one you'd push up for them, and why.",
     "quiz": [
      {
       "q": "95 of 100 leads never buy. A model that always says \"won't buy\" is how accurate?",
       "o": [
        "95%",
        "5%",
        "50%",
        "100%"
       ],
       "a": 0,
       "why": "It's right about the 95 non-buyers. That's why accuracy alone can lie."
      },
      {
       "q": "A <b>false positive</b> is when the model…",
       "o": [
        "Says yes, but the truth is no",
        "Says no, but the truth is yes",
        "Says yes, and it's right",
        "Refuses to answer"
       ],
       "a": 0,
       "why": "A false alarm."
      },
      {
       "q": "<b>Recall</b> answers…",
       "o": [
        "Of all the real yeses, how many did we catch?",
        "When the model says yes, how often is it right?",
        "How fast is the model?",
        "How much data do we have?"
       ],
       "a": 0,
       "why": "Recall = TP ÷ (TP + FN)."
      },
      {
       "q": "<b>Precision</b> answers…",
       "o": [
        "When the model says yes, how often is it right?",
        "Of all the real yeses, how many did we catch?",
        "How many rows are in the test set?",
        "How many features are used?"
       ],
       "a": 0,
       "why": "Precision = TP ÷ (TP + FP)."
      },
      {
       "q": "TP = 30, FP = 10. Precision is…",
       "o": [
        "75%",
        "30%",
        "25%",
        "40%"
       ],
       "a": 0,
       "why": "30 ÷ (30 + 10) = 0.75."
      },
      {
       "q": "TP = 30, FN = 20. Recall is…",
       "o": [
        "60%",
        "40%",
        "75%",
        "30%"
       ],
       "a": 0,
       "why": "30 ÷ (30 + 20) = 0.6."
      },
      {
       "q": "For a brokerage, missing a real buyer costs far more than a wasted call. You should prioritize…",
       "o": [
        "Recall",
        "Precision",
        "Accuracy only",
        "Speed"
       ],
       "a": 0,
       "why": "Catch more real buyers, even with some extra false alarms."
      },
      {
       "q": "A spam filter that sends real client emails to spam has a problem with…",
       "o": [
        "False positives (low precision)",
        "False negatives",
        "Recall only",
        "Nothing"
       ],
       "a": 0,
       "why": "It's flagging good emails as spam: false alarms."
      },
      {
       "q": "When one class is rare (like 4% buyers), the data has…",
       "o": [
        "Class imbalance",
        "Overfitting",
        "Too many features",
        "No labels"
       ],
       "a": 0,
       "why": "Lopsided classes make accuracy misleading."
      },
      {
       "q": "The F1 score is…",
       "o": [
        "One number that blends precision and recall",
        "The accuracy on training data",
        "The number of features",
        "A type of chart"
       ],
       "a": 0,
       "why": "It balances both."
      }
     ],
     "cards": [
      [
       "Accuracy",
       "Right answers ÷ all answers. Misleading with imbalance."
      ],
      [
       "Confusion matrix",
       "A 2×2 table of predictions vs. truth: TP, FP, FN, TN."
      ],
      [
       "False positive",
       "Said yes, truth was no. A false alarm."
      ],
      [
       "False negative",
       "Said no, truth was yes. A miss."
      ],
      [
       "Precision",
       "When it says yes, how often it's right."
      ],
      [
       "Recall",
       "Of all real yeses, how many it caught."
      ],
      [
       "Class imbalance",
       "One outcome is much rarer than the other."
      ]
     ],
     "exam": {
      "comp": "Competency 4: evaluate classification algorithms",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): model performance metrics (accuracy, precision, recall, F1)",
      "tip": "\"Cost of missing a case is high\" (fraud, disease, buyers) → recall. \"Cost of false alarms is high\" (spam) → precision."
     },
     "teacher": {
      "notes": [
       "Build a human confusion matrix: students stand in four corners.",
       "Work the 1,000-lead example on the board.",
       "Debate: precision or recall for spam, fraud, cancer screening, leads."
      ]
     },
     "tags": [
      "BACHELOR'S"
     ],
     "turn": {
      "q": "A model flags 10 emails as spam and 8 really are spam. What is its precision? Type a decimal like 0.5.",
      "a": [
       "0.8",
       "0.80",
       "80%",
       "8/10"
      ],
      "hint": "Precision = true positives / everything flagged.",
      "sol": "Precision = 8 / 10 = 0.8."
     },
     "img": "media/lesson-cai1001c-3-2.jpg",
     "imgAlt": "Brass desk objects for judging a classifier: accuracy, confusion matrix, precision and recall, dark walnut study desk",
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
     "refresh": "cai1001c.judging"
    },
    {
     "id": "3-3",
     "t": "Supervised learning: classification vs. regression",
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "links": [
      {
       "c": "cai2100c",
       "u": "models",
       "code": "CAI 2100C",
       "t": "Classification models (Summer)"
      }
     ],
     "why": "Most business AI is <b>supervised learning</b>, and every supervised project is one of two kinds. Name the kind correctly in the first meeting and you've already picked half the toolbox, the way to measure success, and how to explain results.",
     "learn": [
      {
       "h": "Supervised learning",
       "p": [
        "<b>Supervised learning</b> means the model learns from examples that already have the right answer attached, the way a student learns from a workbook with an answer key."
       ]
      },
      {
       "h": "Two kinds of answers",
       "list": [
        "<b>Classification</b>: the answer is a <b>category</b>. Spam or not spam. Hot, warm or cold lead. Which room is in this photo.",
        "<b>Regression</b>: the answer is a <b>number</b> on a scale. Sale price. Days until a listing sells. Tomorrow's sales."
       ],
       "ex": "\"Will this lead buy?\" (yes/no) is classification. \"How much will they spend?\" (a dollar amount) is regression."
      },
      {
       "h": "Why the kind matters",
       "list": [
        "It decides which models you try.",
        "It decides how you score them: classification counts right vs. wrong answers; regression measures how far off the numbers are.",
        "It decides how you explain results: \"right 9 times out of 10\" vs. \"usually within $25,000.\""
       ]
      }
     ],
     "analogy": "Trading. \"Will this setup be a win or a loss?\" is <b>classification</b>: two buckets. \"How many points will this trade make?\" is <b>regression</b>: a number. Same chart, two very different questions, and you'd judge your predictions differently for each.",
     "worked": {
      "setup": "A brokerage owner fires off five wishes. Sort each one.",
      "steps": [
       {
        "do": "\"Flag listings likely to sit over 90 days\" → <b>classification</b> (yes/no).",
        "why": "The answer is a bucket: over 90 days or not."
       },
       {
        "do": "\"Predict how many days each listing will sit\" → <b>regression</b>.",
        "why": "The answer is a number on a scale."
       },
       {
        "do": "\"Tag each photo as kitchen, bath, pool or view\" → <b>classification</b> (several categories).",
        "why": "More than two buckets is still classification."
       },
       {
        "do": "\"Estimate next month's commission total\" → <b>regression</b>.",
        "why": "A dollar amount."
       },
       {
        "do": "\"Group our buyers into types\" → <b>neither</b>. That's unsupervised (next lesson).",
        "why": "There's no answer key. The model has to find the groups itself."
       }
      ],
      "result": "Five wishes, sorted in a minute. Now each one has a clear path, and one needs a different approach entirely."
     },
     "lab": {
      "tool": "TensorFlow Playground",
      "u": "https://playground.tensorflow.org/",
      "mins": 15,
      "steps": [
       "Open TensorFlow Playground. At the top, <b>Problem type</b> is set to <b>Classification</b>. The dots are orange or blue: two categories.",
       "Press play on the two-blob dataset. Watch the model color the background to split the two groups.",
       "Change <b>Problem type</b> to <b>Regression</b>. Now the dots are shades on a scale, not two buckets.",
       "Press play again. Notice the output becomes a smooth gradient instead of a hard split.",
       "Write one business question for each problem type."
      ],
      "check": "You can say in one sentence why the classification output has a boundary and the regression output is a smooth scale."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner says: \"I want AI to predict how good each lead is.\"",
      "you": [
       "Ask what \"how good\" means to them: buy or not buy (classification), or how much they'll spend (regression)?",
       "Check which answer they actually track in their CRM.",
       "Pick the version their data supports, and say how you'll measure it."
      ],
      "say": "Do you want a yes-or-no (\"will they buy?\") or a number (\"how much will they spend?\")? They're two different builds, and your CRM history decides which one we can do well."
     },
     "explain": "Explain classification vs. regression to a gym owner using two questions about their members.",
     "quiz": [
      {
       "q": "Predicting whether an email is spam is…",
       "o": [
        "Classification",
        "Regression",
        "Clustering",
        "Reinforcement learning"
       ],
       "a": 0,
       "why": "The answer is a category: spam or not."
      },
      {
       "q": "Predicting a condo's sale price is…",
       "o": [
        "Regression",
        "Classification",
        "Clustering",
        "Robotics"
       ],
       "a": 0,
       "why": "The answer is a number on a scale."
      },
      {
       "q": "Supervised learning needs…",
       "o": [
        "Examples with the right answers attached",
        "No data at all",
        "Only images",
        "A robot"
       ],
       "a": 0,
       "why": "The answer key is what \"supervises\" the learning."
      },
      {
       "q": "Tagging photos as kitchen, bath, pool or view is…",
       "o": [
        "Classification with several categories",
        "Regression",
        "Unsupervised clustering",
        "Not machine learning"
       ],
       "a": 0,
       "why": "More than two buckets is still classification."
      },
      {
       "q": "Which question is regression?",
       "o": [
        "How many days will this listing sit on the market?",
        "Will this listing sell in 90 days, yes or no?",
        "Is this photo a kitchen?",
        "Is this lead hot or cold?"
       ],
       "a": 0,
       "why": "Days on market is a number."
      },
      {
       "q": "How do you usually describe a regression model's quality to a client?",
       "o": [
        "\"It's usually within $25,000\"",
        "\"It's right 9 times out of 10\"",
        "\"It found 4 groups\"",
        "\"It got a reward of 100\""
       ],
       "a": 0,
       "why": "Regression is judged by how far off the numbers are."
      },
      {
       "q": "\"Group our buyers into types\" with no labels is…",
       "o": [
        "Unsupervised learning, not supervised",
        "Regression",
        "Classification",
        "A spreadsheet formula"
       ],
       "a": 0,
       "why": "No answer key means unsupervised."
      },
      {
       "q": "\"Will this trade be a win or a loss?\" is…",
       "o": [
        "Classification",
        "Regression",
        "Clustering",
        "Generative AI"
       ],
       "a": 0,
       "why": "Two buckets: win or loss."
      },
      {
       "q": "Why decide classification vs. regression early in a project?",
       "o": [
        "It picks the models, how you score them and how you explain results",
        "It sets the price of the cloud server",
        "It decides the app's colors",
        "It doesn't matter until the end"
       ],
       "a": 0,
       "why": "The kind of answer shapes the whole build."
      }
     ],
     "cards": [
      [
       "Supervised learning",
       "Learning from examples that have the right answer attached."
      ],
      [
       "Classification",
       "Predicting a category: spam/not spam, hot/cold lead."
      ],
      [
       "Regression",
       "Predicting a number: price, days, dollars."
      ],
      [
       "Label",
       "The right answer attached to a training example."
      ],
      [
       "Multi-class",
       "Classification with more than two categories."
      ]
     ],
     "exam": {
      "comp": "Competency 1: types of machine learning, supervised (classification and regression)",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): supervised learning; choosing classification vs. regression for a use case",
      "tip": "Look at the answer's type: a category means classification, a number means regression."
     },
     "teacher": {
      "notes": [
       "Rapid-fire: read business questions aloud; students hold up C or R.",
       "Toggle Problem type in Playground on the projector.",
       "Point out that \"how good is this lead\" is ambiguous on purpose."
      ]
     },
     "tags": [
      "BACHELOR'S"
     ],
     "turn": {
      "q": "Predicting the price of a house in dollars: classification or regression? Type one word.",
      "a": [
       "regression"
      ],
      "hint": "Is the answer a category or a number?",
      "sol": "Regression, because the answer is a number."
     },
     "img": "media/lesson-cai1001c-3-3.jpg",
     "imgAlt": "Brass desk objects for supervised learning: classification vs. regression, dark walnut study desk",
     "best": {
      "t": "Linear regression",
      "u": "https://developers.google.com/machine-learning/crash-course/linear-regression",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "W01tIRP_Rqs",
       "t": "Supervised vs. Unsupervised Learning",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai1001c.regression"
    },
    {
     "id": "3-4",
     "t": "How networks learn: loss, gradient descent and overfitting",
     "skill": "Applied AI",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "links": [
      {
       "c": "mac1105",
       "u": "functions",
       "code": "MAC 1105",
       "t": "Functions & graphs: slope (Summer)"
      },
      {
       "c": "cai2100c",
       "u": "eval",
       "code": "CAI 2100C",
       "t": "Evaluation & deployment (Summer)"
      }
     ],
     "why": "When a client's model looks amazing in the demo and falls apart in real life, the cause is almost always <b>overfitting</b>. Knowing how models learn, and how they fool you, is what separates an FDE who ships working systems from one who ships impressive demos.",
     "learn": [
      {
       "h": "Loss: how wrong is it?",
       "p": [
        "A <b>loss function</b> gives one number for how wrong the model's predictions are right now. High loss = very wrong. Training is all about pushing that number down."
       ]
      },
      {
       "h": "Gradient descent: walking downhill",
       "p": [
        "Picture the loss as a hilly landscape and the model standing somewhere on it. <b>Gradient descent</b> checks which direction is downhill (the <b>gradient</b>, or slope) and takes a small step that way, over and over, until it reaches a low spot.",
        "The size of each step is the <b>learning rate</b>. Too big and it overshoots the valley; too small and it takes forever. One full pass through the training data is an <b>epoch</b>."
       ]
      },
      {
       "h": "Overfitting vs. underfitting",
       "list": [
        "<b>Overfitting</b>: the model memorizes the training data, including its noise, and fails on new data. Great test scores on old data, bad in real life.",
        "<b>Underfitting</b>: the model is too simple to catch the real pattern. Bad everywhere.",
        "The fix starts with a <b>test set</b>: data held back from training. Watch training loss and test loss together. If training loss keeps dropping while test loss starts rising, it's overfitting."
       ]
      }
     ],
     "analogy": "Backtesting a trading strategy. Tweak your rules until they would have nailed every trade last year, and you've probably <b>overfit</b>: your rules memorized last year's noise. Run it live this year and it bleeds. Real traders hold out data they never tuned on (a <b>test set</b>) and forward-test before risking money. Same discipline for ML.",
     "worked": {
      "setup": "You train a model to predict which leads will close. Here's what the numbers do over training.",
      "steps": [
       {
        "do": "Epochs 1 to 10: training loss and test loss both drop.",
        "why": "The model is learning real patterns that work on new data too."
       },
       {
        "do": "Epochs 10 to 30: training loss keeps dropping, but test loss flattens, then rises.",
        "why": "It has started memorizing quirks of the training leads that don't hold for new ones."
       },
       {
        "do": "Stop around epoch 10 (this is called <b>early stopping</b>).",
        "why": "That's where the model was best on data it hadn't seen."
       },
       {
        "do": "Other fixes: more data, a simpler model, or fewer features.",
        "why": "Each makes memorizing harder and real patterns easier to find."
       },
       {
        "do": "Report the <b>test</b> score to the client, never the training score.",
        "why": "The test score is the honest preview of real-life performance."
       }
      ],
      "result": "You shipped the epoch-10 model, and you can tell the client honestly how it should perform on next month's leads."
     },
     "lab": {
      "tool": "TensorFlow Playground",
      "u": "https://playground.tensorflow.org/",
      "mins": 20,
      "steps": [
       "Pick the two-blob dataset. Set <b>Noise</b> to 50 and <b>Ratio of training to test data</b> to 10%.",
       "Build a big network: 4 hidden layers of 8 neurons.",
       "Press play and watch the two loss numbers (top right): <b>Training loss</b> and <b>Test loss</b>.",
       "Let it run a while. See the decision boundary get weird and squiggly around single dots, and test loss creep up.",
       "Now try a small network (1 layer, 2 neurons) on the same data and compare the test loss.",
       "Bonus: set the learning rate to 3 or 10 and watch it bounce around."
      ],
      "check": "You saw the big network's test loss end higher than the small network's, even though its training loss was lower. That's overfitting with your own eyes."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "A vendor shows a lead model that's \"99% accurate.\" The owner is ready to sign.",
      "you": [
       "Ask: 99% on what data? Training data or a held-out test set?",
       "Ask for results on the brokerage's own recent leads the model never saw.",
       "Suggest a 30-day trial scored on new leads before signing."
      ],
      "say": "99% on data it trained on doesn't tell us much. Let's see how it does on your last month of leads it's never seen. That's the number that matters."
     },
     "explain": "Explain overfitting to a trader using backtesting, then give two ways to catch or prevent it.",
     "quiz": [
      {
       "q": "A <b>loss function</b> measures…",
       "o": [
        "How wrong the model's predictions are",
        "How fast the server is",
        "How many layers there are",
        "How much the data costs"
       ],
       "a": 0,
       "why": "Lower loss = less wrong."
      },
      {
       "q": "Gradient descent improves a model by…",
       "o": [
        "Taking small steps in the direction that lowers the loss",
        "Adding random layers",
        "Deleting bad data",
        "Asking a human each step"
       ],
       "a": 0,
       "why": "It walks downhill on the loss landscape."
      },
      {
       "q": "The <b>learning rate</b> controls…",
       "o": [
        "How big each step of gradient descent is",
        "How many users the model has",
        "The number of features",
        "How often data is backed up"
       ],
       "a": 0,
       "why": "Too big overshoots, too small crawls."
      },
      {
       "q": "Training loss keeps falling while test loss rises. This is…",
       "o": [
        "Overfitting",
        "Underfitting",
        "Perfect training",
        "A data leak fix"
       ],
       "a": 0,
       "why": "It's memorizing training quirks that don't generalize."
      },
      {
       "q": "A model that does badly on both training and test data is…",
       "o": [
        "Underfitting: too simple",
        "Overfitting",
        "Ready to ship",
        "Hallucinating"
       ],
       "a": 0,
       "why": "Too simple to catch even the real pattern."
      },
      {
       "q": "Which number should you report to a client?",
       "o": [
        "The score on held-out test data",
        "The score on training data",
        "The highest number you saw",
        "The loss at epoch 1"
       ],
       "a": 0,
       "why": "Test performance is the honest preview of real life."
      },
      {
       "q": "Tweaking a trading strategy until it would have won every trade last year risks…",
       "o": [
        "Overfitting to last year's noise",
        "Underfitting",
        "A better live result",
        "Nothing"
       ],
       "a": 0,
       "why": "It memorized the past instead of learning a real edge."
      },
      {
       "q": "Stopping training when test loss starts to rise is called…",
       "o": [
        "Early stopping",
        "Gradient ascent",
        "Clustering",
        "Grounding"
       ],
       "a": 0,
       "why": "You keep the model from the point it was best on new data."
      },
      {
       "q": "Which helps reduce overfitting?",
       "o": [
        "More data or a simpler model",
        "Training forever",
        "Removing the test set",
        "Raising the learning rate to 100"
       ],
       "a": 0,
       "why": "Both make memorizing harder."
      },
      {
       "q": "One full pass through all the training data is called an…",
       "o": [
        "Epoch",
        "Agent",
        "Anomaly",
        "API"
       ],
       "a": 0,
       "why": "Models usually train for many epochs."
      }
     ],
     "cards": [
      [
       "Loss function",
       "One number for how wrong the model is."
      ],
      [
       "Gradient descent",
       "Small steps downhill to lower the loss."
      ],
      [
       "Learning rate",
       "The size of each step."
      ],
      [
       "Epoch",
       "One full pass through the training data."
      ],
      [
       "Overfitting",
       "Memorizes training data, fails on new data."
      ],
      [
       "Underfitting",
       "Too simple, bad everywhere."
      ],
      [
       "Early stopping",
       "Stop training when test loss starts rising."
      ]
     ],
     "exam": {
      "comp": "Competency 1 and 4: how models are trained and evaluated",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): the ML development lifecycle, overfitting vs. underfitting, model evaluation",
      "tip": "\"Performs well in training but poorly in production\" = overfitting. Every time."
     },
     "teacher": {
      "notes": [
       "Blindfolded \"walk downhill\" demo for gradient descent.",
       "Backtest story: show a strategy that fit perfectly and failed live.",
       "Run the overfitting Playground setup and have students predict the test loss before pressing play."
      ]
     },
     "tags": [
      "BACHELOR'S"
     ],
     "turn": {
      "q": "A model scores 99% on its training data and 70% on new data. What is this problem called? Type one word.",
      "a": [
       "overfitting"
      ],
      "hint": "The model memorized the training set.",
      "sol": "Overfitting: it learned the training data, noise included, and does not generalize."
     },
     "img": "media/lesson-cai1001c-3-4.jpg",
     "imgAlt": "Brass desk objects for how networks learn: loss, gradient descent and overfitting, dark walnut study desk",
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
     "refresh": "cai1001c.gradient"
    },
    {
     "id": "3-5",
     "t": "Linear classifiers",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-3-5.jpg",
     "imgAlt": "A brass straight ruler laid between two groups of coins on a walnut desk",
     "why": "Sometimes a straight line really can separate good loans from bad. It is the simplest model and the best first try.",
     "learn": [
      {
       "h": "A line that splits the data",
       "p": [
        "A <b>linear classifier</b> draws a straight boundary (a line in 2D, a flat plane in more dimensions) between classes. Points on one side get one class, the other side gets the other."
       ]
      },
      {
       "h": "Logistic regression",
       "p": [
        "Despite the name, <b>logistic regression</b> is a classifier. It gives a probability between 0 and 1 for a class, and picks a class by a cutoff such as 0.5. In scikit-learn: <code>from sklearn.linear_model import LogisticRegression</code>."
       ]
      },
      {
       "h": "Strengths and limits",
       "p": [
        "Fast, easy to explain, hard to overfit. But it cannot separate data that needs a curved boundary."
       ]
      }
     ],
     "worked": {
      "setup": "Train a linear classifier on the breast cancer practice set.",
      "steps": [
       {
        "do": "model = LogisticRegression(max_iter=5000)",
        "why": "max_iter gives it enough steps to finish."
       },
       {
        "do": "model.fit(X_train, y_train)",
        "why": "Learns the boundary."
       },
       {
        "do": "model.score(X_test, y_test)",
        "why": "Accuracy on unseen data."
       }
      ]
     },
     "turn": {
      "q": "Type the import line for logistic regression from sklearn.linear_model.",
      "a": [
       "fromsklearn.linear_modelimportlogisticregression"
      ],
      "hint": "from ... import ...",
      "sol": "from sklearn.linear_model import LogisticRegression"
     },
     "field": {
      "client": "In client work",
      "ask": "Start with a simple baseline like this. If a fancy model barely beats it, ship the simple one."
     },
     "quiz": [
      {
       "q": "A linear classifier separates classes with:",
       "o": [
        "A curve only",
        "A tree",
        "A table",
        "A straight line or flat plane"
       ],
       "a": 3,
       "why": "That is what linear means here."
      },
      {
       "q": "Logistic regression is used for:",
       "o": [
        "Drawing charts",
        "Cleaning data",
        "Classification",
        "Sorting files"
       ],
       "a": 2,
       "why": "The name is misleading; it classifies."
      },
      {
       "q": "Its output is:",
       "o": [
        "An image",
        "A probability from 0 to 1",
        "A file",
        "A graph"
       ],
       "a": 1,
       "why": "A cutoff then turns that into a class."
      },
      {
       "q": "A weakness of linear models:",
       "o": [
        "They cannot handle curved boundaries",
        "They are slow",
        "They need no data",
        "They break on small data"
       ],
       "a": 0,
       "why": "Curved class shapes need other methods."
      },
      {
       "q": "A strength:",
       "o": [
        "Always most accurate",
        "Needs no features",
        "Works on any data",
        "Easy to explain to a client"
       ],
       "a": 3,
       "why": "Simple models are interpretable."
      }
     ],
     "cards": [
      [
       "linear classifier",
       "A linear classifier draws a straight boundary (a line in 2D, a flat plane in more dimensions) between classes."
      ],
      [
       "logistic regression",
       "Despite the name, logistic regression is a classifier."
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
     "refresh": "cai1001c.linear"
    },
    {
     "id": "3-6",
     "t": "k-nearest neighbor",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-3-6.jpg",
     "imgAlt": "Brass pins on a paper map with a ring around the nearest few pins",
     "why": "When a new visitor arrives, find the five most similar past visitors and see what they did. That is k-nearest neighbor.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "To classify a new point, look at the <b>k</b> closest training points and let them vote. If k is 5 and four neighbors are \"buyer\", predict \"buyer\"."
       ]
      },
      {
       "h": "Distance and scale",
       "p": [
        "\"Closest\" uses distance between feature values. If one feature is in the thousands (income) and another is 0 to 1, the big one dominates. <b>Scale</b> features first."
       ]
      },
      {
       "h": "Choosing k",
       "p": [
        "Small k follows noise (overfits). Large k blurs real differences. Try several values and compare on test data."
       ]
      },
      {
       "h": "Code",
       "p": [
        "<code>from sklearn.neighbors import KNeighborsClassifier</code> then <code>KNeighborsClassifier(n_neighbors=5)</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Predict iris species with k=3.",
      "steps": [
       {
        "do": "model = KNeighborsClassifier(n_neighbors=3)",
        "why": "Three neighbors vote."
       },
       {
        "do": "model.fit(X_train, y_train)",
        "why": "It just stores the training data."
       },
       {
        "do": "model.predict(X_test)",
        "why": "For each new flower, find the 3 nearest and vote."
       }
      ]
     },
     "turn": {
      "q": "Write the code that creates a k-nearest classifier with 7 neighbors (use the class name).",
      "a": [
       "kneighborsclassifier(n_neighbors=7)"
      ],
      "hint": "KNeighborsClassifier(n_neighbors=...)",
      "sol": "KNeighborsClassifier(n_neighbors=7)"
     },
     "field": {
      "client": "In client work",
      "ask": "KNN is a handy explain-it-to-a-client model: \"we found customers like this one and looked at what they did.\""
     },
     "quiz": [
      {
       "q": "In k-nearest neighbor, k is:",
       "o": [
        "The number of classes",
        "How many neighbors vote",
        "The test size",
        "The number of features"
       ],
       "a": 1,
       "why": "It is the neighbor count."
      },
      {
       "q": "Why scale features?",
       "o": [
        "So one large-valued feature does not dominate distance",
        "To shrink the file",
        "To add noise",
        "It is optional never"
       ],
       "a": 0,
       "why": "Distance is sensitive to feature size."
      },
      {
       "q": "A very small k tends to:",
       "o": [
        "Underfit always",
        "Ignore data",
        "Use no neighbors",
        "Overfit to noise"
       ],
       "a": 3,
       "why": "One odd neighbor can decide the answer."
      },
      {
       "q": "fit() in KNN mostly:",
       "o": [
        "Draws a line",
        "Builds a tree",
        "Stores the training data",
        "Deletes data"
       ],
       "a": 2,
       "why": "The work happens at prediction time."
      },
      {
       "q": "Predictions come from:",
       "o": [
        "A random number",
        "A vote among nearest neighbors",
        "The first row",
        "A rule typed by hand"
       ],
       "a": 1,
       "why": "Majority class among the k nearest."
      }
     ],
     "cards": [
      [
       "Scale",
       "\"Closest\" uses distance between feature values."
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
     "refresh": "cai1001c.knn"
    },
    {
     "id": "3-7",
     "t": "Decision trees",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-3-7.jpg",
     "imgAlt": "A small carved wooden tree with brass branches and tags on a walnut desk",
     "why": "A manager wants to see why a loan was denied. A decision tree gives an answer you can read out loud.",
     "learn": [
      {
       "h": "Yes/no questions",
       "p": [
        "A <b>decision tree</b> asks a chain of yes/no questions about features, such as \"Is income over 40,000?\", and ends at a class. The tree is learned from data by choosing questions that split the classes most cleanly."
       ]
      },
      {
       "h": "Depth and overfitting",
       "p": [
        "A tree allowed to grow deep can memorize the training data. Limit it with <code>max_depth</code>."
       ]
      },
      {
       "h": "Code",
       "p": [
        "<code>from sklearn.tree import DecisionTreeClassifier</code> then <code>DecisionTreeClassifier(max_depth=3)</code>. After fitting, <code>model.feature_importances_</code> shows which features mattered."
       ]
      }
     ],
     "worked": {
      "setup": "Train a tree on iris with max_depth=3.",
      "steps": [
       {
        "do": "model = DecisionTreeClassifier(max_depth=3, random_state=0)",
        "why": "Shallow tree, repeatable."
       },
       {
        "do": "model.fit(X_train, y_train)",
        "why": "Learns the questions."
       },
       {
        "do": "print(model.feature_importances_)",
        "why": "Shows which measurements drive decisions."
       }
      ]
     },
     "turn": {
      "q": "Which setting limits how deep a decision tree can grow? (parameter name)",
      "a": [
       "max_depth"
      ],
      "hint": "max_...",
      "sol": "max_depth"
     },
     "field": {
      "client": "In client work",
      "ask": "When a client needs \"why\", trees are the first model to show. You can print the questions and walk through a real case."
     },
     "quiz": [
      {
       "q": "A decision tree is easy to:",
       "o": [
        "Hide",
        "Encrypt",
        "Compress",
        "Read and explain"
       ],
       "a": 3,
       "why": "It is a set of readable questions."
      },
      {
       "q": "A very deep tree tends to:",
       "o": [
        "Underfit always",
        "Run faster",
        "Overfit",
        "Use less data"
       ],
       "a": 2,
       "why": "It memorizes training examples."
      },
      {
       "q": "feature_importances_ tells you:",
       "o": [
        "The accuracy",
        "Which features mattered most",
        "The test size",
        "The file name"
       ],
       "a": 1,
       "why": "Higher number, more influence on splits."
      },
      {
       "q": "Each node asks:",
       "o": [
        "A yes/no question about a feature",
        "A math proof",
        "A user name",
        "A chart type"
       ],
       "a": 0,
       "why": "Questions split the data."
      },
      {
       "q": "To limit overfitting, set:",
       "o": [
        "color",
        "title",
        "axis",
        "max_depth"
       ],
       "a": 3,
       "why": "Shallower trees generalize better."
      }
     ],
     "cards": [
      [
       "decision tree",
       "A decision tree asks a chain of yes/no questions about features, such as \"Is income over 40,000?\", and ends at a class."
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
     "refresh": "cai1001c.trees"
    },
    {
     "id": "3-8",
     "t": "Support vector machines and quadratic classifiers",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-3-8.jpg",
     "imgAlt": "A brass rail between two rows of dark wooden pegs, with a curved brass arc beside it",
     "why": "When classes overlap or need a curved boundary, you need tools beyond a straight line.",
     "learn": [
      {
       "h": "Support vector machine (SVM)",
       "p": [
        "An <b>SVM</b> finds the boundary with the widest gap (<b>margin</b>) between classes. The few points closest to the boundary are the <b>support vectors</b>. With a <b>kernel</b> it can bend the boundary to fit curved shapes. Code: <code>from sklearn.svm import SVC</code>."
       ]
      },
      {
       "h": "Quadratic classifier",
       "p": [
        "A <b>quadratic classifier</b> (quadratic discriminant analysis) allows a curved boundary by letting each class have its own spread. Code: <code>from sklearn.discriminant_analysis import QuadraticDiscriminantAnalysis</code>."
       ]
      },
      {
       "h": "Trade-off",
       "p": [
        "More flexible boundaries fit more shapes but can overfit and are harder to explain."
       ]
      }
     ],
     "worked": {
      "setup": "Compare SVC with a straight boundary and with a curved one.",
      "steps": [
       {
        "do": "SVC(kernel=\"linear\")",
        "why": "Straight boundary."
       },
       {
        "do": "SVC(kernel=\"rbf\")",
        "why": "Curved boundary."
       },
       {
        "do": "Compare test scores for each.",
        "why": "Choose the simpler one unless the curve clearly helps."
       }
      ]
     },
     "turn": {
      "q": "What are the points closest to an SVM boundary called? (two words)",
      "a": [
       "supportvectors",
       "support vectors",
       "support vector"
      ],
      "hint": "They give the method its name.",
      "sol": "Support vectors."
     },
     "field": {
      "client": "In client work",
      "ask": "Try the simple model first, then a flexible one. If the flexible model wins by a hair, simple wins on explain-ability and cost."
     },
     "quiz": [
      {
       "q": "An SVM maximizes the:",
       "o": [
        "Number of features",
        "Margin between classes",
        "Training time",
        "Column count"
       ],
       "a": 1,
       "why": "Widest gap is the goal."
      },
      {
       "q": "A kernel lets an SVM:",
       "o": [
        "Bend its boundary",
        "Skip training",
        "Ignore labels",
        "Use no data"
       ],
       "a": 0,
       "why": "It handles curved separation."
      },
      {
       "q": "A quadratic classifier gives:",
       "o": [
        "Only a straight line",
        "No boundary",
        "A table",
        "A curved boundary"
       ],
       "a": 3,
       "why": "Quadratic means curved shapes are allowed."
      },
      {
       "q": "Flexible models can:",
       "o": [
        "Never overfit",
        "Need no testing",
        "Overfit",
        "Skip splitting"
       ],
       "a": 2,
       "why": "Always check on test data."
      },
      {
       "q": "SVC is imported from:",
       "o": [
        "sklearn.tree",
        "sklearn.svm",
        "sklearn.neighbors",
        "sklearn.cluster"
       ],
       "a": 1,
       "why": "The svm module holds SVC."
      }
     ],
     "cards": [
      [
       "SVM",
       "An SVM finds the boundary with the widest gap (margin) between classes."
      ],
      [
       "quadratic classifier",
       "A quadratic classifier (quadratic discriminant analysis) allows a curved boundary by letting each class have its own spread."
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
     "refresh": "cai1001c.svm"
    },
    {
     "id": "3-9",
     "t": "Neural networks, first look",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-3-9.jpg",
     "imgAlt": "Rows of small brass dials connected by thin copper wires on a dark walnut board",
     "why": "Neural networks power the AI headlines. You should know what is inside in plain terms before a client asks.",
     "learn": [
      {
       "h": "Layers of simple units",
       "p": [
        "A <b>neural network</b> is layers of small math units called <b>neurons</b>. Each takes numbers in, multiplies each by a <b>weight</b>, adds them up and passes the result forward. The last layer outputs the answer."
       ]
      },
      {
       "h": "Learning",
       "p": [
        "Training adjusts the weights bit by bit to cut the error. This repeated nudging is run over the training data many times, each pass called an <b>epoch</b>."
       ]
      },
      {
       "h": "Pros and cons",
       "p": [
        "Can learn very complex patterns, especially in images and language. Needs lots of data, is harder to explain, and can overfit."
       ]
      },
      {
       "h": "Code",
       "p": [
        "<code>from sklearn.neural_network import MLPClassifier</code> then <code>MLPClassifier(hidden_layer_sizes=(16,), max_iter=500)</code>. Scale features first."
       ]
      }
     ],
     "worked": {
      "setup": "Train a small network on digits (a built-in practice set of handwritten digits).",
      "steps": [
       {
        "do": "model = MLPClassifier(hidden_layer_sizes=(32,), max_iter=500, random_state=0)",
        "why": "One hidden layer of 32 neurons."
       },
       {
        "do": "model.fit(X_train, y_train)",
        "why": "Adjusts weights over many passes."
       },
       {
        "do": "model.score(X_test, y_test)",
        "why": "Check on unseen digits."
       }
      ]
     },
     "turn": {
      "q": "What are the numbers a network adjusts while learning called? (one word)",
      "a": [
       "weights",
       "weight"
      ],
      "hint": "Each input is multiplied by one.",
      "sol": "Weights."
     },
     "field": {
      "client": "In client work",
      "ask": "Never promise a neural network by default. Show the simple baseline first, then justify the network only if it clearly wins on test data."
     },
     "quiz": [
      {
       "q": "A neuron in a network:",
       "o": [
        "Stores files",
        "Draws charts",
        "Cleans data",
        "Combines weighted inputs and passes a result on"
       ],
       "a": 3,
       "why": "It is a small math unit."
      },
      {
       "q": "Training changes:",
       "o": [
        "The test set",
        "The labels",
        "The weights",
        "The chart"
       ],
       "a": 2,
       "why": "Weights are nudged to reduce error."
      },
      {
       "q": "An epoch is:",
       "o": [
        "One neuron",
        "One full pass over the training data",
        "One feature",
        "One file"
       ],
       "a": 1,
       "why": "Training repeats many epochs."
      },
      {
       "q": "A downside of neural networks:",
       "o": [
        "Harder to explain",
        "They never learn",
        "They need no data",
        "They only run once"
       ],
       "a": 0,
       "why": "The many weights are hard to interpret."
      },
      {
       "q": "Neural networks usually shine on:",
       "o": [
        "A 3-row table",
        "Phone numbers",
        "File names",
        "Images and language"
       ],
       "a": 3,
       "why": "Complex, high-dimensional inputs."
      }
     ],
     "cards": [
      [
       "neural network",
       "A neural network is layers of small math units called neurons."
      ],
      [
       "epoch",
       "Training adjusts the weights bit by bit to cut the error."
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
     "refresh": "cai1001c.nn"
    },
    {
     "id": "3-10",
     "t": "A neural network classifier in Python, then compare every model",
     "skill": "Building, client communication",
     "lanes": [
      "S",
      "A",
      "L"
     ],
     "mins": 45,
     "links": [
      {
       "l": "2-5",
       "t": "Lesson 2.5: neurons and weights"
      },
      {
       "c": "cai2100c",
       "u": "models",
       "code": "CAI 2100C",
       "t": "Neural networks in Keras/PyTorch (Summer)"
      }
     ],
     "why": "This lesson closes the unit like a real FDE engagement: build a neural network, line it up against every model you've learned, and make a recommendation a client can act on. Picking the right model, not the fanciest, is the job.",
     "learn": [
      {
       "h": "A small neural network classifier",
       "p": [
        "scikit-learn's <b>MLPClassifier</b> (multi-layer perceptron) is a small neural network: input layer, one or more hidden layers, output layer (Lesson 2.5). You choose the hidden layer sizes, like (16, 8), and it learns the weights with gradient descent (Lesson 2.6).",
        "Neural nets need scaled features and more data than simpler models to shine."
       ]
      },
      {
       "h": "A fair comparison",
       "list": [
        "Same data, same split, same metric for every model.",
        "Use <b>cross-validation</b>: split the training data into 5 parts, train on 4 and test on 1, rotate, and average. It's a steadier score than one split.",
        "Pick the metric the business cares about (Lesson 4.1)."
       ]
      },
      {
       "h": "Choosing like an FDE",
       "p": [
        "Weigh more than the score: <b>explainability</b>, <b>speed and cost</b>, <b>data size</b> and how easy it is to <b>maintain</b>. A model 1% more accurate that nobody trusts loses to one the team uses every day."
       ]
      }
     ],
     "analogy": "A cooking competition with blind tasting. Every chef (model) gets the same ingredients (data) and the same judges (metric), and you taste blind (test set). But the restaurant doesn't just pick the best dish: it picks the one it can cook every night, at a good cost, that customers will order.",
     "worked": {
      "setup": "You compare five models on 2,000 leads, scored by recall at 5-fold cross-validation.",
      "steps": [
       {
        "do": "Results: logistic regression 0.71, k-NN 0.68, random forest 0.78, SVM 0.74, neural net 0.79.",
        "why": "Same data, same metric, same folds: a fair race."
       },
       {
        "do": "Neural net and forest are nearly tied (0.79 vs. 0.78).",
        "why": "A 1-point gap on 2,000 leads is basically noise."
       },
       {
        "do": "The forest gives feature importance and trains in seconds; the net is harder to explain.",
        "why": "Explainability and upkeep matter for agents who need to trust it."
       },
       {
        "do": "Recommend the forest, with logistic regression as the explainable backup.",
        "why": "Best mix of performance, trust and maintenance."
       }
      ],
      "result": "A clear recommendation backed by a fair test, not by hype."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 30,
      "steps": [
       "Setup cell (run first): <code>import seaborn as sns, pandas as pd</code> then <code>df = sns.load_dataset(\"penguins\").dropna()</code>, <code>X = df[[\"bill_length_mm\",\"flipper_length_mm\"]]</code>, <code>y = df[\"species\"]</code>, and <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)</code>",
       "Neural net: <code>from sklearn.neural_network import MLPClassifier</code>, then <code>nn = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(16, 8), max_iter=2000, random_state=1))</code> (import StandardScaler and make_pipeline as in 4.3).",
       "Line up all models in a dict: logistic regression, k-NN (k=5), a random forest, an RBF SVM and the net, each scaled where needed.",
       "Score them fairly: <code>from sklearn.model_selection import cross_val_score</code> then <code>for name, m in models.items(): print(name, cross_val_score(m, X_train, y_train, cv=5).mean())</code>",
       "Write a 3-sentence recommendation in a comment, as if for a client: which model, why, and the runner-up."
      ],
      "check": "All five models print a cross-validated score, and your recommendation weighs more than just the top number."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner asks: \"Just use whatever AI is best.\"",
      "you": [
       "Run the fair comparison and bring a simple table.",
       "Explain the tradeoffs: accuracy, explainability, cost and upkeep.",
       "Recommend one model plus a backup, and say how you'll monitor it."
      ],
      "say": "\"Best\" depends on what you need. The forest and the neural net tied on catching buyers, but the forest shows its reasons and is cheaper to run, so that's my pick."
     },
     "explain": "A client says \"just use the most advanced AI.\" Explain how you'd choose a model instead, and why the fanciest isn't always right.",
     "quiz": [
      {
       "q": "MLPClassifier in scikit-learn is…",
       "o": [
        "A small neural network classifier",
        "A decision tree",
        "A clustering tool",
        "A chart"
       ],
       "a": 0,
       "why": "Multi-layer perceptron = neural network."
      },
      {
       "q": "Cross-validation gives…",
       "o": [
        "A steadier score by rotating which part of the data is held out",
        "A bigger dataset",
        "A faster model",
        "Labels for unlabeled data"
       ],
       "a": 0,
       "why": "Average over 5 folds instead of trusting one split."
      },
      {
       "q": "For a fair model comparison you need…",
       "o": [
        "Same data, same split and same metric for every model",
        "Different data for each model",
        "Only training scores",
        "The biggest model"
       ],
       "a": 0,
       "why": "Otherwise it's not a fair race."
      },
      {
       "q": "Two models score 0.79 and 0.78. The best FDE move is…",
       "o": [
        "Treat it as a near-tie and decide on explainability, cost and upkeep",
        "Always pick 0.79",
        "Always pick 0.78",
        "Retrain forever"
       ],
       "a": 0,
       "why": "Small gaps are often noise."
      },
      {
       "q": "Neural networks usually need…",
       "o": [
        "Scaled features and more data to shine",
        "No data",
        "Only text",
        "No testing"
       ],
       "a": 0,
       "why": "They're flexible but data-hungry."
      },
      {
       "q": "Which is NOT a key factor in choosing a model for a client?",
       "o": [
        "Which model sounds most impressive",
        "Explainability",
        "Cost and speed",
        "How easy it is to maintain"
       ],
       "a": 0,
       "why": "Hype isn't a requirement."
      },
      {
       "q": "<code>cv=5</code> in cross_val_score means…",
       "o": [
        "Split into 5 folds and rotate the held-out fold",
        "Train 5 models of different types",
        "Use 5 features",
        "Run for 5 seconds"
       ],
       "a": 0,
       "why": "5-fold cross-validation."
      },
      {
       "q": "A \"backup model\" in a recommendation is useful because…",
       "o": [
        "If the main one has issues, a simpler, explainable option is ready",
        "Clients like more files",
        "It doubles accuracy",
        "It's required by law"
       ],
       "a": 0,
       "why": "Risk management."
      },
      {
       "q": "Hidden layer sizes (16, 8) means…",
       "o": [
        "Two hidden layers with 16 and 8 neurons",
        "16 features and 8 labels",
        "16 epochs and 8 batches",
        "16 trees and 8 leaves"
       ],
       "a": 0,
       "why": "One number per hidden layer."
      }
     ],
     "cards": [
      [
       "MLPClassifier",
       "scikit-learn's small neural network classifier."
      ],
      [
       "Cross-validation",
       "Rotate the held-out fold and average the scores."
      ],
      [
       "Fair comparison",
       "Same data, split and metric for every model."
      ],
      [
       "Model selection",
       "Choosing on accuracy, explainability, cost and upkeep."
      ],
      [
       "Baseline",
       "The simple model every fancy one must beat."
      ]
     ],
     "exam": {
      "comp": "Competency 4: compare classification algorithms in Python",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): model selection; Domain 3: tradeoffs (cost, latency, accuracy)",
      "tip": "Questions about \"most cost-effective\" or \"most interpretable\" want tradeoff thinking, not the most powerful model."
     },
     "teacher": {
      "notes": [
       "Run the five-model race live and post a leaderboard.",
       "Have teams write a client recommendation and defend it.",
       "Ask: when would the neural net be the right pick?"
      ]
     },
     "tags": [
      "BACHELOR'S"
     ],
     "turn": {
      "q": "On the same test split, k-NN scores 0.91 and a decision tree scores 0.88. Which model has the higher test accuracy? Type knn or tree.",
      "a": [
       "knn",
       "k-nn",
       "k-nearestneighbors"
      ],
      "hint": "Compare 0.91 with 0.88.",
      "sol": "k-NN, at 0.91. Also ask if the 0.03 gap is worth a slower model."
     },
     "img": "media/lesson-cai1001c-3-10.jpg",
     "imgAlt": "Brass desk objects for a neural network classifier in python, then compare every model, dark walnut study desk",
     "best": {
      "t": "Classifier comparison example",
      "u": "https://scikit-learn.org/stable/auto_examples/classification/plot_classifier_comparison.html",
      "by": "scikit-learn docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.compare"
    }
   ]
  },
  {
   "id": "perceive",
   "title": "Vision, language and speech",
   "lanes": [
    "A"
   ],
   "sum": "How computers see, face recognition and its limits, text and sentiment, attention and transformers, speech recognition and synthesis, and a small chatbot.",
   "learn": [
    {
     "h": "Turning the world into numbers",
     "p": [
      "Images, text and sound all become numbers before a model sees them. Convolutions find patterns in images. Attention finds relevant words. Both need testing on real client data."
     ]
    }
   ],
   "terms": [
    [
     "pixels",
     "A picture is a grid of pixels, each with numbers for color."
    ],
    [
     "Classification",
     "what is in this image?"
    ],
    [
     "face detection",
     "First face detection finds a face in the image."
    ],
    [
     "Verification",
     "Verification asks \"is this person who they claim?\" (one-to-one, like phone unlock)."
    ],
    [
     "Natural language processing (NLP)",
     "Natural language processing (NLP) is getting computers to work with human language."
    ],
    [
     "embeddings",
     "Models need numbers."
    ],
    [
     "Attention",
     "A learned score for which input words matter for the word being written."
    ],
    [
     "Transformer",
     "The 2017 model design where every token attends to every other token at once."
    ]
   ],
   "fde": "Clients bring photos, emails, calls and chats. You test the tool on their real examples.",
   "res": [
    {
     "t": "Lecture 5: Computer vision",
     "u": "https://www.youtube.com/watch?v=J1QD9hLDEDY&t=3181s",
     "s": "Harvard CS50 AI",
     "tag": "Free"
    },
    {
     "t": "FRVT Part 3: Demographic Effects (NISTIR 8280)",
     "u": "https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf",
     "s": "NIST",
     "tag": "Free"
    },
    {
     "t": "Lecture 6: Naive Bayes (sentiment classification)",
     "u": "https://www.youtube.com/watch?v=QAZc9xsQNjQ&t=1149s",
     "s": "Harvard CS50 AI",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A bounding box is:",
     "o": [
      "A file type",
      "A rectangle around a detected object",
      "A color",
      "A neuron"
     ],
     "a": 1,
     "why": "Detection draws boxes."
    },
    {
     "q": "An embedding is:",
     "o": [
      "A photo frame",
      "A camera",
      "A chart",
      "A list of numbers describing a face"
     ],
     "a": 3,
     "why": "Matching compares these number lists."
    },
    {
     "q": "Sentiment analysis decides:",
     "o": [
      "The language",
      "The mood of text",
      "The file size",
      "The author age"
     ],
     "a": 1,
     "why": "Positive, negative or neutral."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Computer vision basics: segmentation and detection",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-4-1.jpg",
     "imgAlt": "A brass loupe over a printed photograph with small paper frames drawn around objects",
     "why": "A warehouse wants cameras to count boxes on a shelf. That is computer vision: getting useful answers out of pixels.",
     "learn": [
      {
       "h": "Images are numbers",
       "p": [
        "A picture is a grid of <b>pixels</b>, each with numbers for color. A model reads those numbers, not \"a picture\"."
       ]
      },
      {
       "h": "Common tasks",
       "list": [
        "<b>Classification</b>: what is in this image?",
        "<b>Object detection</b>: where are the objects? It draws <b>bounding boxes</b> and names each.",
        "<b>Segmentation</b>: label every pixel, so you get the exact outline of each object.",
        "<b>Motion detection</b>: compare frames to see what moved."
       ]
      },
      {
       "h": "Why deep learning",
       "p": [
        "Hand-writing rules for every shape and light is hopeless. Networks that learn visual patterns from many labeled images do far better."
       ]
      }
     ],
     "worked": {
      "setup": "Pick the task for each need.",
      "steps": [
       {
        "do": "Is this photo a damaged package or not?",
        "why": "One label for the whole image: classification."
       },
       {
        "do": "Count and locate boxes on a shelf.",
        "why": "Need positions: object detection."
       },
       {
        "do": "Measure the exact area of a stain.",
        "why": "Need the outline: segmentation."
       }
      ]
     },
     "turn": {
      "q": "Which task labels every pixel of an image? (one word)",
      "a": [
       "segmentation"
      ],
      "hint": "It splits the image into regions.",
      "sol": "Segmentation."
     },
     "field": {
      "client": "In client work",
      "ask": "Vision jobs depend on lighting and camera angle. Ask for sample photos from the real site before promising results."
     },
     "quiz": [
      {
       "q": "A bounding box is:",
       "o": [
        "A file type",
        "A rectangle around a detected object",
        "A color",
        "A neuron"
       ],
       "a": 1,
       "why": "Detection draws boxes."
      },
      {
       "q": "Segmentation gives:",
       "o": [
        "A label for each pixel",
        "One label per image",
        "A sound file",
        "A table"
       ],
       "a": 0,
       "why": "It outlines each object exactly."
      },
      {
       "q": "Motion detection compares:",
       "o": [
        "Two file names",
        "Two users",
        "Two models",
        "Frames over time"
       ],
       "a": 3,
       "why": "Changes between frames show movement."
      },
      {
       "q": "A pixel is:",
       "o": [
        "A whole photo",
        "A label",
        "One small colored dot with numbers",
        "A model"
       ],
       "a": 2,
       "why": "Images are grids of pixels."
      },
      {
       "q": "To count items on a shelf use:",
       "o": [
        "Spell check",
        "Object detection",
        "Sorting",
        "Clustering of names"
       ],
       "a": 1,
       "why": "Detection finds and counts objects."
      }
     ],
     "cards": [
      [
       "pixels",
       "A picture is a grid of pixels, each with numbers for color."
      ],
      [
       "Classification",
       "what is in this image?"
      ],
      [
       "Object detection",
       "where are the objects? It draws bounding boxes and names each."
      ],
      [
       "Segmentation",
       "label every pixel, so you get the exact outline of each object."
      ],
      [
       "Motion detection",
       "compare frames to see what moved."
      ]
     ],
     "best": {
      "t": "Lecture 5: Computer vision",
      "u": "https://www.youtube.com/watch?v=J1QD9hLDEDY&t=3181s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 53:01. Linked and credited, never copied.",
      "mins": 10,
      "yt": {
       "id": "J1QD9hLDEDY",
       "t": "Lecture 5: Computer vision",
       "by": "Harvard CS50 AI",
       "start": 3181
      }
     },
     "refresh": "cai1001c.vision"
    },
    {
     "id": "4-2",
     "t": "Face recognition and its limits",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-4-2.jpg",
     "imgAlt": "A brass-framed empty portrait mirror on a dark wall above a walnut desk",
     "why": "A client wants door cameras that recognize staff. It can work, but there are accuracy and privacy limits you must raise.",
     "learn": [
      {
       "h": "Detect, then match",
       "p": [
        "First <b>face detection</b> finds a face in the image. Then <b>recognition</b> turns the face into a list of numbers (an <b>embedding</b>) and compares it with stored ones."
       ]
      },
      {
       "h": "Verify versus identify",
       "p": [
        "<b>Verification</b> asks \"is this person who they claim?\" (one-to-one, like phone unlock). <b>Identification</b> asks \"who is this?\" among many people (one-to-many), which is harder and riskier."
       ]
      },
      {
       "h": "Limits",
       "list": [
        "Accuracy can differ across groups if training data was not balanced.",
        "Poor light, angle and masks lower accuracy.",
        "Faces are sensitive personal data. Laws and permission rules apply."
       ]
      }
     ],
     "worked": {
      "setup": "The client asks for a staff-only door camera.",
      "steps": [
       {
        "do": "Choose verification with opt-in staff enrollment.",
        "why": "One-to-one matching with consent is less risky."
       },
       {
        "do": "Test on staff of different ages, skin tones and lighting.",
        "why": "Find uneven accuracy before launch."
       },
       {
        "do": "Keep a non-face fallback like a key card.",
        "why": "Mistakes must not lock people out."
       }
      ]
     },
     "turn": {
      "q": "Matching one face to one claimed identity is called what? (one word)",
      "a": [
       "verification",
       "verify"
      ],
      "hint": "Like phone unlock.",
      "sol": "Verification."
     },
     "field": {
      "client": "In client work",
      "ask": "The FDE move here is to say the limits out loud in the first meeting and offer a lower-risk design."
     },
     "quiz": [
      {
       "q": "An embedding is:",
       "o": [
        "A photo frame",
        "A camera",
        "A chart",
        "A list of numbers describing a face"
       ],
       "a": 3,
       "why": "Matching compares these number lists."
      },
      {
       "q": "One-to-many matching is called:",
       "o": [
        "Verification",
        "Training",
        "Identification",
        "Scaling"
       ],
       "a": 2,
       "why": "It asks who this is among many."
      },
      {
       "q": "A known risk of face recognition is:",
       "o": [
        "It is too cheap",
        "Uneven accuracy across groups",
        "It is always 100 percent right",
        "It needs no data"
       ],
       "a": 1,
       "why": "Unbalanced training data causes bias."
      },
      {
       "q": "Face data is:",
       "o": [
        "Sensitive personal data",
        "Public always",
        "Not data",
        "Useless"
       ],
       "a": 0,
       "why": "Get permission and follow the law."
      },
      {
       "q": "A good safeguard is:",
       "o": [
        "No testing",
        "Hiding limits from users",
        "More cameras",
        "A non-face fallback"
       ],
       "a": 3,
       "why": "Errors should not lock people out."
      }
     ],
     "cards": [
      [
       "face detection",
       "First face detection finds a face in the image."
      ],
      [
       "Verification",
       "Verification asks \"is this person who they claim?\" (one-to-one, like phone unlock)."
      ]
     ],
     "best": {
      "t": "FRVT Part 3: Demographic Effects (NISTIR 8280)",
      "u": "https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf",
      "by": "NIST",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 60,
      "yt": {
       "id": "gV0_raKR2UQ",
       "t": "Algorithmic Bias and Fairness: Crash Course AI",
       "by": "CrashCourse"
      }
     },
     "refresh": "cai1001c.faces"
    },
    {
     "id": "4-3",
     "t": "Natural language processing: sentiment, translation and speech",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-4-3.jpg",
     "imgAlt": "An open leather notebook of handwritten text next to a brass microphone on a walnut desk",
     "why": "A client has 5,000 customer comments and no time to read them. Language tools can sort them by mood and topic.",
     "learn": [
      {
       "h": "What NLP covers",
       "p": [
        "<b>Natural language processing (NLP)</b> is getting computers to work with human language. Tasks: <b>sentiment analysis</b> (positive, negative or neutral), <b>machine translation</b>, <b>speech recognition</b> (speech to text) and <b>speech synthesis</b> (text to speech)."
       ]
      },
      {
       "h": "Text becomes numbers",
       "p": [
        "Models need numbers. Simple methods count words. Modern ones use <b>embeddings</b>, vectors that place similar words and sentences close together. Deep language models learn these from huge text collections."
       ]
      },
      {
       "h": "Limits",
       "p": [
        "Sarcasm, slang and mixed languages are hard. Always spot-check results by reading some examples."
       ]
      }
     ],
     "worked": {
      "setup": "Sentiment on gallery comments.",
      "steps": [
       {
        "do": "Collect comments and label 200 as positive, negative or neutral by hand.",
        "why": "Labeled examples allow training and testing."
       },
       {
        "do": "Turn text into word counts, train a logistic regression.",
        "why": "A simple, explainable baseline."
       },
       {
        "do": "Read 20 wrong predictions.",
        "why": "Shows where sarcasm or slang breaks it."
       }
      ]
     },
     "turn": {
      "q": "Speech to text is called speech what? (one word)",
      "a": [
       "recognition"
      ],
      "hint": "The reverse is synthesis.",
      "sol": "Speech recognition."
     },
     "field": {
      "client": "In client work",
      "ask": "Comment sorting is a classic first client win: cheap, visible, and easy to check by reading a sample."
     },
     "quiz": [
      {
       "q": "Sentiment analysis decides:",
       "o": [
        "The language",
        "The mood of text",
        "The file size",
        "The author age"
       ],
       "a": 1,
       "why": "Positive, negative or neutral."
      },
      {
       "q": "Speech synthesis is:",
       "o": [
        "Text to speech",
        "Speech to text",
        "Translation",
        "Sorting"
       ],
       "a": 0,
       "why": "The computer speaks."
      },
      {
       "q": "Embeddings put similar meanings:",
       "o": [
        "In the same file",
        "In alphabetical order",
        "On one line",
        "Close together as number vectors"
       ],
       "a": 3,
       "why": "Closeness encodes similarity."
      },
      {
       "q": "A hard case for sentiment tools:",
       "o": [
        "Plain facts",
        "Numbers",
        "Sarcasm",
        "Dates"
       ],
       "a": 2,
       "why": "\"Great, another delay\" is negative but uses positive words."
      },
      {
       "q": "Always do this with NLP output:",
       "o": [
        "Trust it fully",
        "Spot-check examples",
        "Delete the data",
        "Hide errors"
       ],
       "a": 1,
       "why": "Reading samples catches systematic mistakes."
      }
     ],
     "cards": [
      [
       "Natural language processing (NLP)",
       "Natural language processing (NLP) is getting computers to work with human language."
      ],
      [
       "embeddings",
       "Models need numbers."
      ]
     ],
     "best": {
      "t": "Lecture 6: Naive Bayes (sentiment classification)",
      "u": "https://www.youtube.com/watch?v=QAZc9xsQNjQ&t=1149s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 19:09. Linked and credited, never copied.",
      "mins": 12,
      "yt": {
       "id": "QAZc9xsQNjQ",
       "t": "Lecture 6: Naive Bayes (sentiment classification)",
       "by": "Harvard CS50 AI",
       "start": 1149
      }
     },
     "refresh": "cai1001c.nlp"
    },
    {
     "t": "Machine translation, transformers and attention",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "imgAlt": "A brass reading lamp lighting some words on a long page while the rest stays dim, dark walnut desk",
     "why": "A client in Miami gets support emails in English, Spanish and Portuguese and wants them all in English by morning. Translation is the oldest language job we gave to AI, and the idea that made it work (<b>attention</b>) is the same idea inside every chatbot you will deploy.",
     "learn": [
      {
       "h": "Translation is a sequence job",
       "p": [
        "<b>Machine translation</b> turns a sentence in one language into a sentence in another. Both are <b>sequences</b>: order matters and the lengths differ. \"No me gusta\" is three words and \"I don't like it\" is four.",
        "Early systems used hand-written grammar rules, then counted phrases in huge bilingual text collections. Neural networks replaced both. A neural translator first reads the whole sentence into numbers, then writes the new sentence one <b>token</b> (a small piece of a word) at a time."
       ]
      },
      {
       "h": "Attention: look at what matters",
       "p": [
        "Old neural translators squeezed a whole sentence into one fixed set of numbers, so long sentences lost detail. <b>Attention</b> fixes that: while writing each new word, the model scores every input word for how useful it is right now, then leans on the high scorers.",
        "Writing \"it\" in \"The trophy did not fit in the suitcase because it was too big\", the model has to attend to <i>trophy</i>, not <i>suitcase</i>."
       ]
      },
      {
       "h": "The transformer",
       "p": [
        "In 2017 Google researchers published \"Attention Is All You Need\" and introduced the <b>transformer</b>. It drops the one-word-at-a-time reading and lets every token attend to every other token at the same time. That runs well on GPUs and scales to huge training sets.",
        "Almost every modern language model, including the ones behind Claude and ChatGPT, is a transformer. Translation was where it started; chat, summaries and code came after."
       ]
      },
      {
       "h": "Where it still fails",
       "p": [
        "Translation quality drops for rare languages with little training text, for slang, and for names and numbers. A fluent wrong translation is dangerous because it reads well."
       ],
       "list": [
        "For anything legal, medical or contractual, have a fluent human review the output.",
        "Test the tool on 20 real messages from the client before promising anything."
       ]
      }
     ],
     "worked": {
      "setup": "In the sentence \"The cat chased the mouse because it was hungry\", which word should \"it\" attend to?",
      "steps": [
       {
        "do": "List the candidates: cat and mouse.",
        "why": "Attention scores each earlier word, so name the options first."
       },
       {
        "do": "Ask which one can be hungry and is the one doing the chasing.",
        "why": "Meaning, not position, decides the score."
       },
       {
        "do": "Cat gets the high score, mouse the low one.",
        "why": "The model leans on cat when it picks the next word or its translation."
       }
      ],
      "result": "Attention is a learned relevance score between words."
     },
     "turn": {
      "q": "In what year did the paper \"Attention Is All You Need\" introduce the transformer? Type the year.",
      "a": [
       "2017"
      ],
      "hint": "It is the year after AlphaGo beat Lee Sedol.",
      "sol": "2017. Google researchers published it, and nearly every modern language model builds on the design."
     },
     "field": {
      "client": "Trilingual support inbox",
      "ask": "You test a translation tool on 20 real emails, score it by hand, and flag the names and prices it garbles before the client trusts it."
     },
     "explain": "Explain attention to a client with one example sentence, in 4 sentences or fewer.",
     "quiz": [
      {
       "q": "What does attention do while a model writes the next word?",
       "o": [
        "Translates each word alone",
        "Checks spelling",
        "Scores which input words matter most right now",
        "Deletes the unimportant words"
       ],
       "a": 2,
       "why": "Attention is a learned relevance score over the input."
      },
      {
       "q": "What made the transformer practical at huge scale?",
       "o": [
        "Every token attends to every other token in parallel, which suits GPUs",
        "It needs no training data",
        "It uses hand-written grammar",
        "It reads tokens one at a time very fast"
       ],
       "a": 0,
       "why": "Parallel attention trains well on GPUs."
      },
      {
       "q": "A token is:",
       "o": [
        "A password",
        "A small piece of text, often part of a word",
        "A kind of GPU",
        "A translated sentence"
       ],
       "a": 1,
       "why": "Models read and write text as tokens."
      },
      {
       "q": "Which case is MOST likely to be translated badly?",
       "o": [
        "A product name list in English",
        "Common Spanish business email",
        "A rare language with little training text",
        "A short greeting"
       ],
       "a": 2,
       "why": "Less training text means weaker quality."
      },
      {
       "q": "Before a client relies on a translation tool you should:",
       "o": [
        "Only test one sentence",
        "Skip testing for common languages",
        "Trust the vendor demo",
        "Score it on real client messages and flag names and numbers"
       ],
       "a": 3,
       "why": "Real messages reveal real failures."
      }
     ],
     "cards": [
      [
       "Attention",
       "A learned score for which input words matter for the word being written."
      ],
      [
       "Transformer",
       "The 2017 model design where every token attends to every other token at once."
      ],
      [
       "Token",
       "A small piece of text a model reads or writes."
      ],
      [
       "Machine translation",
       "Turning a sequence in one language into a sequence in another."
      ]
     ],
     "refresh": "cai1001c.transformers",
     "id": "4-4",
     "img": "media/lesson-cai1001c-4-4.jpg",
     "best": {
      "t": "Attention in transformers, step-by-step (Ch. 6)",
      "u": "https://www.youtube.com/watch?v=eMlx5fFNoYc&t=269s",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "Official video, opens at 4:29. Linked and credited, never copied.",
      "mins": 10,
      "yt": {
       "id": "eMlx5fFNoYc",
       "t": "Attention in transformers, step-by-step (Ch. 6)",
       "by": "3Blue1Brown",
       "start": 269
      }
     }
    },
    {
     "t": "Speech recognition and speech synthesis",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "imgAlt": "A vintage microphone and a sound wave drawn on parchment, brass and leather tones",
     "why": "A restaurant owner wants phone orders typed into the system while staff keep cooking, and wants the system to read the total back. That is two jobs: <b>speech recognition</b> (sound to text) and <b>speech synthesis</b> (text to sound).",
     "learn": [
      {
       "h": "Sound is numbers",
       "p": [
        "A microphone measures air pressure thousands of times a second. For speech, 16,000 measurements per second (a <b>sample rate</b> of 16 kHz) is common. The recording is just a long list of numbers.",
        "Models usually turn that list into a picture of which pitches are present over time (a <b>spectrogram</b>) and read the picture."
       ]
      },
      {
       "h": "Speech recognition (ASR)",
       "p": [
        "<b>Automatic speech recognition</b> maps audio to text. Modern systems use neural networks trained on many hours of audio paired with transcripts.",
        "Quality is measured with <b>word error rate (WER)</b>: count the substituted, deleted and inserted words compared with a correct transcript, then divide by the number of words in the correct transcript. Lower is better."
       ],
       "ex": "Correct: \"two large pizzas\". Heard: \"to large pizza\". 2 substitutions out of 3 words, so WER = 2/3, about 67%."
      },
      {
       "h": "What makes it hard",
       "list": [
        "Background noise, kitchens and phone lines.",
        "Accents and dialects the training audio lacked.",
        "Names, menu items and jargon the model never saw.",
        "Two people talking at once."
       ],
       "p": [
        "Test with audio from the real place, not a quiet office."
       ]
      },
      {
       "h": "Speech synthesis (TTS)",
       "p": [
        "<b>Text-to-speech</b> goes the other way: text in, audio out. Neural voices sound natural but can mispronounce names and numbers.",
        "A cloned voice raises consent and fraud issues. Only use a voice with the speaker's permission."
       ]
      }
     ],
     "worked": {
      "setup": "Compute the WER. Correct: \"add two lemon cakes\". Heard: \"add to lemon cake\".",
      "steps": [
       {
        "do": "Line the words up: add/add, two/to, lemon/lemon, cakes/cake.",
        "why": "Compare word by word against the correct transcript."
       },
       {
        "do": "Count the wrong words: two→to and cakes→cake are 2 substitutions.",
        "why": "No words were deleted or inserted."
       },
       {
        "do": "Divide by the correct length: 2 / 4 = 0.5.",
        "why": "WER uses the number of words in the correct transcript."
       }
      ],
      "result": "WER = 0.5, or 50%."
     },
     "turn": {
      "q": "Correct transcript: \"one large coffee\" (3 words). The system heard \"one large\" (it dropped a word). What is the WER as a fraction, like 1/3?",
      "a": [
       "1/3",
       "0.33",
       "33%"
      ],
      "hint": "One deletion. Divide by the 3 words in the correct transcript.",
      "sol": "1 deletion / 3 words = 1/3, about 33%."
     },
     "field": {
      "client": "Phone orders at a restaurant",
      "ask": "You record 30 real calls, measure WER, and list the menu words it gets wrong so you can add them to a custom vocabulary if the tool allows it."
     },
     "explain": "Explain word error rate to a client who wants to know how accurate the transcription will be.",
     "quiz": [
      {
       "q": "ASR stands for:",
       "o": [
        "Artificial speech reply",
        "Audio storage routine",
        "Applied sound ratio",
        "Automatic speech recognition"
       ],
       "a": 3,
       "why": "It converts speech audio to text."
      },
      {
       "q": "Which formula describes word error rate?",
       "o": [
        "(substitutions + deletions + insertions) / words in the correct transcript",
        "Correct words / audio seconds",
        "Number of speakers / words",
        "Insertions only"
       ],
       "a": 0,
       "why": "All three kinds of error count, divided by the reference length."
      },
      {
       "q": "Which is a lower, better WER?",
       "o": [
        "25%",
        "40%",
        "5%",
        "60%"
       ],
       "a": 2,
       "why": "Fewer errors per word is better."
      },
      {
       "q": "Best way to test a phone-order transcriber:",
       "o": [
        "Read the vendor's accuracy claim",
        "Test one call",
        "Use clean studio recordings",
        "Use recordings from the real noisy phone line"
       ],
       "a": 3,
       "why": "Test conditions must match real use."
      },
      {
       "q": "Before cloning someone's voice you need:",
       "o": [
        "The speaker's permission",
        "A faster GPU",
        "A longer script",
        "Nothing, it is public"
       ],
       "a": 0,
       "why": "Consent matters, and cloned voices are used in fraud."
      }
     ],
     "cards": [
      [
       "ASR",
       "Automatic speech recognition: audio to text."
      ],
      [
       "TTS",
       "Text-to-speech: text to audio."
      ],
      [
       "Word error rate",
       "(Substitutions + deletions + insertions) divided by words in the correct transcript."
      ],
      [
       "Spectrogram",
       "A picture of which pitches are present over time."
      ]
     ],
     "refresh": "cai1001c.speech",
     "id": "4-5",
     "img": "media/lesson-cai1001c-4-5.jpg",
     "best": {
      "t": "Lecture 12: End-to-end models for speech processing",
      "u": "https://www.youtube.com/watch?v=3MjIkWxXigM",
      "by": "Stanford CS224S",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 77,
      "yt": {
       "id": "3MjIkWxXigM",
       "t": "Lecture 12: End-to-end models for speech processing",
       "by": "Stanford CS224S",
       "start": 0
      }
     }
    },
    {
     "id": "4-6",
     "t": "Build a small chatbot in Python",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-4-6.jpg",
     "imgAlt": "Two brass speech tokens facing each other on a walnut desk beside an open notebook of code",
     "why": "MDC lists building a chatbot in Python as a skill. Start with the plain version so you see what a language model adds later.",
     "learn": [
      {
       "h": "A rule-based chatbot",
       "p": [
        "The simplest chatbot matches keywords to canned replies:",
        "<code>if \"hours\" in text: print(\"We open at 10.\")</code>"
       ]
      },
      {
       "h": "A loop",
       "p": [
        "A chat needs a loop that reads input until the user quits: <code>while True: text = input(\"You: \").lower()</code> then <code>if text == \"quit\": break</code>."
       ]
      },
      {
       "h": "Limits",
       "p": [
        "It only answers what you planned. The model-based chatbot in Unit 6 handles open questions, at the cost of new risks."
       ]
      }
     ],
     "worked": {
      "setup": "A gallery FAQ bot.",
      "steps": [
       {
        "do": "replies = {\"hours\": \"Open 10 to 6.\", \"price\": \"Tickets are $15.\"}",
        "why": "A dictionary maps keywords to answers."
       },
       {
        "do": "for key in replies: if key in text: print(replies[key])",
        "why": "Finds the first matching keyword."
       },
       {
        "do": "Add a fallback: print(\"Sorry, ask the front desk.\")",
        "why": "Always handle unknowns."
       }
      ]
     },
     "turn": {
      "q": "Type the Python line that reads input and lowercases it into text.",
      "a": [
       "text=input(\"you:\").lower()",
       "text=input('you:').lower()",
       "text=input().lower()"
      ],
      "hint": "input(...) then .lower()",
      "sol": "text = input(\"You: \").lower()"
     },
     "field": {
      "client": "In client work",
      "ask": "A keyword bot is a fine v1 for a tiny FAQ. Show it, then explain when to upgrade to a language model."
     },
     "quiz": [
      {
       "q": "A rule-based chatbot works by:",
       "o": [
        "Learning from huge text",
        "Guessing randomly",
        "Calling a human",
        "Matching keywords to replies"
       ],
       "a": 3,
       "why": "You wrote the rules."
      },
      {
       "q": "Why .lower()?",
       "o": [
        "To hide text",
        "To speed up Python",
        "So matching ignores capital letters",
        "To delete spaces"
       ],
       "a": 2,
       "why": "\"Hours\" and \"hours\" should match."
      },
      {
       "q": "A fallback reply handles:",
       "o": [
        "Slow computers",
        "Questions you did not plan for",
        "Typos in code",
        "Updates"
       ],
       "a": 1,
       "why": "Never leave users with silence."
      },
      {
       "q": "A dictionary in Python holds:",
       "o": [
        "Key and value pairs",
        "Only numbers",
        "Only images",
        "Nothing"
       ],
       "a": 0,
       "why": "Keywords map to replies."
      },
      {
       "q": "Main limit of a rule-based bot:",
       "o": [
        "Too creative",
        "Needs a GPU",
        "Costs per word",
        "Only knows what you wrote"
       ],
       "a": 3,
       "why": "Open-ended questions fail."
      }
     ],
     "cards": [],
     "best": {
      "t": "Tutorial: more control flow tools",
      "u": "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
      "by": "Python docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15
     },
     "refresh": "cai1001c.chatbot"
    }
   ]
  },
  {
   "id": "robots",
   "title": "Robots, planning and self-driving",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Sensing and acting, path planning with A*, learning by reward with Q-learning, humans working with robots, and self-driving cars.",
   "learn": [
    {
     "h": "Sense, plan, act",
     "p": [
      "Robots sense, plan a path, and act. Search (A*) plans paths, reinforcement learning learns from reward, and people have to be able to trust and stop the machine."
     ]
    }
   ],
   "terms": [
    [
     "sense",
     "sense the world with cameras and sensors, plan what to do, act with motors, then repeat."
    ],
    [
     "Path planning",
     "Path planning finds a route from A to B around obstacles."
    ],
    [
     "Node and edge",
     "A place and a step between places in a graph."
    ],
    [
     "g",
     "Cost paid so far to reach a node."
    ],
    [
     "Agent / state / action / reward",
     "Who acts, what it sees, what it does, and the feedback."
    ],
    [
     "Q value",
     "Estimated total future reward for an action in a state."
    ],
    [
     "Cobot",
     "A collaborative robot built to work safely beside people."
    ],
    [
     "Automation bias",
     "Trusting automation too much."
    ]
   ],
   "fde": "Automation on a real floor needs planning, safety and worker trust.",
   "res": [
    {
     "t": "Foundations of Robot Motion (course video lessons)",
     "u": "https://modernrobotics.northwestern.edu/nu-gm-book-resource/foundations-of-robot-motion/",
     "s": "Northwestern Modern Robotics",
     "tag": "Free"
    },
    {
     "t": "Lecture 0: A* search",
     "u": "https://www.youtube.com/watch?v=WbzNRTTrX0g&t=3915s",
     "s": "Harvard CS50 AI",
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
     "q": "The robot loop is:",
     "o": [
      "Buy, sell, hold",
      "Sense, plan, act",
      "Read, write, save",
      "Start, stop, wait"
     ],
     "a": 1,
     "why": "It repeats constantly."
    },
    {
     "q": "In A*, f equals:",
     "o": [
      "h only",
      "g + h",
      "g - h",
      "g × h"
     ],
     "a": 1,
     "why": "Cost so far plus the guess of cost left."
    },
    {
     "q": "In reinforcement learning the agent learns from:",
     "o": [
      "A teacher's answers",
      "Clustering",
      "Labeled examples",
      "Rewards for its actions"
     ],
     "a": 3,
     "why": "It tries, gets rewards, and adjusts."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Robotics: sensing, planning, reinforcement learning and self-driving",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-5-1.jpg",
     "imgAlt": "A small brass-jointed mechanical arm on a walnut desk next to a hand-drawn route map",
     "why": "A warehouse asks about robots that move boxes. You need the vocabulary to say what is realistic.",
     "learn": [
      {
       "h": "Sense, plan, act",
       "p": [
        "A robot loop: <b>sense</b> the world with cameras and sensors, <b>plan</b> what to do, <b>act</b> with motors, then repeat."
       ]
      },
      {
       "h": "Navigation and path planning",
       "p": [
        "<b>Path planning</b> finds a route from A to B around obstacles. <b>Manipulation</b> is grabbing and moving objects, which is harder than driving."
       ]
      },
      {
       "h": "Reinforcement learning",
       "p": [
        "Robots can learn tasks by trial, reward and penalty. Training usually happens in <b>simulation</b> first because real mistakes break things."
       ]
      },
      {
       "h": "Self-driving vehicles",
       "p": [
        "They combine all of the above at high speed, in rare and unpredictable situations, so safety testing is the main challenge. Humans and robots working near each other also need clear <b>human-robot interaction</b> design: signals, stop buttons, predictable motion."
       ]
      }
     ],
     "worked": {
      "setup": "A box-moving robot in a warehouse.",
      "steps": [
       {
        "do": "Sensing: cameras and distance sensors.",
        "why": "The robot must see shelves and people."
       },
       {
        "do": "Planning: map the aisles and plan routes around obstacles.",
        "why": "That is path planning."
       },
       {
        "do": "Safety: slow near humans and add an emergency stop.",
        "why": "Human-robot interaction rules come first."
       }
      ]
     },
     "turn": {
      "q": "Finding a route around obstacles is called path what? (one word)",
      "a": [
       "planning"
      ],
      "hint": "Sense, plan, act.",
      "sol": "Path planning."
     },
     "field": {
      "client": "In client work",
      "ask": "For physical systems, the FDE role is scoping safe, narrow tasks first and insisting on a manual override."
     },
     "quiz": [
      {
       "q": "The robot loop is:",
       "o": [
        "Buy, sell, hold",
        "Sense, plan, act",
        "Read, write, save",
        "Start, stop, wait"
       ],
       "a": 1,
       "why": "It repeats constantly."
      },
      {
       "q": "Why train robots in simulation first?",
       "o": [
        "Real mistakes can break things",
        "It is always more accurate",
        "Robots cannot be real",
        "Law requires it"
       ],
       "a": 0,
       "why": "Cheap, safe trial and error."
      },
      {
       "q": "Manipulation means:",
       "o": [
        "Lying to users",
        "Editing photos",
        "Typing",
        "Grabbing and moving objects"
       ],
       "a": 3,
       "why": "Arms and hands, a hard problem."
      },
      {
       "q": "Self-driving cars struggle most with:",
       "o": [
        "Daylight",
        "Straight roads",
        "Rare unexpected situations",
        "Parking meters"
       ],
       "a": 2,
       "why": "Edge cases dominate the safety problem."
      },
      {
       "q": "Human-robot interaction design includes:",
       "o": [
        "Hiding the robot",
        "Stop buttons and predictable motion",
        "Ignoring people",
        "Faster speed"
       ],
       "a": 1,
       "why": "Safety near people comes first."
      }
     ],
     "cards": [
      [
       "sense",
       "sense the world with cameras and sensors, plan what to do, act with motors, then repeat."
      ],
      [
       "Path planning",
       "Path planning finds a route from A to B around obstacles."
      ],
      [
       "simulation",
       "Robots can learn tasks by trial, reward and penalty."
      ],
      [
       "human-robot interaction",
       "They combine all of the above at high speed, in rare and unpredictable situations, so safety testing is the main challenge."
      ]
     ],
     "best": {
      "t": "Foundations of Robot Motion (course video lessons)",
      "u": "https://modernrobotics.northwestern.edu/nu-gm-book-resource/foundations-of-robot-motion/",
      "by": "Northwestern Modern Robotics",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 60,
      "yt": {
       "id": "_U21fT8VLp0",
       "t": "Robotics: Crash Course AI #11",
       "by": "CrashCourse"
      }
     },
     "refresh": "cai1001c.robotics"
    },
    {
     "t": "Navigation and path planning: search and A*",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 35,
     "imgAlt": "A small brass robot at the edge of a hand-drawn grid maze on parchment, a thread showing the shortest route",
     "why": "A warehouse client wants a cart robot to carry parts from shelf to packing table without hitting racks. Before the robot moves, software must find a route. Route finding is a <b>search</b> problem, and <b>A*</b> (say \"A star\") is the classic answer.",
     "learn": [
      {
       "h": "A map becomes a graph",
       "p": [
        "Chop the floor into a grid. Each free square is a <b>node</b>. A step to a neighboring square is an <b>edge</b> with a cost (1 per step). Racks are blocked squares. The job: find a cheap path from start to goal."
       ]
      },
      {
       "h": "Blind search and its cost",
       "p": [
        "<b>Breadth-first search</b> explores outward in rings and always finds the fewest-steps path, but it wastes time exploring in every direction, including away from the goal."
       ]
      },
      {
       "h": "A*: search with a hunch",
       "p": [
        "A* scores each square with <b>f = g + h</b>.",
        "<b>g</b> is the cost already paid to reach the square. <b>h</b> is a <b>heuristic</b>, a quick guess of the cost left to the goal. A* always expands the square with the lowest f next."
       ],
       "list": [
        "On a grid with 4-way moves, a good h is the <b>Manhattan distance</b>: |row difference| + |column difference|.",
        "If h never overestimates the true remaining cost (it is <b>admissible</b>), A* is guaranteed to find the cheapest path."
       ]
      },
      {
       "h": "In Python",
       "p": [
        "The usual tool is a priority queue: <code>import heapq</code>, push <code>(f, node)</code>, pop the smallest. Real robots then smooth the path and replan when something blocks it."
       ]
      }
     ],
     "worked": {
      "setup": "Start (0,0), goal (2,3), 4-way moves. You stand on (1,1) after 2 steps. Compute f.",
      "steps": [
       {
        "do": "g = 2.",
        "why": "g is the steps already taken."
       },
       {
        "do": "h = |2-1| + |3-1| = 1 + 2 = 3.",
        "why": "Manhattan distance to the goal."
       },
       {
        "do": "f = g + h = 5.",
        "why": "A* compares this score with the other squares waiting to be explored."
       }
      ],
      "result": "f = 5. The shortest possible route here is 5 steps, so this square is on a best path."
     },
     "turn": {
      "q": "A square is 4 steps from the start (g = 4). Its Manhattan distance to the goal is 3 (h = 3). What is f?",
      "a": [
       "7"
      ],
      "hint": "f = g + h.",
      "sol": "f = 4 + 3 = 7."
     },
     "field": {
      "client": "Warehouse cart robot",
      "ask": "You do not write A* from scratch. You choose the planner in the robot's software, test it with blocked aisles, and check what the robot does when a person steps in front of it."
     },
     "explain": "Explain f = g + h using a trip to a store you know.",
     "quiz": [
      {
       "q": "In A*, f equals:",
       "o": [
        "h only",
        "g + h",
        "g - h",
        "g × h"
       ],
       "a": 1,
       "why": "Cost so far plus the guess of cost left."
      },
      {
       "q": "What is a heuristic here?",
       "o": [
        "The robot's battery level",
        "A blocked square",
        "A guess of the remaining cost to the goal",
        "A bug"
       ],
       "a": 2,
       "why": "It points the search toward the goal."
      },
      {
       "q": "Manhattan distance from (1,1) to (4,5):",
       "o": [
        "7",
        "9",
        "3",
        "5"
       ],
       "a": 0,
       "why": "|4-1| + |5-1| = 3 + 4 = 7."
      },
      {
       "q": "An admissible heuristic:",
       "o": [
        "Never overestimates the true remaining cost",
        "Always equals the true cost",
        "Ignores walls and goal",
        "Is random"
       ],
       "a": 0,
       "why": "That guarantee keeps A* optimal."
      },
      {
       "q": "Why use A* instead of blind breadth-first search?",
       "o": [
        "It is easier to say",
        "It explores fewer squares by leaning toward the goal",
        "It ignores obstacles",
        "It needs no map"
       ],
       "a": 1,
       "why": "The heuristic cuts wasted exploration."
      }
     ],
     "cards": [
      [
       "Node and edge",
       "A place and a step between places in a graph."
      ],
      [
       "g",
       "Cost paid so far to reach a node."
      ],
      [
       "h (heuristic)",
       "A guess of the cost still to go."
      ],
      [
       "Manhattan distance",
       "|row difference| + |column difference|."
      ]
     ],
     "refresh": "cai1001c.astar",
     "id": "5-2",
     "img": "media/lesson-cai1001c-5-2.jpg",
     "best": {
      "t": "Lecture 0: A* search",
      "u": "https://www.youtube.com/watch?v=WbzNRTTrX0g&t=3915s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 1:05:15. Linked and credited, never copied.",
      "mins": 7,
      "yt": {
       "id": "WbzNRTTrX0g",
       "t": "Lecture 0: A* search",
       "by": "Harvard CS50 AI",
       "start": 3915
      }
     }
    },
    {
     "t": "Reinforcement learning in action: Q-learning",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "imgAlt": "A brass robot in a small hand-drawn maze, with coins marking good squares on parchment",
     "why": "A client wants a delivery bot that learns the quickest way through a changing building without anyone labeling examples. <b>Reinforcement learning</b> does that: the agent tries things and learns from rewards. <b>Q-learning</b> is the simplest version you can do by hand.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "An <b>agent</b> sees a <b>state</b>, picks an <b>action</b>, and the world gives back a <b>reward</b> and a new state. The goal is to collect the most reward over time, not just right now."
       ]
      },
      {
       "h": "The Q table",
       "p": [
        "Keep a table with a number Q(state, action): how good it is to take that action in that state. Start at zero. After every step, nudge the number toward what you just saw."
       ],
       "ex": "Q(s,a) ← Q(s,a) + α × ( r + γ × max Q(s',a') − Q(s,a) )"
      },
      {
       "h": "Reading the formula",
       "list": [
        "<b>r</b>: the reward just received.",
        "<b>max Q(s',a')</b>: the best value available from the next state.",
        "<b>γ (gamma)</b>, between 0 and 1: how much future reward counts. Near 1 means the agent plans ahead.",
        "<b>α (alpha)</b>, between 0 and 1: the learning rate, how big each nudge is."
       ]
      },
      {
       "h": "Explore or exploit",
       "p": [
        "If the agent always takes its best-known action it may never find a better one. Common fix: <b>epsilon-greedy</b>. Most of the time choose the best action, and with small probability ε choose randomly.",
        "Real systems also need a safe place to practice. A bot should learn in a simulator before it touches a real warehouse."
       ]
      }
     ],
     "worked": {
      "setup": "Q(s,a) = 0. The agent gets r = 1 and the next state's best Q is 2. Use α = 0.5 and γ = 0.9.",
      "steps": [
       {
        "do": "Compute the target: r + γ × maxQ' = 1 + 0.9 × 2 = 2.8.",
        "why": "That is what the step says the value should be."
       },
       {
        "do": "Find the error: 2.8 − 0 = 2.8.",
        "why": "How far the old number is from the target."
       },
       {
        "do": "Nudge: new Q = 0 + 0.5 × 2.8 = 1.4.",
        "why": "α controls how much of the gap you close."
       }
      ],
      "result": "New Q(s,a) = 1.4."
     },
     "turn": {
      "q": "Old Q = 1, reward r = 0, best next Q = 10, α = 0.1, γ = 0.9. Compute the new Q.",
      "a": [
       "1.8"
      ],
      "hint": "Target = 0 + 0.9 × 10 = 9. Error = 9 − 1. Then 1 + 0.1 × error.",
      "sol": "Target 9. Error 8. New Q = 1 + 0.1 × 8 = 1.8."
     },
     "field": {
      "client": "Learning delivery bot",
      "ask": "You explain that the bot's reward defines its behavior. A reward for speed alone teaches it to cut corners, so you add a penalty for bumping into things and test in simulation first."
     },
     "explain": "Explain why the reward you choose matters so much, with an example where a bad reward causes bad behavior.",
     "quiz": [
      {
       "q": "In reinforcement learning the agent learns from:",
       "o": [
        "A teacher's answers",
        "Clustering",
        "Labeled examples",
        "Rewards for its actions"
       ],
       "a": 3,
       "why": "It tries, gets rewards, and adjusts."
      },
      {
       "q": "What does γ (gamma) control?",
       "o": [
        "The size of the map",
        "The random seed",
        "The reward itself",
        "How much future reward counts"
       ],
       "a": 3,
       "why": "Higher gamma values the future more."
      },
      {
       "q": "Epsilon-greedy means:",
       "o": [
        "Always pick the best action",
        "Mostly pick the best action, sometimes try a random one",
        "Never explore",
        "Pick randomly always"
       ],
       "a": 1,
       "why": "Occasional random tries find better actions."
      },
      {
       "q": "Q = 0, r = 2, best next Q = 0, α = 0.5. New Q:",
       "o": [
        "0.5",
        "1",
        "2",
        "0"
       ],
       "a": 1,
       "why": "Target 2, error 2, nudge 0.5 × 2 = 1."
      },
      {
       "q": "Why train a robot in a simulator first?",
       "o": [
        "It needs no reward",
        "It is required by law",
        "Mistakes in the real world cost money or hurt people",
        "Simulators are always exact"
       ],
       "a": 2,
       "why": "Exploration means mistakes, so make them safely."
      }
     ],
     "cards": [
      [
       "Agent / state / action / reward",
       "Who acts, what it sees, what it does, and the feedback."
      ],
      [
       "Q value",
       "Estimated total future reward for an action in a state."
      ],
      [
       "Gamma",
       "How much the agent cares about future reward."
      ],
      [
       "Epsilon-greedy",
       "Mostly best action, sometimes a random one."
      ]
     ],
     "refresh": "cai1001c.qlearn",
     "id": "5-3",
     "img": "media/lesson-cai1001c-5-3.jpg",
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
     }
    },
    {
     "t": "Humans and robots working together",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "imgAlt": "A brass robot arm and a person's hands passing a small box across a walnut workbench",
     "why": "A small manufacturer wants a robot arm beside two workers, no cage. That is a <b>collaborative robot</b> (cobot). The hard part is not the arm. It is making sure people stay safe and trust the machine the right amount.",
     "learn": [
      {
       "h": "Sharing a workspace",
       "p": [
        "Classic industrial robots work behind fences. <b>Collaborative robots</b> are built to share space, so they use force limits, speed limits, and sensors that slow or stop the arm when a person gets close.",
        "Industry standards describe four ways to collaborate: a <b>safety-rated monitored stop</b>, <b>hand guiding</b> (you move the arm by hand), <b>speed and separation monitoring</b>, and <b>power and force limiting</b>. Your job is to know these names and ask which one the vendor's safety case uses."
       ]
      },
      {
       "h": "Trust has to be calibrated",
       "p": [
        "Too little trust and workers ignore the robot or work around it. Too much trust, called <b>automation bias</b>, and they stop checking its work. Good design shows what the robot is doing and why, and makes it easy to stop."
       ]
      },
      {
       "h": "Hand-offs and communication",
       "list": [
        "Clear signals: lights, sounds or a screen that say what the robot will do next.",
        "Predictable motion so people can guess where it goes.",
        "A visible emergency stop within reach.",
        "Training and a written procedure for when something goes wrong."
       ]
      },
      {
       "h": "Jobs and people",
       "p": [
        "Robots change jobs. Involve the workers early, explain what changes, and plan training. A system people resent will be bypassed."
       ]
      }
     ],
     "worked": {
      "setup": "A cobot arm hands parts to a worker. List three checks before go-live.",
      "steps": [
       {
        "do": "Ask which collaboration mode the safety case uses and who assessed it.",
        "why": "Safety is a documented analysis, not a feeling."
       },
       {
        "do": "Walk the real workspace with the workers and mark where hands and heads go.",
        "why": "Risk lives in the actual layout."
       },
       {
        "do": "Run a drill: emergency stop, power loss, someone steps in too close.",
        "why": "You learn what really happens in failure."
       }
      ],
      "result": "The client gets a written safety checklist and trained operators."
     },
     "turn": {
      "q": "Name the bias where people trust a machine too much and stop checking its work. Type it (two words).",
      "a": [
       "automationbias"
      ],
      "hint": "It starts with the word for machines doing work for us.",
      "sol": "Automation bias."
     },
     "field": {
      "client": "Small manufacturer with a cobot",
      "ask": "You are not the safety engineer, but you ask for the safety assessment, walk the floor with the workers, and make sure the stop button and training exist before launch."
     },
     "explain": "Explain the difference between too little and too much trust in a robot, with one example of each.",
     "quiz": [
      {
       "q": "What is a cobot?",
       "o": [
        "A robot with no sensors",
        "A chatbot",
        "A drone",
        "A robot designed to share space with people"
       ],
       "a": 3,
       "why": "Collaborative robots work next to people with built-in safety limits."
      },
      {
       "q": "Automation bias is:",
       "o": [
        "Trusting the machine too much and not checking",
        "Machines making biased lists",
        "A faulty sensor",
        "Robots disliking work"
       ],
       "a": 0,
       "why": "People defer to automation even when it is wrong."
      },
      {
       "q": "Which is a collaborative operation mode?",
       "o": [
        "Batch printing",
        "Power and force limiting",
        "Cloud syncing",
        "Auto-update"
       ],
       "a": 1,
       "why": "It limits force so contact is not harmful."
      },
      {
       "q": "Best way to find real safety risks?",
       "o": [
        "Run it only at night",
        "Skip testing",
        "Walk the actual workspace with the workers",
        "Read the brochure"
       ],
       "a": 2,
       "why": "Risks depend on the real layout and habits."
      },
      {
       "q": "A system workers resent will likely:",
       "o": [
        "Run perfectly",
        "Cost nothing",
        "Fix itself",
        "Be worked around or ignored"
       ],
       "a": 3,
       "why": "People adoption decides success."
      }
     ],
     "cards": [
      [
       "Cobot",
       "A collaborative robot built to work safely beside people."
      ],
      [
       "Automation bias",
       "Trusting automation too much."
      ],
      [
       "Power and force limiting",
       "A cobot mode that keeps contact force low."
      ],
      [
       "Safety-rated monitored stop",
       "The robot stops when a person enters its zone."
      ]
     ],
     "refresh": "cai1001c.hri",
     "id": "5-4",
     "img": "media/lesson-cai1001c-5-4.jpg",
     "best": {
      "t": "Understanding people for better human-robot interaction",
      "u": "https://www.youtube.com/watch?v=D7mhIlojD1s",
      "by": "Henny Admoni (talk)",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 41,
      "yt": {
       "id": "D7mhIlojD1s",
       "t": "Understanding people for better human-robot interaction",
       "by": "Henny Admoni (talk)",
       "start": 0
      }
     }
    },
    {
     "t": "Self-driving cars: levels of autonomy and the impact on society",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 30,
     "imgAlt": "A toy brass car on a small hand-drawn road map with a compass, dark walnut desk",
     "why": "A fleet client asks \"are self-driving trucks ready?\" The honest answer depends on a number from 0 to 5. Knowing the <b>levels of autonomy</b> lets you answer the question and spot marketing that stretches the truth.",
     "learn": [
      {
       "h": "The six levels",
       "p": [
        "SAE International defines levels 0 to 5 by <b>who is responsible for driving</b>."
       ],
       "list": [
        "<b>Level 0</b>: no automation, maybe warnings.",
        "<b>Level 1</b>: one assist, such as adaptive cruise control.",
        "<b>Level 2</b>: steering and speed together, but the <b>human must watch the road at all times</b>.",
        "<b>Level 3</b>: the system drives in set conditions and the human must take over when asked.",
        "<b>Level 4</b>: no human needed inside a limited area or condition, such as a mapped city zone.",
        "<b>Level 5</b>: drives anywhere a human could. No product like this exists yet."
       ]
      },
      {
       "h": "How a car drives itself",
       "p": [
        "Cameras, radar and sometimes lidar sense the road. Neural networks detect objects and predict where they will move. A planner picks a path (the same idea as A*) and controllers steer and brake. Each stage has to work in rain, glare and strange situations."
       ]
      },
      {
       "h": "Why it is hard",
       "p": [
        "Rare events (a couch in the road, a person waving traffic through) are hard to train for because they hardly ever appear in data. This is the <b>long tail</b> problem."
       ]
      },
      {
       "h": "Society",
       "list": [
        "Safety: potentially fewer crashes, but new kinds of crashes.",
        "Responsibility: who pays when a Level 3 or 4 car crashes, the driver, the maker, the software company?",
        "Jobs: driving is a common job.",
        "Access: mobility for people who cannot drive.",
        "Privacy: cars collect video and location."
       ]
      }
     ],
     "worked": {
      "setup": "A car holds the lane and speed on a highway, but its manual says the driver must keep eyes on the road. Which level?",
      "steps": [
       {
        "do": "Does the system handle steering and speed? Yes.",
        "why": "That rules out levels 0 and 1."
       },
       {
        "do": "Must the human supervise at all times? Yes.",
        "why": "Supervision required means Level 2."
       },
       {
        "do": "A system that lets you look away until it asks would start at Level 3.",
        "why": "The dividing line is who is responsible for watching the road."
       }
      ],
      "result": "Level 2."
     },
     "turn": {
      "q": "At which SAE level (type the number) does the system drive in set conditions and ask the human to take over when needed?",
      "a": [
       "3",
       "level3"
      ],
      "hint": "Level 2 needs constant watching. Level 4 never needs a human inside its zone.",
      "sol": "Level 3, conditional automation."
     },
     "field": {
      "client": "Trucking fleet",
      "ask": "You help the owner separate marketing from reality: ask which level, in which conditions, who is liable, and what data the vehicle collects."
     },
     "explain": "Explain to a client why \"self-driving\" on a brochure does not tell you much without a level.",
     "quiz": [
      {
       "q": "At Level 2 the human must:",
       "o": [
        "Watch the road at all times",
        "Do nothing",
        "Sleep",
        "Only steer in cities"
       ],
       "a": 0,
       "why": "Level 2 is driver assistance, not self-driving."
      },
      {
       "q": "Which level means no human is needed inside a limited area?",
       "o": [
        "Level 0",
        "Level 1",
        "Level 3",
        "Level 4"
       ],
       "a": 3,
       "why": "Level 4 works without a human within its design domain."
      },
      {
       "q": "Does a Level 5 car exist in products today?",
       "o": [
        "Only for trucks",
        "Only at night",
        "Yes, in every city",
        "No, it remains a goal"
       ],
       "a": 3,
       "why": "No vehicle drives everywhere a human can."
      },
      {
       "q": "The long tail problem is:",
       "o": [
        "Slow internet",
        "Long roads",
        "Battery wear",
        "Rare unusual events that are hard to train for"
       ],
       "a": 3,
       "why": "Rare cases barely appear in data."
      },
      {
       "q": "A key society question about Level 4 crashes:",
       "o": [
        "Who is responsible",
        "What color the car is",
        "How loud the radio is",
        "Nothing, no questions"
       ],
       "a": 0,
       "why": "Liability moves from the driver to makers and operators."
      }
     ],
     "cards": [
      [
       "SAE levels",
       "0 to 5, set by who is responsible for driving."
      ],
      [
       "Level 2",
       "System assists, human watches at all times."
      ],
      [
       "Level 4",
       "No human needed inside a limited area."
      ],
      [
       "Long tail",
       "Rare events that are hard to cover in training data."
      ]
     ],
     "refresh": "cai1001c.selfdriving",
     "id": "5-5",
     "img": "media/lesson-cai1001c-5-5.jpg",
     "best": {
      "t": "SAE Levels of Driving Automation",
      "u": "https://www.sae.org/news/blog/sae-levels-driving-automation-clarity-refinements",
      "by": "SAE International",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "PRg5RNU_JLk",
       "t": "How do self-driving cars \"see\"? - Sajan Saini",
       "by": "TED-Ed"
      }
     }
    }
   ]
  },
  {
   "id": "ethics",
   "title": "Ethics, law and enterprise AI",
   "lanes": [
    "L"
   ],
   "sum": "Privacy, fairness and bias, ethics at each stage, AI law, enterprise readiness, scoping a project, choosing build, buy or rent, and measuring success and handing off.",
   "learn": [
    {
     "h": "Responsible AI is part of the job",
     "p": [
      "Privacy, fairness and accountability are checked at build, rollout and run. Laws and frameworks (NIST AI RMF, EU AI Act) tell you which questions to ask. Scoping, choosing build, buy or rent, and a real handoff turn a demo into a project."
     ]
    }
   ],
   "terms": [
    [
     "Privacy",
     "control over personal information."
    ],
    [
     "Bias",
     "a pattern that treats some groups worse, often because of unbalanced or unfair training data."
    ],
    [
     "Govern, Map, Measure, Manage",
     "The four functions of the NIST AI RMF."
    ],
    [
     "High-risk AI",
     "Uses like hiring or credit with strict duties under the EU AI Act."
    ],
    [
     "data pipeline",
     "A data pipeline is the automatic path data takes from where it is created, through cleaning, to where the model uses it."
    ],
    [
     "Accuracy",
     "You usually cannot have it all."
    ],
    [
     "Scoping card",
     "Problem, user, success measure, data, risks, first pilot."
    ],
    [
     "Baseline",
     "How things are today, before the project."
    ]
   ],
   "fde": "You keep a risk log, point to the right rules and leave legal calls to counsel.",
   "res": [
    {
     "t": "Fairness: types of bias",
     "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
     "s": "Google ML Crash Course",
     "tag": "Free"
    },
    {
     "t": "AI RMF Playbook",
     "u": "https://airc.nist.gov/airmf-resources/playbook/",
     "s": "NIST",
     "tag": "Free"
    },
    {
     "t": "AI Risk Management Framework",
     "u": "https://www.nist.gov/itl/ai-risk-management-framework",
     "s": "NIST",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Bias in AI often comes from:",
     "o": [
      "Fast chips",
      "Unbalanced or unfair data",
      "Long file names",
      "Blue charts"
     ],
     "a": 1,
     "why": "Models copy patterns in data."
    },
    {
     "q": "Telling users they talk to AI is part of:",
     "o": [
      "Build only",
      "Chart design",
      "Hardware",
      "Rollout"
     ],
     "a": 3,
     "why": "Transparency at launch."
    },
    {
     "q": "The NIST AI RMF is:",
     "o": [
      "A binding EU law",
      "A programming language",
      "A chip",
      "A voluntary framework"
     ],
     "a": 3,
     "why": "Voluntary guidance from a US standards agency."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Privacy, fairness and bias",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-6-1.jpg",
     "imgAlt": "A brass balance scale with uneven weights beside a locked leather folder",
     "why": "A hiring model trained on past hires may copy past unfairness. Clients can be harmed and so can you.",
     "learn": [
      {
       "h": "Key terms",
       "list": [
        "<b>Privacy</b>: control over personal information.",
        "<b>Bias</b>: a pattern that treats some groups worse, often because of unbalanced or unfair training data.",
        "<b>Fairness</b>: results that are justified and not systematically worse for a group.",
        "<b>Consent</b>: permission to use someone's data for a stated purpose."
       ]
      },
      {
       "h": "Where bias enters",
       "p": [
        "In the data collected, in the labels people chose, in what the model is told to optimize, and in how the result is used."
       ]
      },
      {
       "h": "What you can do",
       "list": [
        "Use only the data you need.",
        "Check scores separately for different groups.",
        "Keep a human review for high-stakes decisions."
       ]
      }
     ],
     "worked": {
      "setup": "A resume-screening model rejects more applicants from one group.",
      "steps": [
       {
        "do": "Check the training data for who was hired before.",
        "why": "Past patterns may carry old bias."
       },
       {
        "do": "Compare error rates by group.",
        "why": "Shows who is harmed."
       },
       {
        "do": "Add human review and remove features that proxy for group.",
        "why": "Reduces risk."
       }
      ]
     },
     "turn": {
      "q": "What word names permission to use someone's data for a stated purpose? (one word)",
      "a": [
       "consent"
      ],
      "hint": "You give it by agreeing.",
      "sol": "Consent."
     },
     "field": {
      "client": "In client work",
      "ask": "Put bias checks in the delivery checklist. Clients rarely ask, and that is exactly why it matters."
     },
     "quiz": [
      {
       "q": "Bias in AI often comes from:",
       "o": [
        "Fast chips",
        "Unbalanced or unfair data",
        "Long file names",
        "Blue charts"
       ],
       "a": 1,
       "why": "Models copy patterns in data."
      },
      {
       "q": "Data minimization means:",
       "o": [
        "Using only the data you need",
        "Deleting all data",
        "Selling data",
        "Hiding the model"
       ],
       "a": 0,
       "why": "Less data, less privacy risk."
      },
      {
       "q": "To check fairness, compare:",
       "o": [
        "File sizes",
        "Server speeds",
        "Colors",
        "Results across groups"
       ],
       "a": 3,
       "why": "Uneven error rates reveal harm."
      },
      {
       "q": "High-stakes decisions should have:",
       "o": [
        "No review",
        "Random choice",
        "A human review",
        "Longer prompts"
       ],
       "a": 2,
       "why": "People can catch and correct errors."
      },
      {
       "q": "Consent covers:",
       "o": [
        "Anything later",
        "A stated purpose",
        "Nothing",
        "Only images"
       ],
       "a": 1,
       "why": "Use must match what people agreed to."
      }
     ],
     "cards": [
      [
       "Privacy",
       "control over personal information."
      ],
      [
       "Bias",
       "a pattern that treats some groups worse, often because of unbalanced or unfair training data."
      ],
      [
       "Fairness",
       "results that are justified and not systematically worse for a group."
      ],
      [
       "Consent",
       "permission to use someone's data for a stated purpose."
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
       "id": "aGwYtUzMQUk",
       "t": "What is AI Ethics?",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai1001c.privacy"
    },
    {
     "id": "6-2",
     "t": "Ethics at build, rollout and run",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-6-2.jpg",
     "imgAlt": "Three brass keys on labeled tags: build, rollout, run, on a walnut desk",
     "why": "Ethical problems show up at different times. A checklist for each stage catches them earlier.",
     "learn": [
      {
       "h": "Build",
       "list": [
        "Is the data legal and fairly collected?",
        "Who might be harmed?",
        "Is the goal itself acceptable?"
       ]
      },
      {
       "h": "Rollout",
       "list": [
        "Do users know AI is involved?",
        "Can people appeal or reach a human?",
        "Was it tested on the real users?"
       ]
      },
      {
       "h": "Run",
       "list": [
        "Is it monitored for drift and new harms?",
        "Who is accountable when it fails?",
        "Can it be switched off?"
       ]
      },
      {
       "h": "Law",
       "p": [
        "Privacy and AI rules differ by place and change often. Treat this course as an overview and ask the client's lawyer for specifics."
       ]
      }
     ],
     "worked": {
      "setup": "A chatbot that answers customers.",
      "steps": [
       {
        "do": "Build: no private customer records in training text.",
        "why": "Protects privacy."
       },
       {
        "do": "Rollout: label it as AI and offer a human option.",
        "why": "Transparency and recourse."
       },
       {
        "do": "Run: review conversations weekly.",
        "why": "Catch new problems."
       }
      ]
     },
     "turn": {
      "q": "Which stage asks \"can it be switched off?\": build, rollout or run?",
      "a": [
       "run"
      ],
      "hint": "It is about live operation.",
      "sol": "Run."
     },
     "field": {
      "client": "In client work",
      "ask": "A one-page ethics checklist by stage is a cheap deliverable that clients value."
     },
     "quiz": [
      {
       "q": "Telling users they talk to AI is part of:",
       "o": [
        "Build only",
        "Chart design",
        "Hardware",
        "Rollout"
       ],
       "a": 3,
       "why": "Transparency at launch."
      },
      {
       "q": "Monitoring for drift belongs to:",
       "o": [
        "Build",
        "Planning only",
        "Run",
        "Never"
       ],
       "a": 2,
       "why": "Systems change over time."
      },
      {
       "q": "Who is accountable should be decided:",
       "o": [
        "Never",
        "Before launch",
        "After a lawsuit",
        "By the model"
       ],
       "a": 1,
       "why": "Name owners in advance."
      },
      {
       "q": "For legal specifics, you should:",
       "o": [
        "Ask a lawyer",
        "Guess",
        "Ignore",
        "Trust a chatbot"
       ],
       "a": 0,
       "why": "Laws vary and change."
      },
      {
       "q": "Can people reach a human?",
       "o": [
        "Irrelevant",
        "Only for tech staff",
        "Banned",
        "A good rollout question"
       ],
       "a": 3,
       "why": "Recourse is a fairness safeguard."
      }
     ],
     "cards": [],
     "best": {
      "t": "AI RMF Playbook",
      "u": "https://airc.nist.gov/airmf-resources/playbook/",
      "by": "NIST",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "refresh": "cai1001c.ethics3"
    },
    {
     "t": "AI law: NIST AI RMF, the EU AI Act and US state laws",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "imgAlt": "A brass balance scale next to a closed leather book on a dark walnut desk",
     "why": "A client asks \"are we allowed to use AI to screen job applicants?\" You are not their lawyer, but you must know which rulebooks exist and when to say \"ask counsel.\" This lesson gives you the map.",
     "learn": [
      {
       "h": "Three kinds of rulebook",
       "list": [
        "<b>Voluntary frameworks</b> such as the NIST AI Risk Management Framework.",
        "<b>Binding laws</b> such as the EU AI Act.",
        "<b>Existing laws</b> that already apply to AI, such as anti-discrimination, consumer protection and privacy laws."
       ]
      },
      {
       "h": "NIST AI RMF",
       "p": [
        "The US National Institute of Standards and Technology published the <b>AI Risk Management Framework</b> (AI RMF 1.0) in January 2023. It is voluntary. It organizes the work into four functions:"
       ],
       "list": [
        "<b>Govern</b>: policies, roles, accountability.",
        "<b>Map</b>: understand the system's context and who it affects.",
        "<b>Measure</b>: test and track the risks.",
        "<b>Manage</b>: act on risks and monitor over time."
       ]
      },
      {
       "h": "EU AI Act",
       "p": [
        "The European Union's <b>AI Act</b> is the first broad AI law. It sorts systems by risk: <b>unacceptable risk</b> (banned), <b>high risk</b> (strict duties such as documentation, oversight and testing, for uses like hiring or credit), <b>transparency risk</b> (people must be told, for example that they are talking to a chatbot) and <b>minimal risk</b> (mostly free).",
        "It applies in phases over several years, and it can reach companies outside the EU that serve EU users. Check the European Commission's page for the current timeline."
       ]
      },
      {
       "h": "United States",
       "p": [
        "There is no single US AI law. Rules come from existing laws, agency actions and a growing set of state laws, for example on automated hiring decisions, deepfakes and chatbot disclosures. The picture changes often, so check the current status before you advise anyone."
       ]
      }
     ],
     "worked": {
      "setup": "A client wants an AI tool to rank job applicants. Which questions do you raise?",
      "steps": [
       {
        "do": "Is this a high-risk use under the EU AI Act, or covered by a state or city hiring law?",
        "why": "Hiring is a typical regulated use."
       },
       {
        "do": "Map: who is affected, what data is used, could it treat groups unfairly?",
        "why": "That is the NIST Map function."
       },
       {
        "do": "Measure and Manage: test for bias, keep a human decision-maker, keep logs.",
        "why": "Shows the tool is checked and accountable."
       }
      ],
      "result": "You hand the client a question list for their lawyer, not legal advice."
     },
     "turn": {
      "q": "Name the four NIST AI RMF functions. Type just the first one, the one about policies and accountability.",
      "a": [
       "govern"
      ],
      "hint": "Govern, Map, Measure, Manage. Policies and roles come first.",
      "sol": "Govern."
     },
     "field": {
      "client": "Any client using AI on people",
      "ask": "You raise the right questions, keep a risk log, and say clearly: this is a risk map, not legal advice. The client's counsel makes the legal call."
     },
     "explain": "Explain to a client why \"it is just a model\" does not remove their legal responsibility.",
     "quiz": [
      {
       "q": "The NIST AI RMF is:",
       "o": [
        "A binding EU law",
        "A programming language",
        "A chip",
        "A voluntary framework"
       ],
       "a": 3,
       "why": "Voluntary guidance from a US standards agency."
      },
      {
       "q": "Which is NOT one of its four functions?",
       "o": [
        "Govern",
        "Map",
        "Measure",
        "Advertise"
       ],
       "a": 3,
       "why": "They are Govern, Map, Measure and Manage."
      },
      {
       "q": "In the EU AI Act, what happens to unacceptable-risk systems?",
       "o": [
        "They are taxed",
        "They are banned",
        "They need a sticker",
        "They are free"
       ],
       "a": 1,
       "why": "Some uses are prohibited outright."
      },
      {
       "q": "A chatbot telling users they are talking to an AI is mainly about:",
       "o": [
        "Cost",
        "Color",
        "Transparency",
        "Speed"
       ],
       "a": 2,
       "why": "Limited-risk systems carry transparency duties."
      },
      {
       "q": "Your role when a client asks for legal advice:",
       "o": [
        "Give a firm legal answer",
        "Ignore it",
        "Hide it",
        "Flag the issue and send them to counsel"
       ],
       "a": 3,
       "why": "Stay inside your expertise."
      }
     ],
     "cards": [
      [
       "Govern, Map, Measure, Manage",
       "The four functions of the NIST AI RMF."
      ],
      [
       "High-risk AI",
       "Uses like hiring or credit with strict duties under the EU AI Act."
      ],
      [
       "Transparency duty",
       "Telling people when they deal with an AI."
      ],
      [
       "Counsel",
       "The client's lawyer, who makes legal calls."
      ]
     ],
     "refresh": "cai1001c.law",
     "id": "6-3",
     "img": "media/lesson-cai1001c-6-3.jpg",
     "best": {
      "t": "AI Risk Management Framework",
      "u": "https://www.nist.gov/itl/ai-risk-management-framework",
      "by": "NIST",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15,
      "yt": {
       "id": "0oeD2Wf25wY",
       "t": "Mastering AI Risk: NIST's Risk Management Framework",
       "by": "IBM Technology"
      }
     }
    },
    {
     "id": "6-4",
     "t": "Enterprise readiness: scale, trade-offs and data pipelines",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-6-4.jpg",
     "imgAlt": "A brass pipe system with valves running between wooden crates on a dark workshop bench",
     "why": "A prototype that worked on 100 rows fails on 10 million. Big clients ask, \"Is this ready for real use?\"",
     "learn": [
      {
       "h": "Data pipeline",
       "p": [
        "A <b>data pipeline</b> is the automatic path data takes from where it is created, through cleaning, to where the model uses it. If it breaks, the model starves or gets bad input."
       ]
      },
      {
       "h": "Scale",
       "p": [
        "More users mean more requests, more cost and slower answers. Plan for peaks, not averages."
       ]
      },
      {
       "h": "Trade-offs",
       "p": [
        "You usually cannot have it all. <b>Accuracy</b>, <b>speed</b>, <b>cost</b> and <b>explainability</b> pull against each other. State which one the client values most."
       ]
      },
      {
       "h": "Readiness questions",
       "list": [
        "Is the data reliable and owned?",
        "Who maintains it after launch?",
        "What happens when it is wrong or down?"
       ]
      }
     ],
     "worked": {
      "setup": "The gallery wants ticket forecasts for 12 locations.",
      "steps": [
       {
        "do": "Automate daily sales into one table.",
        "why": "A pipeline replaces manual copying."
       },
       {
        "do": "Choose a fast simple model over a slower slightly better one.",
        "why": "Trade accuracy for speed and cost."
       },
       {
        "do": "Define a fallback: last week's numbers if the model fails.",
        "why": "Systems need a safe default."
       }
      ]
     },
     "turn": {
      "q": "The automatic path data takes from source to model is called a data what? (one word)",
      "a": [
       "pipeline"
      ],
      "hint": "Pipes carry things.",
      "sol": "Pipeline."
     },
     "field": {
      "client": "In client work",
      "ask": "This is the core FDE conversation: moving from demo to something the client can run without you."
     },
     "quiz": [
      {
       "q": "A data pipeline:",
       "o": [
        "Draws charts",
        "Moves and prepares data automatically",
        "Trains people",
        "Stores passwords"
       ],
       "a": 1,
       "why": "It feeds the model reliably."
      },
      {
       "q": "Plan for scale by looking at:",
       "o": [
        "Peak demand",
        "Only the average",
        "File names",
        "Fonts"
       ],
       "a": 0,
       "why": "Peaks break systems."
      },
      {
       "q": "Which pairs often trade off?",
       "o": [
        "Color and size",
        "Name and date",
        "Up and down",
        "Accuracy and speed or cost"
       ],
       "a": 3,
       "why": "Better models are often slower and costlier."
      },
      {
       "q": "A fallback is:",
       "o": [
        "A model brand",
        "A chart",
        "A safe default when the model fails",
        "A password"
       ],
       "a": 2,
       "why": "Service should continue when AI is down."
      },
      {
       "q": "Readiness includes:",
       "o": [
        "Logo choice",
        "Who maintains it after launch",
        "Desk color",
        "Nothing"
       ],
       "a": 1,
       "why": "Ownership keeps systems alive."
      }
     ],
     "cards": [
      [
       "data pipeline",
       "A data pipeline is the automatic path data takes from where it is created, through cleaning, to where the model uses it."
      ],
      [
       "Accuracy",
       "You usually cannot have it all."
      ]
     ],
     "best": {
      "t": "Production ML systems",
      "u": "https://developers.google.com/machine-learning/crash-course/production-ml-systems",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.enterprise"
    },
    {
     "t": "Scoping an AI project with a real client",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "imgAlt": "A notebook with a hand-drawn problem statement, a brass pen and a cup of coffee on a walnut desk",
     "why": "\"We want AI\" is not a project. Scoping turns it into one sentence, one measure and one first pilot. Most failed AI projects fail here, long before any model is trained.",
     "learn": [
      {
       "h": "Start with the pain, not the tool",
       "p": [
        "Ask the owner: what takes the most time, costs the most, or goes wrong most often? Write the problem as <b>who</b> struggles with <b>what</b> and how often. \"Front-desk staff spend 2 hours a day typing quote requests from emails.\""
       ]
      },
      {
       "h": "The scoping card",
       "list": [
        "<b>Problem</b>: one sentence.",
        "<b>User</b>: who touches it daily.",
        "<b>Success measure</b>: a number you can check, with a baseline (\"typing time from 2 hours to 30 minutes\").",
        "<b>Data</b>: what exists, where, how clean, who owns it.",
        "<b>Risks</b>: privacy, wrong answers, people affected.",
        "<b>First pilot</b>: smallest version you can finish in 2 weeks."
       ]
      },
      {
       "h": "Check that AI fits",
       "p": [
        "Not every problem needs AI. If a rule can solve it, use the rule. If the data does not exist, the first project is collecting it. Say no early. That earns trust."
       ]
      },
      {
       "h": "Say it back",
       "p": [
        "End the call by reading the scoping card back to the client. Anything they correct is a misunderstanding you just avoided."
       ]
      }
     ],
     "worked": {
      "setup": "Owner: \"Can AI do our marketing?\" Turn it into a scope.",
      "steps": [
       {
        "do": "Ask what marketing task costs the most time. Answer: replying to the same 10 customer questions on Instagram.",
        "why": "That is a real, repeated task."
       },
       {
        "do": "Set the measure: reply time from 4 hours to 10 minutes, with a person approving each reply.",
        "why": "A number you can check, with a human safety net."
       },
       {
        "do": "Pilot: draft replies for the 10 questions for 2 weeks and count edits.",
        "why": "Small, testable and honest about quality."
       }
      ],
      "result": "\"Do our marketing\" becomes a 2-week reply-drafting pilot."
     },
     "turn": {
      "q": "Which part of a scoping card says how you will know it worked: problem, user, success measure, or risks? Type the answer (2 words).",
      "a": [
       "successmeasure",
       "successmetric"
      ],
      "hint": "It needs a number and a baseline.",
      "sol": "The success measure."
     },
     "field": {
      "client": "Small business owner",
      "ask": "You run the first 15-minute call with the scoping card, write the answers in plain words, and send them back the same day for the owner to correct."
     },
     "explain": "Write a scoping card for a business you know in 5 lines.",
     "quiz": [
      {
       "q": "The best way to start scoping is to ask about:",
       "o": [
        "The logo",
        "The owner's biggest repeated pain",
        "Which model is newest",
        "GPU prices"
       ],
       "a": 1,
       "why": "Start with the problem."
      },
      {
       "q": "A good success measure has:",
       "o": [
        "A model name",
        "No date",
        "A number and a baseline",
        "A feeling"
       ],
       "a": 2,
       "why": "Without a baseline you cannot show improvement."
      },
      {
       "q": "If a simple rule solves the problem you should:",
       "o": [
        "Force AI in",
        "Buy more data",
        "Stop the client",
        "Use the rule"
       ],
       "a": 3,
       "why": "Pick the simplest tool that works."
      },
      {
       "q": "The first pilot should be:",
       "o": [
        "The smallest version you can finish in about 2 weeks",
        "The whole company roadmap",
        "Only slides",
        "Secret"
       ],
       "a": 0,
       "why": "Small pilots give fast evidence."
      },
      {
       "q": "Why read the scoping card back to the client?",
       "o": [
        "To avoid writing it",
        "To catch misunderstandings early",
        "To fill time",
        "To bill hours"
       ],
       "a": 1,
       "why": "Corrections cost almost nothing at this stage."
      }
     ],
     "cards": [
      [
       "Scoping card",
       "Problem, user, success measure, data, risks, first pilot."
      ],
      [
       "Baseline",
       "How things are today, before the project."
      ],
      [
       "Pilot",
       "A small first version used to learn."
      ],
      [
       "Say it back",
       "Repeat the plan to the client so they can correct it."
      ]
     ],
     "refresh": "cai1001c.scoping",
     "id": "6-5",
     "img": "media/lesson-cai1001c-6-5.jpg",
     "best": {
      "t": "User Needs + Defining Success",
      "u": "https://pair.withgoogle.com/chapter/user-needs/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     }
    },
    {
     "t": "Build, buy or rent: choosing the AI approach",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "imgAlt": "Three brass keys on a leather tray beside a small ledger on a dark walnut desk",
     "why": "After scoping, the client asks \"should we build this ourselves or just buy something?\" The right answer saves them months. You need a simple way to decide that you can explain in two minutes.",
     "learn": [
      {
       "h": "Three options",
       "list": [
        "<b>Buy a product</b>: software that already does the job, such as a support-desk tool with AI built in.",
        "<b>Rent a model</b>: call a model through an API (for example Claude) and build the workflow around it.",
        "<b>Train your own</b>: collect data and train a custom model. Slowest and costliest, rarely the right first step."
       ]
      },
      {
       "h": "Questions that decide it",
       "list": [
        "Is this what makes the client's business special, or a common task?",
        "How sensitive is the data, and where is it allowed to go?",
        "How fast do they need results?",
        "Who will maintain it in a year?",
        "What does it cost per month at their volume?"
       ],
       "p": [
        "Common task and fast timeline points to buying. A special workflow with their own data points to renting a model. A truly special model need plus lots of data and a team points to training."
       ]
      },
      {
       "h": "Hidden costs",
       "p": [
        "Count integration work, human review time, monitoring, vendor price changes and switching costs. Design so you can swap the model later, because models keep changing."
       ]
      }
     ],
     "worked": {
      "setup": "A dental office wants appointment reminders that answer simple questions.",
      "steps": [
       {
        "do": "Common task, little custom data.",
        "why": "Points to buy."
       },
       {
        "do": "Check scheduling-tool vendors that include reminders and a chat helper.",
        "why": "A product may already do 90 percent of it."
       },
       {
        "do": "Rent a model only if the product cannot read their custom rules.",
        "why": "Build the smallest custom piece."
       }
      ],
      "result": "Buy first, rent a model only for the gap, never train from scratch."
     },
     "turn": {
      "q": "Which option is usually slowest and costliest: buy, rent, or train? Type one word.",
      "a": [
       "train"
      ],
      "hint": "It needs data, time and a team.",
      "sol": "Train your own model."
     },
     "field": {
      "client": "Any client choosing a tool",
      "ask": "You present three options in a one-page table with cost, time, risk and who maintains it, and recommend the smallest option that works."
     },
     "explain": "Choose buy, rent or train for a plumbing company that wants to answer customer texts, and say why.",
     "quiz": [
      {
       "q": "Renting a model means:",
       "o": [
        "Buying a server farm",
        "Using paper",
        "Calling a model through an API",
        "Training from scratch"
       ],
       "a": 2,
       "why": "You pay per use and build the workflow."
      },
      {
       "q": "Which task usually points to buying a product?",
       "o": [
        "A world-first research model",
        "A secret algorithm",
        "A one-off script",
        "A very common task with little custom data"
       ],
       "a": 3,
       "why": "Common tasks are already solved."
      },
      {
       "q": "Why design for swapping models later?",
       "o": [
        "Models and prices keep changing",
        "Models never change",
        "It is required by law",
        "To use more code"
       ],
       "a": 0,
       "why": "Avoid lock-in."
      },
      {
       "q": "A hidden cost of AI projects:",
       "o": [
        "Faster typing",
        "Human review and monitoring time",
        "Free updates",
        "Nothing"
       ],
       "a": 1,
       "why": "People time is easy to forget."
      },
      {
       "q": "Sensitive data affects the decision because:",
       "o": [
        "It lowers cost",
        "It is irrelevant",
        "It limits where data may be sent",
        "It makes models faster"
       ],
       "a": 2,
       "why": "Privacy rules may block some vendors."
      }
     ],
     "cards": [
      [
       "Buy",
       "Use a finished product."
      ],
      [
       "Rent",
       "Call a model through an API."
      ],
      [
       "Train",
       "Build a custom model from your own data."
      ],
      [
       "Lock-in",
       "Being stuck with one vendor."
      ]
     ],
     "refresh": "cai1001c.buildbuy",
     "id": "6-6",
     "img": "media/lesson-cai1001c-6-6.jpg",
     "best": {
      "t": "Automated machine learning (AutoML)",
      "u": "https://developers.google.com/machine-learning/crash-course/automl",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     }
    },
    {
     "t": "Measuring success and handing the project off",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "imgAlt": "A leather folder with a checklist, a brass pen and a small stack of pages on a dark walnut desk",
     "why": "A pilot that worked on your laptop is not finished. The project is done when the client can run it, measure it, and fix it without you. This lesson is the last mile of the project cycle.",
     "learn": [
      {
       "h": "Measure against the baseline",
       "p": [
        "In scoping you wrote a baseline. Now measure the same thing after the pilot: minutes saved, error rate, tickets answered, dollars. Report the plain numbers and what you did <b>not</b> measure."
       ],
       "ex": "Quote typing: 2 hours a day before. 35 minutes a day after, with 6 of 40 drafts needing edits."
      },
      {
       "h": "Watch for drift",
       "p": [
        "Data and customers change, so a model that worked in March can slip by June. This is <b>drift</b>. Pick one or two numbers to check every week and a level that triggers a review."
       ]
      },
      {
       "h": "The handoff pack",
       "list": [
        "A one-page <b>readme</b>: what it does, what it does not do, how to run it.",
        "An <b>owner</b> on the client side with a name.",
        "A <b>runbook</b>: what to do when it breaks or gives a bad answer.",
        "Where keys, logs and data live, and who can change them.",
        "A short training session with the people who use it.",
        "A date for the first check-in."
       ]
      },
      {
       "h": "Acceptance",
       "p": [
        "Agree up front what \"done\" means. A signed-off checklist keeps both sides honest."
       ]
      }
     ],
     "worked": {
      "setup": "Your quote-drafting pilot ran 2 weeks. Write the result line for the client.",
      "steps": [
       {
        "do": "State the baseline and the result: 2 hours to 35 minutes daily.",
        "why": "Same measure before and after."
       },
       {
        "do": "State the quality: 6 of 40 drafts needed edits (15%).",
        "why": "Honest about errors."
       },
       {
        "do": "State the next step and owner: Maria checks the edit rate weekly, review if above 25%.",
        "why": "Gives drift a trigger and a person."
       }
      ],
      "result": "A client can read this in 30 seconds and act on it."
     },
     "turn": {
      "q": "Quality slowly gets worse because the real data changes over time. What is this called? Type one word.",
      "a": [
       "drift"
      ],
      "hint": "Starts with d. The model slides away from reality.",
      "sol": "Drift."
     },
     "field": {
      "client": "Any pilot that works",
      "ask": "You deliver the readme, runbook and training, name a client-side owner, and book a check-in before you leave the project."
     },
     "explain": "List what you would put in a one-page handoff for a client who has never used AI.",
     "quiz": [
      {
       "q": "Results should be compared against:",
       "o": [
        "The newest model",
        "A competitor's slide",
        "Nothing",
        "The baseline set during scoping"
       ],
       "a": 3,
       "why": "Same measure, before and after."
      },
      {
       "q": "Drift means:",
       "o": [
        "Performance slips as real data changes",
        "The server moves",
        "A bug in the loop",
        "More users"
       ],
       "a": 0,
       "why": "The world changes after training."
      },
      {
       "q": "A runbook says:",
       "o": [
        "The model weights",
        "What to do when it breaks or gives bad output",
        "How to sell it",
        "The logo colors"
       ],
       "a": 1,
       "why": "It lets the client fix problems without you."
      },
      {
       "q": "Who must own the system after handoff?",
       "o": [
        "The model",
        "The vendor's intern",
        "A named person at the client",
        "Nobody"
       ],
       "a": 2,
       "why": "Unowned systems decay."
      },
      {
       "q": "Reporting results honestly includes:",
       "o": [
        "Only good numbers",
        "Hiding errors",
        "Skipping the baseline",
        "What you did not measure"
       ],
       "a": 3,
       "why": "Trust comes from honest limits."
      }
     ],
     "cards": [
      [
       "Baseline",
       "The measure before the project."
      ],
      [
       "Drift",
       "Quality slipping as real data changes."
      ],
      [
       "Runbook",
       "Steps to follow when it breaks."
      ],
      [
       "Acceptance",
       "An agreed checklist for done."
      ]
     ],
     "refresh": "cai1001c.handoff",
     "id": "6-7",
     "img": "media/lesson-cai1001c-6-7.jpg",
     "best": {
      "t": "Production ML: monitoring pipelines",
      "u": "https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8
     }
    }
   ]
  },
  {
   "id": "claude",
   "title": "Bachelor's+: Working with Claude",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "The Claude API, system prompts, prompt techniques, evals, tool use, RAG, MCP, and agents versus workflows.",
   "learn": [
    {
     "h": "Using a model as a part",
     "p": [
      "You call a model through an API, steer it with prompts, test it with evals, give it tools, feed it documents (RAG), and connect it to other systems with MCP. Workflows are steps you write; agents choose their own."
     ]
    }
   ],
   "terms": [
    [
     "API",
     "An API (application programming interface) lets your code talk to another service."
    ],
    [
     "API key",
     "Your API key is a secret password that bills your account."
    ],
    [
     "system prompt",
     "A system prompt is standing instruction placed before the chat, for example the role, tone and rules."
    ],
    [
     "Temperature",
     "Temperature controls randomness."
    ],
    [
     "few-shot",
     "Show one to three input and output examples."
    ],
    [
     "eval",
     "realistic inputs, each with the expected answer or a quality rule."
    ],
    [
     "Code grading",
     "Code grading uses a function to check output exactly, for example \"does the JSON have a date key?\" Fast and objective."
    ],
    [
     "tool_use block",
     "The reply has stop_reason == \"tool_use\" and a tool_use block with a name, inputs and an id."
    ]
   ],
   "fde": "Most FDE builds in this decade call a model through an API with tools and checks.",
   "res": [
    {
     "t": "Making a request",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/making-a-request",
     "s": "Claude Academy",
     "tag": "Free"
    },
    {
     "t": "System prompts",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/system-prompts",
     "s": "Claude Academy",
     "tag": "Free"
    },
    {
     "t": "Being clear and direct",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/being-clear-and-direct",
     "s": "Claude Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Where should an API key live?",
     "o": [
      "In a public GitHub file",
      "In an environment variable",
      "In a screenshot",
      "In an email to a friend"
     ],
     "a": 1,
     "why": "Keys are secrets; keep them out of code you share."
    },
    {
     "q": "A system prompt is:",
     "o": [
      "A computer part",
      "A user message",
      "An error",
      "Standing instructions for the model"
     ],
     "a": 3,
     "why": "It sets role and rules."
    },
    {
     "q": "Which prompt is better?",
     "o": [
      "Do it",
      "Summarize in two sentences for a manager",
      "Summarize",
      "Help"
     ],
     "a": 1,
     "why": "Specific tasks get specific results."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Your first API request, key safety and multi-turn chat",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-1.jpg",
     "imgAlt": "A brass key beside a sealed envelope on a dark walnut desk",
     "why": "A client wants a feature that summarizes support tickets. Under any chat window is an API: your code sends a request, the model sends back text.",
     "learn": [
      {
       "h": "The request",
       "p": [
        "An <b>API</b> (application programming interface) lets your code talk to another service. With the Anthropic Python library you create a client and call <code>client.messages.create(...)</code> with a <b>model</b> name, a <b>max_tokens</b> limit and a list of <b>messages</b>. A <b>token</b> is a small chunk of text, roughly a word piece."
       ]
      },
      {
       "h": "Key safety",
       "p": [
        "Your <b>API key</b> is a secret password that bills your account. Never type it into code you share or commit to GitHub. Store it in an <b>environment variable</b> (a setting held outside your code) named ANTHROPIC_API_KEY, and the library reads it for you."
       ]
      },
      {
       "h": "Multi-turn",
       "p": [
        "The model does not remember earlier requests. To continue a conversation, send the whole history each time as alternating <code>{\"role\": \"user\", ...}</code> and <code>{\"role\": \"assistant\", ...}</code> messages, adding the new reply to the list."
       ]
      }
     ],
     "worked": {
      "setup": "A first call.",
      "steps": [
       {
        "do": "import anthropic; client = anthropic.Anthropic()",
        "why": "Reads the key from the environment."
       },
       {
        "do": "msg = client.messages.create(model=MODEL, max_tokens=300, messages=[{\"role\": \"user\", \"content\": \"Summarize: ...\"}])",
        "why": "MODEL is a variable holding a current model id."
       },
       {
        "do": "print(msg.content[0].text)",
        "why": "The reply is a list of content blocks; the first holds the text."
       }
      ]
     },
     "turn": {
      "q": "Name the environment variable the Anthropic library reads the key from.",
      "a": [
       "anthropic_api_key"
      ],
      "hint": "ANTHROPIC_...",
      "sol": "ANTHROPIC_API_KEY"
     },
     "field": {
      "client": "In client work",
      "ask": "Key hygiene is an instant credibility signal. Clients' keys go in their secret store, never in your repo."
     },
     "quiz": [
      {
       "q": "Where should an API key live?",
       "o": [
        "In a public GitHub file",
        "In an environment variable",
        "In a screenshot",
        "In an email to a friend"
       ],
       "a": 1,
       "why": "Keys are secrets; keep them out of code you share."
      },
      {
       "q": "To continue a chat you must:",
       "o": [
        "Send the full message history again",
        "Send only the last word",
        "Restart the server",
        "Do nothing"
       ],
       "a": 0,
       "why": "The API is stateless."
      },
      {
       "q": "max_tokens limits:",
       "o": [
        "Your balance",
        "The prompt color",
        "The model size",
        "The length of the reply"
       ],
       "a": 3,
       "why": "It caps output length."
      },
      {
       "q": "Roles in messages alternate between:",
       "o": [
        "admin and guest",
        "red and blue",
        "user and assistant",
        "input and output files"
       ],
       "a": 2,
       "why": "That is the message format."
      },
      {
       "q": "A token is:",
       "o": [
        "A login",
        "A chunk of text the model reads",
        "A file",
        "A coin"
       ],
       "a": 1,
       "why": "Cost and limits count tokens."
      }
     ],
     "cards": [
      [
       "API",
       "An API (application programming interface) lets your code talk to another service."
      ],
      [
       "API key",
       "Your API key is a secret password that bills your account."
      ]
     ],
     "best": {
      "t": "Making a request",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/making-a-request",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.api"
    },
    {
     "id": "7-2",
     "t": "System prompts, temperature, streaming and structured output",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-2.jpg",
     "imgAlt": "A brass dial with a pointer between two marks next to a folded instruction card",
     "why": "A support bot must always stay polite and reply in a fixed format your app can read. These four settings control that.",
     "learn": [
      {
       "h": "System prompt",
       "p": [
        "A <b>system prompt</b> is standing instruction placed before the chat, for example the role, tone and rules. In the call it is the <code>system=</code> argument."
       ]
      },
      {
       "h": "Temperature",
       "p": [
        "<b>Temperature</b> controls randomness. Low (near 0) gives steady, repeatable answers, good for extraction. Higher gives more varied wording, good for brainstorming."
       ]
      },
      {
       "h": "Streaming",
       "p": [
        "<b>Streaming</b> sends the reply in pieces as it is written, so users see words appear instead of waiting for the whole answer."
       ]
      },
      {
       "h": "Structured output",
       "p": [
        "When code consumes the answer, ask for a fixed shape such as JSON and then parse it with <code>json.loads(text)</code>. Always handle the case where parsing fails."
       ]
      }
     ],
     "worked": {
      "setup": "Extract name and date from emails.",
      "steps": [
       {
        "do": "system=\"Reply only with JSON: {\\\"name\\\": ..., \\\"date\\\": ...}\"",
        "why": "The system prompt fixes the format."
       },
       {
        "do": "temperature=0",
        "why": "Steady output for extraction."
       },
       {
        "do": "data = json.loads(msg.content[0].text) inside try/except",
        "why": "Catches replies that are not valid JSON."
       }
      ]
     },
     "turn": {
      "q": "Which setting should be low for repeatable extraction: temperature or max_tokens?",
      "a": [
       "temperature"
      ],
      "hint": "It controls randomness.",
      "sol": "Temperature."
     },
     "field": {
      "client": "In client work",
      "ask": "Most client apps are \"model plus fixed format plus error handling.\" Show the failure path in your demo."
     },
     "quiz": [
      {
       "q": "A system prompt is:",
       "o": [
        "A computer part",
        "A user message",
        "An error",
        "Standing instructions for the model"
       ],
       "a": 3,
       "why": "It sets role and rules."
      },
      {
       "q": "Low temperature gives:",
       "o": [
        "More random answers",
        "No answers",
        "More steady answers",
        "Longer answers"
       ],
       "a": 2,
       "why": "Less randomness."
      },
      {
       "q": "Streaming helps with:",
       "o": [
        "Cheaper keys",
        "Showing words as they arrive",
        "Saving files",
        "Training"
       ],
       "a": 1,
       "why": "Better perceived speed."
      },
      {
       "q": "Why wrap json.loads in try/except?",
       "o": [
        "The reply may not be valid JSON",
        "To speed up Python",
        "To hide the key",
        "It is required by law"
       ],
       "a": 0,
       "why": "Models can slip."
      },
      {
       "q": "For brainstorming names, use:",
       "o": [
        "Temperature 0",
        "No prompt",
        "Streaming off",
        "Higher temperature"
       ],
       "a": 3,
       "why": "Variety helps creativity."
      }
     ],
     "cards": [
      [
       "system prompt",
       "A system prompt is standing instruction placed before the chat, for example the role, tone and rules."
      ],
      [
       "Temperature",
       "Temperature controls randomness."
      ],
      [
       "Streaming",
       "Streaming sends the reply in pieces as it is written, so users see words appear instead of waiting for the whole answer."
      ]
     ],
     "best": {
      "t": "System prompts",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/system-prompts",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8
     },
     "refresh": "cai1001c.sysprompt"
    },
    {
     "id": "7-3",
     "t": "Prompt engineering techniques",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-3.jpg",
     "imgAlt": "A brass fountain pen over a carefully structured handwritten page with tabbed sections",
     "why": "Same model, different prompt, very different results. Good prompts are cheap quality gains.",
     "learn": [
      {
       "h": "Be clear and specific",
       "p": [
        "Say the task, the audience, the length and the format. \"Summarize this ticket in two sentences for a manager\" beats \"summarize\"."
       ]
      },
      {
       "h": "Give examples",
       "p": [
        "Show one to three input and output examples. This is called <b>few-shot</b> prompting and teaches the format fast."
       ]
      },
      {
       "h": "Use structure",
       "p": [
        "Separate parts with labeled tags like <code>&lt;ticket&gt;...&lt;/ticket&gt;</code> so the model can tell your instructions from the data."
       ]
      },
      {
       "h": "Iterate",
       "p": [
        "Change one thing at a time and re-check. Lesson 7 shows how to measure the change instead of guessing."
       ]
      }
     ],
     "worked": {
      "setup": "Improve \"Summarize this.\"",
      "steps": [
       {
        "do": "Add audience and length: \"for a manager, two sentences\".",
        "why": "Specific."
       },
       {
        "do": "Wrap data in <ticket> tags.",
        "why": "Separates data from instructions."
       },
       {
        "do": "Add one example summary.",
        "why": "Shows the style."
       }
      ]
     },
     "turn": {
      "q": "Showing the model a few input and output samples is called what kind of prompting? (one word + shot, e.g. few-shot)",
      "a": [
       "few-shot",
       "fewshot",
       "few shot"
      ],
      "hint": "A few examples = few-...",
      "sol": "Few-shot prompting."
     },
     "field": {
      "client": "In client work",
      "ask": "Keep a versioned prompt file in the repo. Clients will ask what changed when quality shifts."
     },
     "quiz": [
      {
       "q": "Which prompt is better?",
       "o": [
        "Do it",
        "Summarize in two sentences for a manager",
        "Summarize",
        "Help"
       ],
       "a": 1,
       "why": "Specific tasks get specific results."
      },
      {
       "q": "Tags like <ticket> are used to:",
       "o": [
        "Separate data from instructions",
        "Encrypt text",
        "Speed up the model",
        "Count tokens"
       ],
       "a": 0,
       "why": "Clear structure reduces confusion."
      },
      {
       "q": "Few-shot prompting means:",
       "o": [
        "Using few words",
        "Short replies",
        "Few users",
        "Giving a few examples"
       ],
       "a": 3,
       "why": "Examples teach format."
      },
      {
       "q": "When improving a prompt, change:",
       "o": [
        "Everything at once",
        "Nothing",
        "One thing at a time",
        "Only the title"
       ],
       "a": 2,
       "why": "Otherwise you cannot tell what helped."
      },
      {
       "q": "Prompts should state:",
       "o": [
        "Only the topic",
        "Audience, length and format",
        "A joke",
        "The key"
       ],
       "a": 1,
       "why": "Clear constraints improve output."
      }
     ],
     "cards": [
      [
       "few-shot",
       "Show one to three input and output examples."
      ]
     ],
     "best": {
      "t": "Being clear and direct",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/being-clear-and-direct",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 8,
      "yt": {
       "id": "OfUn6HjwXhI",
       "t": "Behind the prompt: Prompting tips for Claude.ai",
       "by": "Anthropic"
      }
     },
     "refresh": "cai1001c.prompting"
    },
    {
     "id": "7-4",
     "t": "Prompt evals: datasets and grading",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-4.jpg",
     "imgAlt": "A brass scale next to a row of graded index cards on a walnut desk",
     "why": "\"It seems better\" is not a result. An eval is a repeatable test that tells you if a prompt change really helped. This is the skill behind Milestone 2.",
     "learn": [
      {
       "h": "Dataset",
       "p": [
        "An <b>eval</b> starts with a <b>dataset</b>: realistic inputs, each with the expected answer or a quality rule. Include easy, hard and weird cases."
       ]
      },
      {
       "h": "Code-graded",
       "p": [
        "<b>Code grading</b> uses a function to check output exactly, for example \"does the JSON have a date key?\" Fast and objective."
       ]
      },
      {
       "h": "Model-graded",
       "p": [
        "<b>Model grading</b> asks another model to judge quality with a rubric. Useful for open-ended text but needs spot-checking by a human."
       ]
      },
      {
       "h": "Score and compare",
       "p": [
        "Run the whole set with each prompt version and compare pass rates. Look at the failures, not just the number."
       ]
      }
     ],
     "worked": {
      "setup": "Test a date-extraction prompt on 10 emails.",
      "steps": [
       {
        "do": "Write 10 emails with the correct dates.",
        "why": "The dataset."
       },
       {
        "do": "passed = [extract(e) == d for e, d in cases]",
        "why": "Code grading with exact match."
       },
       {
        "do": "print(sum(passed), \"of\", len(passed))",
        "why": "A score you can compare across prompt versions."
       }
      ]
     },
     "turn": {
      "q": "Grading by a function that checks output exactly is called what kind of grading? (code or model)",
      "a": [
       "code"
      ],
      "hint": "No second AI involved.",
      "sol": "Code grading."
     },
     "field": {
      "client": "In client work",
      "ask": "Selling an eval is easy: \"before we change anything, here is the score; after, here is the score.\""
     },
     "quiz": [
      {
       "q": "An eval dataset should include:",
       "o": [
        "Only easy cases",
        "One case",
        "No answers",
        "Easy, hard and odd cases"
       ],
       "a": 3,
       "why": "Coverage finds weak spots."
      },
      {
       "q": "Code grading is best for:",
       "o": [
        "Judging poetry",
        "Tone",
        "Exact checks like valid JSON",
        "Humor"
       ],
       "a": 2,
       "why": "It is objective and fast."
      },
      {
       "q": "Model grading needs:",
       "o": [
        "No review",
        "Human spot-checks",
        "No rubric",
        "No data"
       ],
       "a": 1,
       "why": "A grader model can also be wrong."
      },
      {
       "q": "After scoring, you should:",
       "o": [
        "Read the failures",
        "Ignore them",
        "Delete the set",
        "Change only the score"
       ],
       "a": 0,
       "why": "Failures show what to fix."
      },
      {
       "q": "Why use evals?",
       "o": [
        "To pass time",
        "To avoid prompts",
        "To lower cost always",
        "To measure instead of guess"
       ],
       "a": 3,
       "why": "Repeatable measurement beats feel."
      }
     ],
     "cards": [
      [
       "eval",
       "realistic inputs, each with the expected answer or a quality rule."
      ],
      [
       "Code grading",
       "Code grading uses a function to check output exactly, for example \"does the JSON have a date key?\" Fast and objective."
      ],
      [
       "Model grading",
       "Model grading asks another model to judge quality with a rubric."
      ]
     ],
     "best": {
      "t": "A typical eval workflow",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/a-typical-eval-workflow",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.evals"
    },
    {
     "id": "7-5",
     "t": "Tool use: schemas and message blocks",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-5.jpg",
     "imgAlt": "A brass toolbox open on a walnut desk with labeled tool cards beside it",
     "why": "A model cannot check today's weather or a client's order. With tool use it can ask your code to do it and then use the result.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "You describe functions the model may request. The model does not run them. It replies asking you to run one with certain inputs, your code runs it, and you send the result back."
       ]
      },
      {
       "h": "A tool definition",
       "p": [
        "Each tool has a <code>name</code>, a <code>description</code>, and an <code>input_schema</code>, a JSON Schema describing the inputs the model must supply."
       ]
      },
      {
       "h": "The message flow",
       "list": [
        "You send messages plus the tools list.",
        "The reply has <code>stop_reason == \"tool_use\"</code> and a <b>tool_use block</b> with a name, inputs and an id.",
        "You run the function.",
        "You send back a <b>tool_result block</b> with that id and the output.",
        "The model writes the final answer."
       ]
      }
     ],
     "worked": {
      "setup": "A tool for order status.",
      "steps": [
       {
        "do": "Define get_order_status with input_schema requiring order_id (string).",
        "why": "The schema tells the model what to provide."
       },
       {
        "do": "When stop_reason is \"tool_use\", read block.input[\"order_id\"].",
        "why": "The model's request."
       },
       {
        "do": "Return a tool_result with tool_use_id=block.id.",
        "why": "The id links the result to the request."
       }
      ]
     },
     "turn": {
      "q": "What stop_reason value means the model wants you to run a tool? (type the value)",
      "a": [
       "tool_use"
      ],
      "hint": "Two words joined by an underscore.",
      "sol": "tool_use"
     },
     "field": {
      "client": "In client work",
      "ask": "Most useful FDE builds are tools around a client system: look up an order, create a ticket, check inventory."
     },
     "quiz": [
      {
       "q": "Who runs the tool?",
       "o": [
        "The model",
        "Your code",
        "The API automatically",
        "The user by hand"
       ],
       "a": 1,
       "why": "The model only requests it."
      },
      {
       "q": "input_schema describes:",
       "o": [
        "The inputs the tool needs",
        "The output colors",
        "The price",
        "The model name"
       ],
       "a": 0,
       "why": "A JSON Schema of arguments."
      },
      {
       "q": "You return the result as a:",
       "o": [
        "system prompt",
        "new key",
        "temperature",
        "tool_result block"
       ],
       "a": 3,
       "why": "Matched to the request by id."
      },
      {
       "q": "Why does the description matter?",
       "o": [
        "It is printed on invoices",
        "It sets cost",
        "The model uses it to decide when to call the tool",
        "It is optional decoration"
       ],
       "a": 2,
       "why": "Clear descriptions improve choices."
      },
      {
       "q": "Tool use lets a model:",
       "o": [
        "Become human",
        "Reach live data and actions",
        "Skip tokens",
        "Avoid errors"
       ],
       "a": 1,
       "why": "It bridges to your systems."
      }
     ],
     "cards": [
      [
       "tool_use block",
       "The reply has stop_reason == \"tool_use\" and a tool_use block with a name, inputs and an id."
      ],
      [
       "tool_result block",
       "You send back a tool_result block with that id and the output."
      ]
     ],
     "best": {
      "t": "Tool schemas",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/tool-schemas",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.tools"
    },
    {
     "id": "7-6",
     "t": "Multiple tools, parallel calls and strict schemas",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-6.jpg",
     "imgAlt": "Several brass tools laid out in a row on a walnut bench with matching labeled tags",
     "why": "Real assistants juggle several tools and sometimes need more than one answer at the same moment.",
     "learn": [
      {
       "h": "Several tools",
       "p": [
        "Give each tool a distinct name and a clear description of when to use it. Overlapping descriptions cause wrong picks."
       ]
      },
      {
       "h": "Parallel calls",
       "p": [
        "A single reply can contain more than one tool_use block when requests are independent (for example order status and shipping time). Run them all and return one tool_result for each, matched by id."
       ]
      },
      {
       "h": "Strict schemas and errors",
       "p": [
        "Check the model's inputs before using them. A strict schema setting, where offered, asks the API to enforce the declared shape; check the current docs for how it works. If a tool fails, return the error text in the tool_result so the model can recover or explain."
       ]
      }
     ],
     "worked": {
      "setup": "The reply has two tool_use blocks.",
      "steps": [
       {
        "do": "Loop over msg.content and pick blocks where type == \"tool_use\".",
        "why": "There may be several."
       },
       {
        "do": "Run each and build a tool_result with its own tool_use_id.",
        "why": "Every request needs an answer."
       },
       {
        "do": "Send all results back in one user message.",
        "why": "Then the model continues."
       }
      ]
     },
     "turn": {
      "q": "How many tool_result blocks must you return if the model made 2 tool_use blocks? (number)",
      "a": [
       "2",
       "two"
      ],
      "hint": "One per request.",
      "sol": "2, one per tool_use block, each with its own id."
     },
     "field": {
      "client": "In client work",
      "ask": "Add logging for every tool call. When a client asks why the bot did something, the log is the answer."
     },
     "quiz": [
      {
       "q": "Parallel tool calls mean:",
       "o": [
        "Two models at once",
        "Faster typing",
        "A cheaper key",
        "Several tool_use blocks in one reply"
       ],
       "a": 3,
       "why": "Independent requests can arrive together."
      },
      {
       "q": "Overlapping tool descriptions cause:",
       "o": [
        "Faster answers",
        "Better security",
        "Wrong tool picks",
        "Nothing"
       ],
       "a": 2,
       "why": "Make each description distinct."
      },
      {
       "q": "If a tool errors, you should:",
       "o": [
        "Crash the app",
        "Return the error in the tool_result",
        "Hide it",
        "Guess a result"
       ],
       "a": 1,
       "why": "The model can recover or explain."
      },
      {
       "q": "Validate model inputs because:",
       "o": [
        "They may not match what you expect",
        "They are always perfect",
        "Law requires it",
        "Models cannot write inputs"
       ],
       "a": 0,
       "why": "Never trust unchecked inputs."
      },
      {
       "q": "Each tool_result must carry:",
       "o": [
        "A new key",
        "A temperature",
        "A system prompt",
        "The matching tool_use_id"
       ],
       "a": 3,
       "why": "It links result to request."
      }
     ],
     "cards": [],
     "best": {
      "t": "Using multiple tools",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.tools2"
    },
    {
     "id": "7-7",
     "t": "RAG basics: chunking, embeddings and search",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-7.jpg",
     "imgAlt": "A brass-cornered library card catalog with a few cards pulled out on a walnut desk",
     "why": "A client has 400 pages of policy documents. The model has never seen them and cannot fit them all in a prompt.",
     "learn": [
      {
       "h": "Retrieval-augmented generation",
       "p": [
        "<b>RAG</b> finds the few most relevant passages from your documents and puts them in the prompt, so the model answers from them."
       ]
      },
      {
       "h": "Chunking",
       "p": [
        "Split documents into <b>chunks</b>, short passages (for example a few paragraphs). Too big wastes space; too small loses context."
       ]
      },
      {
       "h": "Search",
       "p": [
        "<b>Keyword search</b> methods like BM25 match words. <b>Embedding search</b> turns chunks and the question into number vectors and finds the closest meaning. Many systems combine both."
       ]
      },
      {
       "h": "Check the answer",
       "p": [
        "Tell the model to answer only from the supplied passages and to say when they do not contain the answer. Show sources to the user."
       ]
      }
     ],
     "worked": {
      "setup": "Ask a policy question.",
      "steps": [
       {
        "do": "Split policies into chunks and store them with embeddings.",
        "why": "Prepared once ahead of time."
       },
       {
        "do": "Embed the question and fetch the 3 closest chunks.",
        "why": "Retrieval."
       },
       {
        "do": "Prompt: \"Answer using only these passages. If not found, say so.\"",
        "why": "Grounding reduces made-up answers."
       }
      ]
     },
     "turn": {
      "q": "What do we call the short passages documents are split into? (one word)",
      "a": [
       "chunks",
       "chunk"
      ],
      "hint": "Chunk-ing.",
      "sol": "Chunks."
     },
     "field": {
      "client": "In client work",
      "ask": "RAG over client documents is the most common first FDE build. Always show the source passage next to the answer."
     },
     "quiz": [
      {
       "q": "RAG adds:",
       "o": [
        "More GPUs",
        "Retrieved passages to the prompt",
        "A new keyboard",
        "Charts"
       ],
       "a": 1,
       "why": "The model answers from supplied text."
      },
      {
       "q": "Embedding search finds:",
       "o": [
        "Closest meaning",
        "Same file name",
        "Same font",
        "Newest file"
       ],
       "a": 0,
       "why": "Vectors close together mean similar."
      },
      {
       "q": "BM25 is a:",
       "o": [
        "Chip",
        "Chart",
        "Model brand",
        "Keyword-based search method"
       ],
       "a": 3,
       "why": "It scores word matches."
      },
      {
       "q": "Good RAG prompts say:",
       "o": [
        "Make up anything",
        "Ignore passages",
        "Answer only from these passages",
        "Be short only"
       ],
       "a": 2,
       "why": "Grounding."
      },
      {
       "q": "Chunks too small:",
       "o": [
        "Always better",
        "Lose context",
        "Cost nothing",
        "Fix bias"
       ],
       "a": 1,
       "why": "Meaning needs surrounding text."
      }
     ],
     "cards": [
      [
       "RAG",
       "RAG finds the few most relevant passages from your documents and puts them in the prompt, so the model answers from them."
      ],
      [
       "chunks",
       "Split documents into chunks, short passages (for example a few paragraphs)."
      ],
      [
       "Keyword search",
       "Keyword search methods like BM25 match words."
      ]
     ],
     "best": {
      "t": "Introducing retrieval augmented generation",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "r0Dciuq0knU",
       "t": "Top 3 RAG Retrieval Strategies: Sparse, Dense, & Hybrid",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai1001c.rag"
    },
    {
     "id": "7-8",
     "t": "Model Context Protocol: servers, clients and the three primitives",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-8.jpg",
     "imgAlt": "A brass universal wall plug with several different adapters laid beside it",
     "why": "Without a standard, every AI app needs custom code for every data source. MCP is a shared plug shape.",
     "learn": [
      {
       "h": "What MCP is",
       "p": [
        "The <b>Model Context Protocol (MCP)</b> is an open standard for connecting AI applications to outside tools and data."
       ]
      },
      {
       "h": "Server and client",
       "p": [
        "An <b>MCP server</b> exposes capabilities (for example a company database). An <b>MCP client</b> lives inside the AI application and connects to servers."
       ]
      },
      {
       "h": "Three primitives",
       "list": [
        "<b>Tools</b>: actions the model can request.",
        "<b>Resources</b>: data the app can read.",
        "<b>Prompts</b>: reusable prompt templates."
       ]
      },
      {
       "h": "Why it matters",
       "p": [
        "Write the server once, and any app that speaks MCP can use it. Treat third-party servers like any outside code: check what they can access."
       ]
      }
     ],
     "worked": {
      "setup": "Offer order lookup to several AI apps.",
      "steps": [
       {
        "do": "Build one MCP server with a get_order tool.",
        "why": "The tool primitive."
       },
       {
        "do": "Expose the price list as a resource.",
        "why": "Read-only data."
       },
       {
        "do": "Connect apps as clients.",
        "why": "No custom code per app."
       }
      ]
     },
     "turn": {
      "q": "Which MCP primitive is an action the model can request: tools, resources or prompts?",
      "a": [
       "tools",
       "tool"
      ],
      "hint": "Like lesson 6-5.",
      "sol": "Tools."
     },
     "field": {
      "client": "In client work",
      "ask": "MCP lets you hand a client one server that works with many tools. It also makes access review easier."
     },
     "quiz": [
      {
       "q": "MCP is:",
       "o": [
        "A chip",
        "A language model",
        "A chart format",
        "An open standard for connecting AI apps to tools and data"
       ],
       "a": 3,
       "why": "A shared protocol."
      },
      {
       "q": "An MCP server:",
       "o": [
        "Is the chat window",
        "Trains models",
        "Exposes capabilities",
        "Stores keys for you"
       ],
       "a": 2,
       "why": "Clients connect to it."
      },
      {
       "q": "Resources are:",
       "o": [
        "Actions",
        "Data the app can read",
        "Keys",
        "Charts"
       ],
       "a": 1,
       "why": "Read-only context."
      },
      {
       "q": "Prompts in MCP are:",
       "o": [
        "Reusable templates",
        "Errors",
        "Servers",
        "Logs"
       ],
       "a": 0,
       "why": "Standard prompt starters."
      },
      {
       "q": "Before using a third-party server:",
       "o": [
        "Install blindly",
        "Share your key",
        "Disable logs",
        "Check what it can access"
       ],
       "a": 3,
       "why": "Outside code is a trust decision."
      }
     ],
     "cards": [
      [
       "Model Context Protocol (MCP)",
       "The Model Context Protocol (MCP) is an open standard for connecting AI applications to outside tools and data."
      ],
      [
       "MCP server",
       "An MCP server exposes capabilities (for example a company database)."
      ],
      [
       "Tools",
       "actions the model can request."
      ],
      [
       "Resources",
       "data the app can read."
      ],
      [
       "Prompts",
       "reusable prompt templates."
      ]
     ],
     "best": {
      "t": "Introducing MCP",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/introducing-mcp",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "CQywdSdi5iA",
       "t": "The Model Context Protocol (MCP)",
       "by": "Anthropic"
      }
     },
     "refresh": "cai1001c.mcp"
    },
    {
     "id": "7-9",
     "t": "Agents versus workflows: chain, route and parallelize",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-7-9.jpg",
     "imgAlt": "A brass railway switch lever and three small tracks on a walnut table",
     "why": "A client says \"build an agent.\" Often a fixed workflow is safer and cheaper. Knowing the difference is a core FDE judgment.",
     "learn": [
      {
       "h": "Workflows",
       "p": [
        "A <b>workflow</b> follows steps you wrote. Common patterns: <b>chaining</b> (output of step 1 feeds step 2), <b>routing</b> (classify the request, then send it to the right prompt), and <b>parallelization</b> (run independent steps at once, then combine)."
       ]
      },
      {
       "h": "Agents",
       "p": [
        "An <b>agent</b> chooses its own steps in a loop, using tools until it decides it is done. Flexible, but less predictable and harder to test."
       ]
      },
      {
       "h": "Rule of thumb",
       "p": [
        "Use the simplest thing that works. If you can write the steps, build a workflow. Use an agent only when the path truly cannot be known ahead of time, and add limits: max steps, budget, human approval for risky actions."
       ]
      }
     ],
     "worked": {
      "setup": "Handle support emails.",
      "steps": [
       {
        "do": "Route: classify each email as billing, shipping or other.",
        "why": "Routing."
       },
       {
        "do": "Chain: draft the reply, then check it against policy.",
        "why": "Chaining."
       },
       {
        "do": "Parallelize: run checks for tone and accuracy at once.",
        "why": "Parallelization."
       }
      ]
     },
     "turn": {
      "q": "Sending a request to a different prompt based on its type is called what? (one word)",
      "a": [
       "routing",
       "route"
      ],
      "hint": "Like a railway switch.",
      "sol": "Routing."
     },
     "field": {
      "client": "In client work",
      "ask": "Saying \"a workflow will do this reliably, here is where an agent would be worth the risk\" is the most senior sentence in the meeting."
     },
     "quiz": [
      {
       "q": "A workflow differs from an agent because:",
       "o": [
        "It uses no model",
        "You wrote the steps",
        "It never ends",
        "It needs no tools"
       ],
       "a": 1,
       "why": "Agents choose their own steps."
      },
      {
       "q": "Chaining means:",
       "o": [
        "One output feeds the next step",
        "Two models fight",
        "A long key",
        "Parallel runs"
       ],
       "a": 0,
       "why": "Steps in order."
      },
      {
       "q": "Parallelization is for:",
       "o": [
        "Dependent steps",
        "Deleting data",
        "Naming files",
        "Independent steps at once"
       ],
       "a": 3,
       "why": "It saves time."
      },
      {
       "q": "Safe limits for an agent include:",
       "o": [
        "No limits",
        "Unlimited budget",
        "Max steps and human approval for risky actions",
        "Hidden logs"
       ],
       "a": 2,
       "why": "Contain unpredictability."
      },
      {
       "q": "Default advice:",
       "o": [
        "Always build agents",
        "Use the simplest design that works",
        "Avoid tools",
        "Skip testing"
       ],
       "a": 1,
       "why": "Simple is cheaper and testable."
      }
     ],
     "cards": [
      [
       "workflow",
       "A workflow follows steps you wrote."
      ],
      [
       "agent",
       "An agent chooses its own steps in a loop, using tools until it decides it is done."
      ]
     ],
     "best": {
      "t": "Agents and workflows",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/agents-and-workflows",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "uhJJgc-0iTQ",
       "t": "Building more effective AI agents",
       "by": "Anthropic"
      }
     },
     "refresh": "cai1001c.agents"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: M3 tool-using agent",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Plan, build and score a small tool-using agent with a fixed 10-case eval.",
   "learn": [
    {
     "h": "Prove it with numbers",
     "p": [
      "The capstone is a small agent with at least two tools, a bounded loop, and a fixed eval you score before and after one fix."
     ]
    }
   ],
   "terms": [
    [
     "tool-using agent",
     "A small tool-using agent for a task you pick, with at least two tools, a step limit, error handling and a 10-case eval that scores it like M2 did."
    ]
   ],
   "fde": "A scored, documented agent on GitHub is portfolio proof.",
   "res": [
    {
     "t": "Agents and tools",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/agents-and-tools",
     "s": "Claude Academy",
     "tag": "Free"
    },
    {
     "t": "Running the eval",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/running-the-eval",
     "s": "Claude Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "M3 must include at least:",
     "o": [
      "No tools",
      "Two tools",
      "Ten tools",
      "One image"
     ],
     "a": 1,
     "why": "See the spec."
    },
    {
     "q": "Test each tool:",
     "o": [
      "Never",
      "Only in production",
      "After deploy",
      "Alone first"
     ],
     "a": 3,
     "why": "Isolate bugs."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Capstone M3, part 1: plan the tool-using agent",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-8-1.jpg",
     "imgAlt": "A blueprint sheet with brass drafting tools and a pencil on a dark walnut desk",
     "why": "M2 sent trades to Claude and checked the reply. M3 goes one step further: Claude may ask your code for information and act on it, and you prove it works with an eval.",
     "learn": [
      {
       "h": "What M3 is",
       "p": [
        "A small <b>tool-using agent</b> for a task you pick, with at least two tools, a step limit, error handling and a 10-case eval that scores it like M2 did."
       ]
      },
      {
       "h": "Plan before code",
       "list": [
        "One-sentence job and who uses it.",
        "List the tools: name, input, output, what can go wrong.",
        "Write the 10 eval cases and their expected results first, computed in code, never by Claude.",
        "Choose the ship bar (M2 used 90 percent)."
       ]
      },
      {
       "h": "Scope small",
       "p": [
        "Pick a job a person could check in seconds, like looking up a trade by id and totalling a symbol."
       ]
      }
     ],
     "worked": {
      "setup": "Plan a journal helper.",
      "steps": [
       {
        "do": "Job: answer questions about today's trades.",
        "why": "Narrow and checkable."
       },
       {
        "do": "Tools: get_trades(symbol) and total_pnl(symbol).",
        "why": "Two simple tools."
       },
       {
        "do": "Eval: 10 questions with answers computed from the trade list.",
        "why": "Expected results never come from Claude."
       }
      ]
     },
     "turn": {
      "q": "Who computes the expected answers in the eval: Claude or your code?",
      "a": [
       "code",
       "yourcode",
       "my code"
      ],
      "hint": "See cases.py in M2.",
      "sol": "Your code."
     },
     "field": {
      "client": "In client work",
      "ask": "A written plan with tools and eval cases is the same artifact you will hand a client at the start of an engagement."
     },
     "quiz": [
      {
       "q": "M3 must include at least:",
       "o": [
        "No tools",
        "Two tools",
        "Ten tools",
        "One image"
       ],
       "a": 1,
       "why": "See the spec."
      },
      {
       "q": "Write the eval cases:",
       "o": [
        "Before the code",
        "After shipping",
        "Never",
        "Only if it fails"
       ],
       "a": 0,
       "why": "Plan first so the target is fixed."
      },
      {
       "q": "Expected answers come from:",
       "o": [
        "The agent",
        "A guess",
        "The user",
        "Your code"
       ],
       "a": 3,
       "why": "Otherwise the test is circular."
      },
      {
       "q": "A good first scope is:",
       "o": [
        "Everything a firm does",
        "Secret",
        "Small and checkable",
        "Unlimited"
       ],
       "a": 2,
       "why": "Easy to verify."
      },
      {
       "q": "Ship bar means:",
       "o": [
        "A bar graph",
        "The pass rate you require",
        "A server",
        "A key"
       ],
       "a": 1,
       "why": "Set it up front."
      }
     ],
     "cards": [
      [
       "tool-using agent",
       "A small tool-using agent for a task you pick, with at least two tools, a step limit, error handling and a 10-case eval that scores it like M2 did."
      ]
     ],
     "best": {
      "t": "Agents and tools",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/agents-and-tools",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "LP5OCa20Zpg",
       "t": "Tips for building AI agents",
       "by": "Anthropic"
      }
     },
     "refresh": "cai1001c.m3plan"
    },
    {
     "id": "8-2",
     "t": "Capstone M3, part 2: build and score it",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-cai1001c-8-2.jpg",
     "imgAlt": "A finished brass-and-wood mechanism with a scorecard beside it on a walnut desk",
     "why": "Shipping means proof. You run the eval, read the failures, fix one cause at a time and write down the result.",
     "learn": [
      {
       "h": "Build loop",
       "list": [
        "Write the tools and test each alone.",
        "Write the agent loop: call Claude, run any tool_use blocks, return tool_results, repeat until a final answer or the step limit.",
        "Add validation and clear error messages.",
        "Run the eval offline first with mocked replies, then with the real API."
       ]
      },
      {
       "h": "Read failures",
       "p": [
        "Group failures by cause: wrong tool picked, bad input, wrong math, chatty output. Fix the biggest group first and re-run."
       ]
      },
      {
       "h": "Write it up",
       "p": [
        "README with setup, run steps, the pass rate, failures by cause, and what you would do next. Never commit the API key."
       ]
      }
     ],
     "worked": {
      "setup": "First real run scores 7 of 10.",
      "steps": [
       {
        "do": "Group the 3 failures: 2 wrong tool picks, 1 bad number.",
        "why": "Causes, not just counts."
       },
       {
        "do": "Sharpen the two tool descriptions.",
        "why": "Fixes the biggest group."
       },
       {
        "do": "Re-run; record 9 of 10 in the README.",
        "why": "Evidence of improvement."
       }
      ]
     },
     "turn": {
      "q": "What must stop an agent loop that never finishes? (two words)",
      "a": [
       "steplimit",
       "step limit",
       "maxsteps",
       "max steps"
      ],
      "hint": "A cap on loops.",
      "sol": "A step limit."
     },
     "field": {
      "client": "In client work",
      "ask": "This is the portfolio piece: an agent, an eval, a written result. It is what an FDE interviewer wants to see."
     },
     "quiz": [
      {
       "q": "Test each tool:",
       "o": [
        "Never",
        "Only in production",
        "After deploy",
        "Alone first"
       ],
       "a": 3,
       "why": "Isolate bugs."
      },
      {
       "q": "Group failures by:",
       "o": [
        "Date",
        "File size",
        "Cause",
        "Color"
       ],
       "a": 2,
       "why": "Fix the biggest cause first."
      },
      {
       "q": "Before using the API, first run:",
       "o": [
        "Nothing",
        "A dry run with mocked replies",
        "The deploy",
        "A press release"
       ],
       "a": 1,
       "why": "Free and safe."
      },
      {
       "q": "The README should include:",
       "o": [
        "The pass rate and failure causes",
        "The API key",
        "Passwords",
        "Nothing"
       ],
       "a": 0,
       "why": "Evidence, not secrets."
      },
      {
       "q": "An agent loop needs:",
       "o": [
        "No end",
        "No logging",
        "No tools",
        "A step limit"
       ],
       "a": 3,
       "why": "Prevents runaway loops and cost."
      }
     ],
     "cards": [],
     "best": {
      "t": "Running the eval",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/running-the-eval",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai1001c.m3build"
    }
   ]
  }
 ],
 "mission": {
  "title": "M3: a small tool-using agent scored by an eval",
  "why": "Milestone 3 of the FDE curriculum, built on your M2 eval. A command-line agent whose tools answer questions about a small data set, proved with a fixed 10-case eval.",
  "steps": [
   "Write the job in one sentence and pick at least 2 tools with JSON-Schema inputs.",
   "Build the agent loop: run every tool_use block, return one tool_result per id, stop on an answer or a 6-step limit.",
   "Validate tool inputs, return errors as text, read the API key only from ANTHROPIC_API_KEY.",
   "Write 10 fixed cases (include empty data, bad input, a two-tool question and an unanswerable one). Compute expected answers in Python.",
   "Add --dry-run with mocked replies that include 2 planted mistakes. Set the ship bar (90%) before running.",
   "Run it, group failures by cause, fix one cause, re-run and report both scores in the README."
  ],
  "deliver": "A GitHub repo with README, real pass rates, a one-command eval run, and no secrets in history.",
  "stretch": "Move the tools into an MCP server, or add a human-approval step before any tool that changes data."
 },
 "learner": "Juelz",
 "capstone": {
  "title": "AI game plan for a Miami real estate brokerage",
  "client": "Biscayne Bay Realty Group (practice client, made up): 40 agents, offices in Brickell and Coral Gables, buyers who write in English, Spanish and Portuguese.",
  "brief": "Real estate is the best practice client for an FDE in Miami: it has messy lead data, thousands of listing photos, bilingual customers asking the same questions at midnight, and real legal stakes (fair housing law). Every unit adds one piece, and by May you have a full AI plan you could pitch to a real brokerage.",
  "steps": [
   {
    "t": "Discovery memo: interview notes, their top 3 time-wasters, and which kind of AI (if any) fits each.",
    "after": 1
   },
   {
    "t": "Data audit: what data they have (CRM leads, MLS listings, photos), how messy it is, and what's missing.",
    "after": 3
   },
   {
    "t": "Lead-scoring classifier: compare 3 models on practice lead data and pick one a broker would trust.",
    "after": 4
   },
   {
    "t": "Listing-photo tagger: auto-tag rooms (kitchen, pool, view) with a vision model.",
    "after": 5
   },
   {
    "t": "Bilingual FAQ chatbot grounded only on listings and approved answers, with a handoff to an agent.",
    "after": 6
   },
   {
    "t": "Fair-housing risk check: test the lead scorer for bias by zip code and write the safeguards.",
    "after": 8
   },
   {
    "t": "Pitch: a 10-minute presentation plus a one-page portfolio case study.",
    "after": 9
   }
  ],
  "deliver": "A portfolio case study: the problem, what you built, the results, the risks you handled, and screenshots. It goes in your Portfolio Hub.",
  "real": "Running alongside: David Banegas's gallery is your real client. After each unit, try the same step on his project, and use his info only with his written OK."
 },
 "interview": [
  {
   "q": "Explain the difference between AI, machine learning and generative AI to a business owner.",
   "a": "AI is the big umbrella: software that does tasks that normally need human judgment. Machine learning is the part of AI that learns its own rules from examples instead of someone writing them. Generative AI is the newest part: it creates new stuff, like text or images. When an owner asks for \"AI,\" I first figure out which of those they actually need, and a lot of the time a simple rule does the job for less."
  },
  {
   "q": "A client's chatbot gave a customer a wrong answer. What do you do?",
   "a": "First I find out exactly what it said and why: was the info missing from what we gave it, or did it make it up? Then I tighten the grounding so it only answers from approved documents, add a handoff to a human when it isn't sure, and set up a weekly review of a sample of answers. I'd also tell the client straight up what happened and what changed."
  },
  {
   "q": "How do you decide if a business is ready for AI?",
   "a": "I look at three things: do they have a clear problem worth solving, do they have data behind it, and is there someone on their side who will actually use it. If one of those is missing, AI isn't the next step yet. Fixing that is."
  },
  {
   "q": "Why did AI suddenly get so good in the last few years?",
   "a": "The ideas are old, neural networks go back to the 1950s. What changed is three things lined up: huge amounts of data from the internet, GPUs that can do the math fast, and the transformer design from 2017. ChatGPT in 2022 just put it in a chat box everyone could use."
  },
  {
   "q": "Tell me about a time you had to explain something technical to a non-technical person.",
   "a": "Use a real story from your own life here, like explaining a trade setup or your Master Trainer to someone. Structure: who they were, what was confusing, the analogy you used, and how you knew they got it."
  }
 ],
 "cert": {
  "name": "AWS Certified AI Practitioner (AIF-C01)",
  "why": "The entry-level AI certification employers recognize. It tests concepts and business use, not heavy coding, which makes it a great match for this class. Take it right after the semester while it's fresh.",
  "domains": [
   [
    "Fundamentals of AI and ML",
    "20%",
    "Units 1 to 3"
   ],
   [
    "Fundamentals of generative AI",
    "24%",
    "Lessons 1-3, 4-4, Unit 7"
   ],
   [
    "Applications of foundation models",
    "28%",
    "Unit 7 and lesson 6-6"
   ],
   [
    "Guidelines for responsible AI",
    "14%",
    "Unit 6"
   ],
   [
    "Security, compliance and governance for AI",
    "14%",
    "Lessons 1-6, 6-3, 7-3"
   ]
  ],
  "plan": "Exam: 50 scored questions plus 15 unscored, passing score 700 out of 1,000. After the class, add AWS Skill Builder's free AI Practitioner exam prep and its official practice questions. Check the price on the AWS page before booking.",
  "u": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html",
  "date": "Dec 2026"
 }
};
