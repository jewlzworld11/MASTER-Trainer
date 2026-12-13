/* AI Business · GEB 1432 + NIST, three-tier design, RAG, unit economics and client case files · engine v2 data (12/12/2026). Built to LESSON_STANDARD.md. Official links only. */
window.CT = {
 "id": "business",
 "name": "AI Business",
 "code": "GEB 1432",
 "term": "Fall 2026",
 "color": "#2FE6C8",
 "bg": "business",
 "title": [
  "AI in",
  "Business"
 ],
 "lede": "<b>34 lessons in 8 units.</b> Everything in GEB 1432 (the 8 chapters), plus responsible AI with the NIST framework, three-tier design, RAG, unit economics, change management, and a client discovery template with case files. Each lesson has a plain-English hook, a worked example, a type-in turn, a 5-question quiz that brings misses back, and an official link.",
 "why": [
  {
   "b": "For class",
   "s": "GEB 1432 is passed (grade B). Units 1 to 6 keep the chapters fresh for later classes. The old chapter trainer stays as the Drill Lab."
  },
  {
   "b": "For the FDE job",
   "s": "Clients hire you to fix a business problem, not to build a model. This class is the language of that conversation."
  },
  {
   "b": "How it counts",
   "s": "Quizzes and your typed answers save on this device. A missed question comes back in a later lesson."
  }
 ],
 "fde": {
  "big": "The first meeting with a client is not about AI. It is about the problem, the data, the number that says it worked, and whether it pays for itself. This trainer builds that habit and ends with the page you bring to every first call.",
  "lanes": {
   "S": "Scoping and case files that hold up.",
   "A": "How AI works well enough to judge it.",
   "I": "Responsible AI and risk notes clients can show a lawyer.",
   "L": "Business language: strategy, people, money, change."
  }
 },
 "syllabus": {
  "loaded": true,
  "source": "https://academy.claude.com/collections/ai-fluency",
  "info": [
   [
    "School course",
    "GEB 1432 Applied Artificial Intelligence in Business (Fall 2026), Section 9919, MDC. Final grade B."
   ],
   [
    "School topics",
    "AI foundations, management and strategy, decision making, responsible AI, HR, marketing, operations, finance, plus prompting and the class AI method."
   ],
   [
    "Bachelor's depth",
    "NIST AI Risk Management Framework, three-tier design, RAG, Cost of Being Wrong, unit economics and Kotter change management, with Claude Academy as the follow-on course."
   ],
   [
    "AI rule",
    "The syllabus has no AI-use section, and the class requires AI use with your own written evaluation. This trainer teaches. It never writes your graded work."
   ]
  ]
 },
 "path": [
  {
   "t": "Claude Academy · AI Fluency",
   "u": "https://academy.claude.com/collections/ai-fluency",
   "start": {
    "u": "https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency",
    "t": "Start the course ›"
   },
   "s": "Free courses on working well with AI and knowing its limits. The framework course takes about 4 hours; take it a lesson at a time.",
   "tag": "Free"
  },
  {
   "t": "NIST · AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "start": {
    "u": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
    "t": "Open AI RMF 1.0 ›"
   },
   "s": "The U.S. standards body's voluntary framework for trustworthy AI. Reference for Unit 3 and Unit 7.",
   "tag": "Official"
  },
  {
   "t": "Google · People + AI Guidebook",
   "u": "https://pair.withgoogle.com/",
   "start": {
    "u": "https://pair.withgoogle.com/chapter/user-needs/",
    "t": "Start with User needs ›"
   },
   "s": "A practical guide to deciding what AI should do and how to evaluate it. The user-needs chapter fits the discovery template.",
   "tag": "Free"
  },
  {
   "t": "Elements of AI · University of Helsinki",
   "u": "https://course.elementsofai.com/",
   "start": {
    "u": "https://course.elementsofai.com/1/1",
    "t": "Start Chapter 1 ›"
   },
   "s": "A free beginner course on what AI is, from a university. Matches Unit 1.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "found",
   "title": "Foundations: Industry 4.0, what AI is and why businesses use it",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "Chapter 1 of the course. Industry 4.0, the stages, branches and 7 patterns of AI, agentic AI, and why businesses adopt AI.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Chapter 1 of the course. Industry 4.0, the stages, branches and 7 patterns of AI, agentic AI, and why businesses adopt AI."
     ]
    }
   ],
   "terms": [
    [
     "Industry 4.0",
     "Smart machines linked together that learn from data and make complex choices using AI."
    ],
    [
     "Industry 5.0",
     "The next revolution: humans and machines as partners creating synergy."
    ],
    [
     "Human in the Loop",
     "Technology enhances humans instead of replacing them."
    ],
    [
     "Reskill",
     "Learning new skills to take on a different job."
    ],
    [
     "Upskill",
     "Learning new skills or improving existing ones for your current job."
    ],
    [
     "Internet of Things (IoT)",
     "Everyday objects with sensors, connected to the internet, collecting and sharing data."
    ],
    [
     "Artificial Intelligence (AI)",
     "Machines copying human thinking to do tasks that normally need human intelligence."
    ],
    [
     "Algorithms",
     "A step-by-step set of instructions a computer follows to solve a problem."
    ],
    [
     "ANI (Narrow)",
     "AI built and trained for one specific task."
    ],
    [
     "AGI (General)",
     "Machines with intelligence equal to humans."
    ],
    [
     "ASI (Super)",
     "AI smarter than humans, deciding better and faster than people can."
    ],
    [
     "Machine Learning (ML)",
     "Computers learning patterns from data instead of being explicitly programmed; they improve with experience."
    ]
   ],
   "fde": "This is the vocabulary of every client call. Name the pattern first, then pick the tool.",
   "res": [
    {
     "t": "The Fourth Industrial Revolution: what it means and how to respond",
     "u": "https://www.weforum.org/stories/2016/01/the-fourth-industrial-revolution-what-it-means-and-how-to-respond/",
     "s": "The Fourth Industrial Revolution: what it means and how to respond",
     "tag": "Free"
    },
    {
     "t": "How should we define AI?",
     "u": "https://course.elementsofai.com/1/1",
     "s": "How should we define AI?",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A factory switches to smart, connected machines. What does the chapter call one of the hardest parts of that switch?",
     "o": [
      "Products suddenly get worse",
      "Production takes longer than before",
      "Workers need new skills, so the company has to upskill and reskill them",
      "Customers get fewer choices"
     ],
     "a": 2,
     "why": "The <b>skill shift</b> is the big hurdle. People have to keep learning, and companies have to pay for it."
    },
    {
     "q": "A hospital’s AI flags X-rays that might show a problem, and a radiologist makes the final call. Which idea is this?",
     "o": [
      "Industry 2.0",
      "Artificial Super Intelligence",
      "Human in the Loop",
      "Generative AI"
     ],
     "a": 2,
     "why": "The tech helps the person, and the person stays in charge = Human in the Loop."
    },
    {
     "q": "A warehouse camera spots a dented box on the belt and also picks up a worker yelling “stop.” Which branch lets the computer take in what it sees and hears?",
     "o": [
      "Generative AI",
      "Speech and Vision Systems",
      "Machine Learning",
      "Robotics"
     ],
     "a": 1,
     "why": "Seeing + hearing = speech and vision systems, the computer’s eyes and ears."
    },
    {
     "q": "True or false: The main job of generative AI is to sort and analyze data that already exists, not to produce anything new.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "<b>Generative</b> means it generates: new text, images, audio, video, or code."
    },
    {
     "q": "True or false: The Conversation & Human Interaction pattern works by making people type commands in code, because machines can’t handle everyday speech or text.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "The whole point of this pattern is that machines talk with people <b>naturally</b>: speech, text, even images."
    },
    {
     "q": "A Recognition system is built to understand which kinds of input?",
     "o": [
      "Sights and sounds, like images, video, and speech",
      "Spreadsheets of numbers and nothing else",
      "Text documents exclusively",
      "Old data that is never used in real time"
     ],
     "a": 0,
     "why": "Recognition = visual and auditory information. “Nothing else” and “exclusively” are trap words."
    },
    {
     "q": "True or false: A business is being effective when it finishes a job using the fewest hours and dollars possible.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "Fewest hours and dollars = <b>efficiency</b>. Effectiveness = did you actually hit the goal?"
    },
    {
     "q": "Which statement gives the most accurate picture of what AI does for businesses right now?",
     "o": [
      "It wipes out every business expense",
      "It handles simple manual tasks and nothing more",
      "It has removed the need for people in every industry",
      "It helps companies work faster, personalize for customers, and make better decisions"
     ],
     "a": 3,
     "why": "The balanced answer wins. The others use extremes: “every,” “nothing more,” “removed the need.”"
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "1-1",
     "t": "Industry 4.0 and the enhanced workforce",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "img": "media/lesson-business-1-1.jpg",
     "imgAlt": "A brass gear and an open leather ledger beside a small tablet showing a factory floor, on a dark walnut desk by a window at night",
     "why": "A client who runs a small print shop asks you, \"Is AI going to replace my staff?\" Your answer starts here. We are in <b>Industry 4.0</b>, the period where smart machines, data and AI work <b>next to</b> people. A good FDE explains that the goal is to make workers more capable, not to remove them.",
     "learn": [
      {
       "h": "The industrial revolutions, 1.0 to 5.0",
       "list": [
        "<b>1.0 Steam</b>: Steam-powered machines replace hand labor [1700s]",
        "<b>2.0 Spark</b>: Electricity, assembly lines, mass production [1800s]",
        "<b>3.0 Chip</b>: Computers, electronics, automation [1900s]",
        "<b>4.0 Smart</b>: AI, big data, Internet of Things, smart automation [Today]",
        "<b>5.0 Synergy</b>: Humans and machines as partners, plus sustainability [Next]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Industry 4.0</b> = smart machines linked together that learn from data and make complex decisions with AI.",
        "It’s driven by AI, big data, smart automation, and the <b>Internet of Things (IoT)</b>: everyday objects with sensors, online, sharing data.",
        "It makes businesses more efficient, effective, responsive, adaptable, and customer-focused.",
        "<b>Industry 5.0</b> is next: machines become partners, not replacements, and add <b>sustainability</b> on top of efficiency."
       ],
       "ex": "Trading made the same jump: traders shouting in a pit → computer screens → algos and AI that read headlines and fire orders in milliseconds. That last step is 4.0."
      },
      {
       "h": "The enhanced workforce",
       "list": [
        "Machines take the repetitive, precise work. Humans bring empathy, intuition, creativity, critical thinking, and ethics.",
        "Together they get more done than either could alone.",
        "Biggest challenge: the <b>skill shift</b>. Workers have to adapt fast.",
        "<b>Upskill</b> = learn new or better skills for your <b>current</b> job. <b>Reskill</b> = learn new skills for a <b>different</b> job.",
        "Companies must <b>invest in worker training</b>. Workers are an asset, not just an expense.",
        "Risks to manage on the way: job loss and privacy."
       ],
       "ex": "Upskill = getting sharper at scalping US30. Reskill = learning Python so you can move into AI engineering."
      },
      {
       "h": "Human in the Loop and the connected world",
       "list": [
        "<b>1. People</b>: Bring judgment, empathy, ethics",
        "<b>2. Tasks</b>: The work that needs doing",
        "<b>3. AI technology</b>: Does the heavy data lifting"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Connected world</b> = many people using AI to complete many tasks. It’s where people, tasks, and AI overlap (Fig. 1.2).",
        "<b>Human in the Loop</b> = technology <b>enhances</b> people. It doesn’t replace them.",
        "Humans stay active: they guide AI and keep understanding, empathy, and doing what’s right in the process.",
        "Machines: data and repetitive tasks. Humans: ethics, oversight, interpretation, intuition."
       ],
       "ex": "Your TradingView alert fires on the setup. You still decide whether to take the trade. That’s Human in the Loop."
      }
     ],
     "worked": {
      "setup": "Place three technologies on the right revolution.",
      "steps": [
       {
        "do": "Assembly line and electric power: Industry 2.0 (Spark).",
        "why": "Electricity made mass production possible."
       },
       {
        "do": "Computers and factory robots that follow fixed programs: Industry 3.0 (Chip).",
        "why": "Automation, but the machine does not learn."
       },
       {
        "do": "Sensors, big data and AI that adjust themselves: Industry 4.0 (Smart).",
        "why": "This is the stage the class says we are in today."
       }
      ],
      "result": "Each revolution adds a new kind of power: steam, electricity, computers, then smart data."
     },
     "turn": {
      "q": "A bookkeeper takes a course in Python to move into a data analyst job. Is that <b>upskilling</b> or <b>reskilling</b>? Type one word.",
      "a": [
       "reskilling",
       "reskill",
       "reskilling."
      ],
      "hint": "Upskill means better skills for the SAME job. This person is changing jobs.",
      "sol": "Reskilling: learning new skills to take on a different job. Upskilling would be a bookkeeper learning a new accounting tool for the same job."
     },
     "field": {
      "client": "Any small business owner",
      "ask": "Explain Industry 4.0 in one sentence: smart tools do the heavy data work, your people keep the judgment. Then name one task you would hand to the tool."
     },
     "explain": "In your own words: what does \"human in the loop\" mean, and why does it calm a worried business owner?",
     "quiz": [
      {
       "q": "A factory switches to smart, connected machines. What does the chapter call one of the hardest parts of that switch?",
       "o": [
        "Products suddenly get worse",
        "Production takes longer than before",
        "Workers need new skills, so the company has to upskill and reskill them",
        "Customers get fewer choices"
       ],
       "a": 2,
       "why": "The <b>skill shift</b> is the big hurdle. People have to keep learning, and companies have to pay for it."
      },
      {
       "q": "A hospital’s AI flags X-rays that might show a problem, and a radiologist makes the final call. Which idea is this?",
       "o": [
        "Industry 2.0",
        "Artificial Super Intelligence",
        "Human in the Loop",
        "Generative AI"
       ],
       "a": 2,
       "why": "The tech helps the person, and the person stays in charge = Human in the Loop."
      },
      {
       "q": "True or false: Moving into Industry 4.0 means companies have to spend real money training their workers.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "The book says adopting Industry 4.0 tech takes a big investment in worker training."
      },
      {
       "q": "Which of these belongs to Industry 4.0, not an earlier revolution?",
       "o": [
        "Factories first wired for electric power",
        "Sensors and AI linking machines so they adjust themselves",
        "Steam-driven textile mills",
        "Early computers running fixed programs"
       ],
       "a": 1,
       "why": "Steam = 1.0, electricity = 2.0, computers = 3.0. Connected, learning, AI-driven machines = 4.0."
      },
      {
       "q": "Assembly lines powered by electricity made mass production possible. Which revolution?",
       "o": [
        "Industry 1.0",
        "Industry 2.0",
        "Industry 3.0",
        "Industry 4.0"
       ],
       "a": 1,
       "why": "Spark = 2.0: electricity, assembly lines, mass production."
      }
     ],
     "cards": [
      [
       "Industry 4.0",
       "Smart machines linked together that learn from data and make complex choices using AI."
      ],
      [
       "Industry 5.0",
       "The next revolution: humans and machines as partners creating synergy."
      ],
      [
       "Human in the Loop",
       "Technology enhances humans instead of replacing them."
      ],
      [
       "Reskill",
       "Learning new skills to take on a different job."
      ],
      [
       "Upskill",
       "Learning new skills or improving existing ones for your current job."
      ],
      [
       "Internet of Things (IoT)",
       "Everyday objects with sensors, connected to the internet, collecting and sharing data."
      ]
     ],
     "best": {
      "t": "The Fourth Industrial Revolution: what it means and how to respond",
      "u": "https://www.weforum.org/stories/2016/01/the-fourth-industrial-revolution-what-it-means-and-how-to-respond/",
      "by": "World Economic Forum (Klaus Schwab)",
      "tag": "Free",
      "s": "The World Economic Forum article that popularized the term \"Fourth Industrial Revolution\". Read it after this lesson."
     },
     "refresh": "biz.1-1"
    },
    {
     "id": "1-2",
     "t": "What AI is: stages and branches",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-1-2.jpg",
     "imgAlt": "A leather notebook with a branching tree sketch beside a brass compass and a small humanoid robot figurine on a walnut desk, moonlit library behind",
     "why": "A prospect says, \"We want AI.\" You ask, \"Which kind?\" They have no idea there are branches: machine learning, language, robots, speech and vision, generative AI. Knowing the map lets you point at the one branch that fits their problem instead of selling \"AI\" in general.",
     "learn": [
      {
       "h": "What AI is and what powers it",
       "list": [
        "Term coined by <b>John McCarthy in 1955</b>.",
        "AI is a <b>field of study</b>, not a single technology: making machines think, learn, and solve problems with human-like intelligence.",
        "AI is powered by <b>algorithms</b>: step-by-step rules and instructions, like a recipe. They can learn from data and improve over time.",
        "What AI can do: intelligent <b>decision making</b>, <b>object detection</b> (faces, speech, disease), processing <b>huge amounts of data</b>, and <b>pattern recognition</b>."
       ],
       "ex": "An algorithm is your trading plan written as rules: price taps the 20 EMA in an uptrend → enter; stop goes below the swing low."
      },
      {
       "h": "The 3 stages of AI",
       "list": [
        "<b>ANI</b> (Artificial Narrow Intelligence): Built for one task. Can’t transfer its skill to other tasks. [Today]",
        "<b>AGI</b> (Artificial General Intelligence): As smart as a human across many areas. [Theory]",
        "<b>ASI</b> (Artificial Super Intelligence): Smarter than humans at everything. Exciting and risky. [Unknown]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Only <b>ANI</b> exists today: voice assistants, photo tagging, chess engines.",
        "<b>AGI</b> is still theory, possibly decades away.",
        "<b>ASI</b> (“limitless AI”) raises big questions about ethics and safety. Nobody knows if or when it happens."
       ],
       "ex": "ANI = a bot that only trades the US30 opening range. It can’t do your taxes. AGI = a bot that could learn any market the way you do."
      },
      {
       "h": "The 5 branches of AI",
       "list": [
        "<b>ML. Machine Learning</b>: Learns from experience without being explicitly programmed <i>For example: A music app learning your taste from likes and skips</i>",
        "<b>NLP. Natural Language Processing</b>: Understands and uses human language <i>For example: Asking Siri or Alexa for the weather</i>",
        "<b>Bot. Robotics</b>: Robots that work on their own or with guidance, and learn <i>For example: Welding robots in a car factory</i>",
        "<b>S+V. Speech & Vision Systems</b>: The computer’s eyes and ears <i>For example: A smart camera that knows faces and hears glass break</i>",
        "<b>Gen. Generative AI</b>: Creates new, original content: text, images, video, code <i>For example: A game studio generating character art</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Each branch is a specialty inside the field of AI.",
        "Watch the wording: <b>Speech and Vision Systems</b> is the branch that lets computers <b>see and hear</b>.",
        "<b>Generative AI</b> creates. It’s not mainly for analyzing data (a favorite quiz trap)."
       ],
       "ex": "Making a beat: ML learns which sounds you keep, GenAI makes a fresh loop, and NLP lets you type “darker 808s” in plain English."
      }
     ],
     "worked": {
      "setup": "A warehouse camera spots a dented box on the belt and a mic hears a worker yell \"stop\". Which branch is each?",
      "steps": [
       {
        "do": "The camera that sees the dented box.",
        "why": "Vision systems: the computer's eyes."
       },
       {
        "do": "The mic that hears \"stop\".",
        "why": "Speech systems: the computer's ears."
       },
       {
        "do": "Together they are one branch in the class: speech and vision systems.",
        "why": "Seeing plus hearing = speech and vision systems."
       }
      ],
      "result": "Match the sense to the branch: see and hear = speech and vision, read and write language = NLP, learn from data = ML, move in the world = robotics, create new content = generative AI."
     },
     "turn": {
      "q": "Which of the three stages of AI exists today: ANI, AGI or ASI? Type the 3 letters.",
      "a": [
       "ani"
      ],
      "hint": "The one built for a single task. \"Narrow\".",
      "sol": "ANI, artificial narrow intelligence. It does one task well and cannot carry that skill to other tasks. AGI and ASI are theory."
     },
     "field": {
      "client": "Any client asking for \"AI\"",
      "ask": "Ask which branch fits the problem: reading text (NLP), predicting (ML), seeing images (vision), or creating content (generative). Then say plainly that today's AI is narrow."
     },
     "explain": "Explain ANI, AGI and ASI to a client in three short sentences, using the words Now, Not yet, Nobody knows.",
     "quiz": [
      {
       "q": "A warehouse camera spots a dented box on the belt and also picks up a worker yelling “stop.” Which branch lets the computer take in what it sees and hears?",
       "o": [
        "Generative AI",
        "Speech and Vision Systems",
        "Machine Learning",
        "Robotics"
       ],
       "a": 1,
       "why": "Seeing + hearing = speech and vision systems, the computer’s eyes and ears."
      },
      {
       "q": "True or false: The main job of generative AI is to sort and analyze data that already exists, not to produce anything new.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "<b>Generative</b> means it generates: new text, images, audio, video, or code."
      },
      {
       "q": "An AI reviews a year of store sales and points out one location whose returns suddenly tripled. What AI ability is helping the business here?",
       "o": [
        "Creating brand-new content",
        "Replacing the store managers",
        "Storing more data than before",
        "Recognizing patterns and spotting anomalies so managers can decide better"
       ],
       "a": 3,
       "why": "Finding the normal pattern and flagging what breaks it (an anomaly) feeds better decisions."
      },
      {
       "q": "Your cousin says, “AI is just one app, like ChatGPT.” What’s the best correction?",
       "o": [
        "AI is a whole field of study, with many branches, about getting machines to think and solve problems like people",
        "AI is a type of robot hardware",
        "Right, AI is one specific app",
        "AI is a faster computer chip"
       ],
       "a": 0,
       "why": "The book calls AI a <b>field of study</b>, not a single technology. ChatGPT is one product that uses it."
      },
      {
       "q": "Think of an algorithm like a recipe. In AI, what does that “recipe” give the computer?",
       "o": [
        "A bigger hard drive",
        "A human supervisor",
        "A list of customers",
        "Step-by-step rules for working through information"
       ],
       "a": 3,
       "why": "Algorithms are the rules and instructions AI follows, and they can improve with data."
      }
     ],
     "cards": [
      [
       "Artificial Intelligence (AI)",
       "Machines copying human thinking to do tasks that normally need human intelligence."
      ],
      [
       "Algorithms",
       "A step-by-step set of instructions a computer follows to solve a problem."
      ],
      [
       "ANI (Narrow)",
       "AI built and trained for one specific task."
      ],
      [
       "AGI (General)",
       "Machines with intelligence equal to humans."
      ],
      [
       "ASI (Super)",
       "AI smarter than humans, deciding better and faster than people can."
      ],
      [
       "Machine Learning (ML)",
       "Computers learning patterns from data instead of being explicitly programmed; they improve with experience."
      ],
      [
       "Natural Language Processing (NLP)",
       "AI that understands and interprets human language, spoken and written."
      ],
      [
       "Generative AI",
       "AI that produces original content: audio, code, images, text, video."
      ],
      [
       "Robotics",
       "Building robots that replace or assist humans on complex tasks."
      ],
      [
       "Vision Systems",
       "Train computers to understand images and video like humans do."
      ]
     ],
     "best": {
      "t": "How should we define AI?",
      "u": "https://course.elementsofai.com/1/1",
      "by": "University of Helsinki and MinnaLearn",
      "tag": "Free",
      "s": "The University of Helsinki asks the question the class starts with: how do we even define AI? Short and free.",
      "yt": {
       "id": "9iZvFzaNwwM",
       "t": "Understanding AI, ML, and generative AI",
       "by": "Google Cloud"
      }
     },
     "refresh": "biz.1-2"
    },
    {
     "id": "1-3",
     "t": "The 7 patterns of AI",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Discovery",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-1-3.jpg",
     "imgAlt": "Seven small brass tokens in a row on a green leather desk pad, each engraved with a simple different symbol, a magnifying glass beside them",
     "why": "In a client interview you hear \"we need to know which customers will leave\" and \"we need to catch bad invoices\". Those sound different, but they are patterns. The class gives you seven: hyperpersonalization, autonomous systems, predictive analytics, patterns and anomalies, conversation, recognition, and goal-driven systems. Naming the pattern is how you turn a vague wish into a buildable project.",
     "learn": [
      {
       "h": "The 7 patterns of AI",
       "list": [
        "<b>1. Hyperpersonalization</b>: Tailors experiences to each individual user <i>For example: Spotify or Netflix picks just for you</i>",
        "<b>2. Autonomous Systems</b>: Works on its own with little or no human help <i>For example: A Waymo with no driver</i>",
        "<b>3. Predictive Analytics & Decisions</b>: Predicts future trends from past and current data <i>For example: Home Depot stocking up before hurricane season</i>",
        "<b>4. Conversation & Human Interaction</b>: Talks with people naturally: voice, text, images <i>For example: Siri, Claude</i>",
        "<b>5. Patterns & Anomalies</b>: Finds the normal pattern and flags what doesn’t fit (outliers) <i>For example: Your bank texting about a weird charge</i>",
        "<b>6. Recognition</b>: Understands visual and auditory information <i>For example: Face ID</i>",
        "<b>7. Goal-Driven Systems</b>: Optimizes processes to hit a specific objective <i>For example: UPS ORION picking the cheapest route</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Patterns = how the branches team up to do real work.",
        "An <b>anomaly</b> (or outlier) = data that breaks the usual pattern. It can signal a problem or an opportunity.",
        "The McGraw Hill quiz tested 6 of the 7 patterns. Goal-driven and hyperpersonalization came up most."
       ],
       "ex": "Patterns & Anomalies is volume spiking 5× at 10:00 AM out of nowhere. Something’s happening, and you want to know before everyone else."
      }
     ],
     "worked": {
      "setup": "Your bank texts you about a $900 charge in a city you have never visited. Which pattern?",
      "steps": [
       {
        "do": "Ask what the AI did: it noticed something that breaks your normal behavior.",
        "why": "That is the clue."
       },
       {
        "do": "Match it: finding unusual items is the patterns and anomalies pattern.",
        "why": "Fraud alerts are the classic example."
       }
      ],
      "result": "Tailored to one user = hyperpersonalization. Spotting the odd one out = anomalies. Forecasting = predictive analytics."
     },
     "turn": {
      "q": "Spotify builds a playlist just for you from what you skip and replay. Which pattern is it? Type one word from its name.",
      "a": [
       "hyperpersonalization",
       "personalization",
       "hyper-personalization",
       "hyper"
      ],
      "hint": "It is tailored to one single user.",
      "sol": "Hyperpersonalization: AI tailors the experience to one person, using machine learning plus natural language processing."
     },
     "field": {
      "client": "Discovery call",
      "ask": "Listen for the pattern in the client's words. \"Which of my customers will cancel\" is predictive. \"Flag the weird invoices\" is anomalies. \"Answer customers 24/7\" is conversation."
     },
     "explain": "Pick two of the seven patterns and give one example from a business you know.",
     "quiz": [
      {
       "q": "True or false: The Conversation & Human Interaction pattern works by making people type commands in code, because machines can’t handle everyday speech or text.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "The whole point of this pattern is that machines talk with people <b>naturally</b>: speech, text, even images."
      },
      {
       "q": "A Recognition system is built to understand which kinds of input?",
       "o": [
        "Sights and sounds, like images, video, and speech",
        "Spreadsheets of numbers and nothing else",
        "Text documents exclusively",
        "Old data that is never used in real time"
       ],
       "a": 0,
       "why": "Recognition = visual and auditory information. “Nothing else” and “exclusively” are trap words."
      },
      {
       "q": "Why would a business pay for predictive analytics?",
       "o": [
        "To store old data so nobody has to look at it",
        "To see likely trends early and act before they hit",
        "To replace the company’s managers",
        "To send every customer the same offer"
       ],
       "a": 1,
       "why": "Predictive = looking ahead, so the business can decide early."
      },
      {
       "q": "A goal-driven system is given one clear target, like the lowest shipping cost. What is it trying to do?",
       "o": [
        "Search for the best way to run a process so it hits that target",
        "Chat with customers in plain language",
        "Collect data without using it",
        "Copy what competitors are doing"
       ],
       "a": 0,
       "why": "Goal-driven = optimize a process toward one specific objective."
      },
      {
       "q": "True or false: A warehouse forklift that moves pallets all night with nobody steering it is an example of an autonomous system.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Runs on its own with little or no human help = autonomous system."
      }
     ],
     "cards": [
      [
       "Hyperpersonalization",
       "Pattern that uses ML and NLP to personalize experiences for each user."
      ],
      [
       "Autonomous Systems",
       "Systems that run on their own with little or no human help, deciding and adapting to data."
      ],
      [
       "Predictive Analytics & Decisions",
       "Pattern that predicts future trends from historical and current data."
      ],
      [
       "Patterns & Anomalies",
       "Pattern that finds regular patterns, irregular ones, and connections in data."
      ],
      [
       "Conversation & Human Interaction",
       "Pattern that lets machines talk with people naturally through speech, text, or images."
      ],
      [
       "Recognition",
       "Systems that understand visual and auditory information."
      ],
      [
       "Goal-Driven Systems",
       "Pattern that searches and reasons its way to the best solution for a specific objective."
      ]
     ],
     "best": {
      "t": "Andrew Ng: Artificial Intelligence is the New Electricity",
      "u": "https://www.youtube.com/watch?v=21EiKfQYZXc",
      "by": "Stanford Graduate School of Business",
      "tag": "Free",
      "s": "Andrew Ng explains where AI creates value across industries. The whole talk is on the topic. Watch part of it, then come back.",
      "yt": {
       "id": "21EiKfQYZXc",
       "start": 260,
       "end": 1165,
       "t": "Andrew Ng: Artificial Intelligence is the New Electricity",
       "by": "Stanford Graduate School of Business"
      }
     },
     "refresh": "biz.1-3"
    },
    {
     "id": "1-4",
     "t": "Agentic AI and why businesses use AI",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-1-4.jpg",
     "imgAlt": "A brass key resting on an open leather ledger next to a small mechanical hand and a stack of paper tickets on a dark desk, warm lamp light",
     "why": "A clinic owner says, \"I do not need a chatbot that tells me how to book an appointment. I need it to book the appointment.\" That is the jump from answering to acting: <b>agentic AI</b>. It is why businesses care about AI at all: to be more <b>efficient</b> (less time and money) and more <b>effective</b> (actually hitting the goal).",
     "learn": [
      {
       "h": "Agentic AI: AI that takes action",
       "list": [
        "<b>Agentic AI</b> works toward a goal. It <b>decides</b> what actions to take, then carries them out.",
        "It combines several branches: ML, NLP, reasoning, predictive analytics.",
        "It runs a loop: set a goal → act → learn from feedback → adjust.",
        "It can run on its own, but can also be built with <b>human oversight</b>, rules, and limits.",
        "It’s <b>not</b> basic automation or a simple chatbot. Those just follow rules or answer prompts.",
        "Book example: a bank AI that answers questions, spots urgent issues, sends you to a human agent, follows up, and alerts managers about repeat problems."
       ],
       "ex": "Meta Muse from your 10/20 class is agentic: it doesn’t just answer, it makes the call, books the table, and follows up."
      },
      {
       "h": "Why businesses use AI",
       "list": [
        "<b>Efficiency</b> (Least resources): Getting it done with the least time and money; AI automates routine tasks; AI processes huge data fast; Frees people for strategic, creative work",
        "<b>Effectiveness</b> (Hit the goal): Whether the business achieved its goal; AI gives deeper insights; Better decisions, services tailored to customers; Sees future challenges and opportunities coming"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Revenue</b> (money in) − <b>expenses</b> (costs to run) = <b>profit</b>.",
        "<b>Goods</b> = physical products. <b>Services</b> = things you can’t touch: education, insurance, entertainment.",
        "<b>Business goals</b> guide the company and measure success: more profit, lower expenses, happy customers.",
        "AI helps hit those goals by boosting <b>efficiency</b> and <b>effectiveness</b>. Don’t mix them up: the quiz will try."
       ],
       "ex": "Efficiency = one-click order entry. Effectiveness = picking the right setup. Fast entries on bad setups still lose."
      }
     ],
     "worked": {
      "setup": "Decide whether a task needs a plain chatbot or an agent.",
      "steps": [
       {
        "do": "Task: \"Tell me our refund policy.\" One question, one answer.",
        "why": "A normal chatbot is enough."
       },
       {
        "do": "Task: \"Find the order, check the policy, issue the refund, email the customer.\"",
        "why": "Several steps and actions in other systems. That is an agent."
       },
       {
        "do": "Ask what happens if it is wrong.",
        "why": "An agent that issues refunds needs limits and a human check. More on that in Unit 7."
       }
      ],
      "result": "Chatbots answer. Agents act. The more it acts, the more safety you build around it."
     },
     "turn": {
      "q": "Is \"getting a task done with the least time and money\" <b>efficiency</b> or <b>effectiveness</b>? Type one word.",
      "a": [
       "efficiency"
      ],
      "hint": "The other one means \"did we hit the goal\".",
      "sol": "Efficiency is the least resources. Effectiveness is whether the goal was achieved. A business wants both."
     },
     "field": {
      "client": "Any client",
      "ask": "Separate the two asks: \"do it cheaper\" (efficiency) and \"do it better\" (effectiveness). Agents shine when both are needed, but cost more to make safe."
     },
     "explain": "Explain the difference between a chatbot and an AI agent using one example from a business.",
     "quiz": [
      {
       "q": "True or false: A business is being effective when it finishes a job using the fewest hours and dollars possible.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Fewest hours and dollars = <b>efficiency</b>. Effectiveness = did you actually hit the goal?"
      },
      {
       "q": "Which statement gives the most accurate picture of what AI does for businesses right now?",
       "o": [
        "It wipes out every business expense",
        "It handles simple manual tasks and nothing more",
        "It has removed the need for people in every industry",
        "It helps companies work faster, personalize for customers, and make better decisions"
       ],
       "a": 3,
       "why": "The balanced answer wins. The others use extremes: “every,” “nothing more,” “removed the need.”"
      },
      {
       "q": "True or false: A system that picks which loan files need a closer look and spots a stop sign in a camera feed is doing the kind of work the chapter says AI can do.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Decision making and object detection are both on the book’s list of what AI can do."
      },
      {
       "q": "A cashier learns data analysis so she can move into an analyst job. Upskilling or reskilling?",
       "o": [
        "Upskilling",
        "Reskilling"
       ],
       "a": 1,
       "why": "New skills for a <b>different</b> job = reskilling."
      },
      {
       "q": "A plant builds the same car in 20 hours instead of 30, at the same quality. Efficiency or effectiveness?",
       "o": [
        "Efficiency",
        "Effectiveness"
       ],
       "a": 0,
       "why": "Same result, fewer resources = efficiency."
      }
     ],
     "cards": [
      [
       "Agentic AI",
       "AI that works toward a goal by deciding on and taking actions itself, not just answering prompts."
      ],
      [
       "Efficiency",
       "Getting tasks done with the least resources, like time or money."
      ],
      [
       "Effectiveness",
       "Whether the business achieved its goal."
      ],
      [
       "Business goals / outcomes",
       "What a business wants to achieve; used to measure its success."
      ],
      [
       "Profit",
       "What’s left after subtracting all expenses from revenue."
      ],
      [
       "Revenue",
       "Money a business brings in from normal activity, usually sales."
      ],
      [
       "Expenses",
       "The costs a business pays to keep running."
      ]
     ],
     "best": {
      "t": "Building effective agents",
      "u": "https://www.anthropic.com/research/building-effective-agents",
      "by": "Anthropic (Erik Schluntz and Barry Zhang)",
      "tag": "Free",
      "s": "Anthropic separates workflows (fixed steps) from agents (the model picks the steps). The first section, \"What are agents?\", is the one for this lesson.",
      "yt": {
       "id": "EDb37y_MhRw",
       "t": "Generative vs Agentic AI: Shaping the Future of AI",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.1-4"
    }
   ]
  },
  {
   "id": "mgmt",
   "title": "Management, strategy and decisions",
   "lanes": [
    "L"
   ],
   "sum": "Chapters 2 and 3. The four functions of management, Porter's four strategies, the AI-ready culture, big data and the balanced approach to decisions.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Chapters 2 and 3. The four functions of management, Porter's four strategies, the AI-ready culture, big data and the balanced approach to decisions."
     ]
    }
   ],
   "terms": [
    [
     "Management",
     "How a business organizes its work and people to reach its goals: planning, organizing, leading, controlling."
    ],
    [
     "Manager",
     "The person who makes decisions, guides the team, and supervises the work to reach company goals."
    ],
    [
     "Planning",
     "Setting goals and choosing the best way to reach them."
    ],
    [
     "Organizing",
     "Arranging the resources and tasks needed to reach the planned goals."
    ],
    [
     "Leading",
     "Motivating and guiding the team toward the organization’s goals."
    ],
    [
     "Controlling",
     "Monitoring progress against the goals and adjusting when something’s off."
    ],
    [
     "Technical skills",
     "The ability to do a specific job, like using certain software or processes."
    ],
    [
     "Human skills",
     "Soft or people skills: communication, empathy, and leadership that help people connect."
    ],
    [
     "Conceptual skills",
     "Understanding complicated situations, seeing the big picture, and coming up with new solutions."
    ],
    [
     "Demand forecasting",
     "Predicting how much customers will want, using past and real-time data. (lecture)"
    ],
    [
     "Vision",
     "What a company wants to achieve in the future."
    ],
    [
     "Business strategy",
     "The company’s plan for reaching its long-term goals."
    ]
   ],
   "fde": "Clients buy outcomes, not models. This unit is how you find the business decision behind the request.",
   "res": [
    {
     "t": "The Five Competitive Forces That Shape Strategy (Porter)",
     "u": "https://www.youtube.com/watch?v=mYF2_FBCvXw",
     "s": "The Five Competitive Forces That Shape Strategy (Porter)",
     "tag": "Free"
    },
    {
     "t": "User needs and defining success",
     "u": "https://pair.withgoogle.com/chapter/user-needs/",
     "s": "User needs and defining success",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A store manager uses AI that pulls last year’s sales into next month’s plan and builds the staff schedule automatically. What is AI doing for this manager?",
     "o": [
      "Replacing the manager’s job",
      "Giving data-backed insights and automating routine work, so planning and organizing go faster",
      "Slowing decisions down so they’re safer",
      "Limiting who can see the numbers"
     ],
     "a": 1,
     "why": "AI is the manager’s assistant: data-driven insights for planning, automation for organizing."
    },
    {
     "q": "A restaurant group’s dashboard pings the GM the moment food costs at one location jump above target. Which function is AI helping, and how?",
     "o": [
      "Controlling, through real-time monitoring and reporting",
      "Planning, by writing the menu",
      "Leading, by motivating the cooks",
      "Organizing, by hiring servers"
     ],
     "a": 0,
     "why": "Comparing results to the goal as they happen = controlling, powered by real-time monitoring."
    },
    {
     "q": "True or false: A competitive advantage is strongest when rivals could copy it in a week.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "The book says a real advantage is <b>hard for competitors to copy</b>."
    },
    {
     "q": "True or false: Ethics and responsibility are one of the traits of an AI-ready culture.",
     "o": [
      "True",
      "False"
     ],
     "a": 0,
     "why": "Trait #5: transparency, accountability, and fairness in every AI-driven operation."
    },
    {
     "q": "True or false: Once a company uses AI to make decisions, human gut feel stops mattering.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "The new way <b>combines</b> AI, big data, and human intuition."
    },
    {
     "q": "True or false: If a data set is huge, it doesn’t matter how fast it arrives, what kinds of data it holds, or whether it’s accurate.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "Big data is described by all 4 Vs, not just volume. A huge pile of bad data is still bad data."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "2-1",
     "t": "Managers and the four functions (POLC)",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-2-1.jpg",
     "imgAlt": "A brass four-panel desk organizer holding a pen, a compass, a stopwatch and a small gavel on a leather desk, night library",
     "why": "You are told your client \"wants AI for management\". Management is four jobs: <b>Plan, Organize, Lead, Control</b> (POLC). When you ask which of the four hurts most, the client usually points at one, and now you know where AI fits: forecasting for planning, scheduling for organizing, coaching tools for leading, dashboards for controlling.",
     "learn": [
      {
       "h": "What management is, and the 3 hats a manager wears",
       "list": [
        "<b>D. Decision-maker</b>: Analyzes the situation, weighs the options, picks the best move <i>For example: Choosing between three vendor bids</i>",
        "<b>S. Strategist</b>: Builds the plans and policies that hit the company’s goals <i>For example: Writing next year’s growth plan</i>",
        "<b>L. Leader</b>: Inspires and guides the team, keeps the workplace positive and productive <i>For example: Rallying the team after a bad quarter</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Management</b> = the art and science of <b>planning, organizing, leading, and controlling</b> resources to hit business goals.",
        "The resources: <b>human</b> (people), <b>financial</b> (money), and <b>raw materials</b>.",
        "The book calls it a balancing act that keeps every part of the company running together “like a well-oiled machine.”",
        "<b>Managers</b> run that machine: they make decisions, guide teams, and supervise the work. They turn plans into action.",
        "The job takes analytical thinking, strategic planning, clear communication, and empathetic leadership."
       ],
       "ex": "You’re the manager of PCM. Your resources are your capital, your time, and your tools. Every trading day you wear all 3 hats."
      },
      {
       "h": "The 3 manager skills",
       "list": [
        "<b>T. Technical</b>: Can do the specific job: the software, systems, and processes of the industry <i>For example: Running reports in the company’s software</i>",
        "<b>C. Conceptual</b>: Thinks analytically, understands complex situations, sees the big picture and how the parts fit <i>For example: Seeing how sales, ops, and finance connect</i>",
        "<b>H. Human (people)</b>: Communication, empathy, and leadership: connects with and motivates the team <i>For example: Calming a stressed-out team</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book’s order is <b>Technical, Conceptual, Human</b> (Fig. 2.1).",
        "Human skills are also called <b>soft skills</b> or <b>people skills</b>.",
        "From lecture: a great worker isn’t automatically a great boss. Technical skill alone doesn’t make a leader."
       ],
       "ex": "Technical = reading the tape. Conceptual = building the whole PCM framework. Human = running a trading desk without people quitting."
      },
      {
       "h": "The skill shift: less technical, more human and conceptual",
       "list": [
        "<b>Technical skills</b> (Used less): AI automates and assists with technical tasks; So managers spend less time doing the hands-on work",
        "<b>Human + conceptual skills</b> (Used more): Conceptual: design solutions, drive change, turn challenges into opportunities; Human: empathy, ethical judgment, communication; Lead teams and build a culture of collaboration"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "In <b>Industry 4.0</b>, AI handles more of the technical work, so managers lean on their <b>conceptual</b> and <b>human</b> skills.",
        "In <b>Industry 5.0</b>, the human side of management becomes the <b>critical link</b> between what AI can do and the workforce.",
        "AI does <b>not</b> make <b>Human in the Loop</b> less important. It <b>raises</b> its value. A quiz choice saying AI “diminishes” the human role is a trap."
       ],
       "ex": "Algo execution handles the clicks now. Your edge moved to reading the macro picture (conceptual) and managing your own head after a loss (human)."
      },
      {
       "h": "The 4 functions of management (POLC)",
       "list": [
        "<b>Planning</b>: Set goals and decide the best way to reach them [Restaurant: +20% revenue]",
        "<b>Organizing</b>: Arrange people, tasks, and resources; define roles [Design, dev, test teams]",
        "<b>Leading</b>: Motivate and guide the team toward the goals [Feedback + training]",
        "<b>Controlling</b>: Monitor, compare actual vs. goals, adjust [Fix a repeat defect]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Planning</b> maps the path from where the business is now to where it wants to be. Book: a restaurant aims for 20% more monthly revenue with new desserts, a social media campaign, and a loyalty program.",
        "<b>Organizing</b> builds the team, defines roles, and hands out resources. Book: a software company forms design, development, and testing teams with a timeline.",
        "<b>Leading</b> communicates the goals, encourages teamwork, and keeps the workplace positive. Book: a sales manager sets clear goals, gives feedback and recognition, and runs training.",
        "<b>Controlling</b> monitors finance, accounting, customer satisfaction, and quality, compares results to the goals, and corrects course. Book: a recurring defect on the assembly line leads to retraining staff or adjusting the machine.",
        "From lecture: the first plan is rarely the final plan, and budgets almost always grow, so managers pad them 20–30%."
       ],
       "ex": "POLC is your trading day: <b>Plan</b> pre-market, <b>Organize</b> size and stops, <b>Lead</b> the execution, <b>Control</b> the risk with the 2-loss rule. The post-game feeds tomorrow’s plan."
      },
      {
       "h": "AI inside each function",
       "list": [
        "<b>P. Planning</b>: Axiom Space uses AI to build astronaut schedules faster while keeping the personal touch of manual scheduling <i>For example: Lecture: Home Depot stocks up on hurricane forecasts</i>",
        "<b>O. Organizing</b>: Construction AI matches timelines, labor, equipment, and materials in real time <i>For example: Lecture: AI prices out a 10×10 deck</i>",
        "<b>L. Leading</b>: AI reads employees’ strengths, weaknesses, and passions to build growth plans; streamlines 360° reviews <i>For example: GenAI suggests how each person likes to be talked to</i>",
        "<b>C. Controlling</b>: AI quality control catches defects early, cuts costs, and speeds up response <i>For example: Lecture: a camera pulls bad fruit off the belt</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book’s framing: managers use AI as an <b>assistant</b>. It enhances their role. It doesn’t replace the manager.",
        "Planning: <b>data-driven insights</b> for better plans. Axiom Space expects lower overhead, better mission efficiency, and happier customers.",
        "Organizing: AI <b>automates and optimizes</b> how resources get assigned, which cuts waste and raises productivity on job sites.",
        "Leading: <b>predictive analytics</b> and personalized communication tools. AI also takes over scheduling and routine questions so managers can focus on motivating people.",
        "Controlling: <b>real-time monitoring</b> and advanced reporting. From lecture: predictive maintenance sensors on trains, buses, and your car."
       ],
       "ex": "Your TradingView alerts handle Control (price hits a level, you get pinged). The economic calendar feeds Planning. You still lead yourself."
      }
     ],
     "worked": {
      "setup": "A restaurant owner says: \"I never know how many staff to schedule.\" Which POLC function and which AI help?",
      "steps": [
       {
        "do": "Scheduling people for a busy night is deciding how to arrange resources.",
        "why": "That is Organizing."
       },
       {
        "do": "Knowing how busy Saturday will be is a forecast.",
        "why": "That is Planning, and demand forecasting is a classic AI help."
       },
       {
        "do": "Pick one first: fix the forecast, then the schedule can follow it.",
        "why": "Start where the data is cleanest."
       }
      ],
      "result": "Plan, Organize, Lead, Control: say them in order, then ask which one hurts."
     },
     "turn": {
      "q": "What do the four letters of POLC stand for? Type the four words in order, separated by spaces.",
      "a": [
       "plan organize lead control",
       "planning organizing leading controlling",
       "plan organise lead control"
      ],
      "hint": "Plan first. Control is last.",
      "sol": "Plan, Organize, Lead, Control. The management functions the course uses."
     },
     "field": {
      "client": "A client who manages a team",
      "ask": "Ask which of the four functions costs them the most time today. That is where your first AI pilot should go."
     },
     "explain": "Pick one POLC function and describe one thing AI could do for it, and one thing a human must still do.",
     "quiz": [
      {
       "q": "A store manager uses AI that pulls last year’s sales into next month’s plan and builds the staff schedule automatically. What is AI doing for this manager?",
       "o": [
        "Replacing the manager’s job",
        "Giving data-backed insights and automating routine work, so planning and organizing go faster",
        "Slowing decisions down so they’re safer",
        "Limiting who can see the numbers"
       ],
       "a": 1,
       "why": "AI is the manager’s assistant: data-driven insights for planning, automation for organizing."
      },
      {
       "q": "A restaurant group’s dashboard pings the GM the moment food costs at one location jump above target. Which function is AI helping, and how?",
       "o": [
        "Controlling, through real-time monitoring and reporting",
        "Planning, by writing the menu",
        "Leading, by motivating the cooks",
        "Organizing, by hiring servers"
       ],
       "a": 0,
       "why": "Comparing results to the goal as they happen = controlling, powered by real-time monitoring."
      },
      {
       "q": "True or false: A manager’s job is only to make decisions; leading the team belongs to someone else.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Managers wear 3 hats: decision-maker, strategist, <b>and</b> leader. Trap word: only."
      },
      {
       "q": "Which of these is one of the four functions of management in the book?",
       "o": [
        "Advertising",
        "Recruiting",
        "Organizing",
        "Accounting"
       ],
       "a": 2,
       "why": "POLC: Planning, Organizing, Leading, Controlling. The rest are jobs inside other departments."
      },
      {
       "q": "At a bank, AI now builds the reports a manager used to make by hand. According to the book, what happens to how much the manager uses technical skills?",
       "o": [
        "It goes up, since AI is technical",
        "It goes down, because AI handles more of the technical work",
        "It stays exactly the same",
        "Technical skill becomes worthless"
       ],
       "a": 1,
       "why": "AI takes on technical tasks, so managers use those skills <b>less</b>. “Worthless” goes too far."
      }
     ],
     "cards": [
      [
       "Management",
       "How a business organizes its work and people to reach its goals: planning, organizing, leading, controlling."
      ],
      [
       "Manager",
       "The person who makes decisions, guides the team, and supervises the work to reach company goals."
      ],
      [
       "Planning",
       "Setting goals and choosing the best way to reach them."
      ],
      [
       "Organizing",
       "Arranging the resources and tasks needed to reach the planned goals."
      ],
      [
       "Leading",
       "Motivating and guiding the team toward the organization’s goals."
      ],
      [
       "Controlling",
       "Monitoring progress against the goals and adjusting when something’s off."
      ],
      [
       "Technical skills",
       "The ability to do a specific job, like using certain software or processes."
      ],
      [
       "Human skills",
       "Soft or people skills: communication, empathy, and leadership that help people connect."
      ],
      [
       "Conceptual skills",
       "Understanding complicated situations, seeing the big picture, and coming up with new solutions."
      ],
      [
       "Demand forecasting",
       "Predicting how much customers will want, using past and real-time data. (lecture)"
      ]
     ],
     "best": {
      "t": "Leading digital transformation (George Westerman)",
      "u": "https://www.youtube.com/watch?v=3OTu5KB7qNU",
      "by": "MIT Sloan School of Management on YouTube",
      "tag": "Free",
      "s": "Westerman, a lecturer at MIT Sloan, on leading digital change. Short: it frames why management, not only technology, decides the result.",
      "yt": {
       "id": "3OTu5KB7qNU",
       "t": "Leading digital transformation | George Westerman",
       "by": "MIT Sloan School of Management on YouTube"
      }
     },
     "refresh": "biz.2-1"
    },
    {
     "id": "2-2",
     "t": "Strategy: Porter and the AI-ready culture",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-2-2.jpg",
     "imgAlt": "A brass chess knight and a folded paper map on a leather desk beside a small scale of justice, night library, warm lamp",
     "why": "Your client sells handmade furniture. A rival sells cheap flat-pack. \"Should we compete on price?\" is a strategy question, and Michael Porter gave managers four answers: win on <b>low cost</b> or on being <b>unique</b>, for a <b>wide</b> market or a <b>narrow</b> one. AI only helps once the business knows which box it is in, and has a culture that accepts AI.",
     "learn": [
      {
       "h": "Vision → business strategy → competitive advantage",
       "list": [
        "<b>Vision</b>: What the company wants to achieve in the future [Where]",
        "<b>Business strategy</b>: The plan that guides the company to its long-term goals [How]",
        "<b>Competitive advantage</b>: What makes its goods or services better than every competitor’s [The edge]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "A good <b>business strategy</b> lines up with the company’s <b>vision</b>, its <b>strengths</b>, and <b>market opportunities</b>.",
        "Strategy means knowing what your business can do, what customers need or want, and how to show off your mix of products and services so you stand out.",
        "<b>Competitive advantage</b> comes from strategy. It makes customers want you over the competition, and it’s <b>hard for competitors to copy</b>.",
        "Sources of advantage: superior product quality, unmatched customer service, innovative features, or cost-effectiveness."
       ],
       "ex": "PCM’s vision: become an elite trader. Strategy: scalp the indices with quarters theory and a hard 2-loss stop. Advantage: an edge the next guy can’t just copy off Twitter."
      },
      {
       "h": "Porter’s Four Competitive Strategies",
       "list": [
        "<b>Cost Leadership</b>: Keep costs low, sell cheaper to a large group of customers <i>For example: Book: bulk-buying supermarket · AI: Walmart</i>",
        "<b>Differentiation</b>: Unique and attractive, sold to a large group of customers <i>For example: Book: artsy coffee shop · AI: Starbucks</i>",
        "<b>Cost Focus</b>: Keep costs low, sell cheaper to one smaller group <i>For example: Book: budget laptops for students · AI: IKEA</i>",
        "<b>Differentiation Focus</b>: Unique, customized, better value for one smaller group <i>For example: Book: eco boutique hotel · AI: Cartier</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Created by <b>Michael Porter</b>, an expert in management theory. Businesses stand out by lowering costs, offering unique value, or targeting a narrow market.",
        "Any strategy with <b>“Focus”</b> in the name targets a <b>narrow market</b>: a smaller, specific group of customers.",
        "That group is a <b>market segment</b>: customers with similar needs and wants, grouped by things like gender, age, or location.",
        "Cost strategies win on <b>price</b>. Differentiation strategies win on being <b>unique</b>, and customers pay a <b>premium</b> for it.",
        "The book says a business can use <b>one or more</b> of the four."
       ],
       "ex": "Brokers: a discount broker with $0 commissions for everyone is cost leadership. A white-glove prime broker serving only hedge funds is differentiation focus."
      },
      {
       "h": "How AI powers each strategy (the book’s 4 companies)",
       "list": [
        "<b>CL. Walmart</b>: AI chatbot negotiates vendor terms in days, not weeks. Robots and software automate the supply chain. Smarter inventory, transport, and routes <i>For example: Fewer stockouts, less excess stock, lower labor cost</i>",
        "<b>D. Starbucks</b>: Real-time recommendations by behavior, time of day, and weather. A personalization engine on rewards data makes 400,000 offer variants a week <i>For example: Deep Brew: personal experiences, staff scheduling, inventory</i>",
        "<b>CF. IKEA</b>: Serves shoppers who assemble and haul furniture themselves. AI cuts supply chain errors and manual overrides <i>For example: Lower supply chain costs keep prices affordable</i>",
        "<b>DF. Cartier</b>: Luxury for wealthy clients. Associates snap a photo of a watch; the AI identifies the model and suggests similar pieces, with prices <i>For example: Better high-end service, stronger luxury brand</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Walmart vs. IKEA:</b> both use AI to cut costs. Walmart sells to everyone; IKEA sells to a narrower group of do-it-yourself shoppers.",
        "<b>Starbucks vs. Cartier:</b> both use AI to stand out. Starbucks serves everyone; Cartier serves a narrow market of wealthy clients.",
        "<b>Supply chain</b> = the connected people, companies, resources, actions, and technology that make and sell a product. Walmart and IKEA both win there.",
        "The big idea: AI helps companies personalize the customer experience and run operations more efficiently than the competition."
       ],
       "ex": "Starbucks’ app is hyperpersonalization from Ch 1. Walmart’s negotiating bot is agentic AI. The chapters connect."
      },
      {
       "h": "The AI-ready culture",
       "list": [
        "<b>1. Openness to change</b>: People at every level see AI’s potential and are willing to adapt and learn",
        "<b>2. Continuous learning</b>: The company invests in upskilling and reskilling so people can work alongside AI",
        "<b>3. Data-driven decisions</b>: Decisions come from data analysis, and people trust AI’s insights",
        "<b>4. Collaboration across departments</b>: AI experts and non-technical staff work together so AI fits real business needs",
        "<b>5. Ethics and responsibility</b>: Transparency, accountability, and fairness in every AI-driven operation"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>AI-ready culture</b> = employees <b>accept and embrace</b> using AI in their work.",
        "Managers have to <b>lead</b> their organization into becoming AI-ready.",
        "The book says to build the culture <b>before</b> implementing AI, so people are equipped with the tech and prepared to use it.",
        "Notice #4: the book wants technical experts and non-technical staff working <b>together</b>. Not one replacing the other."
       ],
       "ex": "A top restaurant kitchen: open to new dishes, tasting and learning every night, measuring everything, front and back of house on the same page, and cooking clean."
      },
      {
       "h": "Why a business needs an AI-ready culture",
       "list": [
        "<b>C. Enhanced competitiveness</b>: People explore AI ideas, which improves products, services, and operations",
        "<b>E. Efficiency and effectiveness</b>: AI takes the routine work; people move to strategic, creative work",
        "<b>F. Flexibility and adaptability</b>: Analyze trends fast and adjust when the market shifts",
        "<b>S. Sustainable growth</b>: A stronger, more resilient business that lasts"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "These are the 4 reasons the book gives. Hook: <b>C-E-F-S</b>, “Culture Ensures Future Success.”",
        "Bottom line from the book: to handle Industry 4.0 and beyond, businesses should create an AI-ready culture to stay competitive."
       ],
       "ex": "Like a desk that reviews every trade with data. When volatility changes, they adapt in a day instead of bleeding for a month."
      }
     ],
     "worked": {
      "setup": "A discount broker with $0 commissions for everyone. Which of Porter's four?",
      "steps": [
       {
        "do": "How do they win? On low price.",
        "why": "That is a cost strategy."
       },
       {
        "do": "Who do they sell to? Everyone.",
        "why": "Wide market, so no \"Focus\" in the name."
       }
      ],
      "result": "Cost leadership. A white-glove prime broker for hedge funds only would be differentiation focus."
     },
     "turn": {
      "q": "Any strategy with \"Focus\" in its name targets a wide or a narrow market? Type one word.",
      "a": [
       "narrow"
      ],
      "hint": "A smaller, specific group of customers.",
      "sol": "Narrow: a market segment of customers with similar needs and wants."
     },
     "field": {
      "client": "Strategy workshop",
      "ask": "Ask: \"Do you win on price or on being unique, and for whom?\" Then ask: \"Are your people ready to use AI?\" Culture, not tools, is usually the blocker."
     },
     "explain": "Give one example for each of Porter's four strategies, using businesses you know.",
     "quiz": [
      {
       "q": "True or false: A competitive advantage is strongest when rivals could copy it in a week.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "The book says a real advantage is <b>hard for competitors to copy</b>."
      },
      {
       "q": "True or false: Ethics and responsibility are one of the traits of an AI-ready culture.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Trait #5: transparency, accountability, and fairness in every AI-driven operation."
      },
      {
       "q": "A grocery chain keeps its costs as low as possible so it can charge less than anyone, and it sells to basically every shopper. Which strategy?",
       "o": [
        "Differentiation",
        "Cost Focus",
        "Differentiation Focus",
        "Cost Leadership"
       ],
       "a": 3,
       "why": "Low cost + a <b>wide</b> market = cost leadership. Cost focus would aim at a narrow group."
      },
      {
       "q": "Employees hear AI is coming and start asking how they can learn it. Which AI-ready trait does that show?",
       "o": [
        "Openness to change",
        "Data-driven decision making",
        "Ethics and responsibility",
        "Collaboration across departments"
       ],
       "a": 0,
       "why": "Seeing AI’s potential and being willing to adapt and learn = openness to change."
      },
      {
       "q": "True or false: In an AI-ready culture, the tech team builds AI tools on its own and the other departments stay out of it.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Trait #4 is <b>collaboration across departments</b>: AI experts and non-technical staff working together."
      }
     ],
     "cards": [
      [
       "Vision",
       "What a company wants to achieve in the future."
      ],
      [
       "Business strategy",
       "The company’s plan for reaching its long-term goals."
      ],
      [
       "Competitive advantage",
       "What makes a company’s goods or services better than its competitors’, and hard to copy."
      ],
      [
       "Porter’s Four Competitive Strategies",
       "Michael Porter’s framework: cost leadership, differentiation, cost focus, differentiation focus."
      ],
      [
       "Cost leadership strategy",
       "Keep costs low and sell cheaper to a large group of customers."
      ],
      [
       "Differentiation strategy",
       "Make goods or services unique and attractive and sell them to a large group of customers."
      ],
      [
       "Cost focus strategy",
       "Keep costs low and sell cheaper to a smaller, specific group of customers."
      ],
      [
       "Differentiation focus strategy",
       "Offer something unique and better value to a smaller, specific group of customers."
      ],
      [
       "Market segment",
       "A group of customers with similar needs and wants."
      ],
      [
       "AI-ready culture",
       "A workplace where every employee accepts and embraces using AI."
      ]
     ],
     "best": {
      "t": "The Five Competitive Forces That Shape Strategy (Porter)",
      "u": "https://www.youtube.com/watch?v=mYF2_FBCvXw",
      "by": "Harvard Business Review on YouTube",
      "tag": "Free",
      "s": "Porter explains his five forces framework in a short Harvard Business Review video. It is the sibling of the four strategies in your course.",
      "yt": {
       "id": "mYF2_FBCvXw",
       "t": "The Five Competitive Forces That Shape Strategy",
       "by": "Harvard Business Review on YouTube"
      }
     },
     "refresh": "biz.2-2"
    },
    {
     "id": "2-3",
     "t": "Decisions: big data, the 4 Vs and the balanced approach",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "img": "media/lesson-business-2-3.jpg",
     "imgAlt": "A leather desk with a brass scale holding a stack of paper reports on one side and a small glowing tablet on the other, balanced, night library",
     "why": "A client's owner decides everything by gut feel and is proud of it. You show them three months of their own sales data and a pattern they missed. The lesson: decisions are moving from gut feel to <b>AI plus big data</b>, but the best results still keep human judgment in the mix. Your job is to build the <b>balance</b>.",
     "learn": [
      {
       "h": "How decision making evolved",
       "list": [
        "<b>Old way</b> (Traditional): Human judgment; Intuition and gut feel; Past experience; Strengths: empathy, creativity",
        "<b>New way</b> (Industry 4.0): AI + big data + human intuition; Collects and analyzes huge data fast; Combines AI speed with human strengths"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Decision making</b> = choosing between different courses of action.",
        "A manager’s decisions set the company’s direction, efficiency, and success."
       ],
       "ex": "Old-school trading = gut. Your PCM setup = data + your read."
      },
      {
       "h": "The 3 impacts of AI on decisions",
       "list": [
        "<b>1. Increased efficiency</b>: AI automates the data crunching, so decisions take less time and money",
        "<b>2. Increased effectiveness</b>: Decisions rest on a complete analysis → better strategy, stay competitive",
        "<b>3. Achieving business goals</b>: Better customer satisfaction, operations, revenue; see challenges coming"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Efficiency = faster and cheaper. Effectiveness = the right decision.",
        "Watch out: <b>efficiency</b> shows up as an impact AND a benefit. <b>Effectiveness</b> is only an impact. <b>Accuracy</b> is only a benefit."
       ],
       "ex": "Efficiency = order in with one click. Effectiveness = picking the right setup."
      },
      {
       "h": "Big data and the 4 Vs",
       "list": [
        "<b>V. Volume</b>: How MUCH data <i>For example: 5.9M Google searches a minute</i>",
        "<b>V. Velocity</b>: How FAST it arrives <i>For example: Ticks at the NY open</i>",
        "<b>V. Variety</b>: How many KINDS: structured + unstructured <i>For example: Numbers, tweets, video</i>",
        "<b>V. Veracity</b>: How TRUE: quality and trust <i>For example: Is that headline real?</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Big data</b> = data too big or complex for normal tools like spreadsheets. It comes from cameras, social media, online transactions.",
        "<b>Structured</b> = neat rows and numbers. <b>Unstructured</b> = text, emails, video.",
        "The partnership: big data is the <b>fuel</b> (raw material), AI is the <b>engine</b> that finds the hidden patterns.",
        "<b>Validity</b> is NOT one of the 4 Vs. It’s a fake that sounds like veracity."
       ],
       "ex": "Every tick on US30, US100, and gold is your big data. Veracity is whether your feed is clean."
      },
      {
       "h": "Benefits vs. risks, and the balanced approach",
       "list": [
        "<b>Benefits</b> (Faster, Sharper, Ahead): Increased efficiency; Enhanced accuracy; Predictive insights",
        "<b>Risks</b> (Privacy, Garbage, Gut): Data privacy concerns; Dependence on data quality (garbage in, garbage out); Loss of human intuition"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Reduce the risks with a <b>balanced approach</b>: respect privacy, keep data quality high, keep human intuition in the decision.",
        "<b>Garbage in, garbage out</b> = AI is only as good as the data it learns from.",
        "There should be <b>human oversight</b> of AI decisions."
       ],
       "ex": "The algo flags the setup. You still decide whether to pull the trigger."
      },
      {
       "h": "The e-book’s real-world examples",
       "list": [
        "<b>Ops. Car insurance underwriting</b>: Finds patterns in claims data → faster pricing, custom policies",
        "<b>Ops. Auto crash claims</b>: Reads damage photos and forms → faster claims and repair estimates",
        "<b>Complex. PepsiCo</b>: Analyzed menus, recipes, social media → new flavors",
        "<b>Strategy. Nsure.com</b>: Automated processes → lower cost, happier customers"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Know these for the quiz. They’re <b>banned</b> for writing assignments, so use your own (like UPS ORION or JPMorgan COiN)."
       ]
      }
     ],
     "worked": {
      "setup": "A shop owner has 12 months of receipts, 800 customer emails and a folder of photos. Is that big data and which V is it?",
      "steps": [
       {
        "do": "Many kinds of data: numbers, text, photos.",
        "why": "That is Variety (structured plus unstructured)."
       },
       {
        "do": "Are the receipts accurate?",
        "why": "Veracity: trust in the data. \"Garbage in, garbage out\" if not."
       }
      ],
      "result": "Volume = how much, Velocity = how fast, Variety = how many kinds, Veracity = how true. \"Validity\" is not one of the 4 Vs."
     },
     "turn": {
      "q": "Which V stands for how trustworthy and accurate the data is? Type the word.",
      "a": [
       "veracity"
      ],
      "hint": "It sounds like \"truth\". V-e-r-...",
      "sol": "Veracity. Volume, Velocity and Variety describe size, speed and kinds. Veracity is about truth."
     },
     "field": {
      "client": "Any data-driven client",
      "ask": "Before any model, ask \"how do you decide today and how good is the data?\". Keep a human sign-off. Big data is the fuel, AI is the engine, people steer."
     },
     "explain": "Explain \"garbage in, garbage out\" to a business owner using one example from their data.",
     "quiz": [
      {
       "q": "True or false: Once a company uses AI to make decisions, human gut feel stops mattering.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "The new way <b>combines</b> AI, big data, and human intuition."
      },
      {
       "q": "True or false: If a data set is huge, it doesn’t matter how fast it arrives, what kinds of data it holds, or whether it’s accurate.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Big data is described by all 4 Vs, not just volume. A huge pile of bad data is still bad data."
      },
      {
       "q": "True or false: A team that lets AI make every call can end up ignoring the experience and instincts of its own people.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "That’s the “loss of human intuition” risk."
      },
      {
       "q": "Which item is a benefit of using AI to make decisions, not a risk?",
       "o": [
        "Privacy problems with customer data",
        "More accurate insights",
        "Depending on whether the data is clean",
        "Losing human intuition"
       ],
       "a": 1,
       "why": "Benefits: efficiency, accuracy, predictive insights. The other three are the risks."
      },
      {
       "q": "A manager asks what the book says the “new way” of deciding combines. What’s the answer?",
       "o": [
        "Human intuition working with AI and big data",
        "Big data alone",
        "Whatever the AI says",
        "Gut feel alone"
       ],
       "a": 0,
       "why": "All three together. Any single piece alone is the trap."
      }
     ],
     "cards": [
      [
       "Decision making",
       "Choosing between different courses of action."
      ],
      [
       "Big data",
       "Data too big or complex for normal tools like spreadsheets and databases."
      ],
      [
       "Volume",
       "How much data is created."
      ],
      [
       "Velocity",
       "How fast new data arrives."
      ],
      [
       "Variety",
       "The different types of data, structured and unstructured."
      ],
      [
       "Veracity",
       "How trustworthy and accurate the data is."
      ],
      [
       "Structured data",
       "Neat rows and numbers."
      ],
      [
       "Unstructured data",
       "Messy text, emails, images, video."
      ],
      [
       "Garbage in, garbage out",
       "Bad data in → bad AI decisions out."
      ],
      [
       "Balanced approach",
       "Respect privacy, keep data quality high, keep human intuition involved."
      ]
     ],
     "best": {
      "t": "User needs and defining success",
      "u": "https://pair.withgoogle.com/chapter/user-needs/",
      "by": "Google PAIR",
      "tag": "Free",
      "s": "Google's People + AI guidebook on deciding what AI should do and what people should keep. Read the part about automation versus augmentation.",
      "yt": {
       "id": "HRfR4dJoKDc",
       "t": "Big Data Explained",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.2-3"
    }
   ]
  },
  {
   "id": "resp",
   "title": "Responsible AI and the NIST framework",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "Chapter 4 plus the NIST AI Risk Management Framework. Business ethics, bias, deepfakes, IP, hidden costs, governments, and Govern-Map-Measure-Manage.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Chapter 4 plus the NIST AI Risk Management Framework. Business ethics, bias, deepfakes, IP, hidden costs, governments, and Govern-Map-Measure-Manage."
     ]
    }
   ],
   "terms": [
    [
     "Ethics",
     "The study of right and wrong that guides our decisions and actions."
    ],
    [
     "Business ethics",
     "Principles that guide a company toward decisions that are good for business and right for society and the environment."
    ],
    [
     "Stakeholders",
     "Customers, investors, the community, or any group a business’s decisions can help or hurt."
    ],
    [
     "Triple bottom line",
     "People, planet, and profit; together they measure a business’s success, impact, and responsibility."
    ],
    [
     "The responsible use of AI",
     "Designing, developing, and using AI with good intentions to benefit people and the planet while avoiding harm."
    ],
    [
     "Bias",
     "A tendency or prejudice toward or against something or someone, often unfair."
    ],
    [
     "Unconscious bias",
     "Bias that happens in people without them knowing it."
    ],
    [
     "Heuristics",
     "Mental shortcuts the brain uses to decide fast. (lecture)"
    ],
    [
     "Halo effect",
     "Assuming attractive or healthy-looking people are also competent. (lecture)"
    ],
    [
     "Data set",
     "A collection of data."
    ],
    [
     "Learning algorithm",
     "How a machine processes data to learn patterns and make predictions."
    ],
    [
     "Opacity",
     "Hidden, black-box AI. The opposite of transparency. (lecture / quiz)"
    ]
   ],
   "fde": "Every client asks \"is it safe and legal?\". These four lessons are your first answer.",
   "res": [
    {
     "t": "AI Risk Management Framework (overview page)",
     "u": "https://www.nist.gov/itl/ai-risk-management-framework",
     "s": "AI Risk Management Framework (overview page)",
     "tag": "Free"
    },
    {
     "t": "Fairness: Types of bias",
     "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
     "s": "Fairness: Types of bias",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A lender hides fees from customers to boost profit. If it gets caught, which outcome does the chapter warn about?",
     "o": [
      "A bigger market share",
      "Lawsuits, lost trust, and possibly bankruptcy",
      "Happier employees",
      "Faster growth"
     ],
     "a": 1,
     "why": "Unethical decisions → breaking the law, broken trust, a ruined reputation, even bankruptcy. Consequences of something bad → the bad outcome."
    },
    {
     "q": "True or false: Cutting ethical corners can cost a company in court and in its reputation.",
     "o": [
      "True",
      "False"
     ],
     "a": 0,
     "why": "Breaking the law and a damaged reputation are both on the book’s list of consequences."
    },
    {
     "q": "True or false: AI starts out fair by default, because computers don’t have opinions.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "AI learns from data that people chose and that reflects human bias."
    },
    {
     "q": "True or false: The hidden biases of the people who build an AI can end up inside the AI.",
     "o": [
      "True",
      "False"
     ],
     "a": 0,
     "why": "Fig. 4.3: unconscious bias enters through the dataset and the algorithm design."
    },
    {
     "q": "A week before a city election, a fake but realistic video of a candidate spreads online. According to the book, what can deepfakes like this damage?",
     "o": [
      "Elections and people’s reputations",
      "Internet speeds",
      "Only movie studios",
      "The accuracy of spreadsheets"
     ],
     "a": 0,
     "why": "The book: deepfakes can influence elections and damage reputations. “Only” is a trap."
    },
    {
     "q": "An AI app sells images that closely copy a photographer’s portfolio without asking or paying. What could the company face?",
     "o": [
      "More creativity",
      "Faster model training",
      "Better cybersecurity",
      "Legal fights and fines"
     ],
     "a": 3,
     "why": "IP infringement → legal disputes, financial penalties, and lost trust."
    },
    {
     "q": "What are the four functions of the NIST AI Risk Management Framework?",
     "o": [
      "Govern, Map, Measure, Manage",
      "Plan, Do, Check, Act",
      "Identify, Protect, Detect, Respond",
      "Design, Build, Test, Launch"
     ],
     "a": 0,
     "why": "These four are the framework's core functions."
    },
    {
     "q": "Which function asks \"what is this AI for and who could it affect\"?",
     "o": [
      "Govern",
      "Map",
      "Measure",
      "Manage"
     ],
     "a": 1,
     "why": "Map is about context and impact."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "3-1",
     "t": "Business ethics and the triple bottom line",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "img": "media/lesson-business-3-1.jpg",
     "imgAlt": "A three-armed brass balance sculpture with a small globe, a small figure and a coin on its pans, on a dark walnut desk by a moonlit window",
     "why": "A client asks you to add face recognition to their shop camera. Before you build, you ask who it affects: customers, staff, the neighborhood. That habit is <b>business ethics</b>, and the class measures success three ways, <b>people, planet, profit</b>, the triple bottom line. Clients who ignore two of the three get hurt later.",
     "learn": [
      {
       "h": "The triple bottom line: people, planet, profit",
       "list": [
        "<b>1. People</b>: How the business affects employees, the community, and society <i>For example: Employee well-being, respect, fairness</i>",
        "<b>2. Planet</b>: Caring for and protecting the environment <i>For example: Save energy and water, cut waste</i>",
        "<b>3. Profit</b>: Financial success without sacrificing people or the planet <i>For example: Making money the clean way</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The <b>triple bottom line</b> redefines success: a business is judged on its profit <b>and</b> its impact on society and the environment (Fig. 4.1).",
        "<b>People:</b> support the well-being of employees and customers, support community growth, build a culture of respect and fairness.",
        "<b>Planet:</b> protect habitats, conserve energy and water, reduce waste and the effects of climate change, and preserve the planet for future generations.",
        "<b>Profit:</b> financial success <b>without sacrificing</b> people or the planet.",
        "The book calls it a shift toward a more thoughtful, ethical way of doing business."
       ],
       "ex": "A trader who doubles the account by blowing past every risk rule hit the profit line and failed the other two. The 2-loss stop is your “people” line: it protects you."
      },
      {
       "h": "Ethics vs. business ethics",
       "list": [
        "<b>Ethics</b> (Everyone): The study of right and wrong; Guides our decisions and actions",
        "<b>Business ethics</b> (Inside a company): Moral guidelines that direct how people in a business behave; Decisions that are profitable, ethical, law-abiding, and regulatory; Good for business AND right for society and the environment"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book calls business ethics a <b>compass</b> that guides companies toward the triple bottom line.",
        "Ethical businesses build <b>trust</b> with employees, customers, and the community, which can lead to a better reputation, customer loyalty, and success.",
        "<b>Consequences of unethical decisions:</b> bankruptcy, broken community trust, hurting people, breaking the law, destroying the planet, a ruined reputation.",
        "Quiz move: a “consequences” question about something unethical → pick the <b>bad outcome</b>."
       ],
       "ex": "<i>The Big Short</i>: the banks chased profit, broke the public’s trust, hurt millions of homeowners, and some went bankrupt. Every consequence on the list."
      }
     ],
     "worked": {
      "setup": "A business cuts costs by using an AI tool that uses a lot of electricity and replaces a helpline team. Score it on the three bottom lines.",
      "steps": [
       {
        "do": "Profit: costs drop. Good.",
        "why": "The traditional score."
       },
       {
        "do": "People: the helpline team loses jobs; customers may get worse help.",
        "why": "A cost on the people line."
       },
       {
        "do": "Planet: heavy energy use.",
        "why": "A cost on the planet line."
       }
      ],
      "result": "It looks great on one line and costly on two. Responsible AI weighs all three."
     },
     "turn": {
      "q": "Type the three words of the triple bottom line, separated by spaces.",
      "a": [
       "people planet profit",
       "people profit planet",
       "planet people profit",
       "profit people planet",
       "planet profit people",
       "profit planet people"
      ],
      "hint": "Two of them start with P and the third is the earth.",
      "sol": "People, planet, profit. Together they measure success, impact and responsibility."
     },
     "field": {
      "client": "Kickoff meeting",
      "ask": "Ask \"Who could this hurt or help?\" and write the stakeholders down. Add one line for people, planet and profit to your scope."
     },
     "explain": "Name a stakeholder group for an AI project and one way the project could help or harm them.",
     "quiz": [
      {
       "q": "A lender hides fees from customers to boost profit. If it gets caught, which outcome does the chapter warn about?",
       "o": [
        "A bigger market share",
        "Lawsuits, lost trust, and possibly bankruptcy",
        "Happier employees",
        "Faster growth"
       ],
       "a": 1,
       "why": "Unethical decisions → breaking the law, broken trust, a ruined reputation, even bankruptcy. Consequences of something bad → the bad outcome."
      },
      {
       "q": "True or false: Cutting ethical corners can cost a company in court and in its reputation.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Breaking the law and a damaged reputation are both on the book’s list of consequences."
      },
      {
       "q": "A company’s leaders use a set of moral guidelines to decide whether to build a factory next to a river. What are those guidelines, and what are they for?",
       "o": [
        "The marketing mix: to raise sales",
        "The supply chain: to move products",
        "Business ethics: to steer choices that work for the business and are right for people and the planet",
        "Opacity: to keep the plan secret"
       ],
       "a": 2,
       "why": "Business ethics is the compass toward decisions good for business AND right for society and the environment."
      },
      {
       "q": "True or false: Business ethics is about more than money; it also weighs the effects on people and the planet.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "People, planet, AND profit."
      },
      {
       "q": "A company reports its earnings, its carbon emissions, and how it treats workers side by side. Which idea is it following?",
       "o": [
        "The triple bottom line: people, planet, profit",
        "Efficiency and effectiveness",
        "Porter’s four strategies",
        "The 4 Vs"
       ],
       "a": 0,
       "why": "Judged on profit AND impact on people and the environment = triple bottom line."
      }
     ],
     "cards": [
      [
       "Ethics",
       "The study of right and wrong that guides our decisions and actions."
      ],
      [
       "Business ethics",
       "Principles that guide a company toward decisions that are good for business and right for society and the environment."
      ],
      [
       "Stakeholders",
       "Customers, investors, the community, or any group a business’s decisions can help or hurt."
      ],
      [
       "Triple bottom line",
       "People, planet, and profit; together they measure a business’s success, impact, and responsibility."
      ],
      [
       "The responsible use of AI",
       "Designing, developing, and using AI with good intentions to benefit people and the planet while avoiding harm."
      ]
     ],
     "best": {
      "t": "AI Risk Management Framework (overview page)",
      "u": "https://www.nist.gov/itl/ai-risk-management-framework",
      "by": "U.S. National Institute of Standards and Technology",
      "tag": "Free",
      "s": "NIST's overview page is the official starting point for \"trustworthy AI\" in the U.S. Skim the overview, then come back."
     },
     "refresh": "biz.3-1"
    },
    {
     "id": "3-2",
     "t": "Bias: how AI picks it up and how to prevent it",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-3-2.jpg",
     "imgAlt": "A cracked brass magnifying glass over a page of tiny identical wooden figures with one slightly different, on a dark desk, moody lamp light",
     "why": "A client wants an AI tool to screen job applicants. You ask \"what past data will it learn from?\" and the answer is \"who we hired in the last ten years\". The AI will copy the old pattern, including any bias in it. <b>Bias</b> is a tendency toward or against someone, often unfair, and AI picks it up from its data. The fix is not to avoid AI. It is to check, test and explain it.",
     "learn": [
      {
       "h": "Bias and unconscious bias",
       "list": [
        "<b>1. Stereotypes</b>: Oversimplified beliefs about a whole group",
        "<b>2. Sexism</b>: Unfair treatment based on gender",
        "<b>3. Prejudice</b>: Judging before you actually know",
        "<b>4. Racism</b>: Unfair treatment based on race",
        "<b>5. Discrimination</b>: Treating people unfairly because of a group they belong to",
        "<b>6. Tribalism</b>: Favoring your own group over others"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book asks what can influence <b>unethical business decisions</b>, and answers: <b>unconscious bias</b> (Fig. 4.2 shows the 6 forms above).",
        "<b>Bias</b> = a tendency, inclination, or prejudice toward or against something or someone, often in an unfair way. It’s usually built on stereotypes, not real knowledge, and leads to rash decisions or discrimination.",
        "<b>Unconscious bias</b> = the same thing, but it happens <b>without us knowing</b>.",
        "Book example: a hiring manager, without realizing it, prefers candidates with the same background or interests and overlooks qualified people.",
        "From lecture: <b>heuristics</b> (mental shortcuts) and the <b>halo effect</b> (assuming attractive people are also competent). Bias hits hardest when you’re rushed or stressed."
       ],
       "ex": "Only taking longs because you’re a “bull” is unconscious bias. You stop seeing the short setups right in front of you."
      },
      {
       "h": "How AI picks up bias (Fig. 4.3)",
       "list": [
        "<b>Dataset</b>: Data scientists unknowingly pick more action movies, so other genres are under-represented [Bias enters here]",
        "<b>Learning algorithm</b>: Designed to favor action over documentaries, so it reinforces the bias [Bias grows]",
        "<b>Prediction</b>: A rom-com fan keeps getting action picks that don’t fit [Bias hits the user]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "AI develops bias when the <b>datasets it learns from reflect human biases</b>.",
        "Human bias shows up in AI through <b>missing or corrupted data</b>, <b>data selection or confirmation</b>, and <b>how the algorithm is designed</b>.",
        "Bias can appear at <b>any stage</b>: design, development, or deployment.",
        "The book’s example is a streaming service’s movie recommender. The prediction step “continues the cycle of bias.”",
        "So businesses should <b>continuously monitor and update</b> AI so it serves all people equally. AI can <b>reflect and amplify</b> human bias.",
        "From lecture: Microsoft’s 2016 Twitter chatbot turned offensive within a day after learning from users."
       ],
       "ex": "Backtest only on bull-market data and your algo learns “always buy the dip.” Then the first real downtrend wipes it out. Bad dataset, bad algorithm, bad predictions."
      },
      {
       "h": "The 5 negative effects of biased AI",
       "list": [
        "<b>1. Unfair treatment</b>: Discrimination against groups by gender, race, ethnicity",
        "<b>2. Unfair resource distribution</b>: Some groups get more than their fair share",
        "<b>3. Reinforcing stereotypes</b>: Biased data spreads social prejudice",
        "<b>4. Loss of trust and reputation</b>: Can lead to financial losses and bankruptcy",
        "<b>5. Legal risks</b>: Lawsuits and fines"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Biased AI leads to unfair outcomes, misrepresentation, and continuing inequality, which hurt people and society.",
        "The book’s real-world examples: <b>racial bias in facial recognition</b> (offensive or inaccurate results for different skin tones) and <b>biased hiring AI</b> (its reference is a video on Amazon’s recruiting AI).",
        "Both examples point to the same fix: <b>human oversight</b> and <b>ethical AI guidelines</b>.",
        "Quiz trap: “enhanced accuracy” is NOT a negative effect. It’s a Ch 3 benefit used as a distractor."
       ],
       "ex": "A biased model is like a broker that fills some clients first every time. Those clients get worse prices, the word gets out, and the regulators show up."
      },
      {
       "h": "4 ways to prevent biased AI",
       "list": [
        "<b>D. Diverse data sets</b>: Training data represents all groups",
        "<b>M. Continuous monitoring</b>: Regularly check for biased outcomes and adjust the algorithm",
        "<b>E. Ethical AI development</b>: Build ethics into the design; use diverse teams to check for bias",
        "<b>S. Stakeholder engagement</b>: Talk with everyone affected, including communities, about their concerns"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book says businesses should be <b>proactive</b>: spot the risk early, build trust, and make outcomes fair.",
        "<b>Stakeholders</b> = customers, investors, the community, or any group the business’s decisions can help or hurt.",
        "Hook: <b>D-M-E-S</b>, “Don’t Make Everyone Suffer.”"
       ],
       "ex": "Diverse data = backtest across bull, bear, and chop. Monitoring = your weekly journal review. Diverse team = a second trader who checks your plan. Stakeholders = the people whose money it is."
      },
      {
       "h": "Anthropomorphism: treating AI like a person",
       "list": [
        "<b>Anthropomorphism</b> = giving non-human things (like chatbots and virtual assistants) human traits: emotions, intentions, intelligence.",
        "Friendly, conversational AI makes users assume it understands feelings or makes judgments. It doesn’t. AI has <b>no emotions or ethical reasoning</b>. It processes data, finds patterns, and generates responses.",
        "Risk 1: people <b>trust it too much</b> where human judgment is still needed (a customer thinks a chatbot is making a fair choice when it’s just following its programming).",
        "Risk 2: it <b>undermines transparency and accountability</b>. If people think the AI “decided,” it’s unclear who’s responsible when something goes wrong.",
        "The responsible move: clearly say when someone is talking to AI, set realistic expectations, and keep humans in important decisions.",
        "From lecture: <b>AI agents</b> (like Meta Muse) take actions for you. The more human they act, the bigger this risk gets."
       ],
       "ex": "A trading bot with a friendly name still has zero conviction and zero conscience. If it blows up the account, “the bot did it” isn’t an answer. You’re accountable."
      }
     ],
     "worked": {
      "setup": "A face-recognition product is tested and works much better on one group than another. Find the cause and the fix.",
      "steps": [
       {
        "do": "Look at the training data.",
        "why": "If one group was rare in the data, the AI saw too few examples (Fig. 4.3 in the class text: bias enters through the data)."
       },
       {
        "do": "Test the results per group, not only overall.",
        "why": "An average can hide a group the system fails."
       },
       {
        "do": "Fix the data, retest, and document the limits.",
        "why": "Prevention is a repeated cycle, not a one-time fix."
       }
      ],
      "result": "Bias in, bias out. Test each group, fix the data, and keep checking."
     },
     "turn": {
      "q": "AI that hides how it reaches a decision is called what: opacity or transparency? Type one word.",
      "a": [
       "opacity",
       "opaque"
      ],
      "hint": "The word for hiding is the opposite of transparent.",
      "sol": "Opacity: the decision cannot be seen or explained. Responsible AI wants transparency instead."
     },
     "field": {
      "client": "Any client using AI on people (hiring, lending, support)",
      "ask": "Ask what data the AI learns from and test it on each group before launch. Write down who checked it and when."
     },
     "explain": "Describe one way a hiring AI could pick up bias, and one way to catch it.",
     "quiz": [
      {
       "q": "True or false: AI starts out fair by default, because computers don’t have opinions.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "AI learns from data that people chose and that reflects human bias."
      },
      {
       "q": "True or false: The hidden biases of the people who build an AI can end up inside the AI.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Fig. 4.3: unconscious bias enters through the dataset and the algorithm design."
      },
      {
       "q": "A hiring AI was trained on ten years of a company’s past hires, and most of them were men. Why might it now favor men?",
       "o": [
        "Only the algorithm can ever be at fault",
        "AI is naturally sexist",
        "It had too little computing power",
        "It learned from biased data"
       ],
       "a": 3,
       "why": "Bias happens when the datasets AI learns from reflect human bias."
      },
      {
       "q": "True or false: Training on data that represents all groups and checking results regularly are two ways to keep AI from being biased.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Diverse data sets and continuous monitoring: the D and M in D-M-E-S."
      },
      {
       "q": "Which one is NOT a harm caused by biased AI?",
       "o": [
        "Treating some groups unfairly",
        "Spreading stereotypes",
        "Sharper, more accurate predictions",
        "Giving some groups less than their fair share"
       ],
       "a": 2,
       "why": "NOT question: the only positive choice. Accuracy is a Ch 3 benefit used as a distractor."
      }
     ],
     "cards": [
      [
       "Bias",
       "A tendency or prejudice toward or against something or someone, often unfair."
      ],
      [
       "Unconscious bias",
       "Bias that happens in people without them knowing it."
      ],
      [
       "Heuristics",
       "Mental shortcuts the brain uses to decide fast. (lecture)"
      ],
      [
       "Halo effect",
       "Assuming attractive or healthy-looking people are also competent. (lecture)"
      ],
      [
       "Data set",
       "A collection of data."
      ],
      [
       "Learning algorithm",
       "How a machine processes data to learn patterns and make predictions."
      ],
      [
       "Opacity",
       "Hidden, black-box AI. The opposite of transparency. (lecture / quiz)"
      ],
      [
       "Anthropomorphism",
       "Treating non-human things, like AI, as if they had human traits, emotions, or understanding."
      ]
     ],
     "best": {
      "t": "Fairness: Types of bias",
      "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
      "by": "Google for Developers",
      "tag": "Free",
      "s": "Google's free course lists the real types of bias in data (reporting, selection, group attribution and more). The Fairness: Types of bias page is the one.",
      "yt": {
       "id": "ZsjDvyuxxgg",
       "t": "Unraveling AI Bias: Principles & Practices",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.3-2"
    },
    {
     "id": "3-3",
     "t": "Responsible use: deepfakes, IP, hidden costs and governments",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-3-3.jpg",
     "imgAlt": "A brass padlock, an old rubber stamp and a small stack of legal papers on a leather desk beside a tiny model data center of brass, night library",
     "why": "A client wants an AI voice that sounds like their founder for ads. Before you say yes you have to know about <b>deepfakes</b>, <b>copyright</b>, <b>consent</b> and who the law holds responsible. The class also teaches the hidden costs: data centers use energy and water, and <b>ghost workers</b> label the data. Responsible use means seeing all of it.",
     "learn": [
      {
       "h": "Unethical design and use: deepfakes and IP",
       "list": [
        "<b>©. Copyright</b>: Original works: books, music, art, software <i>For example: Your beat “Fast Money”</i>",
        "<b>Pat. Patents</b>: Inventions and improvements to inventions <i>For example: A new engine design</i>",
        "<b>TM. Trademarks</b>: Symbols, names, slogans that identify a brand <i>For example: A company logo</i>",
        "<b>TS. Trade secrets</b>: Confidential info that gives a competitive edge <i>For example: A secret recipe</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Deepfakes</b> = realistic AI-manipulated video, photos, or audio that seem real but aren’t.",
        "Harmful uses: spreading misinformation, impersonating public figures, making fake media without permission. Effects: less trust in digital content, damaged reputations, <b>influenced political elections</b>. Fixes: ethical guidelines and deepfake detection tools.",
        "<b>Intellectual property rights</b> protect a creator’s work so they control it and can profit from it. The 4 types are above.",
        "<b>IP infringement</b> = AI uses or generates content that closely imitates, copies, or modifies someone’s work <b>without permission, credit, or payment</b>. Results: legal disputes, financial penalties, loss of trust.",
        "The book’s video examples: the viral Taylor Swift deepfake photos and an AI-generated song imitating Drake and The Weeknd."
       ],
       "ex": "If someone trained an AI on your Logic Pro beats and sold the knockoffs, that’s IP infringement. You made it, you get the credit and the money."
      },
      {
       "h": "The hidden costs: data centers and ghost workers",
       "list": [
        "<b>Data centers</b> (The planet line): Huge amounts of electricity, running 24/7; Lots of water to cool the equipment; Land and construction disrupt the environment; Old servers become electronic waste; Often built in rural or lower-income areas, straining local power and water",
        "<b>Ghost workers</b> (The people line): Label data, moderate content, train algorithms, review AI results; Hidden from users; Third-party platforms and short-term contracts; Low pay, little job security or benefits; Content moderators see upsetting material with little mental health support"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Data centers</b> = buildings full of computers and servers that store information and keep AI running.",
        "Data centers can bring jobs and investment, but they raise fairness concerns when they strain communities with limited resources.",
        "<b>Ghost workers</b> = the people behind the scenes who make AI work, but whose work is usually hidden.",
        "Calling AI “fully autonomous” hides that human effort and lowers accountability for those workers’ well-being.",
        "The book’s fixes for ghost workers: <b>fair pay, transparency, mental health support, clear labor standards</b>.",
        "Note from the book: the ghost-worker video uses “human in the loop,” but it means hidden labor, not the Ch 1 meaning."
       ],
       "ex": "Every “automated” prop firm still has people checking payouts and fixing the servers at 3 AM. The AI on the screen is the tip; the humans and the power bill are the iceberg."
      },
      {
       "h": "The responsible use of AI: 6 practices (Fig. 4.4)",
       "list": [
        "<b>F. Fairness & inclusivity</b>: No discrimination; accessible to everyone; considers diverse needs",
        "<b>T. Transparency</b>: Explain how AI is used and what it decides, with documented capabilities and limits",
        "<b>A. Accountability</b>: A formal review process that holds developers and users responsible for biased outcomes",
        "<b>P. Privacy & security</b>: Protect the personal data used to build and run AI",
        "<b>D. Data integrity</b>: Data gathered legally and checked for accuracy, completeness, relevance, quality",
        "<b>R. Reliability</b>: Works as intended, stays inside its limits, hits the expected accuracy"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>The responsible use of AI</b> = designing, developing, and using AI with good intentions to benefit people and the planet while avoiding harm.",
        "Why it matters: it keeps trust in AI, serves the common good, respects human rights, avoids the fallout of biased or unethical AI, and lines the business up with the <b>triple bottom line</b>.",
        "Hook: <b>“Fair Trades Always Protect Data Reliably”</b> = Fairness, Transparency, Accountability, Privacy, Data integrity, Reliability.",
        "Opposites the quiz uses as traps: <b>opacity</b> (hiding how AI works), ignoring privacy, bias reinforcement."
       ],
       "ex": "A clean trading desk: fair fills for every client, a published strategy, a risk committee, locked-down accounts, clean data feeds, and a system that never trades outside its limits."
      },
      {
       "h": "Who makes sure AI is used responsibly? Governments",
       "list": [
        "<b>CN. China</b>: Issued the “New Generation Artificial Intelligence Ethics Specifications”: ethical guidelines for AI activities",
        "<b>EU. European Union</b>: Passed the AI Act, a comprehensive regulatory framework for safe, ethical AI",
        "<b>US. United States</b>: A 2025 executive order, “Removing Barriers to American Leadership in AI,” favors innovation by reducing regulation; several states have passed or proposed their own AI laws"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book says governments should create <b>laws, regulations, and guidelines</b> that protect the public from AI harm.",
        "Government oversight matters because it <b>protects public interests</b>, <b>prevents harm</b> (misinformation, IP infringement, discrimination), <b>promotes fairness and transparency</b>, and <b>fosters innovation responsibly</b>.",
        "Current rules are “just the beginning.” AI moves fast, so governments have to keep updating, and that’s hard to keep up with.",
        "The ideal: <b>businesses and governments work together</b>."
       ],
       "ex": "The EU is a strict risk manager. The U.S. federal approach is “let it run.” Same tension as a fund choosing between tight stops and letting winners breathe."
      }
     ],
     "worked": {
      "setup": "An AI image tool is asked to copy a living artist's style for a client ad. List the risks.",
      "steps": [
       {
        "do": "Who owns the style and the training images?",
        "why": "Intellectual property rights: copyright, trademarks, patents, trade secrets."
       },
       {
        "do": "Could someone be fooled?",
        "why": "Deepfakes and unmarked synthetic media."
       },
       {
        "do": "Who answers if there is a complaint?",
        "why": "The business using the tool, not the tool."
       }
      ],
      "result": "Before building, check IP, consent and accountability. If unsure, ask a lawyer and say you are not one."
     },
     "turn": {
      "q": "The class's memory phrase for responsible AI has six words: Fairness, Transparency, Accountability, Privacy, Data integrity, ____. Type the last word.",
      "a": [
       "reliability"
      ],
      "hint": "It means the AI works the same dependable way every time.",
      "sol": "Reliability. \"Fair Trades Always Protect Data Reliably\" is the class hook: Fairness, Transparency, Accountability, Privacy, Data integrity, Reliability."
     },
     "field": {
      "client": "Any client using photo, voice or video of a person",
      "ask": "Get written consent, say what the data is used for, and mark anything synthetic. This is the base of your responsible-AI client checklist."
     },
     "explain": "Name two hidden costs of AI the class mentions and why a business should count them.",
     "quiz": [
      {
       "q": "A week before a city election, a fake but realistic video of a candidate spreads online. According to the book, what can deepfakes like this damage?",
       "o": [
        "Elections and people’s reputations",
        "Internet speeds",
        "Only movie studios",
        "The accuracy of spreadsheets"
       ],
       "a": 0,
       "why": "The book: deepfakes can influence elections and damage reputations. “Only” is a trap."
      },
      {
       "q": "An AI app sells images that closely copy a photographer’s portfolio without asking or paying. What could the company face?",
       "o": [
        "More creativity",
        "Faster model training",
        "Better cybersecurity",
        "Legal fights and fines"
       ],
       "a": 3,
       "why": "IP infringement → legal disputes, financial penalties, and lost trust."
      },
      {
       "q": "A state passes a law requiring companies to test their AI for discrimination. Which goal from the book does that serve?",
       "o": [
        "Limiting business growth",
        "Protecting the public and preventing harm",
        "Raising company profits",
        "Stopping all AI research"
       ],
       "a": 1,
       "why": "Government oversight protects public interests and prevents harm like discrimination."
      },
      {
       "q": "Which set of words best describes what responsible AI focuses on?",
       "o": [
        "Fairness, transparency, and inclusivity",
        "Profit, profit, and more profit",
        "Speed, secrecy, and scale",
        "Replacing people"
       ],
       "a": 0,
       "why": "Straight off Fig. 4.4: fairness and inclusivity, transparency, and the other practices."
      },
      {
       "q": "True or false: Governments have an important part to play in making sure AI is used responsibly.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "The book says governments should create laws, regulations, and guidelines."
      }
     ],
     "cards": [
      [
       "Deep fakes",
       "Realistic videos, photos, or audio manipulated by AI to seem real when they’re not."
      ],
      [
       "Intellectual property rights",
       "Protect what people create, so creators control it and can make money from it."
      ],
      [
       "Copyright",
       "Protects original works like books, music, art, and software."
      ],
      [
       "Patents",
       "Protect inventions and improvements to existing inventions."
      ],
      [
       "Trademarks",
       "Protect symbols, names, and slogans that identify goods or services."
      ],
      [
       "Trade secrets",
       "Protect confidential business information that gives a competitive edge."
      ],
      [
       "Data centers",
       "Buildings full of computers and servers that store information and keep AI and online services running."
      ],
      [
       "Ghost workers",
       "People behind the scenes who label data, moderate content, and review AI output, usually hidden from users."
      ]
     ],
     "best": {
      "t": "The AI Index (yearly report on AI and business)",
      "u": "https://hai.stanford.edu/ai-index",
      "by": "Stanford Institute for Human-Centered AI",
      "tag": "Free",
      "s": "The Stanford AI Index tracks yearly data on AI incidents, regulation and energy use. Use its Responsible AI section as your updated source.",
      "yt": {
       "id": "cVvJgdm19Ak",
       "t": "Unmask The DeepFake: Defending Against Generative AI Attacks",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.3-3"
    },
    {
     "id": "3-4",
     "t": "NIST AI Risk Management Framework: Govern, Map, Measure, Manage",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-3-4.jpg",
     "imgAlt": "An open ring binder with four brass tabs on a leather desk next to a brass compass and a magnifying glass, moonlit library",
     "why": "A mid-size client says, \"Our lawyer asked how we manage AI risk. What do we tell her?\" You hand over the one-page answer the U.S. government standards body gives: the <b>NIST AI Risk Management Framework</b> has four functions: <b>Govern, Map, Measure, Manage</b>. It is not a law. It is a shared language for talking about AI risk with lawyers, auditors and clients.",
     "learn": [
      {
       "h": "What it is",
       "p": [
        "The <b>NIST AI RMF</b> is voluntary guidance from the U.S. National Institute of Standards and Technology to help organizations design, build, use and evaluate AI in a trustworthy way."
       ]
      },
      {
       "h": "Four functions",
       "list": [
        "<b>Govern</b>: set the policies, roles and culture for managing AI risk. Everything else depends on it.",
        "<b>Map</b>: understand the context. What is this AI for, who is affected, what could go wrong?",
        "<b>Measure</b>: test and track the risks you found, with real numbers and methods.",
        "<b>Manage</b>: act on the results: prioritize, fix, monitor and respond."
       ],
       "ex": "Memory line: Govern the rules, Map the risks, Measure them, Manage them."
      },
      {
       "h": "How an FDE uses it",
       "p": [
        "Use the four words as headings in a one-page risk note for a client: who owns AI decisions (Govern), what the tool is for and who it touches (Map), how you tested it (Measure), what you will do if it fails (Manage)."
       ]
      }
     ],
     "worked": {
      "setup": "A client wants an AI that drafts replies to customer complaints. Write the four headings.",
      "steps": [
       {
        "do": "Govern: who approves the tool, who can turn it off.",
        "why": "Named owners and a stop button."
       },
       {
        "do": "Map: complaints are emotional; mistakes affect real customers.",
        "why": "Context and impact."
       },
       {
        "do": "Measure: test 50 past complaints and score the replies.",
        "why": "A number, not a feeling."
       },
       {
        "do": "Manage: a person reviews each reply until the score is steady; log every failure.",
        "why": "Action and monitoring."
       }
      ],
      "result": "Four short paragraphs make a risk note any lawyer can read."
     },
     "turn": {
      "q": "Which NIST function covers \"who owns AI decisions and what the policies are\"? Type one word.",
      "a": [
       "govern"
      ],
      "hint": "It is the first of the four.",
      "sol": "Govern: policies, roles and culture. It sits under the other three."
     },
     "field": {
      "client": "Compliance conversation with a client",
      "ask": "Offer the four headings as your risk note format. It shows you know the standard without claiming to give legal advice."
     },
     "explain": "Describe the four NIST functions to a client in four short sentences.",
     "quiz": [
      {
       "q": "What are the four functions of the NIST AI Risk Management Framework?",
       "o": [
        "Govern, Map, Measure, Manage",
        "Plan, Do, Check, Act",
        "Identify, Protect, Detect, Respond",
        "Design, Build, Test, Launch"
       ],
       "a": 0,
       "why": "These four are the framework's core functions."
      },
      {
       "q": "Which function asks \"what is this AI for and who could it affect\"?",
       "o": [
        "Govern",
        "Map",
        "Measure",
        "Manage"
       ],
       "a": 1,
       "why": "Map is about context and impact."
      },
      {
       "q": "Is the NIST AI RMF a law?",
       "o": [
        "Yes, every U.S. company must follow it",
        "Yes, but only for banks",
        "No, it is voluntary guidance",
        "No, it is a software product"
       ],
       "a": 2,
       "why": "NIST publishes voluntary frameworks. Laws and regulators are separate."
      },
      {
       "q": "Which function is about testing and tracking risks with real numbers?",
       "o": [
        "Govern",
        "Map",
        "Manage",
        "Measure"
       ],
       "a": 3,
       "why": "Measure turns a risk into a number you can follow."
      },
      {
       "q": "Who publishes the AI RMF?",
       "o": [
        "NIST, the U.S. National Institute of Standards and Technology",
        "The SEC",
        "The CFPB",
        "The World Economic Forum"
       ],
       "a": 0,
       "why": "NIST is a standards agency in the U.S. Department of Commerce."
      }
     ],
     "cards": [
      [
       "Govern",
       "Set policy, roles and culture for managing AI risk."
      ],
      [
       "Map",
       "Understand context: purpose, people affected, what could go wrong."
      ],
      [
       "Measure",
       "Test and track risks with real numbers."
      ],
      [
       "Manage",
       "Act on results: prioritize, fix, monitor, respond."
      ],
      [
       "NIST AI RMF",
       "Voluntary U.S. guidance for trustworthy AI."
      ]
     ],
     "best": {
      "t": "AI RMF 1.0 (NIST AI 100-1, the framework itself)",
      "u": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
      "by": "U.S. National Institute of Standards and Technology",
      "tag": "Free",
      "s": "The framework itself, AI RMF 1.0. Open Part 2, the Core, to see the four functions. About 45 minutes for the whole document, so start with the contents.",
      "yt": {
       "id": "0oeD2Wf25wY",
       "t": "Mastering AI Risk: NIST's Risk Management Framework",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.3-4"
    }
   ]
  },
  {
   "id": "people",
   "title": "People and customers: HR and marketing",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "Chapters 5 and 6. The six HR functions, AI in HR and the resume gatekeepers, the 4Ps, personalization, digital channels, social intelligence and marketing risks.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Chapters 5 and 6. The six HR functions, AI in HR and the resume gatekeepers, the 4Ps, personalization, digital channels, social intelligence and marketing risks."
     ]
    }
   ],
   "terms": [
    [
     "Human Resources Management (HRM)",
     "Managing and developing a business’s employees."
    ],
    [
     "Human Resources Planning",
     "Making sure the business has the right number of people with the right skills at the right time."
    ],
    [
     "Recruitment & Selection",
     "Finding and hiring the best candidates for open jobs."
    ],
    [
     "Compensation & Benefits",
     "Rewarding employees fairly through salary, benefits, and other pay."
    ],
    [
     "Performance Management",
     "Evaluating employees’ work and giving feedback to help them improve. The book defines “Performance & Evaluation” the same way."
    ],
    [
     "Human Resource Compliance",
     "Making sure the company follows employment laws, regulations, and internal policies on hiring, pay, safety, employee rights, and data privacy."
    ],
    [
     "Training & Development",
     "Improving employees’ skills and knowledge for their current jobs and future roles."
    ],
    [
     "Turnover rate",
     "How often employees leave the company."
    ],
    [
     "Over-reliance on algorithms",
     "Leaning so hard on AI that human intuition and judgment get lost."
    ],
    [
     "Employee surveillance",
     "AI tools that monitor employees; raises privacy concerns."
    ],
    [
     "Consent & data usage",
     "Getting people’s permission before collecting, storing, and using their data."
    ],
    [
     "AEDT",
     "Automated Employment Decision Tool: AI used to make or help make hiring and promotion decisions."
    ]
   ],
   "fde": "HR and marketing touch people and their data. The risks differ by function, so name them separately.",
   "res": [
    {
     "t": "Leveraging AI for Marketing",
     "u": "https://www.youtube.com/watch?v=YQvBScJGoEI",
     "s": "Leveraging AI for Marketing",
     "tag": "Free"
    },
    {
     "t": "Fairness: Types of bias",
     "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
     "s": "Fairness: Types of bias",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "True or false: Training & Development is just onboarding for brand-new hires.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "T&D grows every employee’s skills for current and future roles. Trap word: just."
    },
    {
     "q": "A hospital uses AI to figure out how many nurses it will need next winter. Which HR function is that?",
     "o": [
      "Recruitment & Selection",
      "Training & Development",
      "Performance Management",
      "HR Planning"
     ],
     "a": 3,
     "why": "Forecasting future staffing needs = HR planning."
    },
    {
     "q": "A company’s HR now runs almost entirely on chatbots and automated emails. Candidates say it feels cold, and nobody catches the bot’s mistakes. Which disadvantage is this?",
     "o": [
      "Improved accuracy",
      "Lack of human interaction",
      "Reduced costs",
      "Better retention"
     ],
     "a": 1,
     "why": "Less personal, errors and bias go unnoticed, bad candidate experience = lack of human interaction."
    },
    {
     "q": "Which of these is NOT one of the book’s ethical concerns about AI in HR?",
     "o": [
      "Boosting profit no matter who gets hurt",
      "Consent and data usage",
      "Employee surveillance",
      "Bias and discrimination"
     ],
     "a": 0,
     "why": "The 4 concerns are Bias, Transparency, Surveillance, Consent. Profit at any cost is the opposite of ethics."
    },
    {
     "q": "What does an ATS do?",
     "o": [
      "Scans and scores resumes against the job description before a person sees them",
      "Writes the job post",
      "Pays new employees",
      "Runs the interview"
     ],
     "a": 0,
     "why": "ATS stands for applicant tracking system, the \"new gatekeeper\"."
    },
    {
     "q": "In the X-Y-Z formula, what does Y stand for?",
     "o": [
      "Your job title",
      "The measure of the result",
      "Your years of experience",
      "The company name"
     ],
     "a": 1,
     "why": "Accomplished X, as measured by Y, by doing Z."
    },
    {
     "q": "True or false: AI pricing tools work by simply matching whatever competitors charge.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "AI weighs competitor prices, what customers are willing to pay, and demand together. Trap word: simply."
    },
    {
     "q": "What does big data give marketers?",
     "o": [
      "A reason to stop marketing",
      "A clear view of how customers actually behave and what they want",
      "Less useful information",
      "A way to ignore what customers like"
     ],
     "a": 1,
     "why": "Big data reveals behavior, preferences, and trends → personalize, predict, optimize."
    },
    {
     "q": "True or false: Email campaigns are one area where AI can’t really help.",
     "o": [
      "True",
      "False"
     ],
     "a": 1,
     "why": "AI personalizes each email, picks send times and subject lines, and learns from opens and clicks."
    },
    {
     "q": "Which one is an ethical concern about AI in marketing?",
     "o": [
      "Bias and discrimination in who sees which offers",
      "Lower ad costs",
      "Faster campaign setup",
      "Cleaner data"
     ],
     "a": 0,
     "why": "Bias is one of the 6 concerns (Can Marketers Truly Be More Accountable?). The rest sound like benefits."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "4-1",
     "t": "HR: the six functions and where AI helps",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-4-1.jpg",
     "imgAlt": "A brass six-slot card file on a leather desk with a name placard, a handshake-shaped wooden carving and a stack of folders, night library",
     "why": "A 40-person client says hiring and payroll eat their week. HR runs the whole life of an employee: <b>plan, hire, pay, grade, follow the rules, grow</b>. Those six functions are your checklist. For each one, AI has a typical use, and each has a risk you must name before you build.",
     "learn": [
      {
       "h": "What HRM is",
       "list": [
        "<b>Human resource management (HRM)</b> = managing and developing a business’s employees: finding the right people, putting them in the right roles, and keeping them motivated so they do their best work.",
        "Why it matters: it gives the business a <b>talented, well-managed, motivated workforce</b> that hits the company’s goals.",
        "The book calls people a business’s <b>most valuable asset</b>.",
        "Done right, HRM builds a motivated, productive, <b>legally compliant</b> workforce, which leads to business success and <b>competitive advantage</b> (Ch 2)."
       ],
       "ex": "A record label's artist team is HRM: finding new talent, setting advances and royalties, reviewing streams and shows, following contracts and music law, and developing the artists."
      },
      {
       "h": "The 6 functions of HRM (Fig. 5.1)",
       "list": [
        "<b>1. HR Planning</b>: The right number of people with the right skills at the right time <i>For example: Growth coming → plan to hire for the departments that need it</i>",
        "<b>2. Recruitment & Selection</b>: Find and hire the best candidates for open jobs <i>For example: Write job descriptions, post on social media, interview, pick the best fit</i>",
        "<b>3. Compensation & Benefits</b>: Reward people fairly with salary, benefits, and other pay <i>For example: Health insurance, retirement plans, paid time off</i>",
        "<b>4. Performance Management</b>: Evaluate people’s work and give feedback so they improve <i>For example: Set standards, measure them, build an improvement plan</i>",
        "<b>5. HR Compliance</b>: Follow employment laws, regulations, and internal policies <i>For example: Check payroll and overtime against minimum wage law</i>",
        "<b>6. Training & Development</b>: Grow employees’ skills for current jobs and future roles <i>For example: Workshops and training programs that lead to promotions</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Hook: the life of an employee. <b>Plan → Hire → Pay → Grade → Rules → Grow</b>.",
        "HR compliance covers hiring, pay, workplace safety, employee rights, and <b>data privacy</b>. It protects the company <b>and</b> the employees.",
        "Heads up: the learning outcomes say “performance evaluation,” and the key terms define both “Performance & Evaluation” and “Performance Management” the same way. On the quiz, treat them as the same thing."
       ],
       "ex": "Record label: Plan = how many artists you need this year · Hire = signing new talent · Pay = advances and royalties · Grade = reviewing streams and shows · Rules = contracts and music law · Grow = vocal coaching and studio time."
      },
      {
       "h": "How AI helps each HR function",
       "list": [
        "<b>1. HR Planning</b>: Forecasts how many people you’ll need from business growth, turnover rates, and market trends",
        "<b>2. Recruitment & Selection</b>: Screens resumes automatically, finds the best candidates faster, reduces bias, predicts candidate success from resumes and online tests <i>For example: Book link: Chipotle’s AI hiring tool</i>",
        "<b>3. Compensation & Benefits</b>: Recommends fair pay packages and personalized benefits → happier employees who stay",
        "<b>4. Performance Management</b>: Measures work against clear goals, gives personalized coaching, spots areas to improve → more objective reviews",
        "<b>5. HR Compliance</b>: Flags pay inequities, overtime violations, and misclassified workers; tracks required training and certifications; alerts HR to new labor laws",
        "<b>6. Training & Development</b>: Finds each person’s learning needs, suggests courses, tracks progress, adjusts the program"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book’s framing: AI <b>assists and enhances</b> HR managers. It doesn’t replace them (same idea as Ch 2).",
        "AI helps HR <b>streamline operations, improve decision making, and reach the company’s goals</b>.",
        "<b>Turnover rate</b> = how often employees leave. AI uses it to forecast hiring needs.",
        "HR compliance with AI still keeps <b>human oversight</b> in compliance decisions."
       ],
       "ex": "It’s your trading journal on autopilot: it tracks every stat, flags when you break a rule, and suggests what to practice next. You still decide."
      }
     ],
     "worked": {
      "setup": "A client wants an AI to read 300 resumes and rank them. Which HR function and what must you ask first?",
      "steps": [
       {
        "do": "Reading resumes is Recruitment and Selection.",
        "why": "The second of the six functions."
       },
       {
        "do": "Ask what the tool decides and what a person decides.",
        "why": "Ranking helps. Rejecting without a human is risky (see 4-2)."
       }
      ],
      "result": "Name the function, then the risk, then the human check."
     },
     "turn": {
      "q": "Which HR function covers pay, bonuses and health plans? Type its first word.",
      "a": [
       "compensation",
       "compensation & benefits",
       "compensationandbenefits",
       "compensation and benefits"
      ],
      "hint": "Starts with C. It is about pay and benefits.",
      "sol": "Compensation and Benefits: pay, bonuses, insurance and similar."
     },
     "field": {
      "client": "HR or small-business client",
      "ask": "Walk the six functions with the owner and mark which one wastes the most time. Start there, with a human check on any decision about a person."
     },
     "explain": "Pick two HR functions and describe one AI help for each.",
     "quiz": [
      {
       "q": "True or false: Training & Development is just onboarding for brand-new hires.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "T&D grows every employee’s skills for current and future roles. Trap word: just."
      },
      {
       "q": "A hospital uses AI to figure out how many nurses it will need next winter. Which HR function is that?",
       "o": [
        "Recruitment & Selection",
        "Training & Development",
        "Performance Management",
        "HR Planning"
       ],
       "a": 3,
       "why": "Forecasting future staffing needs = HR planning."
      },
      {
       "q": "What is HRM ultimately trying to do?",
       "o": [
        "Manage the company’s investments",
        "Design new products faster",
        "Make sure employees are in the right roles, motivated, and able to do their best work",
        "Negotiate trade deals"
       ],
       "a": 2,
       "why": "HRM manages and develops people. The others belong to finance, operations, and government."
      },
      {
       "q": "An AI looks at market pay data and each person’s role to suggest fair salaries and benefits. Which function is it helping, and with what?",
       "o": [
        "HR Planning: counting future hires",
        "Comp & Benefits: fair, personalized pay packages",
        "Recruitment: posting jobs",
        "Compliance: cutting costs at any price"
       ],
       "a": 1,
       "why": "The book: AI recommends fair pay and personalized benefits."
      },
      {
       "q": "True or false: HR planning means making sure a business has enough people, with the skills it needs, when it needs them.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Right number, right skills, right time."
      }
     ],
     "cards": [
      [
       "Human Resources Management (HRM)",
       "Managing and developing a business’s employees."
      ],
      [
       "Human Resources Planning",
       "Making sure the business has the right number of people with the right skills at the right time."
      ],
      [
       "Recruitment & Selection",
       "Finding and hiring the best candidates for open jobs."
      ],
      [
       "Compensation & Benefits",
       "Rewarding employees fairly through salary, benefits, and other pay."
      ],
      [
       "Performance Management",
       "Evaluating employees’ work and giving feedback to help them improve. The book defines “Performance & Evaluation” the same way."
      ],
      [
       "Human Resource Compliance",
       "Making sure the company follows employment laws, regulations, and internal policies on hiring, pay, safety, employee rights, and data privacy."
      ],
      [
       "Training & Development",
       "Improving employees’ skills and knowledge for their current jobs and future roles."
      ],
      [
       "Turnover rate",
       "How often employees leave the company."
      ]
     ],
     "best": {
      "t": "Mental models",
      "u": "https://pair.withgoogle.com/chapter/mental-models/",
      "by": "Google PAIR",
      "tag": "Free",
      "s": "Google's guidebook chapter on how people form expectations of AI tools. Useful for rolling out an HR tool to staff.",
      "yt": {
       "id": "-F2NZhT4Tuc",
       "t": "AI Agents in HR: Boost Hiring, Engagement, and Performance",
       "by": "IBM"
      }
     },
     "refresh": "biz.4-1"
    },
    {
     "id": "4-2",
     "t": "AI in HR: advantages, risks and what governments do",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 25,
     "img": "media/lesson-business-4-2.jpg",
     "imgAlt": "A scale with a small paper resume on one pan and a brass padlock on the other, leather desk, warm lamp, night library",
     "why": "A client wants to track employee screen time with AI \"to boost productivity\". You list the other side: <b>bias</b>, <b>surveillance</b>, <b>privacy</b> and <b>over-reliance on algorithms</b>. The class also names real rules: New York City's Local Law 144 requires bias audits for AI hiring tools. Showing a client both lists is what makes you trusted.",
     "learn": [
      {
       "h": "8 advantages of AI in HRM (Fig. 5.2)",
       "list": [
        "<b>1. Efficiency & automation</b>: Automates resume screening, interview scheduling, and employee questions → HR focuses on strategy",
        "<b>2. Improved accuracy</b>: Automating payroll and benefits cuts human error",
        "<b>3. Reduced bias</b>: Can possibly focus on skills, experience, and performance instead of age, gender, ethnicity, or background",
        "<b>4. Satisfaction & productivity</b>: Personalized onboarding, learning, and benefits",
        "<b>5. Improved decision making</b>: Data-driven calls like future staffing needs and whether training works",
        "<b>6. Employee support</b>: Instant access to HR help and information",
        "<b>7. Employee retention</b>: Spots high performers and predicts who might quit",
        "<b>8. Reduced costs</b>: Automates work, freeing HR budget for things like training"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Hook: AI makes HR <b>Fast, Accurate, Fair, Happy, Smart, Supported, Sticky, and Cheaper</b>.",
        "Notice the word <b>“possibly”</b> on reduced bias. AI only reduces bias if its data isn’t biased (Ch 4). A quiz answer that says AI <b>always</b> or <b>eliminates</b> bias is a trap.",
        "Book summary: automate admin work, reduce bias, personalize the employee experience, make data-driven decisions → a motivated, diverse, high-performing workforce."
       ],
       "ex": "Retention AI is like a risk dashboard that flags your best setup is starting to underperform before it costs you."
      },
      {
       "h": "The other side: disadvantages and ethical concerns",
       "list": [
        "<b>3 disadvantages</b> (What can go wrong): Lack of human interaction: less personal, errors and bias go unnoticed, bad candidate experience; Over-reliance on algorithms: losing human intuition and judgment; Data security risks: lots of sensitive data → breaches → legal trouble",
        "<b>4 ethical concerns</b> (What’s right and wrong): Bias & discrimination: biased AI can keep or worsen discrimination → audit it regularly; Transparency: tell people AI is used, and let them challenge unfair decisions; Employee surveillance: a thin line between monitoring work and invading privacy; Consent & data usage: get permission to collect, store, and use people’s data"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Bias shows up on <b>both</b> sides: <b>reduced bias</b> is an advantage, and <b>bias & discrimination</b> is an ethical concern. The difference is whether the AI was built and checked responsibly.",
        "The book’s bias videos include Amazon scrapping a recruiting AI that showed bias against women (the same story as Ch 4).",
        "Hook for the 4 concerns: <b>B-T-S-C</b>, “Big Tech Spies Constantly” = Bias, Transparency, Surveillance, Consent.",
        "Fixes the book gives: ethical guidelines, transparency measures, regular bias audits, strong data protection."
       ],
       "ex": "Over-reliance on algorithms = running a bot and never checking it. When the market changes, nobody notices until the account is down."
      },
      {
       "h": "What governments are doing about AI in HR",
       "list": [
        "<b>NYC. New York City</b>: Local Law 144 (2021): disclose AI hiring and promotion tools (AEDTs), get independent bias audits, publish results, tell applicants. No AEDT without a recent audit",
        "<b>CA. California</b>: Civil Rights Council proposed rules: anti-discrimination law covers AI in recruiting, hiring, promotion, retention. Keep automated decision records for 4 years",
        "<b>US. U.S. EEOC</b>: Strategic Enforcement Plan, fiscal years 2024–2028, covers AI in hiring; guidance on AI’s impact on people with disabilities",
        "<b>EU. European Union</b>: GDPR: strict data privacy rules for AI in HR. Transparency, fairness, accountability, consent, data security"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>AEDT</b> = Automated Employment Decision Tool: AI that makes or helps make hiring and promotion decisions.",
        "<b>EEOC</b> = Equal Employment Opportunity Commission: the federal agency that enforces job anti-discrimination laws.",
        "<b>GDPR</b> = General Data Protection Regulation: the EU’s data privacy law.",
        "Trap: in Ch 4 the EU example was the <b>AI Act</b>. In Ch 5 it’s <b>GDPR</b>.",
        "The book’s conclusion: businesses run transparent practices, regular bias audits, and keep improving; governments keep making and enforcing rules. <b>They work together</b> for a fair workplace."
       ],
       "ex": "Local Law 144 is like a prop firm that won’t fund your bot until an outside auditor checks it and you publish the results."
      }
     ],
     "worked": {
      "setup": "A client's AI tool rejects 70% of applicants automatically. What do you advise?",
      "steps": [
       {
        "do": "Is a person looking at rejections?",
        "why": "No. That is over-reliance on the algorithm."
       },
       {
        "do": "Has the tool been checked for bias?",
        "why": "Local Law 144 in New York City requires bias audits for automated employment decision tools (AEDT)."
       },
       {
        "do": "Recommend: AI ranks, a person decides, audit results by group.",
        "why": "Keep the benefit and cut the risk."
       }
      ],
      "result": "Advantages and risks come as a pair. Name both."
     },
     "turn": {
      "q": "What does AEDT stand for? Type the first three words (Automated ... ... Tool).",
      "a": [
       "automated employment decision",
       "automated employment decision tool",
       "automatedemploymentdecisiontool"
      ],
      "hint": "Automated, then what kind of decision, then tool.",
      "sol": "Automated Employment Decision Tool: AI used to make or help make hiring and promotion decisions."
     },
     "field": {
      "client": "Any client hiring with software",
      "ask": "Say plainly: you are not their lawyer, then name the rule (Local Law 144 if they hire in New York City) and offer an audit plan."
     },
     "explain": "List two benefits and two risks of AI in HR and say which risk worries you most.",
     "quiz": [
      {
       "q": "A company’s HR now runs almost entirely on chatbots and automated emails. Candidates say it feels cold, and nobody catches the bot’s mistakes. Which disadvantage is this?",
       "o": [
        "Improved accuracy",
        "Lack of human interaction",
        "Reduced costs",
        "Better retention"
       ],
       "a": 1,
       "why": "Less personal, errors and bias go unnoticed, bad candidate experience = lack of human interaction."
      },
      {
       "q": "Which of these is NOT one of the book’s ethical concerns about AI in HR?",
       "o": [
        "Boosting profit no matter who gets hurt",
        "Consent and data usage",
        "Employee surveillance",
        "Bias and discrimination"
       ],
       "a": 0,
       "why": "The 4 concerns are Bias, Transparency, Surveillance, Consent. Profit at any cost is the opposite of ethics."
      },
      {
       "q": "True or false: Lawmakers in places like New York City have started setting rules for AI hiring tools to protect workers.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "NYC Local Law 144 requires bias audits and notice for AI hiring tools. Governments and businesses work together."
      },
      {
       "q": "Which step best shows a company using AI in HR responsibly?",
       "o": [
        "Running regular bias audits and telling people how the AI is used",
        "Ignoring local AI hiring laws",
        "Using AI with nobody checking it",
        "Measuring only how much time it saves"
       ],
       "a": 0,
       "why": "Bias audits + transparency, plus ethical guidelines and data protection, are the book’s fix."
      },
      {
       "q": "True or false: Every AI tool used in HR is guaranteed to be free of bias.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "AI learns from human data, so bias is the first ethical concern. Trap words: every, guaranteed."
      }
     ],
     "cards": [
      [
       "Over-reliance on algorithms",
       "Leaning so hard on AI that human intuition and judgment get lost."
      ],
      [
       "Employee surveillance",
       "AI tools that monitor employees; raises privacy concerns."
      ],
      [
       "Consent & data usage",
       "Getting people’s permission before collecting, storing, and using their data."
      ],
      [
       "AEDT",
       "Automated Employment Decision Tool: AI used to make or help make hiring and promotion decisions."
      ],
      [
       "Local Law 144",
       "New York City’s 2021 law requiring bias audits and disclosure for AI hiring tools."
      ],
      [
       "EEOC",
       "Equal Employment Opportunity Commission: the U.S. agency that enforces job anti-discrimination laws."
      ],
      [
       "GDPR",
       "General Data Protection Regulation: the EU’s strict data privacy law."
      ]
     ],
     "best": {
      "t": "Fairness: Types of bias",
      "u": "https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias",
      "by": "Google for Developers",
      "tag": "Free",
      "s": "A clean list of the kinds of bias that can sneak into data, from Google's free course. Read it with HR examples in mind.",
      "yt": {
       "id": "og67qeTZPYs",
       "t": "Algorithmic Bias in AI: What It Is and How to Fix It",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.4-2"
    },
    {
     "id": "4-3",
     "t": "Hiring from the other side: ATS and your resume",
     "tags": [
      "SCHOOL"
     ],
     "skill": "Career",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "img": "media/lesson-business-4-3.jpg",
     "imgAlt": "A leather folio with a blank resume page half out, a brass magnifying glass and a small brass stamp on a desk, moonlit window",
     "why": "When you apply for an FDE role, a machine reads your resume before a person does. An <b>ATS</b> (applicant tracking system) scans and scores it against the job description. The class calls these the new gatekeepers. If you know how they think, you can write a resume that gets through, with only true facts.",
     "learn": [
      {
       "h": "From the 10/27 lecture: HR in real life",
       "list": [
        "<b>Hiring committees</b> are often mixed across departments. HR picks the members and sets the procedures; the prof saw HR reset a whole committee after a month because it skipped steps.",
        "<b>Performance reviews</b>: you evaluate yourself first, then your supervisor responds. They’re used for promotions, or as documentation to let someone go (which helps against lawsuits).",
        "<b>Privacy at work</b>: basically none. Monitoring software can track mouse movement, typing, and idle time.",
        "<b>Training</b> includes security awareness. MDC’s IT team sends fake <b>phishing</b> emails (scam emails that trick you into clicking or giving passwords); click one and you get extra training. Rule: never click invoice or “bank” links; call a number you already know.",
        "<b>AI in planning</b>: the prof uses help-desk ticket metrics to show admin they need more staff. <b>AI in performance</b>: tickets closed and calls taken, not gut feel.",
        "<b>Compensation</b>: use AI to research market pay, and negotiate from a higher number.",
        "Advantage examples he gave: AI scans resumes in seconds vs. a committee splitting them over days; real-time sales data lets a manager call in 5 seasonal workers instead of 10; hiring at MDC takes 2–3 weeks, so turnover is expensive.",
        "Exam tip: he said California requires disclosing AI in hiring, but the book’s disclosure law is <b>NYC Local Law 144</b>. Go with the book on the exam."
       ],
       "ex": "Fake phishing tests are like a prop firm’s evaluation account: better to blow it in practice than with real money."
      },
      {
       "h": "The Resume Guide: beat the machine first",
       "list": [
        "<b>1. “So What?” test</b>: AI asks you questions about a basic job to dig out numbers and skills [Brainstorm]",
        "<b>2. X-Y-Z bullets</b>: X = action verb, Y = what you did, Z = the result [Bullets]",
        "<b>3. Gap analysis</b>: Job posting + resume → keywords present vs. missing → edits [Most critical]",
        "<b>4. Summary</b>: 3–4 lines on the value you bring (not an objective) [Polish]",
        "<b>5. Mock interview</b>: AI plays the hiring committee and scores you [Interview]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Your resume is an <b>argument</b>: thesis = “I’m the best candidate,” evidence = your experience, skills, and projects.",
        "An <b>ATS</b> (applicant tracking system) scores each line of your resume against the job description and sorts you into a pile before a human sees it. The prof: “Beat the machine first, worry about the humans later.”",
        "<b>Tailor every resume</b> to each job. One resume for everything doesn’t work anymore.",
        "Gap analysis role: “professional resume reviewer and <b>ATS expert</b>” puts the AI in ATS mode.",
        "<b>Summary</b> = the value you bring (better). <b>Objective</b> = what you want.",
        "Never add skills you don’t have, and never let AI inflate your numbers. Interviewers ask about what’s on your resume."
       ],
       "ex": "Getting past the ATS is like getting through the prop firm’s automated risk check before a human ever looks at your P&L. Tailoring is sizing each trade to the setup."
      }
     ],
     "worked": {
      "setup": "A job post says \"customer communication, scheduling, Excel\". Your resume says \"helped clients and kept the calendar\". What do you change?",
      "steps": [
       {
        "do": "Use the job's own words when they are true for you.",
        "why": "ATS looks for matching keywords."
       },
       {
        "do": "Add something measurable you truly did.",
        "why": "The \"So What?\" test: why does the line matter, in numbers if you have them?"
       },
       {
        "do": "Never invent numbers.",
        "why": "The class warns: do not claim results you cannot back up."
       }
      ],
      "result": "Match true words, quantify real achievements, never invent."
     },
     "turn": {
      "q": "The class formula for a strong resume bullet is \"Accomplished X, as measured by Y, by doing Z\". Type the name of the formula (three letters joined by dashes).",
      "a": [
       "x-y-z",
       "xyz",
       "x-y-z formula",
       "x y z"
      ],
      "hint": "It is the last three letters of the alphabet but one.",
      "sol": "The X-Y-Z formula: accomplished X, measured by Y, by doing Z."
     },
     "field": {
      "client": "Your own job hunt",
      "ask": "Run every resume through a gap analysis against the job post. Ask AI to point out gaps, then check every claim yourself."
     },
     "explain": "Rewrite one bullet from your own experience in X-Y-Z form, with no invented numbers.",
     "quiz": [
      {
       "q": "What does an ATS do?",
       "o": [
        "Scans and scores resumes against the job description before a person sees them",
        "Writes the job post",
        "Pays new employees",
        "Runs the interview"
       ],
       "a": 0,
       "why": "ATS stands for applicant tracking system, the \"new gatekeeper\"."
      },
      {
       "q": "In the X-Y-Z formula, what does Y stand for?",
       "o": [
        "Your job title",
        "The measure of the result",
        "Your years of experience",
        "The company name"
       ],
       "a": 1,
       "why": "Accomplished X, as measured by Y, by doing Z."
      },
      {
       "q": "What should you do if you do not know the exact number for a result?",
       "o": [
        "Round up to look better",
        "Ask AI to supply a typical number",
        "Leave the number out rather than invent it",
        "Copy a number from the job post"
       ],
       "a": 2,
       "why": "Never claim results you cannot back up."
      },
      {
       "q": "What is a gap analysis?",
       "o": [
        "Listing your employment gaps",
        "Checking spelling mistakes",
        "Counting words",
        "Comparing the skills in the job post to the ones on your resume to find what is missing"
       ],
       "a": 3,
       "why": "It shows what the machine will look for and not find."
      },
      {
       "q": "An AI assistant leaves out jobs you started yourself. What should you do?",
       "o": [
        "Check its work against your real story and fix it",
        "Accept it, the AI knows best",
        "Delete the whole resume",
        "Hide the jobs"
       ],
       "a": 0,
       "why": "You must check AI output against what is true."
      }
     ],
     "cards": [
      [
       "ATS",
       "Applicant tracking system: software that scans and scores resumes against the job description before a human sees them. The “new gatekeepers.”"
      ],
      [
       "Quantifiable achievement",
       "A result you can back with a number."
      ],
      [
       "Transferable skills",
       "Skills that carry over to other jobs."
      ],
      [
       "X-Y-Z formula",
       "Bullet formula: X = action verb, Y = what you did, Z = the result or impact."
      ],
      [
       "Gap analysis",
       "Comparing a job description to your resume to find which keywords and skills you’re missing."
      ],
      [
       "Professional summary",
       "3–4 lines at the top of a resume on the value you bring. Better than an objective, which says what you want."
      ]
     ],
     "best": {
      "t": "AI Fluency: Framework and foundations (course)",
      "u": "https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency",
      "by": "Anthropic",
      "tag": "Free",
      "s": "Claude Academy's AI Fluency course teaches how to work with AI and check its output. That checking habit is exactly what the resume assignment tests."
     },
     "refresh": "biz.4-3"
    },
    {
     "id": "4-4",
     "t": "Marketing: big data, the 4Ps and personalization",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-4-4.jpg",
     "imgAlt": "Four brass letter P tokens beside a brass megaphone and a small shop model on a leather desk, night library",
     "why": "Your client opens a food truck. Product is the menu, <b>Price</b> is the $12 plate, <b>Place</b> is the parking spot on Saturday night, and <b>Promotion</b> is the Instagram story. That is the 4Ps, the <b>marketing mix</b>. AI and big data personalize and predict every P, but they also bring privacy and manipulation risks.",
     "learn": [
      {
       "h": "What marketing is",
       "list": [
        "<b>1. Tell a story</b>: Show the value of the product: how it solves problems or makes life better",
        "<b>2. Engage and retain customers</b>: Keep talking to customers through campaigns so they stay interested and stick around",
        "<b>3. Build relationships</b>: Go beyond the sale; over time relationships turn into customer loyalty"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Marketing</b> connects a business to its customers: figure out what people need or want, then show them how your products or services meet it.",
        "It covers product development, pricing, promotion, and distribution.",
        "Why it matters: it helps a business <b>stand out from the competition</b>, attract new customers, and keep existing ones."
       ],
       "ex": "Networking in Brickell is marketing for PCM: your story (your edge), staying in touch (engage), and trust over time (loyalty)."
      },
      {
       "h": "Big data in marketing",
       "list": [
        "<b>P. Personalization</b>: Messages that fit each customer group → more relevant, better experience",
        "<b>P. Predictive analysis</b>: Predict future trends and behavior → build products for future needs → competitive advantage",
        "<b>O. Optimization</b>: Adjust marketing plans in real time → reach customers at the best times and places"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Big data</b> in marketing = huge amounts of info from social media (posts, likes, comments, shares), online purchases, emails, texts, and reviews.",
        "It shows customer behavior, preferences, and trends that used to be invisible.",
        "Link to Ch 3: this is the 4 Vs (volume, velocity, variety, veracity) applied to customers."
       ],
       "ex": "Big data is order flow for marketers: you see what buyers actually do, not what they say they’ll do."
      },
      {
       "h": "The marketing mix: the 4Ps (Fig. 6.1)",
       "list": [
        "<b>1. Product</b>: Design and create something that meets customers’ needs <i>For example: A phone with better battery life and camera</i>",
        "<b>2. Price</b>: Reflect the product’s value and stand out vs. competitors; balance affordability and profit <i>For example: Cheaper than rivals but still profitable</i>",
        "<b>3. Place</b>: Distribution: sell where customers shop, keep it in stock, move it through distribution channels <i>For example: Online store + local stores</i>",
        "<b>4. Promotion</b>: Tell customers about benefits and features to inform, persuade, and remind <i>For example: Ads, sales, PR, social media, email</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Marketing mix</b> = the 4Ps: how a business appeals to different customer groups. Right product, right price, right place, promoted well.",
        "<b>Place</b> is more than a location: it includes <b>inventory</b> (having stock when people want to buy) and <b>distribution channels</b> (retailers and wholesalers that move products to customers).",
        "<b>Promotion tools:</b> advertising, sales promotion, public relations, personal selling, social media, electronic word of mouth, and email marketing."
       ],
       "ex": "A food truck: the menu is Product, the $12 plate is Price, parking in Wynwood on Saturday night is Place, Instagram stories are Promotion."
      },
      {
       "h": "Personalization: elevating the marketing mix",
       "list": [
        "<b>Personalization</b> tailors each of the 4Ps to the preferences and behaviors of different customer groups.",
        "Customers feel <b>valued and understood</b> → more engagement and loyalty → more sales.",
        "The book’s example: a business that knows what you like, what you’ll pay, and how you shop can suggest products, adjust prices, create deals just for you, and pick the best place to show them (online or in store).",
        "Link to Ch 1: this is the <b>hyperpersonalization</b> pattern. The book will come back to the privacy cost later in the chapter."
       ],
       "ex": "Spotify knowing your gym playlist vs. your Sunday playlist. Same app, personalized to you."
      },
      {
       "h": "How AI enhances each of the 4Ps",
       "list": [
        "<b>1. Product</b>: Studies customer habits, predicts what they’ll want next, checks quality, uses feedback to improve <i>For example: Book link: Spotify DJ (predictive analytics)</i>",
        "<b>2. Price</b>: Uses willingness to pay and competitor prices; changes prices automatically with demand <i>For example: Book link: AI and airline ticket prices</i>",
        "<b>3. Place</b>: Finds the most efficient delivery routes and restocks efficiently <i>For example: Avoids overstocking and understocking</i>",
        "<b>4. Promotion</b>: Uses social media, browsing, and purchase data to personalize ads: the right product, at the right time, on the right platform <i>For example: Book links: Best Western, Persado</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Overstocking</b> = holding more stock than you can sell (money stuck on shelves). <b>Understocking</b> = running out when customers want to buy.",
        "Lowering prices when sales are slow and raising them when demand jumps is often called <b>dynamic pricing</b>.",
        "The book notes that one of its “Place” videos raises a <b>data privacy</b> concern, covered later in the chapter.",
        "Summary: AI makes the marketing mix more <b>personalized and efficient</b> for diverse customer groups."
       ],
       "ex": "Dynamic pricing works like a spread that widens when volatility spikes: price moves with demand."
      }
     ],
     "worked": {
      "setup": "A shop wants to email each customer a deal based on their past orders. Which P and what must you check?",
      "steps": [
       {
        "do": "An email deal is Promotion.",
        "why": "It is personalization: the offer is tailored to one person."
       },
       {
        "do": "Do customers know their data is used?",
        "why": "Privacy laws such as CCPA and GDPR apply. Get consent."
       }
      ],
      "result": "Tailored offers lift sales, and data misuse loses trust. Do the first and respect the second."
     },
     "turn": {
      "q": "Which of the 4Ps is about where and how customers can buy, including stock on hand? Type the word.",
      "a": [
       "place"
      ],
      "hint": "Think distribution channels and inventory.",
      "sol": "Place: where and how the product reaches customers, including inventory and distribution channels."
     },
     "field": {
      "client": "Client with a store or online shop",
      "ask": "Ask which P is weakest, then check which data they already have to improve it, and whether customers agreed to its use."
     },
     "explain": "Describe how AI could improve one of the 4Ps for a business you know.",
     "quiz": [
      {
       "q": "True or false: AI pricing tools work by simply matching whatever competitors charge.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "AI weighs competitor prices, what customers are willing to pay, and demand together. Trap word: simply."
      },
      {
       "q": "What does big data give marketers?",
       "o": [
        "A reason to stop marketing",
        "A clear view of how customers actually behave and what they want",
        "Less useful information",
        "A way to ignore what customers like"
       ],
       "a": 1,
       "why": "Big data reveals behavior, preferences, and trends → personalize, predict, optimize."
      },
      {
       "q": "True or false: AI can both tailor ad campaigns to each customer and help decide what products to make next.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Promotion = personalized campaigns. Product = predicting what customers will want next."
      },
      {
       "q": "A sports-drink brand sends gym-goers protein bundles and runners hydration packs, based on what each group buys. What is this?",
       "o": [
        "Mass marketing",
        "Personalization",
        "Overstocking",
        "Social monitoring"
       ],
       "a": 1,
       "why": "Tailoring the offer to each group’s preferences and behavior = personalization."
      },
      {
       "q": "True or false: Making offers fit each customer doesn’t really change how they feel about the brand.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Personalization makes customers feel valued and understood → engagement and loyalty."
      }
     ],
     "cards": [
      [
       "Marketing",
       "Figuring out what people need or want, then showing how a business’s products or services meet it."
      ],
      [
       "Marketing mix",
       "The 4Ps (product, price, place, promotion): how businesses appeal to different customer groups."
      ],
      [
       "Product (4Ps)",
       "Designing and creating something that meets customers’ needs."
      ],
      [
       "Price (4Ps)",
       "A price that reflects value, stands out from competitors, and balances affordability with profit."
      ],
      [
       "Place (4Ps)",
       "Distribution: selling where customers shop, managing inventory, using distribution channels."
      ],
      [
       "Promotion (4Ps)",
       "Telling customers about benefits and features to inform, persuade, and remind them."
      ],
      [
       "Personalization",
       "Tailoring the 4Ps to different customer groups’ preferences and behaviors."
      ],
      [
       "Inventory",
       "The materials used to make products and the finished goods ready to be sold."
      ],
      [
       "Overstocking",
       "Producing or keeping more products than you can sell."
      ],
      [
       "Understocking",
       "Not keeping enough products on hand to meet customer needs."
      ]
     ],
     "best": {
      "t": "Leveraging AI for Marketing",
      "u": "https://www.youtube.com/watch?v=YQvBScJGoEI",
      "by": "HBS Online on YouTube",
      "tag": "Free",
      "s": "A Harvard Business School Online session on using AI in marketing. About 48 minutes. Watch the first part for the big picture.",
      "yt": {
       "id": "YQvBScJGoEI",
       "start": 93,
       "end": 1470,
       "t": "Leveraging AI for Marketing",
       "by": "HBS Online"
      }
     },
     "refresh": "biz.4-4"
    },
    {
     "id": "4-5",
     "t": "Digital channels, social intelligence and marketing risks",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-4-5.jpg",
     "imgAlt": "A brass antenna-shaped desk lamp over a stack of printed social posts and a small brass ear trumpet, leather desk, night library",
     "why": "A client says, \"Our customers are all over the internet, but we do not know what they say about us.\" That is <b>social intelligence</b>: monitoring, listening and finding the sentiment in online mentions. The class lists five digital channels and the other side too: manipulative advertising, data misuse and accountability.",
     "learn": [
      {
       "h": "Digital marketing: the 5 channels (Fig. 6.2)",
       "list": [
        "<b>C. Content marketing</b>: Create and share valuable content (blogs, images, videos, website copy) to build brand awareness and attract and keep customers",
        "<b>S. Social media marketing (SMM)</b>: Posts, hashtags, and ads on Facebook, X, Instagram, TikTok to build awareness and engage",
        "<b>E. Email marketing</b>: Emails that promote products and share discounts and updates",
        "<b>I. Influencer marketing</b>: Brands team up with people who have big social media followings",
        "<b>W. Website optimization</b>: Make the site easy to use, good-looking, relevant, and fast; adapt it to how visitors use it"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Digital marketing</b> = promoting products, services, and <b>brands</b> online. It meets customers where they spend a lot of their time.",
        "Hook: <b>“Can Social Emails Influence Websites?”</b> = Content, Social, Email, Influencer, Website.",
        "<b>Brand awareness</b> = how familiar people are with your brand."
       ],
       "ex": "PCM’s digital marketing could be: trading recaps (content), TikTok clips (social), a weekly newsletter (email), a finance creator shout-out (influencer), and a clean site (website)."
      },
      {
       "h": "How AI enhances each digital channel",
       "list": [
        "<b>C. Content</b>: Suggests topics from trending searches and audience interests; picks formats; automates scheduling across platforms",
        "<b>S. Social media</b>: Personalized ads, best times to post, performance insights, trends, instant replies to customers",
        "<b>E. Email</b>: Personalizes each email, picks the best send time and subject lines, learns from past opens and clicks",
        "<b>I. Influencer</b>: Matches brands with influencers whose followers fit the brand’s ideal customer",
        "<b>W. Website</b>: Tracks pages visited, time on site, and actions; personalizes content, products, and support; adds chatbots that guide visitors <i>For example: Book link: Saks Fifth Avenue</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "AI lets marketers <b>analyze big data, personalize content, automate tasks, and forecast trends</b>.",
        "Result: more efficient marketing, more engagement, better insight into customers, and <b>competitive advantage</b> (Ch 2).",
        "<b>Engagement</b> = how much people interact: likes, shares, comments, email opens, clicks.",
        "<b>Chatbots</b> = programs that imitate human conversation, so people can talk to a computer like it’s a person."
       ],
       "ex": "Email AI is like timing your entries: same setup, but sent when that person is most likely to act."
      },
      {
       "h": "Social intelligence: monitoring, listening, sentiment (Fig. 6.3)",
       "list": [
        "<b>Social monitoring</b>: Tracks mentions and conversations about a brand or topic across social platforms [WHAT they say]",
        "<b>Social listening</b>: Goes a step further: analyzes the mood and context behind the conversations [WHY they say it]",
        "<b>Sentiment analysis</b>: Labels the feelings and attitudes in mentions: positive, negative, or neutral [HOW they feel]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Book examples: <b>monitoring</b> = tracking every time a brand is mentioned on Instagram · <b>listening</b> = understanding how customers feel about a new product launch from Facebook comments · <b>sentiment</b> = analyzing product reviews to measure overall customer satisfaction.",
        "AI powers all three by <b>automating the collection and analysis</b> of huge amounts of social media data, so businesses spot trends fast and know what’s being said and how people feel.",
        "Book link: McDonald’s 2023 Grimace shake trend (a social listening example)."
       ],
       "ex": "Like reading the news: monitoring counts every Fed headline, listening figures out why the market is reacting, and sentiment reads it as bullish, bearish, or neutral."
      },
      {
       "h": "4 advantages of AI in marketing (Fig. 6.4)",
       "list": [
        "<b>1. Increased customer engagement</b>: Personalized experiences from each person’s behavior and preferences <i>For example: Emails tailored to each recipient’s interests</i>",
        "<b>2. Improved efficiency</b>: Automates data analysis and customer service questions; faster, fewer human errors <i>For example: Marketers focus on strategy and creativity</i>",
        "<b>3. Improved customer insights</b>: Predicts future behavior; spots trends and needs early <i>For example: Timely, relevant campaigns</i>",
        "<b>4. Enhanced customer experience</b>: Chatbots and virtual assistants give 24/7 support and instant answers <i>For example: Higher customer satisfaction</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Hook: <b>3 E’s and an I</b> = Engagement, Efficiency, Insights, Experience.",
        "Compare: Ch 5 (HR) had <b>8</b> advantages. Ch 6 (marketing) has <b>4</b>."
       ],
       "ex": "A good trading desk has the same four: clients stay engaged, execution is fast, research is sharp, and support picks up at 3 AM."
      },
      {
       "h": "The other side: 4 disadvantages and 6 ethical concerns",
       "list": [
        "<b>4 disadvantages</b> (What can go wrong): Overdependence on technology: loses the human understanding, emotional connection, insight, and creativity marketers bring; Implementation challenges: expensive and complex, takes time and resources; Data security risks: lots of sensitive customer data → breaches → legal trouble; Misinterpretation of data: AI misses context → off predictions and content that’s tone-deaf to current events or cultures",
        "<b>6 ethical concerns</b> (What’s right and wrong): Consent & data usage: get permission to collect, store, and use data; Data misuse: manipulating customers or sharing data with third parties without consent; Transparency: tell customers how AI uses their data; Bias & discrimination: audit regularly, remove biased data and algorithms; Manipulative advertising: exploiting people’s vulnerabilities; use disclaimers and protect vulnerable groups; Accountability: unclear who’s responsible (AI developers, marketers, or platforms)"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Disadvantages hook: <b>“Over-Investing Squeezes Margins”</b> = Overdependence, Implementation, Security, Misinterpretation.",
        "Ethics hook: <b>“Can Marketers Truly Be More Accountable?”</b> = Consent, Misuse, Transparency, Bias, Manipulation, Accountability.",
        "<b>Manipulative advertising</b> is <b>hyperpersonalization</b> (Ch 1) pushed too far.",
        "The book’s fix: ethical guidelines and responsible AI that keep things fair and transparent, respect privacy, set clear accountability, and protect data."
       ],
       "ex": "Manipulative advertising is a prop firm targeting traders right after they blow an account: “Win it all back, 50% off today.” It’s legal-ish and still wrong."
      },
      {
       "h": "HR vs. marketing: same risks, different lists",
       "list": [
        "<b>3</b>: Lack of human interaction · over-reliance on algorithms · data security",
        "<b>4</b>: Overdependence on technology · implementation challenges · data security · misinterpretation of data",
        "<b>4</b>: Bias & discrimination · transparency · employee surveillance · consent",
        "<b>6</b>: Consent · data misuse · transparency · bias · manipulative advertising · accountability",
        "<b>NYC · CA · EEOC · EU</b>: Local Law 144 · CA AI hiring rules (4-year records) · EEOC plan · GDPR",
        "<b>CA · EU</b>: CCPA · GDPR"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Quiz questions will mix these up. Ask yourself: <b>employees</b> (HR) or <b>customers</b> (marketing)?",
        "<b>California</b> shows up twice: AI hiring rules in Ch 5, the <b>CCPA</b> in Ch 6. <b>EU</b>: AI Act in Ch 4, GDPR in Ch 5 and 6."
       ]
      },
      {
       "h": "What governments are doing about AI in marketing",
       "list": [
        "<b>CA. California: CCPA</b>: California Consumer Privacy Act: residents control their personal info, with rights to access it, delete it, and opt out of its sale. Marketers’ AI must follow it.",
        "<b>EU. European Union: GDPR</b>: General Data Protection Regulation: control over personal data and strict rules on collecting, using, and storing it. For AI marketing: explicit consent, transparency, and the right to remove or delete data."
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Governments protect <b>consumer rights</b> and <b>privacy</b>, and build trust and transparency through laws, regulations, and guidelines.",
        "The book’s conclusion: governments lay the foundation; businesses handle the disadvantages and ethics. A <b>partnership</b> balances profitability and ethical standards."
       ],
       "ex": "CCPA’s opt-out is like telling your broker they can’t sell your order flow data. Your info, your call."
      }
     ],
     "worked": {
      "setup": "A client wants a chatbot, a weekly email and AI that scans posts about the brand. Match each to a digital channel or tool.",
      "steps": [
       {
        "do": "Weekly email.",
        "why": "Email marketing."
       },
       {
        "do": "Chatbot on the website.",
        "why": "Website and customer service tools."
       },
       {
        "do": "Scanning posts for how people feel.",
        "why": "Social listening and sentiment analysis."
       }
      ],
      "result": "Match the tool to the channel, then match the risk to the tool."
     },
     "turn": {
      "q": "What do you call analyzing online mentions to find the feelings and attitudes in them? Type two words.",
      "a": [
       "sentiment analysis",
       "sentimentanalysis"
      ],
      "hint": "It starts with the word for feelings.",
      "sol": "Sentiment analysis: finding the feelings and attitudes in online text."
     },
     "field": {
      "client": "Any client with customers online",
      "ask": "Show them what customers say, then agree on rules: no fake reviews, no hidden persuasion, honor opt-outs. Name the privacy laws only as things to check with a lawyer."
     },
     "explain": "Give one advantage and two ethical concerns of AI in marketing.",
     "quiz": [
      {
       "q": "True or false: Email campaigns are one area where AI can’t really help.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "AI personalizes each email, picks send times and subject lines, and learns from opens and clicks."
      },
      {
       "q": "Which one is an ethical concern about AI in marketing?",
       "o": [
        "Bias and discrimination in who sees which offers",
        "Lower ad costs",
        "Faster campaign setup",
        "Cleaner data"
       ],
       "a": 0,
       "why": "Bias is one of the 6 concerns (Can Marketers Truly Be More Accountable?). The rest sound like benefits."
      },
      {
       "q": "True or false: Companies, not just governments, have a job to do in making marketing AI responsible.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "It’s a partnership: governments lay the foundation, businesses handle consent, transparency, and bias checks."
      },
      {
       "q": "True or false: If a company simply ignores the ethics of its marketing AI, fairness and privacy will take care of themselves.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Ignoring ethics doesn’t protect anything. Bad action + good result = false."
      },
      {
       "q": "What are laws like the CCPA and GDPR mainly trying to do for AI marketing?",
       "o": [
        "Let companies collect anything they want",
        "Ban online ads",
        "Raise ad prices",
        "Make sure AI is used responsibly with people’s data"
       ],
       "a": 3,
       "why": "They protect consumer rights and privacy so AI marketing stays responsible."
      }
     ],
     "cards": [
      [
       "Digital marketing",
       "Promoting products, services, and brands on the internet and other online platforms."
      ],
      [
       "Social media marketing",
       "Posts, hashtags, and ads on platforms like Facebook, X, Instagram, TikTok to build awareness, engage, and promote."
      ],
      [
       "Email marketing",
       "Sending promotional or informational messages to customers by email."
      ],
      [
       "Content marketing",
       "Creating and sharing valuable content (blogs, images, videos, website copy) to attract and engage current and potential customers."
      ],
      [
       "Influencer marketing",
       "Brands working with people who have large social followings to promote products or services."
      ],
      [
       "Sentiment analysis",
       "Analyzing online mentions to find the feelings and attitudes in them."
      ],
      [
       "Social listening",
       "Analyzing the mood and context behind social media conversations (the “why”)."
      ],
      [
       "Manipulative advertising",
       "Hyperpersonalized ads that exploit people’s vulnerabilities or personal situations."
      ],
      [
       "Data misuse",
       "Using customers’ data to manipulate them or sharing it with third parties without their knowledge or consent."
      ],
      [
       "CCPA",
       "California Consumer Privacy Act: rights to access, delete, and opt out of the sale of personal data."
      ]
     ],
     "best": {
      "t": "Sunil Gupta on Marketing in the Age of AI",
      "u": "https://www.youtube.com/watch?v=mxRlMcC6WsQ",
      "by": "HBS Online on YouTube",
      "tag": "Free",
      "s": "An HBS Online conversation on how AI changes marketing work. The whole session is relevant. Watch for the part on customers and trust.",
      "yt": {
       "id": "mxRlMcC6WsQ",
       "start": 515,
       "end": 1049,
       "t": "Sunil Gupta on Marketing in the Age of AI",
       "by": "HBS Online"
      }
     },
     "refresh": "biz.4-5"
    }
   ]
  },
  {
   "id": "ops",
   "title": "Operations and finance",
   "lanes": [
    "L",
    "I"
   ],
   "sum": "Chapters 7 and 8. Manufacturing, supply chain, quality, corporate finance, the financial industry, AI uses and regulators.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Chapters 7 and 8. Manufacturing, supply chain, quality, corporate finance, the financial industry, AI uses and regulators."
     ]
    }
   ],
   "terms": [
    [
     "Operations Management",
     "Planning, organizing, and supervising how a business produces its goods and services."
    ],
    [
     "Manufacturing",
     "Turning raw materials into finished goods. Also called production."
    ],
    [
     "Raw materials",
     "The basic inputs a business turns into products."
    ],
    [
     "Supply Chain Management",
     "Overseeing the whole journey from buying raw materials to delivering the product to the customer."
    ],
    [
     "Forecasting",
     "Predicting how much customers will want so you don’t make too much or too little."
    ],
    [
     "Purchasing",
     "Buying raw materials and parts at the best price and scheduling when they arrive."
    ],
    [
     "Managing Inventory",
     "Keeping the right amount of goods on hand while keeping storage costs low."
    ],
    [
     "Warehousing",
     "Storing goods safely until they’re needed."
    ],
    [
     "Logistics",
     "Physically moving goods from place to place: transportation."
    ],
    [
     "Managing Quality",
     "Making sure goods and services meet the business’s standard of excellence."
    ],
    [
     "Predictive maintenance",
     "Using sensors and AI to fix equipment before it breaks."
    ],
    [
     "Downtime",
     "Time a machine or production line isn’t running."
    ]
   ],
   "fde": "Physical and money systems have the highest cost of being wrong. Know who regulates them.",
   "res": [
    {
     "t": "The AI Index (yearly report on AI and business)",
     "u": "https://hai.stanford.edu/ai-index",
     "s": "The AI Index (yearly report on AI and business)",
     "tag": "Free"
    },
    {
     "t": "AI Risk Management Framework (overview page)",
     "u": "https://www.nist.gov/itl/ai-risk-management-framework",
     "s": "AI Risk Management Framework (overview page)",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which definition fits operations management?",
     "o": [
      "Promoting products through ads and social media",
      "Planning, organizing, and supervising how a business produces its goods and services",
      "Hiring, paying, and training employees",
      "Managing the company’s investments"
     ],
     "a": 1,
     "why": "OM is about producing goods and services. Ads = marketing, people = HR, investments = finance."
    },
    {
     "q": "Which of these is NOT one of the three OM functions in Fig. 7.1?",
     "o": [
      "Social media marketing",
      "Supply chain management",
      "Managing quality",
      "Manufacturing"
     ],
     "a": 0,
     "why": "The 3 functions: make it, move it, check it. Social media is Ch 6."
    },
    {
     "q": "Which of these is one of the five advantages of AI in OM (Fig. 7.2)?",
     "o": [
      "Job displacement",
      "Supply chain optimization",
      "Implementation challenges",
      "Environmental impact"
     ],
     "a": 1,
     "why": "The 5: efficiency, decision making, quality control, supply chain optimization, cost reduction. The rest are cons or ethics."
    },
    {
     "q": "True or false: Predictive maintenance can help equipment last longer, which is part of cost reduction.",
     "o": [
      "True",
      "False"
     ],
     "a": 0,
     "why": "Cost reduction includes less waste and longer equipment life."
    },
    {
     "q": "What is corporate finance?",
     "o": [
      "How a business advertises its products",
      "How a business manages its money so it runs today and grows long term",
      "How a business hires and trains people",
      "How a business ships products"
     ],
     "a": 1,
     "why": "Corporate finance = managing a company’s money and financial activities."
    },
    {
     "q": "Which is NOT one of the four functions of corporate finance (Fig. 8.1)?",
     "o": [
      "Inventory management",
      "Risk management",
      "Financial planning",
      "Regulatory compliance"
     ],
     "a": 0,
     "why": "The 4: planning, analysis & reporting, risk management, compliance. Inventory is operations (Ch 7)."
    },
    {
     "q": "Which advantage is on the corporate finance list (Fig. 8.2) but NOT on the financial industry list (Fig. 8.4)?",
     "o": [
      "Increased agility",
      "Improved customer service",
      "Increased customer satisfaction",
      "Enhanced security"
     ],
     "a": 0,
     "why": "Agility and reduced risk are corporate-only. Customer service and satisfaction are industry-only. Security is on both."
    },
    {
     "q": "Which sector helps companies raise money, handles mergers and acquisitions, and issues stocks?",
     "o": [
      "Commercial banks",
      "Investment banks",
      "Insurance companies",
      "Credit card companies"
     ],
     "a": 1,
     "why": "That’s investment banking."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "5-1",
     "t": "Operations: manufacturing, supply chain and quality",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-5-1.jpg",
     "imgAlt": "A small brass conveyor belt model with tiny wooden crates on a leather desk beside a brass caliper and a stack of ledgers, night library",
     "why": "A client sells custom cabinets and always runs out of one hinge. That is an operations problem: how a business makes its products, moves them through the <b>supply chain</b>, and checks <b>quality</b>. Operations management is where AI predicts, optimizes and inspects, and where small errors cost real money.",
     "learn": [
      {
       "h": "What operations management is (Fig. 7.1)",
       "list": [
        "<b>1. Manufacturing</b>: Turn raw materials into finished goods <i>For example: Cocoa, sugar, and milk → chocolate bars</i>",
        "<b>2. Supply Chain Management</b>: Run the whole path, from buying materials to delivering to the customer <i>For example: Right amount, right time, right cost</i>",
        "<b>3. Managing Quality</b>: Make sure goods and services meet the standard before customers get them <i>For example: Testing every phone’s battery before it ships</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Operations management (OM)</b> = planning, organizing, and supervising how a business produces its goods and services.",
        "Inputs go in (raw materials + labor) and goods or services come out, with the goal of maximizing profit.",
        "Notice the Ch 2 words: OM is <b>planning</b> and <b>organizing</b> applied to making and moving products.",
        "Link to Ch 6: <b>Place</b> in the 4Ps (distribution and inventory) is where marketing and operations meet."
       ],
       "ex": "A Sunday cookout is OM. Manufacturing = seasoning and grilling the steaks. Supply chain = buying the meat, keeping it cold, and getting plates to every guest on time. Quality = checking each steak hits medium-rare before it leaves the grill."
      },
      {
       "h": "Manufacturing: raw materials in, finished goods out",
       "list": [
        "<b>Raw materials</b>: The inputs: ingredients, parts, metal, fabric [In]",
        "<b>Production</b>: Workers and machines transform the inputs [Make]",
        "<b>Finished goods</b>: Products ready to sell [Out]"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Manufacturing</b> (also called <b>production</b>) = turning raw materials into finished goods.",
        "The book walks through a small bakery: ingredients get mixed, kneaded, left to rise, and baked. Every manufacturer, from bread to cars, follows the same in → make → out flow.",
        "The more efficiently a business turns inputs into products, the more profit it keeps."
       ],
       "ex": "Making a beat is manufacturing: raw samples and loops go in, you chop, layer, and mix in Logic Pro, and a finished track comes out."
      },
      {
       "h": "Supply chain management: the 6 components",
       "list": [
        "<b>1. Forecasting</b>: Predict how much customers will want, so you don’t make too much or too little <i>For example: A sunscreen brand ramping up before summer</i>",
        "<b>2. Purchasing</b>: Buy raw materials and parts at the best price and schedule when they arrive <i>For example: A bike maker ordering frames and tires</i>",
        "<b>3. Managing Inventory</b>: Keep the right amount of stock on hand while keeping storage costs down <i>For example: A pharmacy tracking flu medicine in winter</i>",
        "<b>4. Warehousing</b>: Store goods safely until they’re needed <i>For example: A sneaker brand’s regional warehouse</i>",
        "<b>5. Routing & Scheduling</b>: Plan the most efficient delivery routes and times <i>For example: A food distributor’s 5 AM truck runs</i>",
        "<b>6. Logistics</b>: Physically move the goods by truck, ship, plane, or train <i>For example: Colombian flowers flown into MIA in cold storage</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Supply chain management (SCM)</b> = overseeing the whole journey, from buying raw materials to delivering the finished product to the customer.",
        "The network includes suppliers, manufacturers, warehouses, transportation companies, distribution centers, and retailers.",
        "The goal: the <b>right quantity</b>, at the <b>right time</b>, at the <b>right cost</b>.",
        "<b>Logistics</b> = transportation, actually moving the goods. <b>Routing & scheduling</b> is the planning before the move. The quiz will try to swap them.",
        "Link to Ch 2: Walmart and IKEA win partly through their supply chains."
       ],
       "ex": "A Caribbean food truck runs all 6: forecast Saturday’s crowd, buy the goat and plantains, track what’s left in the cooler, store it at the commissary, map the route to Wynwood, then drive it there."
      },
      {
       "h": "Managing quality",
       "list": [
        "<b>Catch it late</b> (After the customer has it): Returns and refunds; Bad reviews; Recalls and lost trust",
        "<b>Catch it early</b> (Before it ships): Test against the standard; Fix the process, not just the product; Customers get what they paid for"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Managing quality</b> = making sure goods and services meet the business’s standard of excellence. You’ll also hear it called <b>quality control</b>.",
        "Products get tested before they leave. For a phone: screen brightness, battery life, and camera.",
        "Bad quality costs twice: the refund, then the damaged reputation (Ch 4’s trust hit)."
       ],
       "ex": "Your pre-trade checklist is quality control: setup, level, stop, size. A trade that fails the checklist never leaves the station."
      },
      {
       "h": "How AI helps each OM function",
       "list": [
        "<b>M. Manufacturing</b>: Automates routine and complex tasks, predicts equipment failures, schedules maintenance before a breakdown, and spots inefficiencies in real time <i>For example: Predictive maintenance</i>",
        "<b>S. Supply chain</b>: Forecasts demand more precisely, predicts disruptions, optimizes routes and schedules, and automates routine tasks <i>For example: Rerouting trucks around a storm</i>",
        "<b>Q. Quality</b>: Inspects at high speed and high accuracy, catches patterns in real time, and corrects problems before they spread <i>For example: Cameras checking every bottle cap</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Predictive (proactive) maintenance</b> = fixing a machine <b>before</b> it breaks, because sensors and AI caught the warning signs.",
        "<b>Downtime</b> = time a machine or line isn’t producing. Cutting it is one of the biggest wins in OM.",
        "The book’s video examples include fruit-sorting AI, drone and robot delivery, driverless trucks, and AI fabric inspection. Know them for the quiz; use your own examples in writing.",
        "Same theme as Ch 2 and Ch 5: robots and AI mostly <b>assist</b> workers. The human still runs the line."
       ],
       "ex": "Predictive maintenance is a check-engine light done right: it warns you the alternator is going a week early, not when it dies on I-95 at rush hour."
      }
     ],
     "worked": {
      "setup": "The hinge keeps running out. Which supply chain piece and which AI help?",
      "steps": [
       {
        "do": "Running out of a product when customers want it is a stockout.",
        "why": "It is a managing-inventory problem."
       },
       {
        "do": "Forecast demand from past orders.",
        "why": "Predictive AI reorders earlier."
       }
      ],
      "result": "Inventory, forecast, reorder. A stockout costs sales; an overstock ties up cash."
     },
     "turn": {
      "q": "What do you call running out of a product when customers want to buy it? Type one word.",
      "a": [
       "stockout",
       "stock-out"
      ],
      "hint": "Stock + out.",
      "sol": "A stockout. The opposite problem, too much stock, is overstocking."
     },
     "field": {
      "client": "Product or manufacturing client",
      "ask": "Ask about the thing they are always short of. Forecast it first. It is usually the cheapest AI win."
     },
     "explain": "Describe the six parts of a supply chain in your own words and where AI could help one.",
     "quiz": [
      {
       "q": "Which definition fits operations management?",
       "o": [
        "Promoting products through ads and social media",
        "Planning, organizing, and supervising how a business produces its goods and services",
        "Hiring, paying, and training employees",
        "Managing the company’s investments"
       ],
       "a": 1,
       "why": "OM is about producing goods and services. Ads = marketing, people = HR, investments = finance."
      },
      {
       "q": "Which of these is NOT one of the three OM functions in Fig. 7.1?",
       "o": [
        "Social media marketing",
        "Supply chain management",
        "Managing quality",
        "Manufacturing"
       ],
       "a": 0,
       "why": "The 3 functions: make it, move it, check it. Social media is Ch 6."
      },
      {
       "q": "True or false: Manufacturing means turning raw materials into finished goods.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "That’s the definition. It’s also called production."
      },
      {
       "q": "What is the main goal of supply chain management?",
       "o": [
        "Hiring delivery drivers",
        "Making as many products as possible no matter the demand",
        "Writing ads for each product",
        "Getting the right amount of product to the right place at the right time and cost"
       ],
       "a": 3,
       "why": "Right quantity, right time, right cost."
      },
      {
       "q": "A swimsuit brand uses last year’s sales and this year’s weather outlook to decide how many suits to make. Which SCM component?",
       "o": [
        "Warehousing",
        "Logistics",
        "Forecasting",
        "Purchasing"
       ],
       "a": 2,
       "why": "Predicting demand so you don’t overproduce = forecasting."
      }
     ],
     "cards": [
      [
       "Operations Management",
       "Planning, organizing, and supervising how a business produces its goods and services."
      ],
      [
       "Manufacturing",
       "Turning raw materials into finished goods. Also called production."
      ],
      [
       "Raw materials",
       "The basic inputs a business turns into products."
      ],
      [
       "Supply Chain Management",
       "Overseeing the whole journey from buying raw materials to delivering the product to the customer."
      ],
      [
       "Forecasting",
       "Predicting how much customers will want so you don’t make too much or too little."
      ],
      [
       "Purchasing",
       "Buying raw materials and parts at the best price and scheduling when they arrive."
      ],
      [
       "Managing Inventory",
       "Keeping the right amount of goods on hand while keeping storage costs low."
      ],
      [
       "Warehousing",
       "Storing goods safely until they’re needed."
      ],
      [
       "Logistics",
       "Physically moving goods from place to place: transportation."
      ],
      [
       "Managing Quality",
       "Making sure goods and services meet the business’s standard of excellence."
      ]
     ],
     "best": {
      "t": "The AI Index (yearly report on AI and business)",
      "u": "https://hai.stanford.edu/ai-index",
      "by": "Stanford Institute for Human-Centered AI",
      "tag": "Free",
      "s": "The Stanford AI Index summarizes how businesses use AI in operations. I have not found a verified lecture on supply chain AI yet, so this report is the source for now."
     },
     "refresh": "biz.5-1"
    },
    {
     "id": "5-2",
     "t": "AI in operations: advantages, risks and governments",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 20,
     "img": "media/lesson-business-5-2.jpg",
     "imgAlt": "A brass hard hat and a pair of safety glasses on a leather desk beside a small robotic arm model and a ledger, night library",
     "why": "A factory client wants a robot to pack boxes. It will be faster. But it can also break a rule on safety, cost a job or burn a lot of energy. The class's operations list of pros, cons and ethics is <b>not</b> the same as the HR or marketing list. Part of your skill is not mixing the lists.",
     "learn": [
      {
       "h": "5 advantages of AI in OM (Fig. 7.2)",
       "list": [
        "<b>1. Increased efficiency</b>: Automates repetitive work, speeds up production, cuts downtime",
        "<b>2. Enhanced decision making</b>: Real-time data and analysis for faster, better calls",
        "<b>3. Improved quality control</b>: Catches defects faster and more consistently than manual checks",
        "<b>4. Supply chain optimization</b>: Sharper forecasts, smarter inventory, efficient routes",
        "<b>5. Cost reduction</b>: Less waste, labor, overproduction, stockouts, and storage; predictive maintenance makes equipment last longer"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Hook: <b>“Every Decision Questions Supply Costs”</b> = Efficiency, Decision making, Quality control, Supply chain optimization, Cost reduction.",
        "<b>Stockout</b> = running out of a product when customers want it (Ch 6 called it understocking).",
        "Count check: HR (Ch 5) has <b>8</b> advantages, marketing (Ch 6) has <b>4</b>, operations (Ch 7) has <b>5</b>."
       ],
       "ex": "Same as tightening your trading process: faster execution, better reads, fewer bad fills, a smoother routine, and a lower cost per trade."
      },
      {
       "h": "The other side: 4 disadvantages and 4 ethical concerns",
       "list": [
        "<b>4 disadvantages</b> (What can go wrong): Overdependence on technology: people stop checking the system; Implementation challenges: expensive, complex, and staff need training; Data security risks: connected machines and supply data can be hacked; Accuracy and reliability issues: bad data leads to costly mistakes",
        "<b>4 ethical concerns</b> (What’s right and wrong): Consent and data usage: permission before collecting and using people’s data; Environmental impact: AI and automation use a lot of energy; Job displacement: automation can replace workers’ jobs; Safety and reliability: a machine that fails can cause accidents"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Disadvantages hook: <b>“Over-Investing Squeezes Accuracy”</b> = Overdependence, Implementation, Security, Accuracy & reliability. Marketing (Ch 6) has the same first three but ends with <b>misinterpretation of data</b>.",
        "Ethics hook: <b>“Can Every Job Stay Safe?”</b> = Consent, Environment, Jobs, Safety.",
        "<b>Reliability</b> shows up on both lists. As a disadvantage, it means costly mistakes. As an ethical concern, it means <b>people getting hurt</b>.",
        "<b>Job displacement</b> = people losing their jobs because machines or AI took over the work."
       ],
       "ex": "A trading bot that freezes mid-session costs you money. A factory robot that fails can break someone’s arm. Same failure, much higher stakes."
      },
      {
       "h": "HR vs. marketing vs. operations: same risks, different lists",
       "list": [
        "<b>Ch 5. HR: about employees</b>: Cons: lack of human interaction, over-reliance on algorithms, data security. Ethics: bias, transparency, surveillance, consent.",
        "<b>Ch 6. Marketing: about customers</b>: Cons: overdependence, implementation, data security, misinterpretation of data. Ethics: consent, misuse, transparency, bias, manipulation, accountability.",
        "<b>Ch 7. Operations: about making and moving products</b>: Cons: overdependence, implementation, data security, accuracy and reliability. Ethics: consent, environmental impact, job displacement, safety and reliability."
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "When a question mixes these up, ask who it’s about: <b>employees</b> (HR), <b>customers</b> (marketing), or <b>making and moving products</b> (operations).",
        "Data security is a disadvantage in all three chapters, and <b>consent</b> is on all three ethics lists.",
        "New in Ch 7: <b>environmental impact</b>, <b>job displacement</b>, and <b>safety</b>."
       ]
      },
      {
       "h": "What governments are doing about AI in OM",
       "list": [
        "<b>EU. Europe: Google AI Opportunity Initiative</b>: AI training and skills programs for workers across Europe <i>For example: Problem: job displacement</i>",
        "<b>SG. Singapore</b>: Prime Minister Lawrence Wong’s $2.7B push to retrain and upskill citizens for AI <i>For example: Problem: job displacement</i>",
        "<b>US. OSHA</b>: U.S. guidelines for working safely around robots <i>For example: Problem: workplace safety</i>",
        "<b>ISO. ISO 10218 (parts 1 & 2)</b>: International safety requirements for industrial robots <i>For example: Problem: workplace safety</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Two problems, two kinds of fixes: <b>job displacement</b> → training and upskilling programs; <b>robot safety</b> → safety rules and standards.",
        "<b>OSHA</b> = Occupational Safety and Health Administration, the U.S. agency for workplace safety.",
        "<b>ISO</b> = International Organization for Standardization. It publishes standards companies around the world follow.",
        "The book’s conclusion: businesses use AI responsibly <b>and</b> work with governments on rules that protect workers and limit environmental harm."
       ],
       "ex": "ISO 10218 is like exchange circuit breakers: rules that stop the machine before somebody gets hurt, even if it costs a little speed."
      }
     ],
     "worked": {
      "setup": "A client asks for a predictive maintenance system on their machines. List one benefit and one risk.",
      "steps": [
       {
        "do": "Predictive maintenance uses sensors and AI to fix equipment before it breaks.",
        "why": "Benefit: less downtime."
       },
       {
        "do": "Risk: a wrong prediction.",
        "why": "A missed warning could be a safety event; a false alarm wastes a repair. Keep a person in the loop."
       }
      ],
      "result": "Benefits come from fewer breakdowns; risks come from wrong predictions and data security."
     },
     "turn": {
      "q": "Name one rule or standard the class mentions for worker safety around robots (a US agency, 5 letters).",
      "a": [
       "osha"
      ],
      "hint": "Occupational Safety and Health Administration.",
      "sol": "OSHA. The class also names ISO 10218 for industrial robot safety."
     },
     "field": {
      "client": "Factory or logistics client",
      "ask": "Before any robot or vision system, ask who checks safety rules and who signs off. Say you will document it."
     },
     "explain": "Compare the risks of AI in operations with the risks in HR. What is different?",
     "quiz": [
      {
       "q": "Which of these is one of the five advantages of AI in OM (Fig. 7.2)?",
       "o": [
        "Job displacement",
        "Supply chain optimization",
        "Implementation challenges",
        "Environmental impact"
       ],
       "a": 1,
       "why": "The 5: efficiency, decision making, quality control, supply chain optimization, cost reduction. The rest are cons or ethics."
      },
      {
       "q": "True or false: Predictive maintenance can help equipment last longer, which is part of cost reduction.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Cost reduction includes less waste and longer equipment life."
      },
      {
       "q": "A manufacturer finds that adding AI to its old machines costs far more than planned and its staff need months of training. Which disadvantage?",
       "o": [
        "Implementation challenges",
        "Accuracy and reliability issues",
        "Data security risks",
        "Job displacement"
       ],
       "a": 0,
       "why": "Expensive, complex, and training-heavy = implementation challenges."
      },
      {
       "q": "An AI ordering system is fed wrong inventory counts and orders 10,000 extra parts. Which disadvantage does this show?",
       "o": [
        "Improved quality control",
        "Supply chain optimization",
        "Consent and data usage",
        "Accuracy and reliability issues"
       ],
       "a": 3,
       "why": "Bad data → costly mistakes = accuracy and reliability issues."
      },
      {
       "q": "Which item is an ethical concern of AI in OM, not a disadvantage?",
       "o": [
        "Implementation challenges",
        "Overdependence on technology",
        "Job displacement",
        "Data security risks"
       ],
       "a": 2,
       "why": "Ethics list: consent, environmental impact, job displacement, safety and reliability."
      }
     ],
     "cards": [
      [
       "Predictive maintenance",
       "Using sensors and AI to fix equipment before it breaks."
      ],
      [
       "Downtime",
       "Time a machine or production line isn’t running."
      ],
      [
       "Stockout",
       "Running out of a product when customers want to buy it."
      ],
      [
       "Job displacement",
       "Workers losing their jobs because machines or AI took over the work."
      ],
      [
       "OSHA",
       "Occupational Safety and Health Administration: the U.S. agency for workplace safety."
      ],
      [
       "ISO 10218",
       "The international safety standard for industrial robots, in two parts."
      ]
     ],
     "best": {
      "t": "AI Risk Management Framework (overview page)",
      "u": "https://www.nist.gov/itl/ai-risk-management-framework",
      "by": "U.S. National Institute of Standards and Technology",
      "tag": "Free",
      "s": "NIST's framework is a general risk frame. Use Map and Measure for a physical system like a robot cell."
     },
     "refresh": "biz.5-2"
    },
    {
     "id": "5-3",
     "t": "Corporate finance and AI",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-5-3.jpg",
     "imgAlt": "A brass abacus beside a leather ledger and a gold fountain pen on a dark walnut desk, moonlit library",
     "why": "A client's accountant spends the first week of every month fixing the numbers. Corporate finance is how one company manages its own money: <b>planning, analysis and reporting, risk, and compliance</b>. AI helps by planning faster, flagging odd numbers and writing the first draft of reports, and the rules differ from the finance <i>industry</i> (next lesson).",
     "learn": [
      {
       "h": "Corporate finance and its 4 functions (Fig. 8.1)",
       "list": [
        "<b>1. Financial Planning</b>: Set money goals, build the budget, forecast what’s coming <i>For example: Plan to grow sales 20%, then budget for it</i>",
        "<b>2. Financial Analysis & Reporting</b>: Prepare reports on the company’s financial health and use them to guide decisions <i>For example: A product keeps losing money, so it gets cut</i>",
        "<b>3. Risk Management</b>: Spot and handle uncertainties that could hurt the company’s finances <i>For example: Exchange rates swinging after expanding overseas</i>",
        "<b>4. Regulatory Compliance</b>: Follow financial laws and reporting standards. Not optional <i>For example: Public companies disclosing their financials</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Corporate finance</b> = how a business manages its money: putting resources where they keep the company running today and growing long term.",
        "<b>Financial managers</b> decide where to invest, how to raise money, and how to manage risk.",
        "Regulatory compliance is <b>mandatory</b>. The other three are choices about how well you do them."
       ],
       "ex": "PCM has all four: set a monthly P&L target (planning), review your journal stats every Friday (analysis & reporting), size positions and use stops (risk management), and follow your broker’s and the IRS’s rules (compliance)."
      },
      {
       "h": "How AI helps each corporate finance function",
       "list": [
        "<b>1. Planning</b>: Predictive analytics for sharper forecasts and budgets",
        "<b>2. Analysis & Reporting</b>: Collects data automatically → faster, real-time reports with fewer manual errors",
        "<b>3. Risk Management</b>: Predicts risks from past data, market conditions, and trends, then keeps monitoring",
        "<b>4. Compliance</b>: Tracks regulation changes in real time and helps file accurate reports on time"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Same move as every chapter: AI <b>assists</b> the finance team so people make better calls faster.",
        "Link to Ch 3: <b>garbage in, garbage out</b> still applies. A forecast built on bad numbers is still wrong, just faster.",
        "<b>Accounting</b> = recording, organizing, and reporting a business’s money activity. AI takes over a lot of the data entry."
       ],
       "ex": "Like an auto-journal that pulls every fill from your broker, tags the setup, and pings you when your risk per trade creeps above your rule."
      },
      {
       "h": "Corporate finance: 6 advantages (Fig. 8.2)",
       "list": [
        "<b>1. Increased efficiency & speed</b>: Automates repetitive finance work so it gets done faster",
        "<b>2. Improved accuracy</b>: Fewer manual mistakes in the numbers",
        "<b>3. Enhanced decision making</b>: Better data and analysis behind money decisions",
        "<b>4. Reduced risk</b>: Spots financial risks earlier",
        "<b>5. Increased agility</b>: Tracks regulation changes in real time and adjusts with little human intervention",
        "<b>6. Enhanced security</b>: Flags anomalies like payroll fraud, accounting fraud, and money laundering"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Hook: <b>Fast, Accurate, Smart, Safe, Agile, Secure</b>.",
        "<b>Money laundering</b> = making dirty money look legal by running it through normal-looking transactions.",
        "Careful: this is the <b>corporate finance</b> list. The <b>financial industry</b> list (Fig. 8.4) is different. Block 8 puts them side by side."
       ],
       "ex": "Agility is your setup auto-adjusting the night your broker changes margin rules, instead of you finding out after a margin call."
      },
      {
       "h": "Corporate finance: the other side",
       "list": [
        "<b>2 disadvantages</b> (What can go wrong): Overreliance on technology: system failures and cyber threats can stop the work; High implementation costs",
        "<b>3 ethical concerns</b> (What’s right and wrong): Job displacement: data entry and analysis roles are at risk; reskill people and move them into new roles; Data privacy and security; Transparency and accountability: regulators can’t see inside the algorithm, so trust drops"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Corporate finance has the <b>shortest</b> lists in the chapter: 2 cons, 3 ethical concerns.",
        "The book’s answer to job displacement is Ch 1 vocabulary: <b>reskill</b> people and place them in new roles.",
        "<b>Accountability</b> = being clear about who is responsible when the AI gets it wrong."
       ],
       "ex": "A black-box algo that sizes your trades but can’t explain why is the transparency problem. If it blows up the account, you can’t show the prop firm what went wrong."
      }
     ],
     "worked": {
      "setup": "An AI flags a $48,000 expense that looks like twice the usual amount. What do you do?",
      "steps": [
       {
        "do": "The AI found an anomaly.",
        "why": "It does not say the number is wrong."
       },
       {
        "do": "A person checks the invoice.",
        "why": "AI points, people confirm."
       },
       {
        "do": "Log the result.",
        "why": "A record is part of compliance."
       }
      ],
      "result": "Flag, check, record."
     },
     "turn": {
      "q": "How many functions of corporate finance does the class figure list? Type the number.",
      "a": [
       "4",
       "four"
      ],
      "hint": "Planning, analysis and reporting, risk management, and one more.",
      "sol": "Four: financial planning, financial analysis and reporting, risk management, and compliance."
     },
     "field": {
      "client": "Any client with books to keep",
      "ask": "Ask for last month's close process step by step. The first AI win is usually the repeated check, not the final decision."
     },
     "explain": "Describe one corporate-finance task AI can do and one a person must still do.",
     "quiz": [
      {
       "q": "What is corporate finance?",
       "o": [
        "How a business advertises its products",
        "How a business manages its money so it runs today and grows long term",
        "How a business hires and trains people",
        "How a business ships products"
       ],
       "a": 1,
       "why": "Corporate finance = managing a company’s money and financial activities."
      },
      {
       "q": "Which is NOT one of the four functions of corporate finance (Fig. 8.1)?",
       "o": [
        "Inventory management",
        "Risk management",
        "Financial planning",
        "Regulatory compliance"
       ],
       "a": 0,
       "why": "The 4: planning, analysis & reporting, risk management, compliance. Inventory is operations (Ch 7)."
      },
      {
       "q": "A company sets a goal to grow sales 20% next year, then builds a budget and a forecast to get there. Which function?",
       "o": [
        "Financial analysis & reporting",
        "Regulatory compliance",
        "Risk management",
        "Financial planning"
       ],
       "a": 3,
       "why": "Goals + budget + forecast = financial planning."
      },
      {
       "q": "A Miami company starts selling in Brazil and worries the exchange rate could swing against it. Which function handles that?",
       "o": [
        "Regulatory compliance",
        "Financial planning",
        "Risk management",
        "Financial analysis & reporting"
       ],
       "a": 2,
       "why": "Identifying and handling uncertainties like currency risk = risk management."
      },
      {
       "q": "True or false: For a public company, following financial reporting rules is optional as long as the AI says the numbers look fine.",
       "o": [
        "True",
        "False"
       ],
       "a": 1,
       "why": "Regulatory compliance is <b>mandatory</b>. Public companies have to disclose their financials."
      }
     ],
     "cards": [
      [
       "Corporate finance",
       "How a business manages its money so it runs today and grows long term."
      ],
      [
       "Financial Planning",
       "Setting money goals, budgeting, and forecasting."
      ],
      [
       "Financial Analysis and Reporting",
       "Preparing reports on a company’s financial health and using them to guide decisions."
      ],
      [
       "Risk Management in corporate finance",
       "Spotting and handling uncertainties that could hurt a company’s finances."
      ],
      [
       "Compliance",
       "Following the laws, rules, and standards that apply to a business."
      ],
      [
       "Accounting",
       "Recording, organizing, and reporting a business’s money activity."
      ],
      [
       "Assets",
       "Things a person or business owns that have value."
      ]
     ],
     "best": {
      "t": "Andrew Ng: Artificial Intelligence is the New Electricity",
      "u": "https://www.youtube.com/watch?v=21EiKfQYZXc",
      "by": "Stanford Graduate School of Business",
      "tag": "Free",
      "s": "Andrew Ng's Stanford GSB talk is about where AI creates business value. It is general, not finance-only, and the only business-school source I verified for this unit.",
      "yt": {
       "id": "21EiKfQYZXc",
       "t": "Andrew Ng: Artificial Intelligence is the New Electricity",
       "by": "Stanford Graduate School of Business"
      }
     },
     "refresh": "biz.5-3"
    },
    {
     "id": "5-4",
     "t": "The financial industry: sectors, AI uses and regulators",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 30,
     "img": "media/lesson-business-5-4.jpg",
     "imgAlt": "A brass bank vault door model and a small brass scales on a leather desk beside a stack of coins, moonlit library",
     "why": "You trade your own account, so this one is personal. The U.S. financial industry has <b>seven sectors</b> (banks, insurers, markets and more), uses AI for fraud, trading, lending and customer service, and is watched by many <b>regulators</b>. Fig. 8.2 and Fig. 8.4 look alike but are different lists, and the class exams love the trap.",
     "learn": [
      {
       "h": "The U.S. financial industry: 7 sectors (Fig. 8.3)",
       "list": [
        "<b>1. Commercial banks</b>: Checking, savings, loans, and mortgages",
        "<b>2. Investment banks</b>: Help companies raise money, handle mergers and acquisitions, issue and sell stocks",
        "<b>3. Credit card companies</b>: Issue cards and process card payments",
        "<b>4. Insurance companies</b>: Protect people and businesses against losses for a fee",
        "<b>5. Asset management firms</b>: Invest and manage money for clients",
        "<b>6. The stock market</b>: Where stocks and bonds are bought and sold",
        "<b>7. Fintech</b>: Finance + technology: AI, blockchain, mobile apps"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "<b>Fintech</b> examples: mobile banking apps, personal finance apps, <b>robo-advisors</b>, and digital payments like mobile wallets.",
        "<b>Robo-advisor</b> = an app that builds and manages an investment portfolio automatically, for a fraction of a human advisor’s fee.",
        "<b>Securities</b> = tradable financial assets like stocks and bonds. <b>Brokerage firms</b> buy and sell them for customers.",
        "<b>Blockchain</b> = a shared digital record of transactions that’s very hard to change after the fact."
       ],
       "ex": "Your day touches most of these: your checking account (commercial bank), your card (credit card company), the US500 tracking companies on the stock market, and your broker’s app (fintech)."
      },
      {
       "h": "AI across the financial industry: 8 uses",
       "list": [
        "<b>1. Fraud detection</b>: Flags transactions that don’t fit a customer’s normal pattern <i>For example: A big charge in a country you’ve never visited</i>",
        "<b>2. Risk management</b>: Scores credit risk from credit history, income, and spending; predicts market shifts <i>For example: Loan approvals</i>",
        "<b>3. Trading</b>: Algorithms buy and sell at high speed with little human input <i>For example: Algo execution</i>",
        "<b>4. Decision making</b>: Builds investment lists and analysis for bankers and asset managers <i>For example: A shortlist of stocks to research</i>",
        "<b>5. Financial advising</b>: Robo-advisors give advice at a fraction of the cost of a human <i>For example: Auto-rebalanced portfolios</i>",
        "<b>6. Customer service</b>: Chatbots and virtual assistants answer customers <i>For example: Balance questions at midnight</i>",
        "<b>7. Market surveillance</b>: Watches for unusual volume and price moves that could signal fraud <i>For example: Spotting insider trading</i>",
        "<b>8. Financial operations</b>: Speeds up opening accounts, processing loans, and verifying customers <i>For example: Faster mortgage approvals</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "The book’s examples include a big bank’s chatbot, an exchange using AI to watch for fraud, and AI speeding up mortgage approvals. Know them for the quiz; use your own in writing.",
        "<b>Algorithmic trading</b> = computers placing trades by rules at high speed. That’s the market you trade in every day.",
        "The book’s risk-management video comes with a warning: credit AI can be <b>biased</b>. That shows up again in the ethics list."
       ],
       "ex": "Market surveillance is the exchange’s version of your anomaly alert: volume spikes 10× in a stock right before big news? Somebody may have known early."
      },
      {
       "h": "Financial industry: 6 advantages (Fig. 8.4)",
       "list": [
        "<b>1. Enhanced security</b>: Learns new fraud tactics as criminals change them",
        "<b>2. Improved customer service</b>: Chatbots answer customers 24/7",
        "<b>3. Enhanced risk management</b>: Early warnings, more reliable than traditional methods",
        "<b>4. Improved decision making</b>: Better analysis behind lending and investing",
        "<b>5. Increased customer satisfaction</b>: Personalized services build loyalty",
        "<b>6. Improved efficiency & accuracy</b>: Automates data entry and compliance checks"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Hook: <b>“Safe Service Reduces Doubt, Satisfies Everyone”</b> = Security, Service, Risk management, Decision making, Satisfaction, Efficiency & accuracy.",
        "Two of the six are about <b>customers</b> (service and satisfaction). That’s your clue it’s the industry list: banks serve customers."
       ],
       "ex": "A broker with 24/7 chat, early margin warnings, and fills that are always right is living this whole list."
      },
      {
       "h": "Fig. 8.2 vs. Fig. 8.4: the trap",
       "list": [
        "<b>Corporate finance</b> (Fig. 8.2 · inside one company): Efficiency & speed; Accuracy; Decision making; Reduced risk; Agility; Security",
        "<b>Financial industry</b> (Fig. 8.4 · banks serving customers): Security; Customer service; Risk management; Decision making; Customer satisfaction; Efficiency & accuracy"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Only the <b>industry</b> list has <b>customer service</b> and <b>customer satisfaction</b>.",
        "Only the <b>corporate</b> list has <b>agility</b> and <b>reduced risk</b>.",
        "Both lists have security, decision making, and efficiency/accuracy."
       ],
       "ex": "Two watchlists that share three tickers. The quiz asks which list a ticker is on, so know the ones that only show up on one."
      },
      {
       "h": "Financial industry: 4 disadvantages and 5 ethical concerns",
       "list": [
        "<b>4 disadvantages</b> (What can go wrong): Over-reliance on technology: AI makes mistakes and people stop checking; Complexity and cost of implementation; Cybersecurity vulnerabilities: sensitive financial data makes banks a top target; Regulatory compliance challenges: AI moves faster than the rules",
        "<b>5 ethical concerns</b> (What’s right and wrong): Lack of transparency and explainability; Job displacement: customer service, data entry, some analyst roles; use savings to reskill; Bias and discrimination: monitor and audit the AI; Privacy and data security; Regulatory oversight challenges"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Ethics hook: <b>“Traders Just Buy Pullbacks Right”</b> = Transparency, Jobs, Bias, Privacy, Regulatory oversight.",
        "<b>Explainability</b> = being able to say <b>why</b> the AI made a decision, like why a loan was denied.",
        "<b>Cybersecurity</b> = protecting computers, networks, and data from attacks.",
        "Count check: corporate finance has <b>2 cons + 3 ethics</b>. The financial industry has <b>4 cons + 5 ethics</b>."
       ],
       "ex": "Getting denied for a loan with no reason is the explainability problem. You can’t fix what nobody will explain."
      },
      {
       "h": "Who regulates the U.S. financial industry",
       "list": [
        "<b>Fed. Federal Reserve</b>: The central banking system; examines banks and watches the stability of the whole system",
        "<b>OCC. Office of the Comptroller of the Currency</b>: Inside the U.S. Treasury; charters, regulates, and supervises national banks and federal savings associations",
        "<b>FDIC. Federal Deposit Insurance Corporation</b>: Insures deposits, examines banks, and limits the damage when a bank fails",
        "<b>SEC. Securities and Exchange Commission</b>: Keeps securities markets fair, protects investors, enforces securities laws",
        "<b>CFPB. Consumer Financial Protection Bureau</b>: Protects consumers from unfair, deceptive, or abusive practices",
        "<b>State. State regulators</b>: Oversee state-chartered banks, credit unions, and insurance companies",
        "<b>SRO. FINRA</b>: A self-regulatory organization that writes and enforces rules for brokerage firms and their brokers"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Three layers: <b>federal</b> agencies, <b>state</b> regulators, and <b>self-regulatory organizations (SROs)</b>.",
        "<b>SRO</b> = a non-government group that acts as both regulator and industry representative.",
        "<b>Regulators</b> = organizations that make and enforce the rules for an industry.",
        "The book’s conclusion: government, regulators, and businesses <b>share</b> responsibility for fair, stable, ethical AI in finance."
       ],
       "ex": "The SEC polices the stock market, FINRA polices the brokers, and the FDIC insures the cash in your checking account, not your trading account."
      }
     ],
     "worked": {
      "setup": "An AI denies a customer's loan. Who can ask you to explain why, and what do you need ready?",
      "steps": [
       {
        "do": "Name the consumer regulator.",
        "why": "The CFPB protects consumers from unfair, deceptive or abusive practices."
       },
       {
        "do": "Be able to say why the AI decided what it did.",
        "why": "Explainability: saying why an AI made a specific decision."
       }
      ],
      "result": "In finance, \"the model said so\" is not an answer. Explainability and records are."
     },
     "turn": {
      "q": "Which agency (4 letters) protects consumers from unfair, deceptive or abusive financial practices? Type the acronym.",
      "a": [
       "cfpb"
      ],
      "hint": "Consumer Financial Protection Bureau.",
      "sol": "The CFPB. Other regulators in the class: the Fed, OCC, FDIC, SEC and FINRA."
     },
     "field": {
      "client": "Any fintech, lender or trading client",
      "ask": "Ask who the regulator is before you design anything. Keep logs of every automated decision so someone can explain it."
     },
     "explain": "Pick one financial sector, one AI use and one regulator that watches it.",
     "quiz": [
      {
       "q": "Which advantage is on the corporate finance list (Fig. 8.2) but NOT on the financial industry list (Fig. 8.4)?",
       "o": [
        "Increased agility",
        "Improved customer service",
        "Increased customer satisfaction",
        "Enhanced security"
       ],
       "a": 0,
       "why": "Agility and reduced risk are corporate-only. Customer service and satisfaction are industry-only. Security is on both."
      },
      {
       "q": "Which sector helps companies raise money, handles mergers and acquisitions, and issues stocks?",
       "o": [
        "Commercial banks",
        "Investment banks",
        "Insurance companies",
        "Credit card companies"
       ],
       "a": 1,
       "why": "That’s investment banking."
      },
      {
       "q": "Checking accounts, savings accounts, loans, and mortgages are the core business of:",
       "o": [
        "Commercial banks",
        "The stock market",
        "Asset management firms",
        "Investment banks"
       ],
       "a": 0,
       "why": "Everyday banking = commercial banks."
      },
      {
       "q": "Which of these is a fintech example from the chapter?",
       "o": [
        "A printed stock certificate",
        "A paper checkbook",
        "A bank vault",
        "A robo-advisor app"
       ],
       "a": 3,
       "why": "Fintech examples: mobile banking, personal finance apps, robo-advisors, digital payments."
      },
      {
       "q": "True or false: Fintech means finance combined with technology like AI, blockchain, and mobile apps.",
       "o": [
        "True",
        "False"
       ],
       "a": 0,
       "why": "Finance + technology = fintech."
      }
     ],
     "cards": [
      [
       "Commercial Banks",
       "Banks that offer checking, savings, loans, and mortgages."
      ],
      [
       "Investment Banks",
       "Firms that help companies raise money, handle mergers and acquisitions, and issue stocks."
      ],
      [
       "Insurance Companies",
       "Companies that cover people and businesses against losses in exchange for premiums."
      ],
      [
       "Fintech",
       "Financial technology: finance combined with AI, blockchain, and mobile apps."
      ],
      [
       "Robo-Advisors",
       "Apps that build and manage investment portfolios automatically for a low fee."
      ],
      [
       "Explainability",
       "Being able to say why an AI made a specific decision."
      ],
      [
       "Regulators",
       "Organizations that make and enforce the rules for an industry."
      ],
      [
       "Federal Reserve (Fed)",
       "The U.S. central banking system; examines banks and watches financial stability."
      ],
      [
       "Securities",
       "Tradable financial assets like stocks and bonds."
      ],
      [
       "CFPB",
       "Consumer Financial Protection Bureau: protects consumers from unfair, deceptive, or abusive practices."
      ],
      [
       "FINRA",
       "Financial Industry Regulatory Authority: a self-regulatory organization for brokerage firms."
      ]
     ],
     "best": {
      "t": "The AI Index (yearly report on AI and business)",
      "u": "https://hai.stanford.edu/ai-index",
      "by": "Stanford Institute for Human-Centered AI",
      "tag": "Free",
      "s": "I could not open the Fed's model-risk guidance (its page returned \"not found\"), so I am not linking it. The Stanford AI Index is the source I verified for AI in business."
     },
     "refresh": "biz.5-4"
    }
   ]
  },
  {
   "id": "work",
   "title": "Working with AI: prompts, checking and the two big ideas",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "The class method. Prompting with Role-Context-Constraints-Format, Review-Verify-Refine-Repeat, predictive vs generative AI, Westerman's Law and the Zero Value Axiom.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "The class method. Prompting with Role-Context-Constraints-Format, Review-Verify-Refine-Repeat, predictive vs generative AI, Westerman's Law and the Zero Value Axiom."
     ]
    }
   ],
   "terms": [
    [
     "Role",
     "Which expert the AI should act as."
    ],
    [
     "Context",
     "The specifics only you know."
    ],
    [
     "Constraints",
     "Hard rules on number, length or words to avoid."
    ],
    [
     "Format",
     "The shape of the answer."
    ],
    [
     "Negative constraint",
     "What NOT to do."
    ],
    [
     "Hallucination",
     "The AI confidently making stuff up."
    ],
    [
     "Review",
     "Read the output critically before using it."
    ],
    [
     "Verify",
     "Check facts and sources yourself."
    ],
    [
     "Refine",
     "Improve the prompt with what you learned."
    ],
    [
     "Repeat",
     "Run the loop until the output is right."
    ],
    [
     "Evaluation",
     "Your own written judgment of the AI output."
    ],
    [
     "Predictive AI",
     "Outputs a number or class from past data."
    ]
   ],
   "fde": "How you work with AI is visible in every deliverable. Clients trust the habit of checking.",
   "res": [
    {
     "t": "Prompting 101 (Code w/ Claude)",
     "u": "https://www.youtube.com/watch?v=ysPbXH0LpIE",
     "s": "Prompting 101 (Code w/ Claude)",
     "tag": "Free"
    },
    {
     "t": "AI Fluency: Framework and foundations (course)",
     "u": "https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency",
     "s": "AI Fluency: Framework and foundations (course)",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "“Act as a branding specialist. Give me 10 names for my barbershop. Do NOT use the words cut or fade.” Which part is the negative constraint?",
     "o": [
      "Act as a branding specialist",
      "Give me 10 names",
      "Do NOT use the words cut or fade",
      "for my barbershop"
     ],
     "a": 2,
     "why": "A negative constraint tells the AI what to leave out."
    },
    {
     "q": "What’s missing from “Write a 5-step plan for a business”?",
     "o": [
      "A role and specific details like the business type, city, and budget",
      "Nothing, it’s a strong prompt",
      "A request for JSON",
      "A tone"
     ],
     "a": 0,
     "why": "No role, no context. Generic in, generic out."
    },
    {
     "q": "What does Verify mean in the class method?",
     "o": [
      "Check the output against real sources and ask the AI for its sources",
      "Ask the AI if it is sure",
      "Read it twice",
      "Copy it into a document"
     ],
     "a": 0,
     "why": "Verify means you check it yourself."
    },
    {
     "q": "What are the three parts of every graded AI task in the class?",
     "o": [
      "Question, answer, grade",
      "Prompt, AI response, your evaluation",
      "Draft, edit, final",
      "Role, context, format"
     ],
     "a": 1,
     "why": "The evaluation must be your own opinion in 2 to 3 sentences or more."
    },
    {
     "q": "What does predictive AI output?",
     "o": [
      "A number, class or probability from past data",
      "New paragraphs of text",
      "A new image",
      "A brand new algorithm"
     ],
     "a": 0,
     "why": "Predictive models classify or forecast from past data."
    },
    {
     "q": "Why can an LLM hallucinate?",
     "o": [
      "It is connected to a bad internet",
      "It predicts plausible words, so it can sound sure when it is wrong",
      "It copies a random website",
      "It forgets the question"
     ],
     "a": 1,
     "why": "Plausible is not the same as true."
    },
    {
     "q": "State Westerman's Law in one idea.",
     "o": [
      "Technology changes exponentially, but organizations change step by step",
      "Technology is always cheaper next year",
      "Companies change faster than computers",
      "Data doubles every year"
     ],
     "a": 0,
     "why": "The people and process side is slower than the tech."
    },
    {
     "q": "What is the Zero Value Axiom?",
     "o": [
      "AI costs nothing to run",
      "Technology alone creates no value; value comes from changing the work",
      "Free tools are worthless",
      "AI always saves money"
     ],
     "a": 1,
     "why": "You must fix a real business problem."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "6-1",
     "t": "Prompts that work: Role, Context, Constraints, Format",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Prompting",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-6-1.jpg",
     "imgAlt": "An open leather notebook with a fountain pen and four brass index tabs lined up, beside an old typewriter, moonlit library",
     "why": "A client types \"write a plan for my business\" into an AI tool and gets a generic page. You type a prompt with a <b>role</b>, the <b>context</b> only they know, <b>constraints</b> on length and a <b>format</b>, and get something usable. Generic prompt in, generic answer out.",
     "learn": [
      {
       "h": "The RCCF formula",
       "list": [
        "<b>R. Role</b>: Which expert should the AI be? <i>For example: “Act as a small business consultant”</i>",
        "<b>C. Context</b>: The specifics only you know <i>For example: “Food truck in Wynwood, $30K budget”</i>",
        "<b>C. Constraints</b>: Hard rules on number and length <i>For example: “Exactly 5 steps, under 250 words”</i>",
        "<b>F. Format</b>: The shape of the answer <i>For example: “Numbered list, one cost per step”</i>"
       ]
      },
      {
       "h": "What to remember",
       "list": [
        "Generic prompt in → generic answer out.",
        "Pasting the assignment question as your prompt loses points. Build a real prompt."
       ],
       "ex": "A prompt is an order ticket. “Buy some Dow” is vague. “1 lot US30 at 52,250, stop 52,200, target 52,350” is a constrained prompt."
      },
      {
       "h": "More tools in the kit",
       "list": [
        "<b>Tone:</b> friendly, formal, “for a 5th grader.” Good for softening an email that reads harsh.",
        "<b>Negative constraint:</b> what NOT to do. “Do NOT use the words future, vision, or spark.”",
        "<b>Chaining:</b> the AI stops to ask you something mid-task. “Give 5 subject lines, ask my favorite, then write the email.”",
        "<b>Iterative refinement:</b> start vague, then add details until it’s right.",
        "<b>JSON:</b> a compact data format apps use, written as key: value pairs, like {\"sentiment\": \"Positive\"}.",
        "<b>Hallucination:</b> the AI confidently making stuff up."
       ]
      }
     ],
     "worked": {
      "setup": "Upgrade the prompt \"write a 5-step plan for a business\".",
      "steps": [
       {
        "do": "Add a role.",
        "why": "\"Act as a small business consultant.\""
       },
       {
        "do": "Add the context only you know.",
        "why": "\"Food truck in Wynwood, $30K budget.\""
       },
       {
        "do": "Add constraints and format.",
        "why": "\"Exactly 5 steps, under 250 words. Numbered list, one cost per step.\""
       }
      ],
      "result": "Role, Context, Constraints, Format. Then review, verify, refine, repeat."
     },
     "turn": {
      "q": "Which part of RCCF is \"Exactly 5 steps, under 250 words\"? Type the word.",
      "a": [
       "constraints",
       "constraint"
      ],
      "hint": "Hard rules on number and length.",
      "sol": "Constraints: hard rules on number and length. Format is the shape (a numbered list)."
     },
     "field": {
      "client": "Any client using AI tools",
      "ask": "Give them a one-line RCCF card to put next to their keyboard. It improves answers more than any new tool."
     },
     "explain": "Rewrite a weak prompt of your own with all four parts of RCCF.",
     "quiz": [
      {
       "q": "“Act as a branding specialist. Give me 10 names for my barbershop. Do NOT use the words cut or fade.” Which part is the negative constraint?",
       "o": [
        "Act as a branding specialist",
        "Give me 10 names",
        "Do NOT use the words cut or fade",
        "for my barbershop"
       ],
       "a": 2,
       "why": "A negative constraint tells the AI what to leave out."
      },
      {
       "q": "What’s missing from “Write a 5-step plan for a business”?",
       "o": [
        "A role and specific details like the business type, city, and budget",
        "Nothing, it’s a strong prompt",
        "A request for JSON",
        "A tone"
       ],
       "a": 0,
       "why": "No role, no context. Generic in, generic out."
      },
      {
       "q": "What should you do with every AI output, per the prof’s guide?",
       "o": [
        "Copy it straight into the assignment",
        "Review, verify, refine, repeat",
        "Ask a second AI to grade it",
        "Only check the spelling"
       ],
       "a": 1,
       "why": "AI makes things up fairly often. Always check it."
      },
      {
       "q": "When should you start a new chat?",
       "o": [
        "Every single prompt",
        "When you change to an unrelated topic",
        "Never",
        "Only when the AI crashes"
       ],
       "a": 1,
       "why": "Related steps stay together; new topics get a fresh chat."
      },
      {
       "q": "“Give me 5 subject lines, ask which one I like, then write the email with it.” This is:",
       "o": [
        "Chaining",
        "A negative constraint",
        "A hallucination",
        "JSON"
       ],
       "a": 0,
       "why": "The AI pauses to ask you mid-task = chaining."
      }
     ],
     "cards": [
      [
       "Role",
       "Which expert the AI should act as."
      ],
      [
       "Context",
       "The specifics only you know."
      ],
      [
       "Constraints",
       "Hard rules on number, length or words to avoid."
      ],
      [
       "Format",
       "The shape of the answer."
      ],
      [
       "Negative constraint",
       "What NOT to do."
      ],
      [
       "Hallucination",
       "The AI confidently making stuff up."
      ]
     ],
     "best": {
      "t": "Prompting 101 (Code w/ Claude)",
      "u": "https://www.youtube.com/watch?v=ysPbXH0LpIE",
      "by": "Anthropic on YouTube",
      "tag": "Free",
      "s": "Anthropic's own walkthrough of how to build a strong prompt. The talk is about prompts for real tasks, a good match for RCCF. Whole video, no chapter list.",
      "yt": {
       "id": "ysPbXH0LpIE",
       "start": 223,
       "end": 1335,
       "t": "Prompting 101 (Code w/ Claude)",
       "by": "Anthropic"
      }
     },
     "refresh": "biz.6-1"
    },
    {
     "id": "6-2",
     "t": "Review, Verify, Refine, Repeat: the three-part write-up",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Prompting",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-6-2.jpg",
     "imgAlt": "A brass magnifying glass resting on a printed page covered in red pencil marks beside a fountain pen, leather desk, night library",
     "why": "The class method for every AI task is <b>Review, Verify, Refine, Repeat</b>. Never take output blindly, ask for sources, then improve the prompt. Every graded AI task in the class has three parts: your <b>prompt</b>, the <b>AI response</b> and <b>your own evaluation</b>. The evaluation is where an FDE earns trust: you say what is right, what is wrong, and what you changed.",
     "learn": [
      {
       "h": "The prof’s rules",
       "list": [
        "<b>Review → Verify → Refine → Repeat</b> on every output.",
        "Ask for sources. You can exclude bad ones (“don’t use Reddit”).",
        "<b>New chat for a new topic.</b> Mixed chats confuse the AI; the prof’s own demo broke this way.",
        "Ask the AI to rate your prompt 1–10 and rewrite it.",
        "Privacy: public ChatGPT, Gemini, and regular Copilot send prompts to company servers. MDC’s enterprise Copilot is private. Free tool = you pay with your data."
       ]
      },
      {
       "h": "A framework from Claude Academy",
       "p": [
        "Claude Academy's AI Fluency course teaches a framework of four skills: <b>Delegation, Description, Discernment and Diligence</b>. Discernment, judging what the AI gives you, is the same habit as Verify."
       ]
      },
      {
       "h": "Rule of this trainer",
       "p": [
        "This trainer teaches the method. It never writes your graded work. Follow each class's own AI policy, and never submit what you cannot explain."
       ]
      }
     ],
     "worked": {
      "setup": "An AI says a client's industry grew 40% last year. Apply the method.",
      "steps": [
       {
        "do": "Review: does the claim fit what you know?",
        "why": "It feels high. That is a flag."
       },
       {
        "do": "Verify: ask for the source and open it yourself.",
        "why": "The source says 14%. The AI was wrong."
       },
       {
        "do": "Refine and repeat: ask again with the source pasted in and \"use only this\".",
        "why": "Check the new answer too."
       }
      ],
      "result": "Write the evaluation: what was wrong, how you found it, what you changed."
     },
     "turn": {
      "q": "Type the four words of the class method in order, separated by spaces: Review, ... , ... , Repeat.",
      "a": [
       "review verify refine repeat"
      ],
      "hint": "After Review you check facts. Then you improve the prompt.",
      "sol": "Review, Verify, Refine, Repeat."
     },
     "field": {
      "client": "Any client using AI for reports",
      "ask": "Put the method in the delivery note: \"outputs reviewed and verified by [name]\". It is what separates a professional from a chat user."
     },
     "explain": "Describe a time an AI answer sounded right but was wrong, and how you would have caught it.",
     "quiz": [
      {
       "q": "What does Verify mean in the class method?",
       "o": [
        "Check the output against real sources and ask the AI for its sources",
        "Ask the AI if it is sure",
        "Read it twice",
        "Copy it into a document"
       ],
       "a": 0,
       "why": "Verify means you check it yourself."
      },
      {
       "q": "What are the three parts of every graded AI task in the class?",
       "o": [
        "Question, answer, grade",
        "Prompt, AI response, your evaluation",
        "Draft, edit, final",
        "Role, context, format"
       ],
       "a": 1,
       "why": "The evaluation must be your own opinion in 2 to 3 sentences or more."
      },
      {
       "q": "Why start a new chat for a new topic?",
       "o": [
        "It saves electricity",
        "The AI forgets nothing",
        "Mixed chats confuse the AI",
        "It makes answers longer"
       ],
       "a": 2,
       "why": "The class demo broke when topics were mixed in one chat."
      },
      {
       "q": "A free public AI tool is \"free\". What do you pay with?",
       "o": [
        "Nothing",
        "Your battery",
        "A subscription later",
        "Your data"
       ],
       "a": 3,
       "why": "Public tools send prompts to company servers; only enterprise tools can be private."
      },
      {
       "q": "Which Claude Academy skill is about judging what the AI gives you?",
       "o": [
        "Discernment",
        "Delegation",
        "Description",
        "Diligence"
       ],
       "a": 0,
       "why": "The four are Delegation, Description, Discernment and Diligence."
      }
     ],
     "cards": [
      [
       "Review",
       "Read the output critically before using it."
      ],
      [
       "Verify",
       "Check facts and sources yourself."
      ],
      [
       "Refine",
       "Improve the prompt with what you learned."
      ],
      [
       "Repeat",
       "Run the loop until the output is right."
      ],
      [
       "Evaluation",
       "Your own written judgment of the AI output."
      ]
     ],
     "best": {
      "t": "AI Fluency: Framework and foundations (course)",
      "u": "https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency",
      "by": "Anthropic",
      "tag": "Free",
      "s": "Claude Academy's free AI Fluency course. About four hours total; take it one lesson at a time. It is the source for the four skills named in this lesson."
     },
     "refresh": "biz.6-2"
    },
    {
     "id": "6-3",
     "t": "Predictive vs generative AI, hallucinations and tokens",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "img": "media/lesson-business-6-3.jpg",
     "imgAlt": "Two brass machines on a leather desk: a small adding machine and a small typewriter, with a few loose wooden alphabet tiles between them",
     "why": "A client says, \"Can the AI work out my loan payments?\" You say: a large language model predicts the next word piece, it is not a calculator, so exact math goes to code. Two kinds of AI do two jobs. <b>Predictive</b> AI outputs a number or class from past data. <b>Generative</b> AI (an LLM) writes new text by predicting the next likely word, and can <b>hallucinate</b>.",
     "learn": [
      {
       "h": "Predictive vs generative",
       "list": [
        "<b>Predictive AI</b> outputs a number, class or probability from past data. Example: will this customer cancel?",
        "<b>Generative AI</b> creates new content such as text or images. A <b>large language model (LLM)</b> predicts the next likely word piece.",
        "Because it predicts plausible words, it can give a confident wrong answer when it does not know. That is a <b>hallucination</b>."
       ]
      },
      {
       "h": "Tokens",
       "p": [
        "A <b>token</b> is a small chunk of text a model reads and writes. It is also how API cost is counted: more tokens, more cost."
       ]
      },
      {
       "h": "What to do about it",
       "list": [
        "Use exact tools (rules, SQL, Python) for math and compliance.",
        "Give the model the source text and say \"answer only from this\".",
        "Check what matters before it reaches a customer."
       ]
      }
     ],
     "worked": {
      "setup": "Client: \"Use AI to calculate each customer's late fee.\"",
      "steps": [
       {
        "do": "Is the answer a fixed rule applied to numbers?",
        "why": "Yes. The same input must always give the same output (deterministic)."
       },
       {
        "do": "So the LLM should not do the math.",
        "why": "It can read the messy invoice; code does the fee."
       }
      ],
      "result": "LLM reads, code calculates, a person reviews exceptions. This is the three-tier idea in Unit 7."
     },
     "turn": {
      "q": "What is the word for an AI answer that sounds right but is made up? Type one word.",
      "a": [
       "hallucination",
       "hallucinate",
       "hallucinations"
      ],
      "hint": "It starts with H.",
      "sol": "Hallucination: a confident answer that is not true, because the model predicts plausible words."
     },
     "field": {
      "client": "Any client asking for \"AI math\"",
      "ask": "Split the job: language to the model, exact calculation to code. Explain it with the late-fee example."
     },
     "explain": "Explain predictive and generative AI to a client in two sentences each.",
     "quiz": [
      {
       "q": "What does predictive AI output?",
       "o": [
        "A number, class or probability from past data",
        "New paragraphs of text",
        "A new image",
        "A brand new algorithm"
       ],
       "a": 0,
       "why": "Predictive models classify or forecast from past data."
      },
      {
       "q": "Why can an LLM hallucinate?",
       "o": [
        "It is connected to a bad internet",
        "It predicts plausible words, so it can sound sure when it is wrong",
        "It copies a random website",
        "It forgets the question"
       ],
       "a": 1,
       "why": "Plausible is not the same as true."
      },
      {
       "q": "Why should an LLM not do exact math on a loan application?",
       "o": [
        "It is too fast",
        "Math is illegal for AI",
        "It is not reliable at exact calculation and decisions need an audit trail",
        "It does not know numbers exist"
       ],
       "a": 2,
       "why": "Use a rules engine or code for the math."
      },
      {
       "q": "What is a token?",
       "o": [
        "A password",
        "A type of coin",
        "A user account",
        "A small chunk of text a model reads and writes, also how API cost is counted"
       ],
       "a": 3,
       "why": "More tokens means more cost."
      },
      {
       "q": "What does deterministic mean?",
       "o": [
        "The same input always gives the same output",
        "The output is random",
        "The model learns each time",
        "Humans must approve it"
       ],
       "a": 0,
       "why": "Rules, SQL and math are deterministic."
      }
     ],
     "cards": [
      [
       "Predictive AI",
       "Outputs a number or class from past data."
      ],
      [
       "Generative AI",
       "Creates new content, like text, by prediction."
      ],
      [
       "LLM",
       "Large language model: predicts the next word piece."
      ],
      [
       "Hallucination",
       "A confident, made-up answer."
      ],
      [
       "Token",
       "A chunk of text; the unit API cost is counted in."
      ],
      [
       "Deterministic",
       "Same input, same output, every time."
      ]
     ],
     "best": {
      "t": "AI capabilities and limitations (course)",
      "u": "https://academy.claude.com/courses/ai-capabilities-and-limitations/intro-to-ai-capabilities-and-limitations",
      "by": "Anthropic",
      "tag": "Free",
      "s": "Claude Academy's AI capabilities and limitations course: what models can and can't do, and why they can be confidently wrong. About 3.5 hours, so start with the first lesson.",
      "yt": {
       "id": "phOhGqpXss4",
       "t": "Predictive vs Generative AI: How They Work and When to Use Each",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.6-3"
    },
    {
     "id": "6-4",
     "t": "Westerman's Law and the Zero Value Axiom",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "img": "media/lesson-business-6-4.jpg",
     "imgAlt": "A steep brass staircase model beside a slow-turning brass gear on a leather desk, night library, warm lamp",
     "why": "A client has bought five AI licenses and nobody uses them. The class reader (credited to Dr. George Westerman of MIT Sloan) gives you two sentences for this. <b>Westerman's Law:</b> technology changes exponentially, but organizations change step by step. <b>Zero Value Axiom:</b> technology alone creates no value; value comes from fixing a real business problem and changing how people work. Start with the friction, not the tool.",
     "learn": [
      {
       "h": "Two ideas to say out loud",
       "list": [
        "<b>Westerman's Law:</b> technology moves fast, organizations move slow. The hard part of an AI project is people and process, not the model.",
        "<b>Zero Value Axiom:</b> buying licenses creates nothing. Find where margin or hours are lost first, then pick the simplest tool."
       ]
      },
      {
       "h": "What it means for you",
       "p": [
        "Your first question to a client is never \"which model?\". It is \"where does work get stuck today?\". Statistics in the course reader (like how often transformations fail) are the reader's claims; the class syllabus does not back them, so say \"the reader claims\" if you use one."
       ]
      }
     ],
     "worked": {
      "setup": "Client bought AI licenses and nobody uses them. Run the diagnosis.",
      "steps": [
       {
        "do": "Ask where hours or margin are lost today.",
        "why": "Maybe: quoting takes 2 days."
       },
       {
        "do": "Pick one bounded job.",
        "why": "Quote drafting."
       },
       {
        "do": "Redesign the work around the tool, with the people who do it.",
        "why": "The value comes from the changed process."
       }
      ],
      "result": "Friction first, tool second, people always."
     },
     "turn": {
      "q": "According to the Zero Value Axiom, how much value does technology alone create? Type one word.",
      "a": [
       "zero",
       "none",
       "nothing",
       "0"
      ],
      "hint": "It is in the name.",
      "sol": "Zero. Value comes from fixing a real problem and changing the work."
     },
     "field": {
      "client": "Any client that bought tools",
      "ask": "Ask \"which task got faster or better since you bought it?\". If nothing, you have found your project."
     },
     "explain": "Describe a tool you or someone you know bought that created no value, and what was missing.",
     "quiz": [
      {
       "q": "State Westerman's Law in one idea.",
       "o": [
        "Technology changes exponentially, but organizations change step by step",
        "Technology is always cheaper next year",
        "Companies change faster than computers",
        "Data doubles every year"
       ],
       "a": 0,
       "why": "The people and process side is slower than the tech."
      },
      {
       "q": "What is the Zero Value Axiom?",
       "o": [
        "AI costs nothing to run",
        "Technology alone creates no value; value comes from changing the work",
        "Free tools are worthless",
        "AI always saves money"
       ],
       "a": 1,
       "why": "You must fix a real business problem."
      },
      {
       "q": "What is the first question an FDE should ask?",
       "o": [
        "Which model is newest?",
        "How many licenses can we buy?",
        "Where does work get stuck today?",
        "What does the competitor use?"
       ],
       "a": 2,
       "why": "Start with the friction, not the tool."
      },
      {
       "q": "How should you treat statistics from the course reader?",
       "o": [
        "As facts",
        "As laws",
        "As your own results",
        "As the reader's claims, not proven by the syllabus"
       ],
       "a": 3,
       "why": "Say \"the reader claims\" when you quote one."
      },
      {
       "q": "Who is the reader credited to?",
       "o": [
        "Dr. George Westerman of MIT Sloan",
        "Michael Porter",
        "John Kotter",
        "Andrew Ng"
       ],
       "a": 0,
       "why": "The Enterprise AI Strategy and Implementation Playbook is credited to Westerman."
      }
     ],
     "cards": [
      [
       "Westerman's Law",
       "Tech changes fast, organizations change slowly."
      ],
      [
       "Zero Value Axiom",
       "Technology alone creates no value."
      ],
      [
       "Friction",
       "Where work gets stuck or margin leaks."
      ]
     ],
     "best": {
      "t": "Leading digital transformation (George Westerman)",
      "u": "https://www.youtube.com/watch?v=3OTu5KB7qNU",
      "by": "MIT Sloan School of Management on YouTube",
      "tag": "Free",
      "s": "Westerman himself, 3 minutes, on leading digital transformation. The whole video is the topic.",
      "yt": {
       "id": "3OTu5KB7qNU",
       "t": "Leading digital transformation | George Westerman",
       "by": "MIT Sloan School of Management on YouTube"
      }
     },
     "refresh": "biz.6-4"
    }
   ]
  },
  {
   "id": "plus",
   "title": "Bachelor's+: building and judging AI for a client",
   "lanes": [
    "A",
    "I",
    "L"
   ],
   "sum": "Past the syllabus. Three-tier design, workflows vs agents, RAG, Cost of Being Wrong, unit economics and small t change with Kotter.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Past the syllabus. Three-tier design, workflows vs agents, RAG, Cost of Being Wrong, unit economics and small t change with Kotter."
     ]
    }
   ],
   "terms": [
    [
     "Three-tier hybrid",
     "LLM reads, rules decide, humans sign off on exceptions."
    ],
    [
     "Deterministic",
     "Same input, same output."
    ],
    [
     "Workflow",
     "LLMs and tools on predefined code paths."
    ],
    [
     "Agent",
     "An LLM that directs its own steps and tools."
    ],
    [
     "Human in the loop",
     "A person approves before the output counts."
    ],
    [
     "RAG",
     "Retrieval-augmented generation: answer from retrieved documents."
    ],
    [
     "Chunk",
     "A small piece of a document."
    ],
    [
     "Vector embedding",
     "Text as numbers to search by meaning."
    ],
    [
     "Retrieval",
     "Finding the chunks closest to the question."
    ],
    [
     "Citation",
     "A pointer back to the source of an answer."
    ],
    [
     "Cost of Being Wrong",
     "How bad things get if the AI is wrong; sets AI autonomy."
    ],
    [
     "Human in the loop",
     "A person approves before the output counts."
    ]
   ],
   "fde": "These five lessons are what separates an FDE from someone who uses AI tools.",
   "res": [
    {
     "t": "Building effective agents",
     "u": "https://www.anthropic.com/research/building-effective-agents",
     "s": "Building effective agents",
     "tag": "Free"
    },
    {
     "t": "Kotter's 8 Steps for Leading Change",
     "u": "https://www.youtube.com/watch?v=SGYmPMcgDPg",
     "s": "Kotter's 8 Steps for Leading Change",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What does Tier 1 of the hybrid design do?",
     "o": [
      "The LLM reads messy text and turns it into fields",
      "A human approves loans",
      "A database stores money",
      "Code writes the contract"
     ],
     "a": 0,
     "why": "The model reads and structures."
    },
    {
     "q": "Which tier should do exact math?",
     "o": [
      "The LLM tier",
      "The deterministic rules, database or code tier",
      "The human tier only",
      "None, math is optional"
     ],
     "a": 1,
     "why": "Same input must give the same output."
    },
    {
     "q": "What does RAG do for a business?",
     "o": [
      "Makes the model answer from the company's documents, with citations",
      "Makes the model faster",
      "Trains a new model from scratch",
      "Removes the need for documents"
     ],
     "a": 0,
     "why": "It ties answers to sources."
    },
    {
     "q": "What is a vector embedding?",
     "o": [
      "A spreadsheet formula",
      "Text turned into numbers so you can search by meaning",
      "An encryption key",
      "A kind of chart"
     ],
     "a": 1,
     "why": "It lets search match meaning, not just words."
    },
    {
     "q": "What decides how much autonomy an AI should get?",
     "o": [
      "The cost of being wrong",
      "Its price",
      "Its speed",
      "Its brand"
     ],
     "a": 0,
     "why": "The worse the harm, the less freedom."
    },
    {
     "q": "Which gets more AI autonomy: marketing copy or commercial lending?",
     "o": [
      "Commercial lending",
      "Marketing copy",
      "Both the same",
      "Neither"
     ],
     "a": 1,
     "why": "Lending is high cost of being wrong."
    },
    {
     "q": "What is the formula for net savings of an AI project?",
     "o": [
      "(Hours freed x burdened wage) minus (API cost + infrastructure + oversight)",
      "Hours freed + API cost",
      "Revenue minus rent",
      "Wage divided by hours"
     ],
     "a": 0,
     "why": "It must include the oversight cost."
    },
    {
     "q": "What is a burdened wage?",
     "o": [
      "A low wage",
      "Pay plus the extra costs of employing someone",
      "An hourly rate before taxes only",
      "A bonus"
     ],
     "a": 1,
     "why": "Taxes and benefits are added."
    },
    {
     "q": "What is a \"Small t\" transformation?",
     "o": [
      "A fast pilot on one bounded workflow, about 30 days",
      "A multi-year overhaul",
      "A tiny salary",
      "A typing course"
     ],
     "a": 0,
     "why": "Prove savings, then expand."
    },
    {
     "q": "What is \"Big T\"?",
     "o": [
      "A 30-day pilot",
      "A giant multi-year overhaul",
      "A big team",
      "A big tool"
     ],
     "a": 1,
     "why": "Big T often stalls."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "7-1",
     "t": "Three-tier design: LLM, rules and a human",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 30,
     "img": "media/lesson-business-7-1.jpg",
     "imgAlt": "Three brass levels of a small tiered tray on a leather desk: a paper stack, a gear, and a small gavel, moonlit library",
     "why": "A lender gets 500 loan applications a day, most of them messy PDFs. If an LLM approves them, the risk is huge. If people read them all, it is slow. The class's answer is a <b>three-tier hybrid</b>: Tier 1, the LLM reads the messy text. Tier 2, a rules engine, database or Python does the exact math and compliance. Tier 3, a human signs off on exceptions.",
     "learn": [
      {
       "h": "The three tiers",
       "list": [
        "<b>Tier 1 (LLM):</b> reads messy text and turns it into clean fields.",
        "<b>Tier 2 (rules, database or Python):</b> exact, repeatable math and checks. Deterministic.",
        "<b>Tier 3 (human):</b> approves exceptions and anything high-risk."
       ]
      },
      {
       "h": "Workflows vs agents",
       "p": [
        "Anthropic separates <b>workflows</b>, where LLMs and tools follow predefined code paths, from <b>agents</b>, where the LLM chooses its own steps. Its advice is to find the simplest solution first and add complexity only when it clearly helps."
       ]
      }
     ],
     "worked": {
      "setup": "Design the three tiers for invoice processing.",
      "steps": [
       {
        "do": "Tier 1: the LLM reads a PDF invoice and returns vendor, date, amount, and lines as fields.",
        "why": "It only reads."
       },
       {
        "do": "Tier 2: code checks the vendor is on the list and the amount matches the purchase order.",
        "why": "It decides by rules."
       },
       {
        "do": "Tier 3: anything that fails goes to a person with the reason attached.",
        "why": "Humans see only the exceptions."
       }
      ],
      "result": "The model reads. Code decides. People handle what is left."
     },
     "turn": {
      "q": "Which tier does the exact math and compliance checks? Type the word (LLM, rules, or human).",
      "a": [
       "rules",
       "rules engine",
       "tier 2",
       "code",
       "python",
       "database"
      ],
      "hint": "It must give the same answer every time.",
      "sol": "The rules tier (rules engine, database or Python): deterministic, auditable, repeatable."
     },
     "field": {
      "client": "Lender, clinic, insurer, any messy-paperwork client",
      "ask": "Draw the three tiers on one page before you write any code. Clients sign off faster when they can see where a person stays in charge."
     },
     "explain": "Pick a paperwork-heavy business and describe what each of the three tiers would do.",
     "quiz": [
      {
       "q": "What does Tier 1 of the hybrid design do?",
       "o": [
        "The LLM reads messy text and turns it into fields",
        "A human approves loans",
        "A database stores money",
        "Code writes the contract"
       ],
       "a": 0,
       "why": "The model reads and structures."
      },
      {
       "q": "Which tier should do exact math?",
       "o": [
        "The LLM tier",
        "The deterministic rules, database or code tier",
        "The human tier only",
        "None, math is optional"
       ],
       "a": 1,
       "why": "Same input must give the same output."
      },
      {
       "q": "Who handles exceptions?",
       "o": [
        "The LLM",
        "The database",
        "A human in Tier 3",
        "Nobody"
       ],
       "a": 2,
       "why": "People review what the rules cannot settle."
      },
      {
       "q": "In Anthropic's terms, what is a workflow?",
       "o": [
        "An LLM that picks its own steps",
        "A kind of chatbot",
        "A spreadsheet",
        "LLMs and tools orchestrated through predefined code paths"
       ],
       "a": 3,
       "why": "An agent is where the LLM directs its own process."
      },
      {
       "q": "What is Anthropic's advice on complexity?",
       "o": [
        "Find the simplest solution and add complexity only when needed",
        "Always build an agent",
        "Always use many models",
        "Avoid code"
       ],
       "a": 0,
       "why": "Agentic systems trade cost and latency for performance."
      }
     ],
     "cards": [
      [
       "Three-tier hybrid",
       "LLM reads, rules decide, humans sign off on exceptions."
      ],
      [
       "Deterministic",
       "Same input, same output."
      ],
      [
       "Workflow",
       "LLMs and tools on predefined code paths."
      ],
      [
       "Agent",
       "An LLM that directs its own steps and tools."
      ],
      [
       "Human in the loop",
       "A person approves before the output counts."
      ]
     ],
     "best": {
      "t": "Building more effective AI agents",
      "u": "https://www.youtube.com/watch?v=uhJJgc-0iTQ",
      "by": "Anthropic on YouTube",
      "tag": "Free",
      "s": "Anthropic engineers on building agents, in under 20 minutes. Pair it with the written post \"Building effective agents\".",
      "yt": {
       "id": "uhJJgc-0iTQ",
       "t": "Building more effective AI agents",
       "by": "Anthropic on YouTube"
      }
     },
     "refresh": "biz.7-1"
    },
    {
     "id": "7-2",
     "t": "RAG: answering from your own documents",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Software",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "img": "media/lesson-business-7-2.jpg",
     "imgAlt": "A wall of small brass-labeled wooden drawers with one drawer open showing paper cards, and a magnifying glass on the desk, night library",
     "why": "A law office wants a chatbot that answers staff questions from its own 400 policy documents. A plain LLM will make things up. <b>RAG</b> (retrieval-augmented generation) fixes that: chunk the documents, turn the chunks into vectors, retrieve the best chunks for each question, and make the model answer <b>only from them</b>, with citations back to the source.",
     "learn": [
      {
       "h": "The five steps",
       "list": [
        "<b>Chunk</b> the documents into small pieces.",
        "<b>Embed</b> each chunk: turn text into numbers (a vector embedding) so you can search by meaning.",
        "<b>Retrieve</b> the chunks closest to the question.",
        "<b>Generate</b>: give the model the chunks and tell it to answer only from them.",
        "<b>Cite</b>: show which document each part of the answer came from."
       ]
      },
      {
       "h": "Why businesses like it",
       "p": [
        "It keeps answers tied to the company's own text, so you can check them. It does not remove hallucination. It lowers the risk and gives you something to verify."
       ]
      }
     ],
     "worked": {
      "setup": "Staff ask \"how many vacation days do new hires get?\"",
      "steps": [
       {
        "do": "The question is turned into a vector.",
        "why": "Same space as the chunks."
       },
       {
        "do": "The search returns the two policy chunks closest in meaning.",
        "why": "Retrieved from the HR handbook."
       },
       {
        "do": "The model answers from those chunks and cites \"HR handbook, section 3\".",
        "why": "A person can click and check."
       }
      ],
      "result": "Without retrieval it guesses. With retrieval it answers from the file and shows where."
     },
     "turn": {
      "q": "What do the letters RAG stand for? Type the first word.",
      "a": [
       "retrieval",
       "retrieval-augmented",
       "retrieval augmented generation",
       "retrieval-augmented generation"
      ],
      "hint": "It means finding the right pieces first.",
      "sol": "Retrieval-augmented generation: find relevant pieces, then generate from them."
     },
     "field": {
      "client": "Clients with piles of documents (law, clinic, contractor)",
      "ask": "Offer RAG with citations as your first demo. Test it on 20 real questions and show the failures too."
     },
     "explain": "Explain RAG to a client in four sentences without using the word \"vector\".",
     "quiz": [
      {
       "q": "What does RAG do for a business?",
       "o": [
        "Makes the model answer from the company's documents, with citations",
        "Makes the model faster",
        "Trains a new model from scratch",
        "Removes the need for documents"
       ],
       "a": 0,
       "why": "It ties answers to sources."
      },
      {
       "q": "What is a vector embedding?",
       "o": [
        "A spreadsheet formula",
        "Text turned into numbers so you can search by meaning",
        "An encryption key",
        "A kind of chart"
       ],
       "a": 1,
       "why": "It lets search match meaning, not just words."
      },
      {
       "q": "What is the first step in a RAG pipeline?",
       "o": [
        "Fire the model",
        "Ask the customer",
        "Chunk the documents into small pieces",
        "Cite the source"
       ],
       "a": 2,
       "why": "Chunking comes before embedding."
      },
      {
       "q": "Does RAG completely stop hallucination?",
       "o": [
        "Yes, always",
        "Only on Fridays",
        "Yes, if you pay more",
        "No, it lowers the risk and gives you sources to check"
       ],
       "a": 3,
       "why": "You still verify."
      },
      {
       "q": "Why show citations?",
       "o": [
        "A person can open the source and check the answer",
        "They make text longer",
        "The law requires it everywhere",
        "They train the model"
       ],
       "a": 0,
       "why": "Citations make verification possible."
      }
     ],
     "cards": [
      [
       "RAG",
       "Retrieval-augmented generation: answer from retrieved documents."
      ],
      [
       "Chunk",
       "A small piece of a document."
      ],
      [
       "Vector embedding",
       "Text as numbers to search by meaning."
      ],
      [
       "Retrieval",
       "Finding the chunks closest to the question."
      ],
      [
       "Citation",
       "A pointer back to the source of an answer."
      ]
     ],
     "best": {
      "t": "Building effective agents",
      "u": "https://www.anthropic.com/research/building-effective-agents",
      "by": "Anthropic (Erik Schluntz and Barry Zhang)",
      "tag": "Free",
      "s": "Anthropic's post describes the \"augmented LLM\": a model with retrieval, tools and memory. Read that section for how retrieval fits in. (Not a RAG tutorial; I did not verify one.)",
      "yt": {
       "id": "T-D1OfcDW1M",
       "t": "What is Retrieval-Augmented Generation (RAG)?",
       "by": "IBM Technology"
      }
     },
     "refresh": "biz.7-2"
    },
    {
     "id": "7-3",
     "t": "Cost of Being Wrong and who signs off",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "img": "media/lesson-business-7-3.jpg",
     "imgAlt": "A brass dial gauge with a needle moving from green to red on a leather desk beside a signed paper and a fountain pen, night library",
     "why": "Same AI, three jobs: writing ad copy, routing support email, deciding a loan. How much freedom should it get? The class rule is the <b>Cost of Being Wrong (CoBW)</b>: how bad it is if the AI is wrong decides how much autonomy it gets. Low cost: high autonomy. Medium: AI drafts and a human signs. High (lending, medical): AI only advises and two humans sign.",
     "learn": [
      {
       "h": "Three levels",
       "list": [
        "<b>Low</b> (marketing copy): high AI autonomy, spot checks.",
        "<b>Medium</b> (email routing): AI drafts, a human signs.",
        "<b>High</b> (lending, medical): AI only advises, two humans sign."
       ]
      },
      {
       "h": "Tie to NIST",
       "p": [
        "The NIST AI RMF function <b>Map</b> asks \"what could go wrong and for whom?\". CoBW is the answer you give the <b>Manage</b> function: how much human control to keep."
       ]
      }
     ],
     "worked": {
      "setup": "A clinic wants AI to answer patient questions. Level and control?",
      "steps": [
       {
        "do": "If it is wrong, a patient could be harmed.",
        "why": "High cost of being wrong."
       },
       {
        "do": "So AI only advises. A clinician reviews every medical answer.",
        "why": "Two-person sign-off for anything high-stakes."
       }
      ],
      "result": "Cost of being wrong sets the guardrails before any code is written."
     },
     "turn": {
      "q": "For high cost of being wrong (lending, medical), does the AI decide or only advise? Type one word.",
      "a": [
       "advise",
       "advises",
       "advisory",
       "only advise"
      ],
      "hint": "People make the decision.",
      "sol": "Advise only, with two humans signing."
     },
     "field": {
      "client": "Any client in finance, health or law",
      "ask": "Put a CoBW row in every project plan: task, level, who signs. It is the shortest way to show you understand risk."
     },
     "explain": "Rank three tasks from a business you know by cost of being wrong and say who should sign each.",
     "quiz": [
      {
       "q": "What decides how much autonomy an AI should get?",
       "o": [
        "The cost of being wrong",
        "Its price",
        "Its speed",
        "Its brand"
       ],
       "a": 0,
       "why": "The worse the harm, the less freedom."
      },
      {
       "q": "Which gets more AI autonomy: marketing copy or commercial lending?",
       "o": [
        "Commercial lending",
        "Marketing copy",
        "Both the same",
        "Neither"
       ],
       "a": 1,
       "why": "Lending is high cost of being wrong."
      },
      {
       "q": "What is the medium-cost pattern?",
       "o": [
        "AI decides alone",
        "Two humans sign",
        "AI drafts, a human signs",
        "No AI at all"
       ],
       "a": 2,
       "why": "Example: email routing."
      },
      {
       "q": "What is the high-cost pattern?",
       "o": [
        "AI decides alone",
        "AI drafts, no review",
        "Random sampling",
        "AI advises only and two humans sign"
       ],
       "a": 3,
       "why": "Examples: lending and medical."
      },
      {
       "q": "Which NIST function is about \"what could go wrong and for whom\"?",
       "o": [
        "Map",
        "Govern",
        "Measure",
        "Manage"
       ],
       "a": 0,
       "why": "Map covers context and impact."
      }
     ],
     "cards": [
      [
       "Cost of Being Wrong",
       "How bad things get if the AI is wrong; sets AI autonomy."
      ],
      [
       "Human in the loop",
       "A person approves before the output counts."
      ],
      [
       "Guardrail",
       "A limit that keeps AI inside safe bounds."
      ]
     ],
     "best": {
      "t": "AI RMF 1.0 (NIST AI 100-1, the framework itself)",
      "u": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
      "by": "U.S. National Institute of Standards and Technology",
      "tag": "Free",
      "s": "NIST AI RMF 1.0: read the Manage section for how to respond to risk. About 45 minutes for the whole document; start with the contents."
     },
     "refresh": "biz.7-3"
    },
    {
     "id": "7-4",
     "t": "Unit economics: does the AI pay for itself?",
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
     "img": "media/lesson-business-7-4.jpg",
     "imgAlt": "A brass adding machine, a small stack of gold coins and a fountain pen on a leather ledger, night library, warm lamp",
     "why": "A client says \"this AI will save us time\" and you reply \"how much money is that, after it costs us?\". The class gives one formula: <b>Net savings = (hours freed x burdened wage) minus (API cost + infrastructure + human oversight)</b>. Burdened wage means pay plus the extra cost of employing someone (taxes, benefits). If the net is not clearly positive, the project waits.",
     "learn": [
      {
       "h": "The formula",
       "list": [
        "<b>Savings</b> = hours freed per period x burdened wage.",
        "<b>Cost</b> = API cost + infrastructure + human oversight (the person who checks the AI).",
        "<b>Net savings</b> = savings minus cost.",
        "<b>Payback</b> = how fast the net savings repay what you spent to build."
       ]
      },
      {
       "h": "A caution",
       "p": [
        "The course reader gives a rule of thumb on payback time. It is the reader's claim, not proven by the syllabus, so use it as a starting point and not a promise."
       ]
      }
     ],
     "worked": {
      "setup": "EXAMPLE NUMBERS (not real data): a task frees 40 hours a month at a burdened wage of $30. API cost $60, infrastructure $40, oversight 10 hours at $30.",
      "steps": [
       {
        "do": "Savings: 40 x 30.",
        "why": "$1,200 a month."
       },
       {
        "do": "Costs: 60 + 40 + (10 x 30).",
        "why": "$400 a month."
       },
       {
        "do": "Net: 1,200 minus 400.",
        "why": "$800 a month."
       }
      ],
      "result": "$800 net per month. Notice that oversight is the biggest cost."
     },
     "turn": {
      "q": "Using the same example numbers, savings are $1,200 and costs are $400 per month. What are the net savings? Type the number.",
      "a": [
       "800",
       "$800",
       "800 dollars"
      ],
      "hint": "Subtract.",
      "sol": "$800 a month."
     },
     "field": {
      "client": "Any client asking \"is it worth it?\"",
      "ask": "Fill the formula with the client's own numbers on a call. Always include the oversight line; leaving it out is the usual mistake."
     },
     "explain": "Choose a task from a business you know and estimate savings and costs with the formula, labeling guesses as guesses.",
     "quiz": [
      {
       "q": "What is the formula for net savings of an AI project?",
       "o": [
        "(Hours freed x burdened wage) minus (API cost + infrastructure + oversight)",
        "Hours freed + API cost",
        "Revenue minus rent",
        "Wage divided by hours"
       ],
       "a": 0,
       "why": "It must include the oversight cost."
      },
      {
       "q": "What is a burdened wage?",
       "o": [
        "A low wage",
        "Pay plus the extra costs of employing someone",
        "An hourly rate before taxes only",
        "A bonus"
       ],
       "a": 1,
       "why": "Taxes and benefits are added."
      },
      {
       "q": "Which cost is easy to forget?",
       "o": [
        "Electricity",
        "Parking",
        "Human oversight",
        "Pens"
       ],
       "a": 2,
       "why": "Someone must check the AI."
      },
      {
       "q": "What does payback measure?",
       "o": [
        "How big the model is",
        "How many users there are",
        "How fast the AI answers",
        "How fast net savings repay the cost of building"
       ],
       "a": 3,
       "why": "Shorter payback is better."
      },
      {
       "q": "How should you treat the reader's payback target?",
       "o": [
        "As the reader's claim, a starting point",
        "As a law",
        "As a promise to the client",
        "As a syllabus rule"
       ],
       "a": 0,
       "why": "The syllabus does not back it."
      }
     ],
     "cards": [
      [
       "Net savings",
       "(Hours freed x burdened wage) minus costs."
      ],
      [
       "Burdened wage",
       "Pay plus taxes and benefits."
      ],
      [
       "Payback",
       "Time for net savings to repay the build cost."
      ],
      [
       "Human oversight",
       "The cost of the person who checks the AI."
      ]
     ],
     "best": {
      "t": "Andrew Ng: Artificial Intelligence is the New Electricity",
      "u": "https://www.youtube.com/watch?v=21EiKfQYZXc",
      "by": "Stanford Graduate School of Business",
      "tag": "Free",
      "s": "Andrew Ng's Stanford GSB talk on where AI creates business value. It is not a spreadsheet tutorial, so use the formula above for the math.",
      "yt": {
       "id": "21EiKfQYZXc",
       "start": 1831,
       "end": 2239,
       "t": "Andrew Ng: Artificial Intelligence is the New Electricity",
       "by": "Stanford Graduate School of Business"
      }
     },
     "refresh": "biz.7-4"
    },
    {
     "id": "7-5",
     "t": "Small t change and Kotter's 8 steps",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "img": "media/lesson-business-7-5.jpg",
     "imgAlt": "A small brass lever and a large brass wheel on a leather desk beside eight small numbered brass tokens in a row, night library",
     "why": "A client wants to \"transform the whole company with AI\" in one big project. Most of those stall. The class says: run a <b>\"small t\" pilot</b>, a 30-day test on one bounded workflow, prove the savings, then expand. \"Big T\" is the giant multi-year overhaul. Kotter's eight steps give you the language for leading the change.",
     "learn": [
      {
       "h": "Small t vs Big T",
       "list": [
        "<b>Small t:</b> a fast pilot on one workflow, about 30 days.",
        "<b>Big T:</b> a giant multi-year overhaul.",
        "Prove the savings, then expand. Westerman's Law is why: people change slowly, so change in steps."
       ]
      },
      {
       "h": "Kotter's 8 steps",
       "list": [
        "1. Create a sense of urgency.",
        "2. Build a guiding coalition.",
        "3. Form a strategic vision.",
        "4. Enlist a volunteer army.",
        "5. Enable action by removing barriers.",
        "6. Generate short-term wins.",
        "7. Sustain acceleration.",
        "8. Institute change in the culture."
       ]
      }
     ],
     "worked": {
      "setup": "Plan a 30-day pilot for a clinic that wants AI to draft appointment reminders.",
      "steps": [
       {
        "do": "Pick one bounded workflow: reminders for one doctor.",
        "why": "Small t."
       },
       {
        "do": "Name a champion and a stop rule.",
        "why": "Coalition and guardrail."
       },
       {
        "do": "Measure hours saved and no-shows after 30 days.",
        "why": "A short-term win you can show."
       }
      ],
      "result": "Show the number, then ask to expand. That is step 6 in action."
     },
     "turn": {
      "q": "How many steps are in Kotter's model of leading change? Type the number.",
      "a": [
       "8",
       "eight"
      ],
      "hint": "It is in the lesson title.",
      "sol": "Eight."
     },
     "field": {
      "client": "Any client wanting a big AI program",
      "ask": "Offer a 30-day pilot with one measurable result and a clear stop rule before the big plan."
     },
     "explain": "Describe a small t pilot you would run in a business you know, with the one number you would measure.",
     "quiz": [
      {
       "q": "What is a \"Small t\" transformation?",
       "o": [
        "A fast pilot on one bounded workflow, about 30 days",
        "A multi-year overhaul",
        "A tiny salary",
        "A typing course"
       ],
       "a": 0,
       "why": "Prove savings, then expand."
      },
      {
       "q": "What is \"Big T\"?",
       "o": [
        "A 30-day pilot",
        "A giant multi-year overhaul",
        "A big team",
        "A big tool"
       ],
       "a": 1,
       "why": "Big T often stalls."
      },
      {
       "q": "Which Kotter step comes first?",
       "o": [
        "Institute change",
        "Generate short-term wins",
        "Create a sense of urgency",
        "Sustain acceleration"
       ],
       "a": 2,
       "why": "Urgency starts the model."
      },
      {
       "q": "Which Kotter step is about showing early results?",
       "o": [
        "Form a vision",
        "Build a coalition",
        "Remove barriers",
        "Generate short-term wins"
       ],
       "a": 3,
       "why": "Step 6."
      },
      {
       "q": "Why does Westerman's Law favor small t?",
       "o": [
        "Organizations change step by step, so change in small steps",
        "Technology is slow",
        "Pilots are cheap",
        "Big projects are illegal"
       ],
       "a": 0,
       "why": "People and process are the slow part."
      }
     ],
     "cards": [
      [
       "Small t",
       "A fast 30-day pilot on one workflow."
      ],
      [
       "Big T",
       "A giant multi-year overhaul."
      ],
      [
       "Kotter's 8 steps",
       "A model for leading change, from urgency to culture."
      ],
      [
       "Short-term win",
       "An early, visible result that builds support."
      ]
     ],
     "best": {
      "t": "Kotter's 8 Steps for Leading Change",
      "u": "https://www.youtube.com/watch?v=SGYmPMcgDPg",
      "by": "Kotter on YouTube",
      "tag": "Free",
      "s": "Kotter's own 4-minute summary of the 8 steps. The whole video is the topic.",
      "yt": {
       "id": "SGYmPMcgDPg",
       "t": "Kotter's 8 Steps for Leading Change",
       "by": "Kotter on YouTube"
      }
     },
     "refresh": "biz.7-5"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: client discovery template and case files",
   "lanes": [
    "L",
    "S"
   ],
   "sum": "Your FDE build: a one-page client discovery template (problem, data, success metric, ROI) plus case files for David, Mr. Wood and Twin Capture Kit using only facts in the project files.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Your FDE build: a one-page client discovery template (problem, data, success metric, ROI) plus case files for David, Mr. Wood and Twin Capture Kit using only facts in the project files."
     ]
    }
   ],
   "terms": [
    [
     "Problem",
     "What is stuck, for whom, how often."
    ],
    [
     "Data",
     "What exists, where, how clean, who owns it."
    ],
    [
     "Success metric",
     "One number, a target and a window."
    ],
    [
     "ROI",
     "Net savings or revenue minus cost."
    ],
    [
     "Unknowns",
     "What you could not find out."
    ],
    [
     "Case file",
     "A write-up of one client: facts, gaps, plan."
    ],
    [
     "Unknown",
     "A fact you must ask the client for."
    ],
    [
     "Consent",
     "Written permission to use someone's face, voice or data."
    ],
    [
     "MCP",
     "Model Context Protocol: a way for an AI to use tools and data."
    ],
    [
     "Read-only",
     "Can look, cannot change."
    ],
    [
     "Case file",
     "Facts, gaps and plan for one client."
    ],
    [
     "AI twin",
     "A synthetic copy of a person's look or voice."
    ]
   ],
   "fde": "Bring this page to every first meeting and to interviews.",
   "res": [
    {
     "t": "User needs and defining success",
     "u": "https://pair.withgoogle.com/chapter/user-needs/",
     "s": "User needs and defining success",
     "tag": "Free"
    },
    {
     "t": "AI Fluency collection",
     "u": "https://academy.claude.com/collections/ai-fluency",
     "s": "AI Fluency collection",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What are the four boxes of the discovery template?",
     "o": [
      "Problem, data, success metric, ROI",
      "Plan, organize, lead, control",
      "Govern, map, measure, manage",
      "Role, context, constraints, format"
     ],
     "a": 0,
     "why": "These four come from the FDE curriculum plan."
    },
    {
     "q": "What should you do if the data box is empty?",
     "o": [
      "Build anyway",
      "Find out what data exists before building",
      "Buy a bigger model",
      "Skip to ROI"
     ],
     "a": 1,
     "why": "No data, no project."
    },
    {
     "q": "What do the project files say David's project includes?",
     "o": [
      "A walk-through gallery tour and a talking AI David",
      "A mobile game",
      "An online store with payments",
      "A trading bot"
     ],
     "a": 0,
     "why": "Those are the two named features."
    },
    {
     "q": "Which template boxes are blank in the files?",
     "o": [
      "None",
      "Success metric and ROI (and the goal in Problem)",
      "Only Data",
      "Only the name"
     ],
     "a": 1,
     "why": "No targets, prices or goals are recorded."
    },
    {
     "q": "What do the files say is planned for Mr. Wood in Databases?",
     "o": [
      "A customer and job database that Claude queries through MCP",
      "A mobile game",
      "A trading journal",
      "A website for David"
     ],
     "a": 0,
     "why": "It is a plan, not finished work."
    },
    {
     "q": "What is the planned Computer Vision build tied to Mr. Wood?",
     "o": [
      "A voice assistant",
      "An image tagger for floor types",
      "A chatbot",
      "A payments app"
     ],
     "a": 1,
     "why": "The curriculum offers floor types (Mr. Wood) or art styles (David)."
    },
    {
     "q": "How do the project files describe Twin Capture Kit?",
     "o": [
      "An AI-twin capture app for clients, consent and photo, voice and video checks",
      "A trading bot",
      "A spreadsheet tool",
      "A gallery site"
     ],
     "a": 0,
     "why": "It is listed as your own app."
    },
    {
     "q": "Which unit lessons apply most to twin capture?",
     "o": [
      "Unit 5: supply chain",
      "Unit 3: bias, deepfakes, consent and NIST",
      "Unit 2: POLC only",
      "None"
     ],
     "a": 1,
     "why": "Faces and voices need responsible-AI care."
    },
    {
     "q": "What is the capstone deliverable?",
     "o": [
      "A one-page client discovery template",
      "A 20-page essay",
      "A working model",
      "A slide deck of AI news"
     ],
     "a": 0,
     "why": "It is the FDE build for GEB 1432."
    },
    {
     "q": "What goes in a box you cannot fill with a client fact?",
     "o": [
      "A guess",
      "UNKNOWN",
      "A number from another client",
      "Nothing"
     ],
     "a": 1,
     "why": "Honest blanks are better than invented numbers."
    }
   ],
   "teach": "Explain this unit to a client who has never studied business: what does each lesson let them decide?",
   "lessons": [
    {
     "id": "8-1",
     "t": "The client discovery template: problem, data, metric, ROI",
     "tags": [
      "FDE"
     ],
     "skill": "Discovery",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 30,
     "img": "media/lesson-business-8-1.jpg",
     "imgAlt": "A leather folio open to a blank four-box form drawn in ink, a fountain pen, and a brass paperweight on a dark desk, night library",
     "why": "This is your FDE build for this class: a one-page <b>client discovery template</b> with four boxes. <b>Problem</b> (what is stuck, for whom), <b>Data</b> (what exists, where, how clean), <b>Success metric</b> (the number that says it worked), and <b>ROI</b> (does it pay for itself, using the Unit 7 formula). If a box is empty, you do not start building. You go find the answer.",
     "learn": [
      {
       "h": "The four boxes",
       "list": [
        "<b>Problem:</b> one sentence. Who is stuck, doing what, how often.",
        "<b>Data:</b> what the client already has, where it lives, who owns it, how clean it is, whether using it needs consent.",
        "<b>Success metric:</b> one measurable number and how you will measure it.",
        "<b>ROI:</b> net savings or extra revenue, minus cost, using the formula from 7-4."
       ]
      },
      {
       "h": "Two extras every FDE adds",
       "list": [
        "<b>Cost of Being Wrong:</b> low, medium or high, and who signs.",
        "<b>Unknowns:</b> a list of what you could not find out, so nobody guesses later."
       ]
      },
      {
       "h": "Where it fits",
       "p": [
        "Google's People + AI guidebook has a chapter on user needs and defining success, which asks whether AI is the right tool at all."
       ]
      }
     ],
     "worked": {
      "setup": "EXAMPLE, not a real client: a corner bakery says \"we waste bread\".",
      "steps": [
       {
        "do": "Problem: unsold bread is thrown out each evening. Owner does the ordering by memory.",
        "why": "One sentence."
       },
       {
        "do": "Data: 6 months of daily sales on paper receipts; no digital record yet.",
        "why": "The data is not ready. Unknown: how many receipts are legible."
       },
       {
        "do": "Metric: unsold loaves per day, from 18 to 9 in 30 days.",
        "why": "A number and a window."
       },
       {
        "do": "ROI: loaves saved x cost per loaf, minus the tool's cost and 1 hour a week of oversight.",
        "why": "Use the 7-4 formula."
       }
      ],
      "result": "Notice the unknown in Data. A good template shows where you are guessing."
     },
     "turn": {
      "q": "In the bakery example, which box is \"unsold loaves per day, from 18 to 9 in 30 days\"? Type two words.",
      "a": [
       "success metric",
       "metric",
       "successmetric"
      ],
      "hint": "It is the number that says it worked.",
      "sol": "Success metric: a measurable number with a target and a time window."
     },
     "field": {
      "client": "Every first call with a client",
      "ask": "Fill the four boxes on the call. If you cannot, the next step is another question, not another tool."
     },
     "explain": "Fill in the four boxes in one sentence each for a small business you know. Mark each unknown.",
     "quiz": [
      {
       "q": "What are the four boxes of the discovery template?",
       "o": [
        "Problem, data, success metric, ROI",
        "Plan, organize, lead, control",
        "Govern, map, measure, manage",
        "Role, context, constraints, format"
       ],
       "a": 0,
       "why": "These four come from the FDE curriculum plan."
      },
      {
       "q": "What should you do if the data box is empty?",
       "o": [
        "Build anyway",
        "Find out what data exists before building",
        "Buy a bigger model",
        "Skip to ROI"
       ],
       "a": 1,
       "why": "No data, no project."
      },
      {
       "q": "What makes a good success metric?",
       "o": [
        "A good feeling",
        "A long report",
        "A number, a target and a time window",
        "Happy customers, in general"
       ],
       "a": 2,
       "why": "\"18 to 9 loaves in 30 days\" is measurable."
      },
      {
       "q": "Why list unknowns?",
       "o": [
        "To look unsure",
        "To fill space",
        "To avoid the client",
        "So nobody guesses later"
       ],
       "a": 3,
       "why": "It shows where you guessed."
      },
      {
       "q": "Which formula do you use for the ROI box?",
       "o": [
        "Net savings from Lesson 7-4",
        "Westerman's Law",
        "The POLC list",
        "RCCF"
       ],
       "a": 0,
       "why": "Savings minus cost, including oversight."
      }
     ],
     "cards": [
      [
       "Problem",
       "What is stuck, for whom, how often."
      ],
      [
       "Data",
       "What exists, where, how clean, who owns it."
      ],
      [
       "Success metric",
       "One number, a target and a window."
      ],
      [
       "ROI",
       "Net savings or revenue minus cost."
      ],
      [
       "Unknowns",
       "What you could not find out."
      ]
     ],
     "best": {
      "t": "User needs and defining success",
      "u": "https://pair.withgoogle.com/chapter/user-needs/",
      "by": "Google PAIR",
      "tag": "Free",
      "s": "Google's guidebook chapter on user needs and defining success. Use its questions to test a \"Problem\" box."
     },
     "refresh": "biz.8-1"
    },
    {
     "id": "8-2",
     "t": "Case file: David Banegas art gallery",
     "tags": [
      "FDE"
     ],
     "skill": "Discovery",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 25,
     "img": "media/lesson-business-8-2.jpg",
     "imgAlt": "A small white-walled gallery room model with tiny framed canvases and a spotlight on a leather desk, night library, warm lamp",
     "why": "This is your first client. The project files show an art gallery website for David Banegas: a walk-through 3D gallery tour and a talking AI version of David. Real case files only use real facts, so this lesson separates <b>what the project files say</b> from <b>what is still unknown</b> and fills the template with both.",
     "learn": [
      {
       "h": "Facts in the project files",
       "list": [
        "Client: David Banegas, art gallery site. The project list calls it the first client.",
        "What exists: a gallery page with a walk-through gallery tour and a talking AI David.",
        "The page has sections named Works, Impact Editions, Art Lab and Visit the studio.",
        "Planned in the curriculum: a one-page scope doc for the gallery (the Writing Room client-writing unit) and an image tagger by art style (CAI 2840C)."
       ]
      },
      {
       "h": "Gaps: not in the project files",
       "list": [
        "<b>Problem:</b> what David wants the site to achieve (sales, visits, press) is not written down.",
        "<b>Data:</b> how many works, who owns the images, and who agreed to the talking AI are not recorded.",
        "<b>Success metric:</b> no target is recorded.",
        "<b>ROI:</b> no price, hours or revenue are recorded.",
        "Consent for using David's voice or likeness in the talking AI is not in the files. Treat it as an open question."
       ]
      }
     ],
     "worked": {
      "setup": "Fill the discovery template using only what the files say.",
      "steps": [
       {
        "do": "Problem: UNKNOWN. Ask David what a good result looks like.",
        "why": "Never guess a goal for a client."
       },
       {
        "do": "Data: the gallery images and the site exist. UNKNOWN: ownership, number of works, consent.",
        "why": "Part known, part unknown."
       },
       {
        "do": "Metric and ROI: UNKNOWN.",
        "why": "The first meeting must produce these two."
       }
      ],
      "result": "A template with honest blanks is more useful than a full one with invented numbers."
     },
     "turn": {
      "q": "The files do not say what David wants the site to achieve. Which template box is that gap in? Type one word.",
      "a": [
       "problem"
      ],
      "hint": "It is the first box.",
      "sol": "Problem. The site exists, but the goal is not written down."
     },
     "field": {
      "client": "David Banegas (first client)",
      "ask": "Ask for his goal in his words, get written consent for any use of his voice or face, and agree on one number to track before adding more features."
     },
     "explain": "Write the five questions you would ask David in your first meeting.",
     "quiz": [
      {
       "q": "What do the project files say David's project includes?",
       "o": [
        "A walk-through gallery tour and a talking AI David",
        "A mobile game",
        "An online store with payments",
        "A trading bot"
       ],
       "a": 0,
       "why": "Those are the two named features."
      },
      {
       "q": "Which template boxes are blank in the files?",
       "o": [
        "None",
        "Success metric and ROI (and the goal in Problem)",
        "Only Data",
        "Only the name"
       ],
       "a": 1,
       "why": "No targets, prices or goals are recorded."
      },
      {
       "q": "What should you do about an unknown?",
       "o": [
        "Make a reasonable guess",
        "Copy a number from another client",
        "Mark it as unknown and ask the client",
        "Skip it"
       ],
       "a": 2,
       "why": "Never invent facts for a client."
      },
      {
       "q": "What is an open question about the talking AI?",
       "o": [
        "Its color",
        "Its age",
        "Its font",
        "Written consent for David's voice and likeness"
       ],
       "a": 3,
       "why": "Consent is not in the files. Lesson 3-3 covers why it matters."
      },
      {
       "q": "What does the curriculum plan for David in Semester 1?",
       "o": [
        "A one-page scope doc for the gallery",
        "A cloud migration",
        "A new database",
        "A stock chart"
       ],
       "a": 0,
       "why": "It comes from the Writing Room client-writing unit."
      }
     ],
     "cards": [
      [
       "Case file",
       "A write-up of one client: facts, gaps, plan."
      ],
      [
       "Unknown",
       "A fact you must ask the client for."
      ],
      [
       "Consent",
       "Written permission to use someone's face, voice or data."
      ]
     ],
     "best": {
      "t": "User needs and defining success",
      "u": "https://pair.withgoogle.com/chapter/user-needs/",
      "by": "Google PAIR",
      "tag": "Free",
      "s": "Use Google's user-needs chapter to prepare David's discovery meeting: who is the gallery for and what does success look like."
     },
     "refresh": "biz.8-2"
    },
    {
     "id": "8-3",
     "t": "Case file: Mr. Wood (customer and job database, floor tagger)",
     "tags": [
      "FDE"
     ],
     "skill": "Discovery",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 20,
     "img": "media/lesson-business-8-3.jpg",
     "imgAlt": "A stack of oak floorboard sample strips fanned on a leather desk beside a ledger, a brass ruler and a small tablet, night library",
     "why": "The curriculum names Mr. Wood in two future builds: a customer and job database that Claude can query, and an image tagger for floor types. That is all the project files say. This case file is short on purpose, because the honest answer to \"what is Mr. Wood's problem?\" is \"not recorded yet\".",
     "learn": [
      {
       "h": "Facts in the project files",
       "list": [
        "Planned for Databases (CGS 1540C): a customer and job database for Mr. Wood, queried by Claude through MCP.",
        "Planned for Computer Vision (CAI 2840C): an image tagger for floor types (Mr. Wood) or art styles (David).",
        "Both are marked as plans, not finished work."
       ]
      },
      {
       "h": "Gaps: not in the project files",
       "list": [
        "What kind of business it is, how many customers and jobs, and where the data lives today.",
        "What problem the database solves, and how it is measured.",
        "Whether customer data may be shared with an AI tool, and how consent is handled."
       ]
      },
      {
       "h": "How to use this file",
       "p": [
        "Treat it as a to-do list of questions for the discovery meeting. As you learn real facts, add them with the date and source, and keep unknowns marked."
       ]
      }
     ],
     "worked": {
      "setup": "Prepare the first discovery meeting from this file.",
      "steps": [
       {
        "do": "Problem: ask \"What takes you the most time each week?\"",
        "why": "Open question, no assumptions."
       },
       {
        "do": "Data: ask to see the current records (paper, spreadsheet, phone).",
        "why": "Look before promising."
       },
       {
        "do": "Metric and ROI: ask how many hours the work takes and what they are worth.",
        "why": "You need them for the 7-4 formula."
       }
      ],
      "result": "The meeting plan is just the template, turned into questions."
     },
     "turn": {
      "q": "What does Claude use to query the planned customer and job database, according to the plan? Type the 3-letter acronym.",
      "a": [
       "mcp"
      ],
      "hint": "Model Context Protocol.",
      "sol": "MCP, the Model Context Protocol. It is a plan for Semester 2, not yet built."
     },
     "field": {
      "client": "Mr. Wood",
      "ask": "Before building, record where customer data lives and whether customers agreed to its use. Offer a read-only prototype first."
     },
     "explain": "Write the first three questions for Mr. Wood in plain language.",
     "quiz": [
      {
       "q": "What do the files say is planned for Mr. Wood in Databases?",
       "o": [
        "A customer and job database that Claude queries through MCP",
        "A mobile game",
        "A trading journal",
        "A website for David"
       ],
       "a": 0,
       "why": "It is a plan, not finished work."
      },
      {
       "q": "What is the planned Computer Vision build tied to Mr. Wood?",
       "o": [
        "A voice assistant",
        "An image tagger for floor types",
        "A chatbot",
        "A payments app"
       ],
       "a": 1,
       "why": "The curriculum offers floor types (Mr. Wood) or art styles (David)."
      },
      {
       "q": "Which facts are NOT in the project files?",
       "o": [
        "His name",
        "The class code",
        "His problem, data, metric and consent",
        "The tool name"
       ],
       "a": 2,
       "why": "All of those must come from him."
      },
      {
       "q": "What is the safest first prototype for a client database?",
       "o": [
        "One that deletes old rows",
        "One with no logins",
        "One with the AI free to edit",
        "A read-only version"
       ],
       "a": 3,
       "why": "Read-only means a wrong answer cannot damage data."
      },
      {
       "q": "Where should new facts be recorded?",
       "o": [
        "In the case file, with the date and source",
        "Only in your head",
        "In a random chat",
        "Nowhere"
       ],
       "a": 0,
       "why": "So you can show where each fact came from."
      }
     ],
     "cards": [
      [
       "MCP",
       "Model Context Protocol: a way for an AI to use tools and data."
      ],
      [
       "Read-only",
       "Can look, cannot change."
      ],
      [
       "Case file",
       "Facts, gaps and plan for one client."
      ]
     ],
     "best": {
      "t": "Data collection and evaluation",
      "u": "https://pair.withgoogle.com/chapter/data-collection/",
      "by": "Google PAIR",
      "tag": "Free",
      "s": "Google's data-collection chapter covers how to source, prepare and document data. Use it for the first look at Mr. Wood's records."
     },
     "refresh": "biz.8-3"
    },
    {
     "id": "8-4",
     "t": "Case file: Twin Capture Kit and consent",
     "tags": [
      "FDE"
     ],
     "skill": "Responsible AI",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 25,
     "img": "media/lesson-business-8-4.jpg",
     "imgAlt": "A small tripod with a blank camera, a brass microphone and a signed consent form on a leather desk in a moonlit library",
     "why": "Twin Capture Kit is your own AI-twin capture app. The project list describes it as covering clients, consent, photo, voice and video checks, and client packs. It is also the project where the responsible-AI checklist matters most, because it handles real faces and voices. This case file ties the discovery template to the ethics lessons of Unit 3.",
     "learn": [
      {
       "h": "Facts in the project files",
       "list": [
        "Twin Capture Kit is described as \"my AI-twin capture app\", with clients, consent, photo/voice/video checks and client packs.",
        "The curriculum plans an iPhone version of it (or of Pulse) in the iOS classes.",
        "The curriculum's FDE build for the Ethics class is a responsible-AI checklist for clients covering face and voice consent and data handling."
       ]
      },
      {
       "h": "Gaps: not in the project files",
       "list": [
        "Who the paying clients are, and how many.",
        "The exact consent wording and where signed consents are stored.",
        "Retention: how long photos, voice and video are kept, and how they are deleted.",
        "Any success metric or pricing."
       ]
      },
      {
       "h": "Questions the checklist should ask",
       "list": [
        "Does the person have written consent for each use of face, voice or video?",
        "Is synthetic output clearly marked?",
        "Who can see and delete the data, and how does the person ask?",
        "What is the cost of being wrong if a twin says something the person never said?"
       ]
      }
     ],
     "worked": {
      "setup": "Apply CoBW and NIST to the twin kit.",
      "steps": [
       {
        "do": "Govern: who is responsible for each client's data?",
        "why": "A named owner."
       },
       {
        "do": "Map: a twin could be misused or mistaken for the real person.",
        "why": "High cost of being wrong."
       },
       {
        "do": "Measure and Manage: check identity matches, log every use, delete on request.",
        "why": "Keep records."
       }
      ],
      "result": "High cost of being wrong means written consent, human review of every twin, and clear deletion."
     },
     "turn": {
      "q": "Is the cost of being wrong for an AI twin of a real person low, medium or high? Type one word.",
      "a": [
       "high"
      ],
      "hint": "A person could be harmed or misrepresented.",
      "sol": "High. Use written consent and human review."
     },
     "field": {
      "client": "Any client whose face, voice or likeness you capture",
      "ask": "Make written, specific consent the first deliverable, before any capture or model training."
     },
     "explain": "Write three lines you would put in a client consent form for a voice twin.",
     "quiz": [
      {
       "q": "How do the project files describe Twin Capture Kit?",
       "o": [
        "An AI-twin capture app for clients, consent and photo, voice and video checks",
        "A trading bot",
        "A spreadsheet tool",
        "A gallery site"
       ],
       "a": 0,
       "why": "It is listed as your own app."
      },
      {
       "q": "Which unit lessons apply most to twin capture?",
       "o": [
        "Unit 5: supply chain",
        "Unit 3: bias, deepfakes, consent and NIST",
        "Unit 2: POLC only",
        "None"
       ],
       "a": 1,
       "why": "Faces and voices need responsible-AI care."
      },
      {
       "q": "What should come first before capturing a client?",
       "o": [
        "A fast upload",
        "A logo",
        "Written, specific consent",
        "A price cut"
       ],
       "a": 2,
       "why": "Consent is the base of the checklist."
      },
      {
       "q": "What is missing from the files?",
       "o": [
        "The app name",
        "The class name",
        "The color theme",
        "Consent wording, retention rules and metrics"
       ],
       "a": 3,
       "why": "Those must be written down."
      },
      {
       "q": "What is the cost of being wrong for a twin of a real person?",
       "o": [
        "High",
        "Low",
        "None",
        "Medium, always"
       ],
       "a": 0,
       "why": "People can be harmed or misrepresented."
      }
     ],
     "cards": [
      [
       "AI twin",
       "A synthetic copy of a person's look or voice."
      ],
      [
       "Consent",
       "Written permission for specific uses."
      ],
      [
       "Retention",
       "How long data is kept and how it is deleted."
      ]
     ],
     "best": {
      "t": "AI Risk Management Framework (overview page)",
      "u": "https://www.nist.gov/itl/ai-risk-management-framework",
      "by": "U.S. National Institute of Standards and Technology",
      "tag": "Free",
      "s": "NIST's overview page; use the four functions to structure the twin kit's risk note."
     },
     "refresh": "biz.8-4"
    },
    {
     "id": "8-5",
     "t": "Capstone: write your client discovery template",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "Discovery",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 45,
     "img": "media/lesson-business-8-5.jpg",
     "imgAlt": "A finished one-page leather-bound folio on a desk with a brass seal, a fountain pen and a handshake-shaped carving, moonlit library",
     "why": "Your capstone for AI Business is the deliverable an FDE actually hands over: a <b>one-page client discovery template</b>, filled in for one real client (David, Mr. Wood, Twin Capture Kit or a new one). It is your own work, so this trainer gives the steps and checks your understanding. It does not write your page for you.",
     "learn": [
      {
       "h": "The steps",
       "list": [
        "Pick one client and open its case file (8-2 to 8-4).",
        "Fill Problem, Data, Success metric and ROI. Write UNKNOWN anywhere you do not have a fact from the client.",
        "Add Cost of Being Wrong (low, medium, high) and who signs.",
        "Add a Map-Measure-Manage line from NIST: what could go wrong, how you will test it, what you will do if it fails.",
        "Add a 30-day small t pilot with one number.",
        "Write a list of questions for the next meeting."
       ]
      },
      {
       "h": "Deliverable",
       "p": [
        "A one-page document in your own words that a client or a hiring manager could read in two minutes. Keep it in your portfolio. Do not include private client data."
       ]
      },
      {
       "h": "Check yourself",
       "list": [
        "Every number has a source or is marked as a guess.",
        "No box is empty.",
        "The page could be read by someone who has not seen the lessons."
       ]
      }
     ],
     "worked": {
      "setup": "Use the checklist on a finished page.",
      "steps": [
       {
        "do": "Is every blank labeled UNKNOWN rather than filled with a guess?",
        "why": "Honest blanks are a strength."
       },
       {
        "do": "Does the ROI box show the formula and the inputs?",
        "why": "Savings, costs and oversight."
       },
       {
        "do": "Does one number define success in 30 days?",
        "why": "The pilot metric."
       }
      ],
      "result": "If all three are yes, the page is ready to show."
     },
     "turn": {
      "q": "What word do you write in a box when you do not have the client's fact? Type one word.",
      "a": [
       "unknown"
      ],
      "hint": "Do not guess.",
      "sol": "UNKNOWN. It tells everyone where the next question goes."
     },
     "field": {
      "client": "Your portfolio and interviews",
      "ask": "A real discovery page is the best answer to \"how do you start a client project?\". Bring one to an FDE interview."
     },
     "explain": "Describe in two minutes how you would run a discovery meeting, using your template.",
     "quiz": [
      {
       "q": "What is the capstone deliverable?",
       "o": [
        "A one-page client discovery template",
        "A 20-page essay",
        "A working model",
        "A slide deck of AI news"
       ],
       "a": 0,
       "why": "It is the FDE build for GEB 1432."
      },
      {
       "q": "What goes in a box you cannot fill with a client fact?",
       "o": [
        "A guess",
        "UNKNOWN",
        "A number from another client",
        "Nothing"
       ],
       "a": 1,
       "why": "Honest blanks are better than invented numbers."
      },
      {
       "q": "What should the ROI box show?",
       "o": [
        "Only the savings",
        "A single big number",
        "The formula and its inputs, including oversight",
        "A slogan"
       ],
       "a": 2,
       "why": "Use the 7-4 formula."
      },
      {
       "q": "What does the 30-day pilot need?",
       "o": [
        "A press release",
        "A new team",
        "A big budget",
        "One number to measure"
       ],
       "a": 3,
       "why": "Small t: one workflow, one number."
      },
      {
       "q": "Who writes the capstone page?",
       "o": [
        "You",
        "The trainer",
        "The AI",
        "Your client"
       ],
       "a": 0,
       "why": "The trainer teaches. It never does graded or deliverable work for you."
      }
     ],
     "cards": [
      [
       "Capstone",
       "The final deliverable that proves the skill."
      ],
      [
       "Pilot metric",
       "The one number that says the 30-day test worked."
      ]
     ],
     "best": {
      "t": "AI Fluency collection",
      "u": "https://academy.claude.com/collections/ai-fluency",
      "by": "Anthropic",
      "tag": "Free",
      "s": "Claude Academy's AI Fluency collection. After your capstone, pick one course to deepen the Discernment and Diligence habits."
     },
     "refresh": "biz.8-5"
    }
   ]
  }
 ],
 "mission": {
  "title": "The client discovery template and case files",
  "why": "Turn this class into a portfolio piece: a one-page discovery template filled in for a real client, with every unknown marked.",
  "steps": [
   "Pick one client: David Banegas, Mr. Wood, Twin Capture Kit, or a new one.",
   "Fill Problem, Data, Success metric and ROI. Write UNKNOWN where you have no fact from the client.",
   "Add Cost of Being Wrong (low, medium, high) and who signs.",
   "Add a Govern-Map-Measure-Manage line from NIST.",
   "Add a 30-day small t pilot with one number.",
   "List the questions for your next meeting."
  ],
  "deliver": "One page, in your own words, with no private client data, that someone can read in two minutes.",
  "stretch": "Fill a second client page and compare which boxes are blank in both. The blanks are your standard question list."
 },
 "interview": [
  {
   "q": "How do you start a client project?",
   "a": "With discovery: the problem, the data, the success metric and the ROI, on one page. I mark unknowns instead of guessing and I do not start building until the four boxes have real answers."
  },
  {
   "q": "How do you decide how much autonomy to give an AI?",
   "a": "By the cost of being wrong. Low cost like marketing copy gets high autonomy. Medium cost like email routing is AI drafts and a human signs. High cost like lending or medical is AI advises only and two humans sign."
  },
  {
   "q": "Why not let an LLM do the math?",
   "a": "An LLM predicts plausible words, so it can be confidently wrong, and decisions need an audit trail. I use a three-tier design: the LLM reads messy text, a rules engine or code does exact math, and a human reviews exceptions."
  },
  {
   "q": "How do you talk to a client about AI risk?",
   "a": "With the NIST AI RMF headings: Govern, Map, Measure, Manage. It gives their lawyer a shared language. I am not giving legal advice, I am showing the structure of the risk work."
  },
  {
   "q": "A client wants a company-wide AI transformation. What do you say?",
   "a": "Start with a small t pilot: one bounded workflow, 30 days, one number. Prove savings with the unit-economics formula, including the oversight cost, then expand."
  }
 ],
 "learner": "Juelz",
 "drill": {
  "u": "ai-business.html",
  "t": "Drill Lab"
 },
 "crumb": "AI Business"
};
