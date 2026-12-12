/* CAI 1001C · AI Thinking · Spring 2027 · engine v2 data (12/12/2026).
   9 units, 50 lessons from the approved lesson map. Units 1-4 are fully written; the rest show as "being written".
   Lesson template: why, learn, analogy, worked, lab, best, field, explain, quiz (bank, 5 per attempt), cards, exam, teacher, links.
   When the syllabus comes in: set syllabus.loaded = true and fill syllabus.info. */
window.CT = {
 "id": "cai1001c",
 "name": "AI Thinking",
 "code": "CAI 1001C",
 "term": "Spring 2027",
 "color": "#E84BFF",
 "bg": "fde",
 "title": [
  "AI",
  "Thinking"
 ],
 "lede": "Your first real AI class, and the first link in the CAI chain: pass it and Machine Learning opens in the summer. <b>50 lessons in 9 units</b>, built from the best AI teaching anywhere and mapped to all 7 MDC competencies. An FDE has to <b>explain AI to people who don't code</b> and <b>spot where it fits in a business</b>. This trainer builds both.",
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
   "s": "Free University of Helsinki course. The friendliest \"what is AI\" intro there is. Do Part 1 the week before class starts.",
   "tag": "Free · ~30 hrs"
  },
  {
   "t": "AI For Everyone (Andrew Ng)",
   "u": "https://www.coursera.org/learn/ai-for-everyone",
   "s": "The business side: what AI can and can't do, and how companies pick AI projects. Pure FDE thinking.",
   "tag": "Free to audit"
  },
  {
   "t": "Google Machine Learning Crash Course",
   "u": "https://developers.google.com/machine-learning/crash-course",
   "s": "Short visual lessons on how models learn. Use it alongside the classification unit.",
   "tag": "Free"
  },
  {
   "t": "3Blue1Brown · Neural networks",
   "u": "https://www.3blue1brown.com/topics/neural-networks",
   "s": "The best animated explanation of neural networks. Watch chapters 1–2.",
   "tag": "Free video"
  },
  {
   "t": "Kaggle Learn · Intro to Machine Learning",
   "u": "https://www.kaggle.com/learn/intro-to-machine-learning",
   "s": "Build your first decision tree in Python in a browser notebook. Bridges straight into CAI 2100C.",
   "tag": "Free · certificate"
  }
 ],
 "units": [
  {
   "id": "found",
   "title": "What AI Is & Where It Came From",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "AI vs. ML vs. deep learning vs. generative AI, digital skills, checking AI output, IoT data, and AI history from Turing to agents.",
   "learn": [
    {
     "h": "AI in one line",
     "p": [
      "<b>Artificial intelligence</b> is software that does tasks we used to think needed a human brain: recognizing faces, understanding speech, making predictions.",
      "Most AI today is <b>narrow AI</b>: great at one task, useless outside it. A chess AI can't write an email."
     ]
    },
    {
     "h": "AI, ML, deep learning",
     "list": [
      "<b>AI</b> is the big umbrella.",
      "<b>Machine learning (ML)</b> is AI that learns patterns from data instead of following hand-written rules.",
      "<b>Deep learning</b> is ML that uses big neural networks (layers of simple math units loosely inspired by brain cells)."
     ],
     "ex": "A spam filter that learned from millions of emails is ML. A rule that says \"block anything with FREE MONEY\" is not."
    },
    {
     "h": "The AI project cycle",
     "list": [
      "1. Scope the problem",
      "2. Get the data",
      "3. Explore it",
      "4. Build a model",
      "5. Evaluate it",
      "6. Deploy it"
     ],
     "p": [
      "You'll see this cycle again in every CAI class, and it's the capstone in CAI 2820C."
     ]
    }
   ],
   "terms": [
    [
     "Narrow AI",
     "AI built for one task."
    ],
    [
     "Machine learning",
     "Software that learns patterns from examples."
    ],
    [
     "Model",
     "The thing that gets trained. Data goes in, a prediction comes out."
    ],
    [
     "Training data",
     "The examples a model learns from."
    ],
    [
     "AI readiness",
     "Whether a business has the data, people and goals to use AI well."
    ]
   ],
   "fde": "On a client call, step 1 of the cycle is your job: turn \"we want AI\" into one clear problem with data behind it. Most failed AI projects die at scoping, not at the model.",
   "res": [
    {
     "t": "Elements of AI · Chapter 1",
     "u": "https://www.elementsofai.com/",
     "s": "What is AI? Definitions and history.",
     "tag": "Free"
    },
    {
     "t": "AI For Everyone · Week 1",
     "u": "https://www.coursera.org/learn/ai-for-everyone",
     "s": "What AI can and can't do for a business.",
     "tag": "Free to audit"
    }
   ],
   "quiz": [
    {
     "q": "Which is the best example of <b>machine learning</b>?",
     "o": [
      "A spam filter trained on millions of labeled emails",
      "A calculator app",
      "A rule that blocks emails containing \"FREE MONEY\"",
      "A spreadsheet formula"
     ],
     "a": 0,
     "why": "ML learns patterns from examples. A hand-written rule is not learning."
    },
    {
     "q": "Most AI in use today is…",
     "o": [
      "Narrow AI, built for one task",
      "General AI that can do anything a human can",
      "Conscious",
      "Only used in robots"
     ],
     "a": 0,
     "why": "Today's AI is narrow: very good at one job."
    },
    {
     "q": "What is the <b>first</b> step of the AI project cycle?",
     "o": [
      "Scope the problem",
      "Train a neural network",
      "Deploy the app",
      "Buy GPUs"
     ],
     "a": 0,
     "why": "You define the problem before touching data or models."
    }
   ],
   "teach": "Explain the difference between AI, machine learning and deep learning to a restaurant owner who asks \"should I use AI?\"",
   "lessons": [
    {
     "id": "1-1",
     "t": "What AI is and isn't",
     "skill": "Client communication",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 35,
     "links": [
      {
       "c": "cai2100c",
       "u": "paradigms",
       "code": "CAI 2100C",
       "t": "Learning paradigms (Summer)"
      }
     ],
     "why": "Almost every client conversation starts with \"we want AI.\" If you can't say <b>which kind</b> of AI they mean, you can't scope the job, price it, or tell them no. This lesson gives you the map you'll use on every discovery call, and it's the first thing the AWS AI Practitioner exam tests.",
     "learn": [
      {
       "h": "AI in one line",
       "p": [
        "<b>Artificial intelligence (AI)</b> is software that does tasks that normally need human judgment: recognizing things, predicting what comes next, making a decision, or creating something new.",
        "Everything you'll build for clients is <b>narrow AI</b>: built and tested for specific jobs. A model that reads invoices can't drive a car. Whether a truly general AI exists yet is a hot debate, but it doesn't change your work: you deploy tools for specific jobs."
       ]
      },
      {
       "h": "The four rings",
       "p": [
        "Picture four circles, each inside the last:"
       ],
       "list": [
        "<b>AI</b>, the big circle: any software that acts smart. That includes old-school <b>rules-based systems</b>, where a human writes every rule (\"if the invoice is over $10,000, flag it\").",
        "<b>Machine learning (ML)</b>, inside AI: software that learns its own rules from examples (<b>data</b>) instead of a human writing them.",
        "<b>Deep learning</b>, inside ML: machine learning that uses big <b>neural networks</b>, many layers of simple math units stacked on top of each other. It's great with messy inputs like photos, audio and text.",
        "<b>Generative AI</b>, inside deep learning: models that <b>create</b> new content (text, images, voice, code) instead of only labeling or predicting. Claude and ChatGPT live here."
       ]
      },
      {
       "h": "What AI is not",
       "list": [
        "<b>Not magic.</b> ML finds patterns in data. If the pattern isn't in the data, the model can't find it.",
        "<b>Not always right.</b> Every model makes mistakes. Your job is knowing how often, and what a mistake costs.",
        "<b>Not the same as automation.</b> A Zapier rule that emails you when a form comes in is automation. Useful, but no learning is happening."
       ],
       "ex": "A spam filter trained on millions of emails people marked \"spam\" is machine learning. A rule that blocks every email with \"FREE MONEY\" in it is a rules-based system. Both are AI, but only one learns."
      }
     ],
     "analogy": "Trading. A bot that buys when RSI drops under 30 is a <b>rules-based system</b>: you wrote the rule. Feed a model five years of your trades and let it find its own entry rules: that's <b>machine learning</b>. Let a big neural network learn straight from raw price and volume ticks: <b>deep learning</b>. Ask Claude to write your end-of-week trade recap: <b>generative AI</b>.",
     "worked": {
      "setup": "A Miami property manager lists four tools they use and asks, \"Which of these are AI?\" Sort each one into the rings.",
      "steps": [
       {
        "do": "Excel formula that flags rent payments over 5 days late → <b>not AI</b>, plain automation.",
        "why": "A human wrote the exact rule. Nothing is learned and no judgment is involved."
       },
       {
        "do": "Email spam filter → <b>machine learning</b>.",
        "why": "It learned what spam looks like from millions of labeled examples, and it keeps updating."
       },
       {
        "do": "Face ID on the manager's phone → <b>deep learning</b>.",
        "why": "Recognizing a face from pixels takes a many-layered neural network: too messy for hand-written rules."
       },
       {
        "do": "ChatGPT drafting listing descriptions → <b>generative AI</b>.",
        "why": "It creates new text instead of sorting or predicting a label."
       }
      ],
      "result": "Now you can tell the client: \"One of these isn't AI, and that's fine. The cheapest fix is often a rule, not a model.\""
     },
     "lab": {
      "tool": "Google Teachable Machine",
      "u": "https://teachablemachine.withgoogle.com/",
      "mins": 15,
      "steps": [
       "Open Teachable Machine on your Mac in Chrome and choose <b>Image Project → Standard</b>.",
       "Rename Class 1 to \"Thumbs up\" and Class 2 to \"Thumbs down\". Hold the webcam button and record about 40 photos of each.",
       "Click <b>Train Model</b>. Wait for it to finish (about 30 seconds).",
       "Test it in the preview: thumbs up, thumbs down, then something it never saw (an open hand, a coffee cup).",
       "Now break it on purpose: turn off the lights or move far from the camera. Write down what happens."
      ],
      "check": "It gets thumbs up and down right most of the time, and you can explain why it gets confused by the cup or the dark room: it only knows the patterns in the 80 photos you gave it."
     },
     "best": {
      "t": "Elements of AI · Chapter 1: What is AI?",
      "u": "https://www.elementsofai.com/",
      "by": "University of Helsinki & MinnaLearn",
      "date": "checked Dec 2026",
      "mins": 60,
      "tag": "Free",
      "s": "The friendliest intro to what AI is, with short exercises. Do chapter 1 after this lesson."
     },
     "field": {
      "client": "Biscayne Bay Realty (your practice client)",
      "ask": "The owner says: \"Everybody's putting AI on their website. We need AI too.\"",
      "you": [
       "Ask which task eats the most agent hours each week. Write their exact words down.",
       "Sort their idea into the four rings, or into \"not AI, just automation.\"",
       "Propose the smallest ring that solves it. Smaller usually means cheaper, faster and easier to trust."
      ],
      "say": "Before we pick a tool, tell me the one task that eats your agents' time. Then I'll tell you which kind of AI fits it, and if a simple rule would do the job for less, I'll tell you that too."
     },
     "explain": "A restaurant owner asks: \"What's the difference between AI, machine learning, deep learning and generative AI, and which one do I need?\" Answer in 5 to 7 sentences, with one real example for each.",
     "quiz": [
      {
       "q": "Which is the best example of <b>machine learning</b>?",
       "o": [
        "A spam filter that learned from millions of labeled emails",
        "A rule that blocks emails containing \"FREE MONEY\"",
        "A calculator app",
        "A spreadsheet formula that adds a column"
       ],
       "a": 0,
       "why": "ML learns its rules from examples. A hand-written rule is AI at most, not ML."
      },
      {
       "q": "Generative AI sits inside which ring?",
       "o": [
        "Deep learning",
        "Rules-based systems",
        "Automation",
        "Spreadsheets"
       ],
       "a": 0,
       "why": "Modern generative models are deep neural networks, so the ring sits inside deep learning, which sits inside ML and AI."
      },
      {
       "q": "A Zapier workflow emails you whenever a new lead fills out a form. This is…",
       "o": [
        "Automation, not learning",
        "Deep learning",
        "Generative AI",
        "Reinforcement learning"
       ],
       "a": 0,
       "why": "It follows a fixed trigger and action. No pattern is learned."
      },
      {
       "q": "Why does deep learning work well on photos while hand-written rules don't?",
       "o": [
        "Photos are messy pixel grids, and many-layered networks can learn those patterns from examples",
        "Photos are smaller files than text",
        "Rules can't run on phones",
        "Deep learning doesn't need any data"
       ],
       "a": 0,
       "why": "Nobody can write rules for every lighting, angle and face. A deep network learns them from lots of examples."
      },
      {
       "q": "A client wants an app that writes Instagram captions for their listings. Which kind of AI is that?",
       "o": [
        "Generative AI",
        "A rules-based system",
        "Plain automation",
        "Robotics"
       ],
       "a": 0,
       "why": "Creating new text is generative AI's job."
      },
      {
       "q": "Which statement is TRUE?",
       "o": [
        "All machine learning is AI, but not all AI is machine learning",
        "All AI is machine learning",
        "Deep learning and AI mean exactly the same thing",
        "Generative AI doesn't use data"
       ],
       "a": 0,
       "why": "ML is one ring inside AI. Rules-based systems are AI without learning."
      },
      {
       "q": "Your Teachable Machine model fails in a dark room. The most likely reason is…",
       "o": [
        "It never saw dark examples in its training data",
        "The model is broken and needs reinstalling",
        "Neural networks can't see at all",
        "The internet connection is slow"
       ],
       "a": 0,
       "why": "A model only knows the patterns in its data. No dark photos in training means no idea what dark looks like."
      },
      {
       "q": "An owner asks for \"AI\" to flag invoices over $10,000. As an FDE, the best first answer is…",
       "o": [
        "A simple rule does this. Save the AI budget for something rules can't do",
        "Build a deep learning model",
        "Train a generative model on the invoices",
        "Tell them AI can't read numbers"
       ],
       "a": 0,
       "why": "Use the smallest tool that works. A one-line rule beats a model here."
      },
      {
       "q": "\"Narrow AI\" means…",
       "o": [
        "AI built and tested for specific tasks",
        "AI that only works on small screens",
        "AI with a small amount of code",
        "AI that is not allowed online"
       ],
       "a": 0,
       "why": "Narrow AI is good at its specific jobs and not outside them."
      },
      {
       "q": "Which is a <b>rules-based system</b>?",
       "o": [
        "A trading bot that buys whenever RSI drops below 30",
        "A model trained on five years of trades to find entries",
        "Face ID",
        "Claude writing a trade recap"
       ],
       "a": 0,
       "why": "A human wrote the exact rule (RSI below 30 means buy). Nothing was learned."
      }
     ],
     "cards": [
      [
       "Artificial intelligence (AI)",
       "Software that does tasks that normally need human judgment."
      ],
      [
       "Narrow AI",
       "AI built for specific tasks. Everything clients use today."
      ],
      [
       "Rules-based system",
       "AI where a human writes every rule. Nothing is learned."
      ],
      [
       "Machine learning (ML)",
       "Software that learns its own rules from examples (data)."
      ],
      [
       "Deep learning",
       "ML that uses many-layered neural networks. Great with photos, audio and text."
      ],
      [
       "Generative AI",
       "Models that create new content: text, images, voice, code."
      ]
     ],
     "exam": {
      "comp": "Competency 1: describe the field of AI and its relationship to machine learning",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1, Fundamentals of AI and ML (20% of the exam): basic AI concepts and terms",
      "tip": "The exam loves \"which is the best example of…\" questions. Look for the word that shows learning from data."
     },
     "teacher": {
      "notes": [
       "Open with the \"we want AI\" story. Ask the room what they think AI means and write their answers in the four rings.",
       "Run the property-manager sort live and let students argue about the Excel formula.",
       "Lab in pairs: one person trains, the other tries to break the model."
      ]
     }
    },
    {
     "id": "1-2",
     "t": "Digital literacy and practical digital skills",
     "skill": "Tools",
     "lanes": [
      "S",
      "L"
     ],
     "mins": 30,
     "links": [
      {
       "c": "cgs1060c",
       "u": "hw",
       "code": "CGS 1060C",
       "t": "Hardware, software & the web (Summer)"
      }
     ],
     "why": "An FDE's first week at a client is mostly about files, accounts and access: \"Where is your data? What format is it in? Who can see it?\" If you know your way around formats and permissions, you look like a pro on day one and avoid the classic mistake of pasting a customer list into a public chatbot.",
     "learn": [
      {
       "h": "File formats you'll see every week",
       "list": [
        "<b>CSV</b> (comma-separated values): a plain-text table. One row per line, commas between columns. Every tool can open it, so it's the universal handoff format.",
        "<b>XLSX</b>: an Excel workbook. It holds tables plus formulas, colors and multiple sheets. Great for people, messy for code.",
        "<b>JSON</b>: data written as labeled pairs, like <code>\"price\": 450000</code>. Websites and APIs speak JSON.",
        "<b>PDF</b>: made for printing and reading, hard for computers to pull data out of. Ask for the original instead.",
        "<b>Images and audio</b> (JPG, PNG, MP3, M4A): data that vision and speech models can use."
       ]
      },
      {
       "h": "Accounts, access and safety",
       "list": [
        "<b>Permissions</b>: who can view, comment or edit a file. Give the least access that does the job.",
        "<b>Two-factor authentication (2FA)</b>: a second check after your password, like your Microsoft Authenticator code for MDConnect.",
        "<b>Password manager</b>: an app that stores strong passwords so you never reuse one.",
        "<b>PII</b> (personally identifiable information): names, phone numbers, emails, addresses. Never paste client PII into a public AI tool without permission."
       ]
      },
      {
       "h": "An API in one sentence",
       "p": [
        "An <b>API</b> (application programming interface) is a menu one program offers another: \"send me this request, I'll send back that data,\" usually as JSON. When a client says \"our CRM has an API,\" that means you can pull their data with code instead of copy-paste."
       ]
      }
     ],
     "analogy": "Cooking: <b>mise en place</b>, everything chopped and in its place before the heat goes on. A chef who knows where every knife and spice is moves fast. An FDE who knows formats, folders and permissions moves fast too. The AI is the stove; the prep work decides how good the meal is.",
     "worked": {
      "setup": "A client emails you \"our data\": 40 phone screenshots of a spreadsheet, plus one PDF report. You need it in a form a model can use.",
      "steps": [
       {
        "do": "Ask: \"Where does this spreadsheet live?\" They find it in Google Sheets.",
        "why": "Screenshots are pictures of data, not data. The original file always beats a copy."
       },
       {
        "do": "Ask for <b>view</b> access, not edit, or a CSV export.",
        "why": "Least access: you can't accidentally break their working file, and they stay in control."
       },
       {
        "do": "Open the CSV and check row count, column names and blanks.",
        "why": "You confirm you got everything before building on it."
       },
       {
        "do": "Remove or mask the PII columns (names, phones) before using any AI tool on it.",
        "why": "Protects their customers and keeps you out of legal trouble."
       }
      ],
      "result": "One clean CSV instead of 40 screenshots. That's a day of work saved and a client who sees you know what you're doing."
     },
     "lab": {
      "tool": "TextEdit + Google Sheets + your browser",
      "u": "https://jsonplaceholder.typicode.com/users",
      "mins": 15,
      "steps": [
       "In TextEdit, choose <b>Format → Make Plain Text</b>. Type a header line <code>address,beds,price</code> and 4 made-up listings below it, one per line, commas between values.",
       "Save it as <code>listings.csv</code>. Open Google Sheets and use <b>File → Import</b> to load it. Each comma became a column.",
       "Now open the JSONPlaceholder users link in your browser. This is a free practice API that returns fake users as JSON.",
       "Find one user's name, email and city. Notice the same kind of data, written as labeled pairs instead of columns.",
       "Write one sentence: when would you want CSV, and when JSON?"
      ],
      "check": "Your CSV opens as a clean 3-column table, and you can point to a key and its value in the JSON (for example <code>\"city\": \"Gwenborough\"</code>)."
     },
     "best": {
      "t": "Applied Digital Skills",
      "u": "https://applieddigitalskills.withgoogle.com/",
      "by": "Google",
      "date": "checked Dec 2026",
      "mins": 45,
      "tag": "Free",
      "s": "Short, practical video lessons on Sheets, Docs and everyday digital work. Pick any data or spreadsheet lesson."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "They want help with their lead data. They send photos of a whiteboard, a 2015 Access database and a shared Google Drive where everyone has edit access.",
      "you": [
       "List every place their data lives and what format it's in.",
       "Ask for a CSV export from the Access database, and view-only access to the Drive.",
       "Flag the \"everyone can edit\" Drive as a risk and suggest tighter permissions.",
       "Agree in writing on what customer data you may use and where it's stored."
      ],
      "say": "I'll need view access and a CSV export, not edit rights. I'll keep your client names out of any AI tools unless you approve it in writing."
     },
     "explain": "Explain to a client who isn't technical why you want a CSV export instead of screenshots, and why you're asking for view-only access.",
     "quiz": [
      {
       "q": "A client sends 40 screenshots of a spreadsheet. The best next step is…",
       "o": [
        "Ask for the original file or a CSV export",
        "Retype every screenshot by hand",
        "Feed the screenshots straight into a model",
        "Tell them AI can't use their data"
       ],
       "a": 0,
       "why": "Screenshots are pictures of data. The original file is faster and has no typos."
      },
      {
       "q": "Which format is a plain-text table with commas between columns?",
       "o": [
        "CSV",
        "PDF",
        "JPG",
        "MP3"
       ],
       "a": 0,
       "why": "CSV = comma-separated values."
      },
      {
       "q": "<code>{\"beds\": 3, \"price\": 450000}</code> is an example of…",
       "o": [
        "JSON",
        "CSV",
        "XLSX",
        "PDF"
       ],
       "a": 0,
       "why": "Labeled key-value pairs in curly braces are JSON."
      },
      {
       "q": "What does \"least access\" mean?",
       "o": [
        "Give only the access needed for the job, like view instead of edit",
        "Give everyone access so nobody gets blocked",
        "Never share files at all",
        "Use the shortest password allowed"
       ],
       "a": 0,
       "why": "Less access means less chance of accidents or leaks."
      },
      {
       "q": "Which of these is PII?",
       "o": [
        "A buyer's phone number",
        "The average home price in Miami",
        "The number of bedrooms in a listing",
        "A city name on its own"
       ],
       "a": 0,
       "why": "PII identifies a specific person."
      },
      {
       "q": "A client says, \"Our CRM has an API.\" That means…",
       "o": [
        "You can pull their data with code instead of copy-paste",
        "Their CRM is broken",
        "They already use AI",
        "You need to buy a new CRM"
       ],
       "a": 0,
       "why": "An API is a menu of requests one program can make to another."
      },
      {
       "q": "Why is PDF a poor format for training data?",
       "o": [
        "It's built for reading and printing, so pulling data out is hard",
        "PDFs can't hold numbers",
        "PDFs are illegal to share",
        "Models can only read JPGs"
       ],
       "a": 0,
       "why": "PDFs lock the layout. Ask for the source file instead."
      },
      {
       "q": "Before pasting a customer list into a public chatbot, you should…",
       "o": [
        "Remove or mask the personal details, and get the client's permission",
        "Paste it as is, since chatbots forget everything",
        "Convert it to PDF first",
        "Only paste half of it"
       ],
       "a": 0,
       "why": "Protect their customers' privacy and stay inside your agreement."
      },
      {
       "q": "2FA protects an account by…",
       "o": [
        "Asking for a second check, like an authenticator code, after the password",
        "Doubling the password length",
        "Blocking all logins from phones",
        "Sending your password by email"
       ],
       "a": 0,
       "why": "Even if someone steals your password, they still need the second factor."
      }
     ],
     "cards": [
      [
       "CSV",
       "A plain-text table: rows on lines, commas between columns."
      ],
      [
       "JSON",
       "Data written as labeled pairs. What websites and APIs speak."
      ],
      [
       "API",
       "A menu of requests one program can make to another."
      ],
      [
       "PII",
       "Personal information that identifies someone: name, phone, email, address."
      ],
      [
       "Least access",
       "Give only the permissions the job needs."
      ],
      [
       "2FA",
       "A second check after your password."
      ]
     ],
     "exam": {
      "comp": "Competency 1: practical digital literacy for working with AI tools",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 5, Security, Compliance and Governance (14%): protecting data used with AI",
      "tip": "When a question mentions customer data and a public tool, the safe answer protects privacy first."
     },
     "teacher": {
      "notes": [
       "Hand out a messy \"client data dump\" (screenshots plus a PDF) and have groups plan how to get clean data.",
       "Show a CSV and the same data as JSON side by side.",
       "Role-play the access conversation with a nervous business owner."
      ]
     }
    },
    {
     "id": "1-3",
     "t": "Checking AI output: hallucinations and good sources",
     "skill": "Quality control",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "links": [
      {
       "c": "cai2300c",
       "u": "llm",
       "code": "CAI 2300C",
       "t": "Transformers, BERT & GPT (Fall)"
      }
     ],
     "why": "When an AI tool you set up tells a client's customer something false, it's <b>your</b> name on the project. Spotting and preventing made-up answers is one of the most valuable things an FDE does, and clients trust the engineer who brings it up first.",
     "learn": [
      {
       "h": "What a hallucination is",
       "p": [
        "A <b>hallucination</b> is when an AI states something false with total confidence: a fake fact, a made-up quote, a link that goes nowhere.",
        "Why it happens: a <b>large language model (LLM)</b>, the kind of model behind Claude and ChatGPT, writes by predicting the most likely next words. \"Likely\" isn't the same as \"true.\" When it doesn't know, it can still produce something that sounds right."
       ]
      },
      {
       "h": "The usual suspects",
       "list": [
        "<b>Made-up facts and numbers</b>, especially oddly specific stats (\"87% of buyers…\").",
        "<b>Fake sources</b>: real-sounding studies, books or links that don't exist.",
        "<b>Outdated info</b>: the model learned up to a cutoff date and may not know what changed since.",
        "<b>Math slips</b>: long calculations done \"in its head.\""
       ]
      },
      {
       "h": "How to check",
       "list": [
        "<b>Open the source.</b> If it gives a link, click it and find the claim on the page.",
        "<b>Prefer primary sources</b>: the original, like the government site, the company's own page or the actual study, over someone repeating it.",
        "<b>Check the date.</b> Fresh beats stale for anything that changes.",
        "<b>Recompute numbers</b> with a calculator or a spreadsheet.",
        "<b>Ground it</b>: give the AI the real documents and tell it to answer only from them. This is called <b>grounding</b>, and it's the main fix in client builds."
       ]
      }
     ],
     "analogy": "A trading guru on social media posts a chart with total confidence: \"This is going to 500.\" Confidence isn't evidence. You pull up the chart yourself and check the levels before you risk a dollar. Treat AI output the same way: confident tone, still verify.",
     "worked": {
      "setup": "You ask an AI tool to write a market blurb for a client's newsletter. It says: \"A 2023 MIT study found 87% of Miami buyers prefer agents who use AI.\"",
      "steps": [
       {
        "do": "Notice the red flag: a very specific stat plus a famous name.",
        "why": "Hallucinations love precise numbers and big-name sources, because those make text sound credible."
       },
       {
        "do": "Ask the tool for the exact link, then search the study title yourself.",
        "why": "If it's real, it will be easy to find on MIT's own site or in news coverage."
       },
       {
        "do": "You can't find it anywhere. Treat it as made up and delete it.",
        "why": "Unverifiable means unusable, especially with a client's name on it."
       },
       {
        "do": "Swap in a claim you can verify, from a primary source you can link.",
        "why": "Now the newsletter is accurate and you can show where every number came from."
       }
      ],
      "result": "You caught a fake stat before it went out with the client's logo on it. That's the job."
     },
     "lab": {
      "tool": "Claude (or any chatbot)",
      "u": "https://claude.ai/",
      "mins": 20,
      "steps": [
       "Ask: \"Give me 3 sources with links about the history of Brickell in Miami.\"",
       "Open every link. Score each one: real and correct, real but doesn't say that, or broken / doesn't exist.",
       "Ask it to calculate: \"A $650,000 condo with 20% down and a 6.5% 30-year mortgage. What's the monthly principal and interest?\" Check the answer with an online mortgage calculator.",
       "Now try grounding: paste a short paragraph you wrote yourself and ask a question it can only answer from that paragraph. Compare how careful the answer is.",
       "Write two sentences: what you caught, and what you'd do to stop it in a client build."
      ],
      "check": "You found at least one claim or link you couldn't verify (or you confirmed all three, which also counts), and you can explain why grounding made the answer safer."
     },
     "best": {
      "t": "Machine Learning Crash Course · Large language models",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 45,
      "tag": "Free",
      "s": "Visual lessons on how LLMs predict text, which is exactly why they can sound right while being wrong."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "They want a chatbot on their website that answers buyer questions 24/7. Your worry: it could invent HOA fees or school zones.",
      "you": [
       "Ground it: the bot answers only from their listing data and approved FAQs.",
       "Add a fallback: \"I'm not sure. Want me to connect you with an agent?\"",
       "Log every answer and review a sample each week.",
       "Write a short \"risks and safeguards\" section in your proposal."
      ],
      "say": "The bot will only answer from your listings and FAQs. If it doesn't know, it hands off to an agent instead of guessing, and we'll check its answers every week."
     },
     "explain": "A client asks, \"Why would an AI just make things up?\" Explain hallucinations in plain English, and give two things you'd do to stop it in their chatbot.",
     "quiz": [
      {
       "q": "A <b>hallucination</b> is when an AI…",
       "o": [
        "States something false with confidence",
        "Refuses to answer",
        "Runs out of memory",
        "Answers in another language"
       ],
       "a": 0,
       "why": "Confident and wrong: that's a hallucination."
      },
      {
       "q": "Why do LLMs hallucinate?",
       "o": [
        "They predict likely next words, and likely isn't always true",
        "They are programmed to lie",
        "Their internet connection drops",
        "They only read PDFs"
       ],
       "a": 0,
       "why": "The model optimizes for plausible text, not checked facts."
      },
      {
       "q": "Which is the strongest source for a Florida licensing rule?",
       "o": [
        "The Florida state agency's own website",
        "A forum post",
        "An AI chatbot's answer",
        "A screenshot on social media"
       ],
       "a": 0,
       "why": "Primary sources (the original authority) beat anyone repeating them."
      },
      {
       "q": "An AI cites \"a 2023 MIT study\" you can't find anywhere. You should…",
       "o": [
        "Treat it as made up and remove it",
        "Keep it, since MIT is trustworthy",
        "Change the year and keep it",
        "Ask the AI if it's sure and accept a yes"
       ],
       "a": 0,
       "why": "Unverifiable claims don't go in client work. Asking the AI \"are you sure?\" proves nothing."
      },
      {
       "q": "<b>Grounding</b> a chatbot means…",
       "o": [
        "Making it answer only from documents you give it",
        "Unplugging it at night",
        "Training it from scratch",
        "Making it answer faster"
       ],
       "a": 0,
       "why": "Grounding ties answers to real source material. It's the main hallucination fix in client builds."
      },
      {
       "q": "Which red flag most often signals a hallucination?",
       "o": [
        "A very specific statistic tied to a famous name, with no link",
        "A short answer",
        "An answer with bullet points",
        "An answer that says \"I'm not sure\""
       ],
       "a": 0,
       "why": "Precise numbers and big names make made-up text sound credible."
      },
      {
       "q": "The best fallback for a client chatbot that doesn't know an answer is…",
       "o": [
        "Hand off: \"Want me to connect you with an agent?\"",
        "Guess the most likely answer",
        "Stay silent",
        "Answer a different question"
       ],
       "a": 0,
       "why": "A clean handoff protects the client and the customer."
      },
      {
       "q": "You ask an AI for a mortgage payment. What's the right move?",
       "o": [
        "Check it with a calculator or spreadsheet",
        "Trust it, since computers are good at math",
        "Round it and send it",
        "Ask a second chatbot and average the answers"
       ],
       "a": 0,
       "why": "LLMs can slip on multi-step math. Recompute with a real tool."
      },
      {
       "q": "Why does a source's date matter?",
       "o": [
        "Things change, and models can be behind on anything after their cutoff",
        "Older sources are always wrong",
        "Newer sources are always right",
        "Dates don't matter for facts"
       ],
       "a": 0,
       "why": "For anything that changes (prices, laws, who holds a role), fresh and dated beats stale."
      }
     ],
     "cards": [
      [
       "Hallucination",
       "An AI stating something false with confidence."
      ],
      [
       "LLM",
       "Large language model: predicts the next words. The engine behind Claude and ChatGPT."
      ],
      [
       "Primary source",
       "The original: the agency, the company, the actual study."
      ],
      [
       "Grounding",
       "Making the AI answer only from documents you give it."
      ],
      [
       "Knowledge cutoff",
       "The date a model's training data stops."
      ],
      [
       "Human-in-the-loop",
       "A person reviews AI output before it counts."
      ]
     ],
     "exam": {
      "comp": "Competency 1: curate information and evaluate AI output",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 2, Fundamentals of GenAI (24%): limitations of generative AI, including hallucinations",
      "tip": "If an answer choice says \"ground the model in company documents\" (often called RAG), it's usually the hallucination fix they want."
     },
     "teacher": {
      "notes": [
       "Show a real-looking AI answer with one planted fake citation and race the class to find it.",
       "Explain next-word prediction with a fill-in-the-blank game.",
       "Have pairs design the fallback message for a business chatbot."
      ]
     }
    },
    {
     "id": "1-4",
     "t": "Where data comes from: the Internet of Things and sensors",
     "skill": "Data",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 30,
     "links": [
      {
       "c": "cts1145",
       "u": "concepts",
       "code": "CTS 1145",
       "t": "Cloud fundamentals (this semester)"
      },
      {
       "c": "cgs1060c",
       "u": "cloudmobile",
       "code": "CGS 1060C",
       "t": "Cloud, mobile & networks (Summer)"
      }
     ],
     "why": "Models eat data, and more and more of that data comes from devices, not people typing. Buildings, cars, watches and cash registers all report numbers every second. Knowing how that data flows lets you spot AI opportunities clients don't even know they have.",
     "learn": [
      {
       "h": "IoT in plain English",
       "p": [
        "The <b>Internet of Things (IoT)</b> means everyday physical things with <b>sensors</b> (parts that measure something: heat, motion, light, sound) and an internet connection, so they can send what they measure.",
        "Examples: smart thermostats, doorbell cameras, fitness watches, smart locks, card readers, electric meters, and modern cars."
       ]
      },
      {
       "h": "How the data travels",
       "list": [
        "<b>Sensor</b> measures (temperature: 78°F).",
        "<b>Device</b> packages the reading with a time stamp.",
        "<b>Network</b> sends it (Wi-Fi, cellular).",
        "<b>Cloud</b> stores it on rented servers so it's available anywhere.",
        "<b>Dashboard or model</b> uses it: a chart, an alert, or a prediction."
       ],
       "ex": "Your watch counts steps (sensor) → sends to your phone (device) → syncs to the cloud → the app shows a weekly trend and nudges you to move."
      },
      {
       "h": "What makes sensor data tricky",
       "list": [
        "<b>Time series</b>: readings in time order, so you learn from patterns over time, not one-off rows.",
        "<b>Noise and gaps</b>: sensors glitch and Wi-Fi drops, so some readings are wrong or missing.",
        "<b>Privacy</b>: a smart lock knows when someone is home. That's sensitive.",
        "<b>Security</b>: cheap devices often ship with default passwords. That's a classic way in for hackers."
       ]
      }
     ],
     "analogy": "Music production. Each sensor is a microphone recording its own track: drums, bass, vocals. The cloud is your session in Logic Pro holding every track in sync. The model is you listening to the full mix and hearing when something's off, like a snare that's late, before the crowd does.",
     "worked": {
      "setup": "A Brickell condo building keeps having AC units die in August. The board asks if AI can help.",
      "steps": [
       {
        "do": "Add sensors to each AC unit: temperature, vibration and power draw, one reading per minute.",
        "why": "Failures usually show warning signs, like rising vibration or extra power draw, days before the unit dies."
       },
       {
        "do": "Send readings to the cloud and chart them per unit.",
        "why": "You can't spot a pattern you can't see. Every unit lives in one place."
       },
       {
        "do": "Start with a simple rule: alert when vibration is 30% above that unit's normal.",
        "why": "Rules first. Only move to ML if the rule misses failures or cries wolf."
       },
       {
        "do": "Later, train a model on past failures to predict which unit fails next.",
        "why": "This is <b>predictive maintenance</b>: fix it cheap before it breaks expensive."
       }
      ],
      "result": "Repairs get scheduled in May instead of emergency calls in August. That's a pitch any building board understands."
     },
     "lab": {
      "tool": "phyphox (free sensor app, RWTH Aachen University)",
      "u": "https://phyphox.org/",
      "mins": 15,
      "steps": [
       "Install phyphox on your Samsung S25 from the Play Store.",
       "Open <b>Acceleration (without g)</b> and press play.",
       "Sit still for 20 seconds, then walk for 20 seconds, then sit again. Press stop.",
       "Look at the graph. Point to where you walked.",
       "Write down: if a model saw only this graph, what pattern would tell it \"walking\"?"
      ],
      "check": "You can see the walking section clearly: big regular waves versus flat lines. That pattern is exactly what a fitness watch's model learns."
     },
     "best": {
      "t": "What is IoT (Internet of Things)?",
      "u": "https://aws.amazon.com/what-is/iot/",
      "by": "Amazon Web Services",
      "date": "checked Dec 2026",
      "mins": 15,
      "tag": "Free",
      "s": "A clear overview of how IoT devices, networks and the cloud fit together. It also lines up with your Cloud Essentials class."
     },
     "field": {
      "client": "Biscayne Bay Realty (property management side)",
      "ask": "Their rentals have smart thermostats and locks. The owner asks: \"Can AI tell us which empty units are wasting AC?\"",
      "you": [
       "List which devices are installed and whether their data can be exported or reached by API.",
       "Check the tenant leases and privacy rules: who agreed to what data collection?",
       "Start with a rule: unit marked vacant + AC running under 74°F = alert.",
       "Measure the money saved for a month before proposing anything fancier."
      ],
      "say": "You already have the sensors. Let's start with a simple vacant-unit alert, measure the savings for a month, and only add AI if the rule isn't enough."
     },
     "explain": "Explain how data gets from a smart thermostat to an AI model, step by step, to someone who has never heard of IoT. Name one privacy risk.",
     "quiz": [
      {
       "q": "IoT stands for…",
       "o": [
        "Internet of Things",
        "Input of Technology",
        "Integration of Tools",
        "Internet of Teams"
       ],
       "a": 0,
       "why": "Everyday things with sensors and an internet connection."
      },
      {
       "q": "What does a <b>sensor</b> do?",
       "o": [
        "Measures something in the world, like heat or motion",
        "Stores data in the cloud",
        "Trains the model",
        "Draws the dashboard"
       ],
       "a": 0,
       "why": "Sensors measure. Everything else in the chain moves or uses the measurement."
      },
      {
       "q": "Put the data path in order:",
       "o": [
        "Sensor → device → network → cloud → model",
        "Cloud → sensor → model → network",
        "Model → cloud → sensor → device",
        "Network → model → sensor → cloud"
       ],
       "a": 0,
       "why": "Measure, package, send, store, use."
      },
      {
       "q": "Readings taken every minute, in time order, are called…",
       "o": [
        "Time series data",
        "A label",
        "A PDF",
        "Generative data"
       ],
       "a": 0,
       "why": "Time series = values in time order."
      },
      {
       "q": "Fixing machines before they break, based on sensor warning signs, is called…",
       "o": [
        "Predictive maintenance",
        "Sentiment analysis",
        "Hallucination",
        "Object detection"
       ],
       "a": 0,
       "why": "Predict the failure, then maintain before it happens."
      },
      {
       "q": "A smart lock's data can reveal when a tenant is home. This is a…",
       "o": [
        "Privacy risk",
        "Formatting issue",
        "Model accuracy issue",
        "Hardware upgrade"
       ],
       "a": 0,
       "why": "Presence data is sensitive personal information."
      },
      {
       "q": "Why are cheap IoT devices a security risk?",
       "o": [
        "Many ship with default passwords that never get changed",
        "They use too much electricity",
        "They can't connect to Wi-Fi",
        "They only work in Florida"
       ],
       "a": 0,
       "why": "Default passwords are a well-known way in for attackers."
      },
      {
       "q": "A building wants AC failure alerts. What's the smart first step?",
       "o": [
        "A simple rule on vibration or power draw, then ML only if needed",
        "A deep learning model on day one",
        "A chatbot for the tenants",
        "Replace every AC unit"
       ],
       "a": 0,
       "why": "Start simple, measure, then upgrade."
      },
      {
       "q": "Sensor data with gaps from Wi-Fi drops is an example of…",
       "o": [
        "Missing data you must handle before modeling",
        "Perfect data",
        "A labeled dataset",
        "Generative AI"
       ],
       "a": 0,
       "why": "Real sensor data is noisy and patchy. Cleaning it is part of the job."
      }
     ],
     "cards": [
      [
       "Internet of Things (IoT)",
       "Everyday things with sensors and an internet connection."
      ],
      [
       "Sensor",
       "A part that measures something: heat, motion, light, sound."
      ],
      [
       "Time series",
       "Readings in time order."
      ],
      [
       "Cloud",
       "Rented servers that store and run things online."
      ],
      [
       "Predictive maintenance",
       "Using sensor data to fix machines before they fail."
      ],
      [
       "Default password",
       "The factory password that often never gets changed: a security hole."
      ]
     ],
     "exam": {
      "comp": "Competency 1: data sources for AI, including the Internet of Things",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1, Fundamentals of AI and ML (20%): practical AI use cases and the data they need",
      "tip": "Questions about \"predicting equipment failure\" point to predictive maintenance on sensor (time series) data."
     },
     "teacher": {
      "notes": [
       "Have students list every connected device in their home in 60 seconds.",
       "Draw the sensor-to-model pipeline as a relay race.",
       "Run the phyphox lab and compare graphs across students."
      ]
     }
    },
    {
     "id": "1-5",
     "t": "AI history I: Turing to the AI winters (1950s to 1990s)",
     "skill": "Client communication",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "links": [
      {
       "c": "phi2010",
       "u": "meta",
       "code": "PHI 2010",
       "t": "Metaphysics & mind: can machines think? (Spring 2028)"
      }
     ],
     "why": "AI has crashed twice from overhyping, and the pattern still repeats. Knowing the history makes you the calm voice in the room: you promise what you can deliver, and clients who got burned by \"AI that runs your business\" vendors trust you more for it.",
     "learn": [
      {
       "h": "The big start (1950 to 1960s)",
       "list": [
        "<b>1950</b>: Alan Turing asks \"Can machines think?\" and proposes the <b>imitation game</b>, now called the Turing test: can a machine chat well enough that a person can't tell it's a machine?",
        "<b>1956</b>: a summer workshop at Dartmouth College gives the field its name, \"artificial intelligence.\" Researchers predict human-level AI within a generation.",
        "<b>1958</b>: Frank Rosenblatt's <b>perceptron</b>, an early neural network that learns from examples.",
        "<b>1966</b>: <b>ELIZA</b>, a chatbot that mostly repeats your words back as questions. People still felt understood."
       ]
      },
      {
       "h": "The first AI winter (1970s)",
       "p": [
        "The early promises didn't come true. Computers were slow and data was tiny. A 1969 book by Minsky and Papert showed the limits of simple perceptrons, and a 1973 UK government report (the Lighthill report) said AI had failed its goals.",
        "Funding dried up. That stretch is called an <b>AI winter</b>: money and interest frozen."
       ]
      },
      {
       "h": "Boom and second winter (1980s to 1990s)",
       "p": [
        "<b>Expert systems</b>, programs packed with rules written by human experts, became big business in the 1980s. They worked in narrow cases but were expensive to build and broke on anything new.",
        "By the late 1980s that market collapsed: the second AI winter. Then in <b>1997</b>, IBM's <b>Deep Blue</b> beat world chess champion Garry Kasparov, a sign of what focused computing power could do."
       ]
      }
     ],
     "analogy": "Market cycles. A hot sector rallies on hype, everyone overpromises, reality can't keep up, it crashes, and the quiet builders keep working through the downturn. When the next real breakthrough lands, the rally comes back. AI's history is the same chart: rally, winter, rally, winter, rally.",
     "worked": {
      "setup": "Put five events in order and label each one hype, winter or breakthrough.",
      "steps": [
       {
        "do": "1956 Dartmouth workshop: <b>hype</b> begins.",
        "why": "Big promises of human-level AI soon."
       },
       {
        "do": "1966 ELIZA: early <b>breakthrough</b> in chat, mostly an illusion.",
        "why": "It looked smart by reflecting words back, with no understanding."
       },
       {
        "do": "1973 Lighthill report: <b>winter</b>.",
        "why": "Governments cut funding after the promises fell short."
       },
       {
        "do": "1980s expert systems: <b>hype</b>, then <b>winter</b> by the late 1980s.",
        "why": "Rules-based systems couldn't scale or adapt."
       },
       {
        "do": "1997 Deep Blue beats Kasparov: <b>breakthrough</b>.",
        "why": "Narrow, focused computing power beat a human at one hard task."
       }
      ],
      "result": "The lesson for clients: AI is real, and so is hype. Promise small, measurable wins."
     },
     "lab": {
      "tool": "ELIZA in your browser (Masswerk's version)",
      "u": "https://www.masswerk.at/elizabot/",
      "mins": 15,
      "steps": [
       "Chat with ELIZA for 5 minutes about something real, like a stressful week.",
       "Find the trick: notice how it turns your words into questions (\"Why do you say your week was stressful?\").",
       "Ask it a fact question, like \"What's the capital of France?\" Watch it dodge.",
       "Ask Claude the same things. Compare the answers.",
       "Write two sentences on why ELIZA felt smart in 1966 and what's different now."
      ],
      "check": "You can name ELIZA's trick (pattern-matching and reflecting your words) and explain that modern LLMs learned language from huge amounts of data instead."
     },
     "best": {
      "t": "The History of Artificial Intelligence",
      "u": "https://sitn.hms.harvard.edu/flash/2017/history-artificial-intelligence/",
      "by": "Rockwell Anyoha, Science in the News (Harvard)",
      "date": "Aug 2017",
      "mins": 15,
      "tag": "Free",
      "s": "A short, readable walk from Turing through the winters to the modern comeback."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner says: \"We paid a vendor in 2024 for AI that would 'run our marketing.' It did nothing. Why would this be different?\"",
      "you": [
       "Acknowledge it. Overpromising is AI's oldest problem, and it has caused two industry crashes.",
       "Propose one small pilot with a number attached (\"cut lead response time from 4 hours to 15 minutes\").",
       "Set a check-in date to measure it, and an exit if it doesn't work."
      ],
      "say": "You're right to be skeptical. AI has been overhyped since the 1950s. So let's not promise magic: one pilot, one number we can measure in 30 days, and if it doesn't hit, we stop."
     },
     "explain": "Explain what an \"AI winter\" is and why it happened, then say how that history changes the way you pitch AI to a client.",
     "quiz": [
      {
       "q": "The Turing test asks whether…",
       "o": [
        "A machine can chat well enough that a person can't tell it's a machine",
        "A computer can do math faster than a person",
        "A robot can walk",
        "A program can play chess"
       ],
       "a": 0,
       "why": "Turing's imitation game is about conversation, not math or chess."
      },
      {
       "q": "The name \"artificial intelligence\" came from…",
       "o": [
        "A 1956 workshop at Dartmouth College",
        "IBM in 1997",
        "ChatGPT in 2022",
        "A 1973 UK report"
       ],
       "a": 0,
       "why": "The Dartmouth summer workshop named the field."
      },
      {
       "q": "An \"AI winter\" is…",
       "o": [
        "A period when AI funding and interest dried up after promises fell short",
        "When AI runs slower in cold weather",
        "The first AI built in winter",
        "A type of neural network"
       ],
       "a": 0,
       "why": "Overpromising led to frozen funding, twice."
      },
      {
       "q": "ELIZA (1966) seemed smart because it…",
       "o": [
        "Reflected your own words back as questions",
        "Understood human emotions",
        "Was trained on the whole internet",
        "Used a giant neural network"
       ],
       "a": 0,
       "why": "Simple pattern-matching made people feel heard, with no real understanding."
      },
      {
       "q": "Expert systems in the 1980s were built from…",
       "o": [
        "Rules written by human experts",
        "Millions of labeled photos",
        "Reinforcement learning",
        "Large language models"
       ],
       "a": 0,
       "why": "They were rules-based. That made them brittle and expensive to grow."
      },
      {
       "q": "What happened in 1997?",
       "o": [
        "IBM's Deep Blue beat chess champion Garry Kasparov",
        "ChatGPT launched",
        "The perceptron was invented",
        "The Turing test was proposed"
       ],
       "a": 0,
       "why": "Deep Blue showed what focused computing power could do on a narrow task."
      },
      {
       "q": "The perceptron (1958) was an early…",
       "o": [
        "Neural network that learns from examples",
        "Chess program",
        "Chatbot",
        "Expert system"
       ],
       "a": 0,
       "why": "Rosenblatt's perceptron is a great-grandparent of today's deep learning."
      },
      {
       "q": "The main lesson of the AI winters for an FDE is…",
       "o": [
        "Don't overpromise: pitch small, measurable wins",
        "AI never works",
        "Always use the newest model",
        "Avoid working with skeptical clients"
       ],
       "a": 0,
       "why": "Overpromising caused both crashes. Measured pilots build trust."
      },
      {
       "q": "Why did early AI hit limits in the 1960s and 1970s?",
       "o": [
        "Slow computers and very little data",
        "Too much data",
        "The internet was too fast",
        "There were too many researchers"
       ],
       "a": 0,
       "why": "Compute and data were tiny compared to what modern AI uses."
      }
     ],
     "cards": [
      [
       "Turing test",
       "Can a machine chat well enough that you can't tell it's a machine?"
      ],
      [
       "Dartmouth 1956",
       "The workshop that named the field \"artificial intelligence.\""
      ],
      [
       "Perceptron",
       "An early neural network (1958) that learned from examples."
      ],
      [
       "ELIZA",
       "A 1966 chatbot that reflected your words back as questions."
      ],
      [
       "AI winter",
       "A crash in AI funding after hype outran results."
      ],
      [
       "Expert system",
       "1980s AI built from rules written by human experts."
      ]
     ],
     "exam": {
      "comp": "Competency 1: the history and evolution of the AI field",
      "cert": "Supports AWS AI Practitioner (AIF-C01) Domain 1 vocabulary. History itself is rarely tested on that exam, but it is on your MDC exams.",
      "tip": "Memorize the anchors: 1950 Turing, 1956 Dartmouth, 1966 ELIZA, 1970s and late-1980s winters, 1997 Deep Blue."
     },
     "teacher": {
      "notes": [
       "Build the timeline on the board with students calling out hype, winter or breakthrough.",
       "Let the class chat with ELIZA, then vote on whether it \"understands.\"",
       "Connect the winters to the current AI boom: what would a third winter look like?"
      ]
     }
    },
    {
     "id": "1-6",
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
     "best": {
      "t": "MIT 6.S191 · Lecture 1: Introduction to Deep Learning",
      "u": "http://introtodeeplearning.com/",
      "by": "Alexander Amini & Ava Amini, MIT",
      "date": "2026 edition · checked Dec 2026",
      "mins": 60,
      "tag": "Free",
      "s": "MIT's intro course, refreshed every year. Lecture 1 covers why deep learning took off and how networks learn."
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
     }
    }
   ]
  },
  {
   "id": "learn",
   "title": "How Machines Learn",
   "lanes": [
    "A"
   ],
   "sum": "Supervised, unsupervised and reinforcement learning, and how neural networks learn.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Machine learning in one picture: data, model, prediction",
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "links": [
      {
       "c": "mac1105",
       "u": "functions",
       "code": "MAC 1105",
       "t": "Functions & graphs (Summer)"
      },
      {
       "c": "sta2023",
       "u": "reg",
       "code": "STA 2023",
       "t": "Correlation & regression (Fall)"
      }
     ],
     "why": "Every ML project you'll ever ship follows one picture: <b>data goes in, a model learns a pattern, the model makes predictions on new cases</b>. If you can draw that picture on a napkin for a client, you can explain any AI project, and spot where theirs will break.",
     "learn": [
      {
       "h": "The three boxes",
       "list": [
        "<b>Data</b>: past examples. Each row is one example (one house, one trade, one customer). Each column is a detail about it.",
        "<b>Model</b>: a math formula with adjustable settings. <b>Training</b> means letting the computer adjust those settings until the formula fits the past examples well.",
        "<b>Prediction</b>: you give the trained model a new example it has never seen, and it gives back its best guess."
       ]
      },
      {
       "h": "Features and the target",
       "p": [
        "The columns you feed in are called <b>features</b> (square feet, bedrooms, zip code). The column you want to predict is the <b>target</b> or <b>label</b> (sale price).",
        "A model is only as good as the link between the features and the target. If nothing in the features explains the price, no model can predict it."
       ]
      },
      {
       "h": "Training vs. using the model",
       "p": [
        "<b>Training</b> happens once, or every so often, and can take a while. <b>Inference</b> means using the trained model to make a prediction, and it happens every time someone asks for one, usually in a fraction of a second.",
        "Clients pay for inference (answers), but your project lives or dies on training data quality."
       ]
      }
     ],
     "analogy": "Cooking by taste. You cook the same rice 20 times, noting water, heat and time (features) and how it came out (target). After enough tries, your gut knows: \"this much water, this long, it'll be perfect.\" That gut feeling is the <b>model</b>. Making tonight's rice using that gut feeling is a <b>prediction</b>.",
     "worked": {
      "setup": "A Coral Gables agent wants to estimate a home's price before the appraisal. Walk through the one picture.",
      "steps": [
       {
        "do": "<b>Data:</b> pull 200 recent sales nearby with square feet, beds, baths, year built and sale price.",
        "why": "Recent and nearby, because prices change by neighborhood and over time."
       },
       {
        "do": "<b>Features:</b> square feet, beds, baths, year built. <b>Target:</b> sale price.",
        "why": "These details plausibly drive price, and the target is what the agent wants to know."
       },
       {
        "do": "<b>Train:</b> fit a model that learns how each feature moves the price.",
        "why": "The computer adjusts the formula's settings until its guesses match the 200 real prices as closely as possible."
       },
       {
        "do": "<b>Predict:</b> plug in the new home (2,100 sq ft, 4 bed, 3 bath, 1998) and get an estimate.",
        "why": "That's inference: one new case, one quick answer."
       },
       {
        "do": "<b>Check:</b> test it on 20 sales the model never saw and compare its guesses with the real prices.",
        "why": "Fitting old data is easy. Guessing new data well is the real test."
       }
      ],
      "result": "The agent gets a ballpark number in seconds, and you can tell them roughly how far off it usually is."
     },
     "lab": {
      "tool": "Google Sheets",
      "u": "https://sheets.google.com/",
      "mins": 20,
      "steps": [
       "Make two columns: <b>Sq ft</b> and <b>Price</b>. Type 8 made-up Miami condos, for example 800 → 420000, 1000 → 510000, up to 2000 → 980000 (make them roughly but not perfectly in a line).",
       "Select both columns and choose <b>Insert → Chart</b>. Set the chart type to <b>Scatter</b>.",
       "In the chart editor, open <b>Customize → Series</b>, tick <b>Trendline</b>, and set the label to <b>Use equation</b>.",
       "Read the equation. That line is your <b>model</b>: Sheets just trained it on your 8 examples.",
       "Use the equation to predict a 1,500 sq ft condo. Then add a weird row (900 sq ft for $2,000,000) and watch the line move."
      ],
      "check": "You can point to the data (dots), the model (line) and a prediction (your 1,500 sq ft number), and explain why one weird row pulled the line."
     },
     "best": {
      "t": "Machine Learning Crash Course · Introduction to ML",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 30,
      "tag": "Free",
      "s": "Google's own short, visual intro to what models, features and labels are."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner asks: \"Can AI tell us which leads will actually buy?\"",
      "you": [
       "Draw the one picture with them: past leads (data), details about each lead (features), bought or not (target).",
       "Ask if they recorded which past leads actually bought. Without that target column, there's nothing to learn from.",
       "Agree on how you'll test it: on recent leads the model never saw."
      ],
      "say": "This works if you have a history of leads and whether they bought. The model learns from that history. If you never tracked who bought, step one is starting to track it."
     },
     "explain": "Draw the \"data → model → prediction\" picture in words for a client who runs a food truck and wants to predict how many tacos to prep each day. Name the features and the target.",
     "quiz": [
      {
       "q": "In ML, the column you want to predict is called the…",
       "o": [
        "Target (or label)",
        "Feature",
        "Model",
        "Server"
       ],
       "a": 0,
       "why": "Features go in; the target is what you're predicting."
      },
      {
       "q": "Training a model means…",
       "o": [
        "Adjusting its settings until it fits past examples well",
        "Typing rules by hand",
        "Deleting old data",
        "Buying a faster computer"
       ],
       "a": 0,
       "why": "The computer tunes the formula to match the examples."
      },
      {
       "q": "Using a trained model to answer a new question is called…",
       "o": [
        "Inference",
        "Training",
        "Labeling",
        "Cleaning"
       ],
       "a": 0,
       "why": "Inference = making a prediction with an already-trained model."
      },
      {
       "q": "For predicting home prices, which is a <b>feature</b>?",
       "o": [
        "Square feet",
        "Sale price",
        "The model",
        "The prediction"
       ],
       "a": 0,
       "why": "Square feet is an input detail. Sale price is the target."
      },
      {
       "q": "A client wants to predict which leads will buy, but never recorded who bought. The problem is…",
       "o": [
        "There's no target column to learn from",
        "They have too much data",
        "The model will be too accurate",
        "Leads can't be predicted by law"
       ],
       "a": 0,
       "why": "Supervised learning needs the answer in past data."
      },
      {
       "q": "Why test a model on examples it never saw during training?",
       "o": [
        "Fitting old data is easy. Guessing new data well is the real test",
        "It makes training faster",
        "It's required by Google",
        "To make the model bigger"
       ],
       "a": 0,
       "why": "A model can memorize the past and still fail on new cases."
      },
      {
       "q": "In your Sheets lab, the trendline is the…",
       "o": [
        "Model",
        "Target",
        "Raw data",
        "Prediction"
       ],
       "a": 0,
       "why": "The line is the learned pattern. The dots are data. A number read off the line is a prediction."
      },
      {
       "q": "One extreme row ($2M for 900 sq ft) pulls the trendline. This shows…",
       "o": [
        "Models are only as good as their data",
        "Trendlines are broken",
        "More data is always bad",
        "Prices can't be predicted"
       ],
       "a": 0,
       "why": "Bad or unusual data changes what the model learns."
      },
      {
       "q": "Which usually decides whether an ML project succeeds?",
       "o": [
        "The quality of the training data",
        "The color of the dashboard",
        "The programming language",
        "How fast inference runs"
       ],
       "a": 0,
       "why": "Garbage in, garbage out."
      }
     ],
     "cards": [
      [
       "Data",
       "Past examples: rows are examples, columns are details."
      ],
      [
       "Feature",
       "An input column the model uses, like square feet."
      ],
      [
       "Target / label",
       "The column you want to predict, like sale price."
      ],
      [
       "Model",
       "A formula with settings the computer tunes to fit the data."
      ],
      [
       "Training",
       "Letting the computer adjust the model until it fits past examples."
      ],
      [
       "Inference",
       "Using a trained model to predict a new case."
      ]
     ],
     "exam": {
      "comp": "Competency 1: how machine learning works, from data to model to prediction",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): basic ML terms (features, labels, training, inference)",
      "tip": "Training vs. inference shows up a lot. Training builds the model; inference uses it."
     },
     "teacher": {
      "notes": [
       "Draw the three boxes on the board and fill them in with a student's own example.",
       "Do the Sheets trendline live, then add the outlier and let the class react.",
       "Ask: \"What's the target?\" for five different business questions."
      ]
     }
    },
    {
     "id": "2-2",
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
     "best": {
      "t": "Machine Learning Crash Course · Classification and Linear regression modules",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 40,
      "tag": "Free",
      "s": "The two core supervised modules, side by side, with interactive exercises."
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
     }
    },
    {
     "id": "2-3",
     "t": "Unsupervised learning: clustering and patterns",
     "skill": "Data",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "links": [
      {
       "c": "cai2100c",
       "u": "paradigms",
       "code": "CAI 2100C",
       "t": "Learning paradigms (Summer)"
      }
     ],
     "why": "Lots of clients have tons of data and <b>no labels</b>: no one ever marked which customers are \"investors\" or which listings are \"luxury.\" Unsupervised learning finds those groups for you, and it's often the fastest way to give a client an \"oh wow\" insight in week one.",
     "learn": [
      {
       "h": "No answer key",
       "p": [
        "<b>Unsupervised learning</b> works on data with no labels. Instead of learning to predict a known answer, the model looks for structure: groups, patterns and oddballs."
       ]
      },
      {
       "h": "Clustering",
       "p": [
        "<b>Clustering</b> sorts examples into groups (<b>clusters</b>) so that members of a group are similar to each other and different from other groups.",
        "A popular method is <b>k-means</b>: you pick how many groups you want (k), the computer drops k center points, assigns every example to its nearest center, moves each center to the middle of its group, and repeats until things settle."
       ]
      },
      {
       "h": "Other unsupervised jobs",
       "list": [
        "<b>Anomaly detection</b>: spot the weird ones, like a fraudulent card swipe or a sensor going haywire.",
        "<b>Pattern mining</b>: \"people who view waterfront condos also view boat slips.\""
       ],
       "p": [
        "The catch: the model finds groups, but a <b>human names them</b>. The computer says \"cluster 3.\" You look inside and realize it's \"out-of-state investors.\""
       ]
      }
     ],
     "analogy": "Music. Dump 500 songs into a folder with no genre tags. Listening, you'd naturally pile them up: these share a beat and tempo, these all have horns, these are slow and acoustic. You found the genres without anyone telling you. That's clustering. Naming the piles \"trap,\" \"salsa\" and \"R&B\" is the human part.",
     "worked": {
      "setup": "A brokerage has 3,000 past buyers in their CRM, with budget, how fast they closed, cash vs. loan, and zip code searched. No one ever labeled buyer types.",
      "steps": [
       {
        "do": "Choose a few features: budget, days to close, cash or loan, number of homes viewed.",
        "why": "Clustering groups by what you feed it, so pick details that matter to the business."
       },
       {
        "do": "Run k-means with k = 4.",
        "why": "Four groups is a manageable number for a sales team to act on. You can try 3 and 5 too."
       },
       {
        "do": "Look inside each cluster and describe it.",
        "why": "The model only gives numbers. A human turns them into meaning."
       },
       {
        "do": "Name them: \"fast cash investors,\" \"first-time buyers,\" \"luxury browsers,\" \"relocating families.\"",
        "why": "Names make the groups usable by agents."
       },
       {
        "do": "Give each group its own follow-up script.",
        "why": "The insight only matters if it changes what people do."
       }
      ],
      "result": "The team now treats a cash investor differently from a first-time buyer, without anyone hand-labeling 3,000 records."
     },
     "lab": {
      "tool": "Visualizing K-Means Clustering (Naftali Harris)",
      "u": "https://www.naftaliharris.com/blog/visualizing-k-means-clustering/",
      "mins": 15,
      "steps": [
       "Open the page and scroll to the interactive demo.",
       "Choose <b>Randomly</b> for the centroids and a dataset like <b>Gaussian Mixture</b>.",
       "Click <b>Add Centroid</b> until you have 3, then press <b>Go</b> / update step by step. Watch dots change color and centers move.",
       "Try the <b>Smiley Face</b> or another odd shape. Notice where k-means does a bad job.",
       "Write down: what is one thing k-means can't figure out on its own?"
      ],
      "check": "You watched centers move until the groups settled, and you noticed that you had to choose k yourself, and that odd shapes can fool it."
     },
     "best": {
      "t": "Elements of AI · Chapter 4: Machine learning (unsupervised section)",
      "u": "https://www.elementsofai.com/",
      "by": "University of Helsinki & MinnaLearn",
      "date": "checked Dec 2026",
      "mins": 30,
      "tag": "Free",
      "s": "Clear explanation of supervised vs. unsupervised learning with everyday examples."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "Marketing says: \"We blast the same email to everyone. Can AI help?\"",
      "you": [
       "Cluster past buyers and leads into 3 to 5 groups.",
       "Sit with marketing to name each group and write one message per group.",
       "Measure open and reply rates per group against the old blast."
      ],
      "say": "Let's let the data show us your natural customer groups. Then your team names them, and we send each group something that actually fits them."
     },
     "explain": "Explain clustering to a store owner using their own customers, and say what part the computer does and what part a person does.",
     "quiz": [
      {
       "q": "Unsupervised learning works with…",
       "o": [
        "Data that has no labels",
        "Only labeled data",
        "Only images",
        "Rewards and penalties"
       ],
       "a": 0,
       "why": "No answer key: the model looks for structure."
      },
      {
       "q": "Grouping similar customers together is called…",
       "o": [
        "Clustering",
        "Regression",
        "Classification",
        "Inference"
       ],
       "a": 0,
       "why": "Clustering finds groups."
      },
      {
       "q": "In k-means, the \"k\" is…",
       "o": [
        "The number of groups you ask for",
        "The number of columns",
        "The error rate",
        "The learning speed"
       ],
       "a": 0,
       "why": "You choose k; the algorithm finds that many groups."
      },
      {
       "q": "After clustering, who names the groups?",
       "o": [
        "A human who looks inside each group",
        "The model, automatically",
        "The cloud provider",
        "Nobody needs to"
       ],
       "a": 0,
       "why": "The model says \"cluster 3.\" People give it meaning."
      },
      {
       "q": "Spotting a fraudulent card swipe among millions of normal ones is…",
       "o": [
        "Anomaly detection",
        "Regression",
        "Speech recognition",
        "Data cleaning"
       ],
       "a": 0,
       "why": "Finding the oddballs is anomaly detection."
      },
      {
       "q": "A client has 3,000 buyers and no \"buyer type\" column. Best first approach?",
       "o": [
        "Cluster them and have the team name the groups",
        "Train a classifier on the missing labels",
        "Wait until someone labels them all",
        "Use regression"
       ],
       "a": 0,
       "why": "No labels means unsupervised is the fit."
      },
      {
       "q": "Which is a weakness of k-means?",
       "o": [
        "You must choose k, and odd-shaped groups can fool it",
        "It needs labels",
        "It only works on text",
        "It never finishes"
       ],
       "a": 0,
       "why": "Choosing k and handling weird shapes are its known limits."
      },
      {
       "q": "Sorting 500 untagged songs into piles by how they sound is like…",
       "o": [
        "Clustering",
        "Regression",
        "Grounding",
        "Inference"
       ],
       "a": 0,
       "why": "You found groups with no labels."
      },
      {
       "q": "Why does clustering often impress clients early?",
       "o": [
        "It surfaces groups they didn't know they had, from data they already own",
        "It's always 100% accurate",
        "It needs no data",
        "It replaces their sales team"
       ],
       "a": 0,
       "why": "Fast insight from existing data builds trust."
      }
     ],
     "cards": [
      [
       "Unsupervised learning",
       "Finding structure in data with no labels."
      ],
      [
       "Clustering",
       "Sorting examples into groups of similar items."
      ],
      [
       "k-means",
       "Pick k centers; assign points to the nearest; move centers; repeat."
      ],
      [
       "Anomaly detection",
       "Spotting the unusual ones, like fraud."
      ],
      [
       "Cluster",
       "One group found by clustering. A human names it."
      ]
     ],
     "exam": {
      "comp": "Competency 1: types of machine learning, unsupervised learning",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): unsupervised learning and common use cases (segmentation, anomaly detection)",
      "tip": "\"Customer segmentation\" with no labels = clustering. \"Fraud\" or \"unusual\" = anomaly detection."
     },
     "teacher": {
      "notes": [
       "Pour a bag of mixed candy on a table and have groups cluster it with no instructions.",
       "Run the k-means demo on the projector, one step at a time.",
       "Have students name clusters from a printed table of numbers."
      ]
     }
    },
    {
     "id": "2-4",
     "t": "Reinforcement learning: learning by reward (preview)",
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "links": [
      {
       "u": "robots",
       "t": "Unit 7: Robots, RL & self-driving"
      }
     ],
     "why": "<b>Reinforcement learning</b> is how AI learned to beat world champions at Go, how robots learn to walk, and part of how chatbots learned to be helpful. You'll go deep in Unit 7. Here you get the core idea so you can recognize it when a client or interviewer brings it up.",
     "learn": [
      {
       "h": "Learning by trial and error",
       "p": [
        "In <b>reinforcement learning (RL)</b>, an <b>agent</b> (the learner) takes <b>actions</b> in an <b>environment</b> (its world) and gets a <b>reward</b> (a score, positive or negative) for each result. Over many tries, it learns which actions lead to the biggest total reward.",
        "There's no answer key like in supervised learning. There's only a score, often delayed: a chess move might only pay off 30 moves later."
       ]
      },
      {
       "h": "Explore vs. exploit",
       "p": [
        "The agent always faces one choice: <b>exploit</b> (do what has worked so far) or <b>explore</b> (try something new that might be better). Too much exploiting and it gets stuck; too much exploring and it never cashes in."
       ]
      },
      {
       "h": "Where RL shows up",
       "list": [
        "Game-playing AI (AlphaGo).",
        "Robots learning to walk or grab.",
        "<b>RLHF</b> (reinforcement learning from human feedback): people rate chatbot answers, and the model is tuned toward answers people prefer.",
        "Recommendation systems that learn from what you click."
       ]
      }
     ],
     "analogy": "Learning to scalp. Every trade is an action, the market is the environment, and your P&L is the reward. Over hundreds of trades you learn which setups pay. Sticking only with your one favorite setup is <b>exploiting</b>; testing a new setup with small size is <b>exploring</b>. The best traders balance both, and so does a good RL agent.",
     "worked": {
      "setup": "A brokerage's website shows each visitor 3 featured listings. Can it learn which to show?",
      "steps": [
       {
        "do": "<b>Agent:</b> the website's recommender. <b>Action:</b> which 3 listings to show.",
        "why": "Naming the agent and actions is step one of any RL problem."
       },
       {
        "do": "<b>Reward:</b> +1 if the visitor clicks, +10 if they book a showing.",
        "why": "The reward must match what the business actually wants: showings, not just clicks."
       },
       {
        "do": "Mostly show what's worked (exploit), but sometimes show something new (explore).",
        "why": "Otherwise new listings never get a chance to prove themselves."
       },
       {
        "do": "Watch for reward hacking: if clicks were the only reward, it might learn to show flashy but overpriced homes.",
        "why": "RL chases exactly the score you give it, even in ways you didn't intend."
       }
      ],
      "result": "A clear picture of RL, plus the classic warning: design the reward carefully."
     },
     "lab": {
      "tool": "REINFORCEjs GridWorld (Andrej Karpathy, Stanford)",
      "u": "https://cs.stanford.edu/people/karpathy/reinforcejs/gridworld_td.html",
      "mins": 15,
      "steps": [
       "Open the GridWorld page. The agent starts in a corner and the green square is the reward.",
       "Press <b>Toggle TD Learning</b> (or the run button) and watch the agent wander at first.",
       "Watch the arrows: over time they start pointing toward the reward. That's the learned strategy.",
       "Find the <b>epsilon</b> setting (how often it explores). Turn it way up, then way down, and watch what changes.",
       "Write: what did the agent do when exploring was very low?"
      ],
      "check": "You saw random wandering turn into a direct path, and you can explain explore vs. exploit using what epsilon did."
     },
     "best": {
      "t": "CS50's Introduction to AI with Python · Lecture 4: Learning (reinforcement learning section)",
      "u": "https://cs50.harvard.edu/ai/",
      "by": "Brian Yu, Harvard University",
      "date": "checked Dec 2026",
      "mins": 30,
      "tag": "Free",
      "s": "A clear lecture on agents, rewards and Q-learning, with Python code you'll use in Unit 7."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "A vendor pitches them \"self-learning AI that optimizes your ads by reward.\"",
      "you": [
       "Ask the vendor what the reward is: clicks, leads or closed deals?",
       "Warn that if the reward is clicks, it may optimize for clicks that never buy.",
       "Ask how much budget goes to exploring vs. proven ads."
      ],
      "say": "These systems chase whatever score you give them. Let's make sure the score is closed deals or booked showings, not just clicks."
     },
     "explain": "Explain reinforcement learning using a dog learning tricks or your own trading, and name the agent, action, environment and reward.",
     "quiz": [
      {
       "q": "In RL, the learner is called the…",
       "o": [
        "Agent",
        "Label",
        "Cluster",
        "Feature"
       ],
       "a": 0,
       "why": "The agent acts and learns."
      },
      {
       "q": "RL learns mainly from…",
       "o": [
        "Rewards and penalties over many tries",
        "An answer key for every example",
        "Grouping data with no labels",
        "Reading documents"
       ],
       "a": 0,
       "why": "Trial, error and a score."
      },
      {
       "q": "Trying a new strategy that might be better is called…",
       "o": [
        "Exploring",
        "Exploiting",
        "Inference",
        "Labeling"
       ],
       "a": 0,
       "why": "Explore = try something new. Exploit = repeat what works."
      },
      {
       "q": "AlphaGo learning to beat a world champion is an example of…",
       "o": [
        "Reinforcement learning",
        "Unsupervised clustering",
        "Data cleaning",
        "Rules-based AI only"
       ],
       "a": 0,
       "why": "It learned from rewards over millions of games."
      },
      {
       "q": "RLHF means…",
       "o": [
        "People rate model answers and the model is tuned toward preferred ones",
        "Robots learning to walk",
        "Reading handwriting",
        "Cleaning human data"
       ],
       "a": 0,
       "why": "Reinforcement learning from human feedback."
      },
      {
       "q": "An ad system rewarded only for clicks starts promoting flashy, overpriced homes. This is…",
       "o": [
        "A badly designed reward (reward hacking)",
        "Perfect behavior",
        "Overfitting a regression",
        "A hallucination"
       ],
       "a": 0,
       "why": "RL chases the exact score you give it."
      },
      {
       "q": "Why is RL's reward often \"delayed\"?",
       "o": [
        "An action might only pay off many steps later",
        "The internet is slow",
        "Rewards are paid monthly",
        "The model is lazy"
       ],
       "a": 0,
       "why": "Like a chess move that matters 30 moves later."
      },
      {
       "q": "In the trading analogy, your P&L is the…",
       "o": [
        "Reward",
        "Agent",
        "Feature",
        "Label"
       ],
       "a": 0,
       "why": "It scores how your actions turned out."
      },
      {
       "q": "If an agent only ever exploits, it may…",
       "o": [
        "Get stuck on an okay strategy and never find a better one",
        "Learn faster forever",
        "Need labeled data",
        "Stop working entirely"
       ],
       "a": 0,
       "why": "Without exploring, better options stay hidden."
      }
     ],
     "cards": [
      [
       "Reinforcement learning (RL)",
       "Learning by trial, error and rewards."
      ],
      [
       "Agent",
       "The learner that takes actions."
      ],
      [
       "Environment",
       "The world the agent acts in."
      ],
      [
       "Reward",
       "The score for an action's result."
      ],
      [
       "Explore vs. exploit",
       "Try something new vs. repeat what works."
      ],
      [
       "RLHF",
       "Tuning a model with people's ratings of its answers."
      ]
     ],
     "exam": {
      "comp": "Competency 1 and 7: types of machine learning; reinforcement learning (full depth in Unit 7)",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): reinforcement learning; Domain 3: RLHF as a way to tune models",
      "tip": "Words like \"reward,\" \"agent\" and \"trial and error\" mean RL."
     },
     "teacher": {
      "notes": [
       "Play \"hot and cold\": one student finds a hidden object guided only by warmer/colder.",
       "Run GridWorld and change epsilon live.",
       "Discuss a reward that backfires."
      ]
     }
    },
    {
     "id": "2-5",
     "t": "Neural networks: neurons, layers and weights",
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "links": [
      {
       "c": "mad2104",
       "u": "matrix",
       "code": "MAD 2104",
       "t": "Vectors & matrices (Spring 2028)"
      }
     ],
     "why": "Neural networks power almost every headline AI: image recognition, voice, chatbots. You don't need the math yet, but you do need a clear picture of what's inside, so \"it's a neural network\" never sounds like magic to you or to a client.",
     "learn": [
      {
       "h": "A neuron is tiny math",
       "p": [
        "A <b>neuron</b> takes some numbers in, multiplies each by a <b>weight</b> (how much it matters), adds them up, adds a <b>bias</b> (a nudge), and passes the result through an <b>activation function</b> that decides how strongly it \"fires.\"",
        "One neuron is dumb. Thousands working together are not."
       ]
      },
      {
       "h": "Layers",
       "list": [
        "<b>Input layer</b>: the raw data, like the pixels of a photo.",
        "<b>Hidden layers</b>: neurons that build up patterns. Early layers spot simple things (edges); later layers combine them into bigger things (eyes, then faces).",
        "<b>Output layer</b>: the answer, like \"93% cat, 7% dog.\""
       ],
       "p": [
        "\"<b>Deep</b>\" learning just means many hidden layers."
       ]
      },
      {
       "h": "Weights are what gets learned",
       "p": [
        "A network's knowledge lives in its <b>weights</b>. Training (next lesson) is the process of adjusting millions or billions of them until the outputs come out right. When you hear a model has \"70 billion <b>parameters</b>,\" that mostly means 70 billion weights."
       ]
      }
     ],
     "analogy": "A mixing board. Each input is a track (vocals, drums, bass). Each fader is a <b>weight</b>: how loud that track is in the mix. The bias is the master gain. Stack several mixing boards, each feeding the next, and you can shape a very complex sound. Training is an engineer adjusting thousands of faders until the final mix sounds right.",
     "worked": {
      "setup": "One neuron decides whether a lead is \"hot.\" Inputs: visited the site 5 times, opened 3 emails, budget $600K.",
      "steps": [
       {
        "do": "Weights: visits × 0.4, emails × 0.3, budget (in $100Ks) × 0.2.",
        "why": "Weights say how much each input matters. Here visits matter most."
       },
       {
        "do": "Multiply and add: 5×0.4 + 3×0.3 + 6×0.2 = 2.0 + 0.9 + 1.2 = <b>4.1</b>.",
        "why": "That's the weighted sum, the neuron's raw signal."
       },
       {
        "do": "Add the bias of −3: 4.1 − 3 = <b>1.1</b>.",
        "why": "The bias sets how high the bar is before the neuron fires."
       },
       {
        "do": "Activation: if the result is above 0, fire (\"hot\"). 1.1 > 0, so <b>hot</b>.",
        "why": "The activation turns the signal into a decision."
       },
       {
        "do": "In a real network, training would find these weights and bias from data, not us guessing.",
        "why": "That's the whole point of learning."
       }
      ],
      "result": "You just ran a neuron by hand. A network is thousands of these, layer after layer."
     },
     "lab": {
      "tool": "TensorFlow Playground",
      "u": "https://playground.tensorflow.org/",
      "mins": 15,
      "steps": [
       "Pick the <b>circle</b> dataset. Set 1 hidden layer with 4 neurons.",
       "Press play and let it train until the circle is separated.",
       "Hover over each hidden neuron: its little picture shows the simple pattern it learned (usually a straight-line split).",
       "Hover over the lines between neurons. Thicker lines are bigger weights; blue and orange show positive and negative.",
       "Click a line and type a new weight. Watch the output change."
      ],
      "check": "You can explain that each neuron learned a simple split, and the output combined them into a circle."
     },
     "best": {
      "t": "But what is a neural network? (Chapter 1)",
      "u": "https://www.3blue1brown.com/topics/neural-networks",
      "by": "Grant Sanderson, 3Blue1Brown",
      "date": "checked Dec 2026",
      "mins": 20,
      "tag": "Free video",
      "s": "The best animated explanation of neurons, layers and weights anywhere."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner asks: \"Our vendor says their AI is a 'deep neural network.' Should I be impressed?\"",
      "you": [
       "Explain in one line what a neural network is.",
       "Point out that \"deep neural network\" describes the engine, not whether it solves their problem.",
       "Ask the vendor for results on data like theirs."
      ],
      "say": "It means the model is built from many layers of simple math units. That's normal for modern AI, not special. What matters is how well it works on your listings, so let's ask them for proof on data like yours."
     },
     "explain": "Explain what a neural network is, and what \"weights\" are, to a musician using a mixing board, or to a trader using a checklist.",
     "quiz": [
      {
       "q": "In a neural network, a <b>weight</b> is…",
       "o": [
        "How much an input matters to a neuron",
        "How heavy the server is",
        "The final answer",
        "The number of layers"
       ],
       "a": 0,
       "why": "Weights scale each input's importance."
      },
      {
       "q": "\"Deep\" learning means the network has…",
       "o": [
        "Many hidden layers",
        "A lot of data",
        "A big screen",
        "Only one neuron"
       ],
       "a": 0,
       "why": "Depth = number of layers."
      },
      {
       "q": "Where does a trained network's \"knowledge\" live?",
       "o": [
        "In its weights (parameters)",
        "In the input data",
        "In the activation function's name",
        "In the output layer's color"
       ],
       "a": 0,
       "why": "Training sets the weights; that's what it learned."
      },
      {
       "q": "In an image network, early layers usually detect…",
       "o": [
        "Simple patterns like edges",
        "Whole faces",
        "The final label",
        "Nothing until the end"
       ],
       "a": 0,
       "why": "Simple patterns first, combined into bigger ones later."
      },
      {
       "q": "A neuron computes 5×0.4 + 3×0.3 = 2.9, then adds a bias of −3. The result is…",
       "o": [
        "−0.1",
        "5.9",
        "2.9",
        "0.1"
       ],
       "a": 0,
       "why": "2.9 − 3 = −0.1."
      },
      {
       "q": "If the activation fires only above 0, a neuron with −0.1…",
       "o": [
        "Does not fire",
        "Fires",
        "Crashes",
        "Becomes a weight"
       ],
       "a": 0,
       "why": "−0.1 is not above 0."
      },
      {
       "q": "\"70 billion parameters\" mostly refers to…",
       "o": [
        "70 billion weights in the model",
        "70 billion users",
        "70 billion training files",
        "70 billion layers"
       ],
       "a": 0,
       "why": "Parameters are mostly the weights."
      },
      {
       "q": "The output layer of a photo classifier gives…",
       "o": [
        "The answer, like 93% cat and 7% dog",
        "Raw pixels",
        "The training data",
        "Edges only"
       ],
       "a": 0,
       "why": "The last layer turns patterns into a prediction."
      },
      {
       "q": "A vendor says \"deep neural network.\" The best FDE response is…",
       "o": [
        "Ask for results on data like the client's",
        "Buy it, since deep means better",
        "Refuse all neural networks",
        "Ask how many layers it has, then decide"
       ],
       "a": 0,
       "why": "The engine type doesn't prove it solves the problem."
      }
     ],
     "cards": [
      [
       "Neuron",
       "Tiny math: weighted inputs added up, plus a bias, then an activation."
      ],
      [
       "Weight",
       "How much an input matters. What training adjusts."
      ],
      [
       "Bias",
       "A nudge that sets how easily a neuron fires."
      ],
      [
       "Activation function",
       "Decides how strongly a neuron fires."
      ],
      [
       "Hidden layer",
       "Layers between input and output that build up patterns."
      ],
      [
       "Parameters",
       "A model's learned numbers, mostly weights."
      ]
     ],
     "exam": {
      "comp": "Competency 1 and 4: neural networks and how they classify",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): deep learning and neural networks; Domain 2: model size and parameters",
      "tip": "Parameters ≈ weights. Deep = many layers."
     },
     "teacher": {
      "notes": [
       "Do the hand-calculated neuron on the board, then change one weight and redo it.",
       "Show 3Blue1Brown's first 5 minutes.",
       "Let students edit a weight in Playground."
      ]
     }
    },
    {
     "id": "2-6",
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
     "best": {
      "t": "Gradient descent, how neural networks learn (Chapter 2)",
      "u": "https://www.3blue1brown.com/topics/neural-networks",
      "by": "Grant Sanderson, 3Blue1Brown",
      "date": "checked Dec 2026",
      "mins": 21,
      "tag": "Free video",
      "s": "The clearest visual explanation of loss and gradient descent there is."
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
     }
    }
   ]
  },
  {
   "id": "data",
   "title": "Data Sets",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Finding, cleaning, visualizing and preparing data to train a model.",
   "learn": [
    {
     "h": "Data is the fuel",
     "p": [
      "A model is only as good as its data. Garbage in, garbage out.",
      "Data comes from databases, spreadsheets, sensors and <b>IoT</b> devices (internet-connected things like smart meters), public data sets, and APIs."
     ]
    },
    {
     "h": "Getting data ready",
     "list": [
      "<b>Clean</b>: fix missing values, typos, duplicates.",
      "<b>Transform</b>: turn text or categories into numbers.",
      "<b>Split</b>: hold some data back to test the model honestly."
     ],
     "ex": "Your trading journal: remove duplicate trades, fill in missing exit prices, turn \"long/short\" into 1/0, then hold back the last month to test."
    },
    {
     "h": "Labels",
     "p": [
      "A <b>label</b> is the answer you want the model to learn, like \"spam/not spam\" or \"win/loss\". Labeled data is what supervised learning needs."
     ]
    }
   ],
   "terms": [
    [
     "Data set",
     "A collection of examples, usually a table."
    ],
    [
     "Feature",
     "One input column, like price or volume."
    ],
    [
     "Label",
     "The answer column the model learns to predict."
    ],
    [
     "Data cleaning",
     "Fixing missing, wrong or duplicate data."
    ],
    [
     "Train/test split",
     "Keep some data hidden to test the model fairly."
    ]
   ],
   "fde": "The first week at any client is \"where is your data and how messy is it?\" Spotting bad data early saves the whole project.",
   "res": [
    {
     "t": "Kaggle Learn · Pandas",
     "u": "https://www.kaggle.com/learn/pandas",
     "s": "Load and clean tables in Python. You'll use this every class from here on.",
     "tag": "Free"
    },
    {
     "t": "Kaggle Datasets",
     "u": "https://www.kaggle.com/datasets",
     "s": "Thousands of free real data sets to practice on.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "In a data set predicting if a trade wins, \"win/loss\" is the…",
     "o": [
      "Label",
      "Feature",
      "Model",
      "Server"
     ],
     "a": 0,
     "why": "The label is the answer the model learns to predict."
    },
    {
     "q": "Why hold back a test set?",
     "o": [
      "To check the model on data it never saw",
      "To make training faster",
      "To hide data from the client",
      "Because the cloud requires it"
     ],
     "a": 0,
     "why": "Testing on unseen data shows if the model really learned."
    },
    {
     "q": "A smart thermostat sending readings to the cloud is an example of…",
     "o": [
      "An IoT data source",
      "A neural network",
      "A label",
      "A test set"
     ],
     "a": 0,
     "why": "IoT = internet-connected devices that produce data."
    }
   ],
   "teach": "Walk through how you would prepare your own trading journal so a model could learn from it.",
   "lessons": [
    {
     "id": "3-1",
     "t": "What data is: structured vs. unstructured, features and labels",
     "skill": "Data",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 35,
     "links": [
      {
       "c": "cgs1540c",
       "u": "basics",
       "code": "CGS 1540C",
       "t": "Database fundamentals (this semester)"
      },
      {
       "h": "python-output.html#level-26",
       "code": "COP 1047C",
       "t": "Python dictionaries (your Python trainer)"
      }
     ],
     "why": "Before any model, there's a data conversation: \"What do you have, and what shape is it in?\" Knowing the kinds of data on sight tells you in minutes whether a client's idea is a quick build or a six-month cleanup, and that changes your price and your timeline.",
     "learn": [
      {
       "h": "Structured vs. unstructured",
       "list": [
        "<b>Structured data</b> lives in rows and columns with a fixed meaning: a spreadsheet of listings, a CRM table of leads, your trade log. Easy for models to use.",
        "<b>Unstructured data</b> has no table shape: photos, emails, voice notes, PDFs, chat messages. It's most of the world's data, and it needs extra steps (or deep learning) before a model can use it.",
        "<b>Semi-structured</b> data sits in between: JSON from an API has labels but not a strict table."
       ]
      },
      {
       "h": "Kinds of columns",
       "list": [
        "<b>Numerical</b>: numbers you can do math on (price, square feet, days on market).",
        "<b>Categorical</b>: a fixed set of options (zip code, property type, \"cash\" or \"loan\"). A zip code is a number on paper, but it's categorical: adding two zip codes means nothing.",
        "<b>Text, dates, images</b>: each needs its own handling."
       ]
      },
      {
       "h": "Rows, features, labels",
       "p": [
        "Each <b>row</b> is one example. Each <b>feature</b> is an input column. The <b>label</b> is the answer column you want to predict (from Unit 2). In Python, the standard tool for tables is <b>pandas</b>, a library that holds data in a table called a <b>DataFrame</b>."
       ]
      }
     ],
     "analogy": "Your kitchen. Structured data is the spice rack: every jar labeled, every spot fixed, grab what you need. Unstructured data is the grocery bags on the counter after a big shop: everything you need is in there, but you have to unpack and sort it before you can cook.",
     "worked": {
      "setup": "A brokerage says \"we have tons of data.\" You sort what they have.",
      "steps": [
       {
        "do": "CRM export of 12,000 leads with name, phone, source, budget, status → <b>structured</b>.",
        "why": "Rows and columns with fixed meanings. Ready for modeling after cleanup."
       },
       {
        "do": "40,000 listing photos → <b>unstructured</b>.",
        "why": "Pixels, no columns. You'd need a vision model to turn them into features like \"has pool.\""
       },
       {
        "do": "Agents' email threads with buyers → <b>unstructured</b> text.",
        "why": "Valuable, but needs language AI to pull out anything useful, plus privacy care."
       },
       {
        "do": "MLS feed from an API → <b>semi-structured</b> JSON.",
        "why": "Labeled fields, easy to flatten into a table with code."
       },
       {
        "do": "Inside the CRM: budget is <b>numerical</b>; source (\"Zillow,\" \"referral\") is <b>categorical</b>; status (\"closed,\" \"lost\") could be the <b>label</b>.",
        "why": "Knowing column types tells you how each one must be prepared."
       }
      ],
      "result": "In 10 minutes you know the fastest win is the CRM table, and the photos and emails are phase two."
     },
     "lab": {
      "tool": "Google Colab (free Python notebook in your browser)",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Open Google Colab, sign in with Google, and click <b>New notebook</b>.",
       "In the first cell type <code>import pandas as pd</code> and press Shift+Enter to run it.",
       "Make a small table: <code>df = pd.DataFrame({\"zip\": [\"33131\", \"33134\", \"33131\"], \"beds\": [2, 3, 1], \"price\": [650000, 820000, 480000], \"sold\": [\"yes\", \"no\", \"yes\"]})</code>",
       "Run <code>df</code>, then <code>df.shape</code> (rows, columns) and <code>df.dtypes</code> (the type of each column).",
       "Write a comment in a new cell: which columns are numerical, which are categorical, and which one is the label?"
      ],
      "check": "Your table shows 3 rows and 4 columns, and you called <code>zip</code> categorical even though it looks like a number, and <code>sold</code> the label."
     },
     "best": {
      "t": "Machine Learning Crash Course · Working with numerical and categorical data",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 40,
      "tag": "Free",
      "s": "Google's modules on how different kinds of data must be prepared for a model."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner says: \"We have years of data. Can you just plug AI into it?\"",
      "you": [
       "Ask for a list of every data source, not access to everything at once.",
       "Sort each source: structured, semi-structured or unstructured.",
       "Start the first project on the cleanest structured source.",
       "Put unstructured sources (photos, emails) on a phase-two list."
      ],
      "say": "Let's start with your CRM, since it's already in rows and columns. The photos and emails are valuable too, but they need more prep, so they're phase two."
     },
     "explain": "Explain structured vs. unstructured data to a restaurant owner using things their restaurant already has (receipts, reviews, menu photos, POS data). Then name one numerical and one categorical column from their POS.",
     "quiz": [
      {
       "q": "Which is <b>structured</b> data?",
       "o": [
        "A spreadsheet of listings with price, beds and zip code",
        "A folder of listing photos",
        "Voice memos from agents",
        "A stack of scanned contracts"
       ],
       "a": 0,
       "why": "Rows and columns with fixed meanings = structured."
      },
      {
       "q": "A zip code like 33131 is best treated as…",
       "o": [
        "Categorical",
        "Numerical",
        "A label every time",
        "Unstructured"
       ],
       "a": 0,
       "why": "It names a place. Doing math on zip codes means nothing."
      },
      {
       "q": "Email threads between agents and buyers are…",
       "o": [
        "Unstructured text",
        "Structured",
        "Numerical",
        "A label"
       ],
       "a": 0,
       "why": "Free text with no table shape."
      },
      {
       "q": "JSON from an API is usually called…",
       "o": [
        "Semi-structured",
        "Unstructured",
        "Fully structured",
        "Image data"
       ],
       "a": 0,
       "why": "It has labeled fields but not a strict table."
      },
      {
       "q": "In pandas, a table of data is called a…",
       "o": [
        "DataFrame",
        "Dictionary",
        "Spreadsheet file",
        "Feature"
       ],
       "a": 0,
       "why": "pandas holds tables as DataFrames."
      },
      {
       "q": "<code>df.shape</code> returns (1200, 8). That means…",
       "o": [
        "1,200 rows and 8 columns",
        "8 rows and 1,200 columns",
        "1,200 missing values",
        "8 labels"
       ],
       "a": 0,
       "why": "shape is (rows, columns)."
      },
      {
       "q": "A client has 12,000 CRM rows and 40,000 photos. The fastest first win usually comes from…",
       "o": [
        "The structured CRM table",
        "The photos",
        "Both at once",
        "Neither"
       ],
       "a": 0,
       "why": "Structured data is quickest to model. Photos need more prep."
      },
      {
       "q": "Which column is <b>numerical</b>?",
       "o": [
        "Days on market",
        "Property type",
        "Lead source",
        "Agent name"
       ],
       "a": 0,
       "why": "You can average days on market. The others are categories or names."
      },
      {
       "q": "Most of the world's data is…",
       "o": [
        "Unstructured (photos, text, audio, video)",
        "Clean spreadsheets",
        "Already labeled",
        "Stored in JSON"
       ],
       "a": 0,
       "why": "Messy, unstructured data far outweighs neat tables."
      }
     ],
     "cards": [
      [
       "Structured data",
       "Rows and columns with fixed meanings."
      ],
      [
       "Unstructured data",
       "Photos, text, audio, video: no table shape."
      ],
      [
       "Semi-structured",
       "Labeled but flexible, like JSON."
      ],
      [
       "Numerical feature",
       "A number you can do math on."
      ],
      [
       "Categorical feature",
       "A fixed set of options, like zip code or property type."
      ],
      [
       "DataFrame",
       "pandas' name for a table."
      ]
     ],
     "exam": {
      "comp": "Competency 3: identify and describe data sets and data types used in AI",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): data types (structured, unstructured, labeled, unlabeled, time series, text, image)",
      "tip": "Watch for numbers that are really categories, like zip codes and phone numbers."
     },
     "teacher": {
      "notes": [
       "Dump a pile of \"client data\" (printouts, photos, a CSV) and have groups sort it.",
       "Live-code the DataFrame in Colab on the projector.",
       "Quiz: \"number or category?\" for zip, age, rating, price."
      ]
     }
    },
    {
     "id": "3-2",
     "t": "Data sources, how data gets produced, and bias at collection",
     "skill": "Data, ethics",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 35,
     "links": [
      {
       "u": "ethics",
       "t": "Unit 8: AI ethics & law"
      },
      {
       "c": "pos2041",
       "u": "rights",
       "code": "POS 2041",
       "t": "Civil liberties & civil rights (this semester)"
      }
     ],
     "why": "Most AI bias isn't in the math. It's baked in when the data is collected. An FDE who asks \"how was this data produced, and who's missing from it?\" catches problems before they turn into lawsuits, especially in housing, lending and hiring.",
     "learn": [
      {
       "h": "Every dataset has a story",
       "p": [
        "Data is produced by people, processes and machines, and each one leaves fingerprints. Ask three questions about any dataset: <b>Who</b> or what created it? <b>Why</b> was it collected? <b>Who is missing</b>?"
       ]
      },
      {
       "h": "How bias gets in at collection",
       "list": [
        "<b>Sampling bias</b>: the data doesn't represent everyone the model will serve. Leads only from English-language ads miss Spanish-speaking buyers.",
        "<b>Historical bias</b>: the data faithfully records an unfair past. Ten years of \"who got approved\" repeats old discrimination.",
        "<b>Measurement bias</b>: the thing you record is a poor stand-in for what you care about. \"Clicked an ad\" is not the same as \"ready to buy.\"",
        "<b>Label bias</b>: the people labeling bring their own judgment, like agents marking leads \"low quality\" based on a gut feeling."
       ]
      },
      {
       "h": "Proxies: the sneaky one",
       "p": [
        "Even if you remove a protected trait (like race), other columns can stand in for it. That's called a <b>proxy</b>. In the U.S., zip code can act as a proxy for race because of segregation history. The federal Fair Housing Act bans housing discrimination based on race, color, national origin, religion, sex, familial status and disability, so a lead model that leans on zip code can create real legal risk."
       ]
      }
     ],
     "analogy": "A trading backtest built only on bull-market years. The data is real, but it's not the whole story, so the strategy looks great until the market turns. Data collected from only part of your customers does the same thing: real numbers, wrong picture.",
     "worked": {
      "setup": "A brokerage wants a model to score leads. Their past data: leads from the last 3 years, labeled \"good\" or \"bad\" by agents.",
      "steps": [
       {
        "do": "<b>Who created it?</b> Agents typed the labels.",
        "why": "Human labels can carry each agent's gut bias (label bias)."
       },
       {
        "do": "<b>Where did leads come from?</b> 90% from English-only Facebook ads.",
        "why": "Spanish- and Portuguese-speaking buyers are underrepresented (sampling bias)."
       },
       {
        "do": "<b>What's being measured?</b> \"Good\" = closed within 60 days.",
        "why": "Slow but serious buyers get marked \"bad\" (measurement bias)."
       },
       {
        "do": "<b>Proxies?</b> Zip code and language preference are columns.",
        "why": "They could stand in for protected traits. Flag them for a fair housing review."
       },
       {
        "do": "Write a one-page <b>datasheet</b>: source, dates, who's missing, known risks.",
        "why": "Anyone who uses the model later knows its limits."
       }
      ],
      "result": "You found four risks before training anything. The client now trusts you more, not less."
     },
     "lab": {
      "tool": "Google Colab",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "In a new Colab notebook, run <code>import pandas as pd</code>.",
       "Build a practice lead table: <code>leads = pd.DataFrame({\"lang\": [\"en\"]*45 + [\"es\"]*4 + [\"pt\"]*1, \"label\": [\"good\"]*20 + [\"bad\"]*25 + [\"bad\"]*4 + [\"good\"]*1})</code>",
       "Count who's in the data: <code>leads[\"lang\"].value_counts()</code>",
       "Check the label rate per group: <code>leads.groupby(\"lang\")[\"label\"].value_counts(normalize=True)</code>",
       "Write a comment: what would a model trained on this learn about Spanish-speaking leads, and why can't you trust it?"
      ],
      "check": "You noticed there are only 4 Spanish and 1 Portuguese leads, far too few to learn anything fair about those buyers. That's sampling bias you can see in two lines of code."
     },
     "best": {
      "t": "Machine Learning Crash Course · Fairness",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 35,
      "tag": "Free",
      "s": "Google's module on the types of bias in data and how to spot them."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "They want to \"automatically deprioritize low-quality leads.\"",
      "you": [
       "Ask how \"low quality\" was decided in the past data.",
       "Check who's missing or underrepresented (language, neighborhood).",
       "Flag zip code and language as possible proxies for a fair housing review.",
       "Recommend a human reviews any lead the model scores low."
      ],
      "say": "Before we automate this, I need to check how past leads were labeled and who's underrepresented. In housing, a model that quietly scores people down by zip code can become a fair housing problem."
     },
     "explain": "Explain to a client how a model can be biased even if nobody meant it to be. Use the words sampling bias and proxy, and give a real-estate example.",
     "quiz": [
      {
       "q": "Leads collected only from English-language ads miss Spanish-speaking buyers. This is…",
       "o": [
        "Sampling bias",
        "Overfitting",
        "A hallucination",
        "Regression"
       ],
       "a": 0,
       "why": "The sample doesn't represent everyone the model will serve."
      },
      {
       "q": "A model trained on ten years of past approvals repeats old discrimination. This is…",
       "o": [
        "Historical bias",
        "Sampling bias only",
        "Measurement accuracy",
        "Data cleaning"
       ],
       "a": 0,
       "why": "The data faithfully records an unfair past."
      },
      {
       "q": "A <b>proxy</b> is…",
       "o": [
        "A column that stands in for a protected trait, like zip code for race",
        "A backup server",
        "A type of chart",
        "A label typed by a human"
       ],
       "a": 0,
       "why": "Removing a trait isn't enough if another column carries it."
      },
      {
       "q": "Using \"clicked an ad\" to mean \"ready to buy\" is an example of…",
       "o": [
        "Measurement bias",
        "Clustering",
        "Grounding",
        "Inference"
       ],
       "a": 0,
       "why": "The recorded thing is a weak stand-in for what matters."
      },
      {
       "q": "Which three questions should you ask about any dataset?",
       "o": [
        "Who created it, why, and who's missing?",
        "How big, how fast, how cheap?",
        "What color, what font, what size?",
        "Which cloud, which GPU, which API?"
       ],
       "a": 0,
       "why": "Origin, purpose and gaps reveal most collection bias."
      },
      {
       "q": "Why is zip code risky in a housing lead model?",
       "o": [
        "It can act as a proxy for race, which fair housing law protects",
        "Zip codes are too long",
        "Models can't read numbers",
        "It's unstructured data"
       ],
       "a": 0,
       "why": "Proxies can create discrimination even without a race column."
      },
      {
       "q": "Agents labeled leads \"bad\" based on gut feeling. That risks…",
       "o": [
        "Label bias",
        "Underfitting",
        "A data breach",
        "Faster training"
       ],
       "a": 0,
       "why": "Human labels carry human judgment."
      },
      {
       "q": "A one-page datasheet for a dataset should include…",
       "o": [
        "Source, dates, who's missing and known risks",
        "Only the row count",
        "The model's accuracy",
        "The client's logo"
       ],
       "a": 0,
       "why": "It tells future users the data's limits."
      },
      {
       "q": "In the lab, only 4 Spanish leads appear. The right takeaway is…",
       "o": [
        "Too few examples to learn anything fair about that group",
        "Spanish speakers don't buy homes",
        "Remove the language column and you're done",
        "The model will be very accurate for them"
       ],
       "a": 0,
       "why": "Tiny groups give unreliable, unfair predictions."
      }
     ],
     "cards": [
      [
       "Sampling bias",
       "Data doesn't represent everyone the model will serve."
      ],
      [
       "Historical bias",
       "Data faithfully records an unfair past."
      ],
      [
       "Measurement bias",
       "What you record is a poor stand-in for what matters."
      ],
      [
       "Label bias",
       "Human labelers bring their own judgment."
      ],
      [
       "Proxy",
       "A column that stands in for a protected trait."
      ],
      [
       "Datasheet",
       "A one-page record of a dataset's source, gaps and risks."
      ]
     ],
     "exam": {
      "comp": "Competency 3 and 2: how data is produced, and bias in AI",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 4, Responsible AI (14%): sources of bias, dataset characteristics (diversity, balance, representativeness)",
      "tip": "\"Underrepresented group\" points to sampling bias. \"Past decisions\" points to historical bias."
     },
     "teacher": {
      "notes": [
       "Ask the class to imagine a survey only posted on one social app. Who's missing?",
       "Explain proxies with zip codes and a redlining map.",
       "Run the value_counts lab and discuss what a model would learn."
      ]
     }
    },
    {
     "id": "3-3",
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
     "best": {
      "t": "Kaggle Learn · Pandas (Creating, reading and writing)",
      "u": "https://www.kaggle.com/learn/pandas",
      "by": "Kaggle",
      "date": "checked Dec 2026",
      "mins": 30,
      "tag": "Free · certificate",
      "s": "Short hands-on lessons on loading and exploring data with pandas. Do lesson 1 now and finish the course in 3.4."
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
     }
    },
    {
     "id": "3-4",
     "t": "Cleaning and transforming data with pandas",
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 45,
     "links": [
      {
       "h": "python-output.html#level-22",
       "code": "COP 1047C",
       "t": "Processing lists (your Python trainer)"
      },
      {
       "c": "cai2100c",
       "u": "prep",
       "code": "CAI 2100C",
       "t": "Data prep & exploration (Summer)"
      }
     ],
     "why": "Data scientists often say most of a project is cleaning. Real client data has duplicates, blanks, typos and prices stored as text. If you can clean data fast and explain what you changed, you'll be useful on day one of any project.",
     "learn": [
      {
       "h": "The usual mess",
       "list": [
        "<b>Duplicates</b>: the same lead entered twice.",
        "<b>Missing values</b>: blanks, shown in pandas as <code>NaN</code> (\"not a number\").",
        "<b>Wrong types</b>: \"$450,000\" stored as text, so you can't do math on it.",
        "<b>Inconsistent labels</b>: \"Yes,\" \"yes,\" \"Y\" and \"TRUE\" all meaning the same thing.",
        "<b>Outliers</b>: a condo listed at $45 because someone forgot the zeros."
       ]
      },
      {
       "h": "The pandas moves",
       "list": [
        "<code>df.drop_duplicates()</code> removes repeated rows.",
        "<code>df.isna().sum()</code> counts blanks per column.",
        "<code>df[\"beds\"].fillna(df[\"beds\"].median())</code> fills blanks with a typical value.",
        "<code>df[\"price\"].str.replace(\"$\", \"\").str.replace(\",\", \"\").astype(int)</code> turns text money into numbers.",
        "<code>df[\"sold\"].str.lower().map({\"yes\": 1, \"y\": 1, \"no\": 0, \"n\": 0})</code> standardizes labels into 1s and 0s."
       ]
      },
      {
       "h": "Transforming for models",
       "p": [
        "Models need numbers. <b>Encoding</b> turns categories into numbers, for example one column per property type, each 0 or 1 (called <b>one-hot encoding</b>: <code>pd.get_dummies(df[\"type\"])</code>). <b>Scaling</b> puts features on similar ranges so a big number like price doesn't drown out beds.",
        "Always keep a copy of the raw data and write down every change. That's your <b>cleaning log</b>."
       ]
      }
     ],
     "analogy": "Prepping a fish. Before it's cookable you scale it, gut it, pull the bones and cut even portions. Skip a step and the dish is ruined no matter how good the recipe is. Data cleaning is that prep, and the model is the cooking.",
     "worked": {
      "setup": "A client's lead export has 5 rows: two copies of the same lead, a blank budget, budgets written as \"$450,000,\" and \"Yes\"/\"y\"/\"NO\" in the bought column.",
      "steps": [
       {
        "do": "<code>df = df.drop_duplicates()</code> → 4 rows.",
        "why": "Duplicates would make the model count one lead twice."
       },
       {
        "do": "<code>df[\"budget\"] = df[\"budget\"].str.replace(\"$\",\"\").str.replace(\",\",\"\")</code>, then <code>.astype(float)</code>.",
        "why": "Now budget is a number you can average and compare."
       },
       {
        "do": "<code>df[\"budget\"] = df[\"budget\"].fillna(df[\"budget\"].median())</code>",
        "why": "The median (middle value) isn't thrown off by one huge budget the way an average is."
       },
       {
        "do": "<code>df[\"bought\"] = df[\"bought\"].str.lower().map({\"yes\":1,\"y\":1,\"no\":0})</code>",
        "why": "One consistent label the model can learn from."
       },
       {
        "do": "Log it: \"Removed 1 duplicate; filled 1 missing budget with median; standardized bought labels.\"",
        "why": "The client can see and trust every change."
       }
      ],
      "result": "A clean 4-row table ready for modeling, plus a log anyone can audit."
     },
     "lab": {
      "tool": "Google Colab",
      "u": "https://colab.research.google.com/",
      "mins": 25,
      "steps": [
       "Make a messy table: <code>df = pd.DataFrame({\"lead\": [\"Ana\",\"Ana\",\"Luis\",\"Mia\",\"Jo\"], \"budget\": [\"$450,000\",\"$450,000\",None,\"$1,200,000\",\"$380,000\"], \"bought\": [\"Yes\",\"Yes\",\"y\",\"NO\",\"no\"]})</code>",
       "Count problems: <code>df.duplicated().sum()</code> and <code>df.isna().sum()</code>",
       "Fix duplicates and money: <code>df = df.drop_duplicates()</code> then <code>df[\"budget\"] = df[\"budget\"].str.replace(\"$\",\"\").str.replace(\",\",\"\").astype(float)</code>",
       "Fill the blank: <code>df[\"budget\"] = df[\"budget\"].fillna(df[\"budget\"].median())</code>",
       "Fix labels: <code>df[\"bought\"] = df[\"bought\"].str.lower().map({\"yes\":1,\"y\":1,\"no\":0})</code> and print <code>df</code>.",
       "Write your cleaning log as a comment: every change and why."
      ],
      "check": "You end with 4 rows, budgets as numbers, no blanks, and <code>bought</code> as 1s and 0s, plus a log of what you changed."
     },
     "best": {
      "t": "Kaggle Learn · Pandas (full course)",
      "u": "https://www.kaggle.com/learn/pandas",
      "by": "Kaggle",
      "date": "checked Dec 2026",
      "mins": 240,
      "tag": "Free · certificate",
      "s": "Six short lessons from loading to cleaning to combining tables, with a free certificate for your portfolio."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "You open their CRM export: 12,000 rows, 9% duplicates, budgets as text, and \"status\" spelled 14 different ways.",
      "you": [
       "Keep the raw file untouched and work on a copy.",
       "Clean step by step, logging each change.",
       "Send the client a one-page cleaning summary with the before-and-after counts.",
       "Suggest one CRM fix (a status dropdown instead of free text) so it doesn't get messy again."
      ],
      "say": "Your CRM had about 1,100 duplicates and 14 spellings of \"status.\" I cleaned it and logged every change. If we switch status to a dropdown, it stays clean from now on."
     },
     "explain": "Explain why data cleaning matters to a client who wants to \"skip straight to the AI.\" Use the fish-prep analogy, and name three problems you'd fix.",
     "quiz": [
      {
       "q": "<code>NaN</code> in pandas means…",
       "o": [
        "A missing value",
        "A negative number",
        "A duplicate row",
        "A text column"
       ],
       "a": 0,
       "why": "\"Not a number\": the cell is blank."
      },
      {
       "q": "Why fill blanks with the <b>median</b> instead of the average?",
       "o": [
        "The median isn't pulled off by a few extreme values",
        "The median is always zero",
        "pandas can't compute averages",
        "It's faster to type"
       ],
       "a": 0,
       "why": "One $20M listing can drag the average way up. The middle value stays steady."
      },
      {
       "q": "\"$450,000\" stored as text must be…",
       "o": [
        "Stripped of $ and commas and converted to a number",
        "Deleted",
        "Left alone",
        "One-hot encoded"
       ],
       "a": 0,
       "why": "You can't do math on text."
      },
      {
       "q": "\"Yes,\" \"yes,\" \"Y\" and \"TRUE\" in one column is a problem of…",
       "o": [
        "Inconsistent labels",
        "Duplicates",
        "Overfitting",
        "Licensing"
       ],
       "a": 0,
       "why": "Standardize them into one value (like 1)."
      },
      {
       "q": "One-hot encoding turns…",
       "o": [
        "A category column into several 0/1 columns",
        "Numbers into text",
        "Rows into columns",
        "Blanks into zeros"
       ],
       "a": 0,
       "why": "Each category gets its own yes/no column so models can use it."
      },
      {
       "q": "Before cleaning, you should…",
       "o": [
        "Keep an untouched copy of the raw data",
        "Delete the raw file",
        "Train the model",
        "Email the data to everyone"
       ],
       "a": 0,
       "why": "You can always go back and check."
      },
      {
       "q": "A condo priced at $45 is most likely…",
       "o": [
        "An outlier from a typo to fix or remove",
        "A great deal",
        "A label",
        "A proxy"
       ],
       "a": 0,
       "why": "Values that make no sense are usually data-entry errors."
      },
      {
       "q": "Scaling features helps because…",
       "o": [
        "Big-number features (like price) don't drown out small ones (like beds)",
        "It removes duplicates",
        "It adds labels",
        "It encrypts data"
       ],
       "a": 0,
       "why": "Similar ranges let the model weigh features fairly."
      },
      {
       "q": "What best prevents the same mess next month?",
       "o": [
        "Fixing the source, like a dropdown instead of free text in the CRM",
        "Cleaning again every month forever",
        "Using a bigger model",
        "Ignoring the mess"
       ],
       "a": 0,
       "why": "Fix the process, not just the data."
      }
     ],
     "cards": [
      [
       "NaN",
       "pandas' marker for a missing value."
      ],
      [
       "drop_duplicates()",
       "Removes repeated rows."
      ],
      [
       "fillna()",
       "Fills blanks with a value you choose."
      ],
      [
       "Median",
       "The middle value. Not thrown off by extremes."
      ],
      [
       "One-hot encoding",
       "Turning a category into several 0/1 columns."
      ],
      [
       "Cleaning log",
       "A written record of every change you made to the data."
      ]
     ],
     "exam": {
      "comp": "Competency 3: clean, transform and prepare data sets",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): data preparation in the ML lifecycle (cleaning, feature engineering)",
      "tip": "\"Feature engineering\" means creating or transforming columns to help the model, like one-hot encoding or scaling."
     },
     "teacher": {
      "notes": [
       "Hand out a deliberately messy CSV and race to clean it.",
       "Show median vs. mean with one huge outlier.",
       "Have students swap cleaning logs and audit each other."
      ]
     }
    },
    {
     "id": "3-5",
     "t": "Visualizing data to tell the story",
     "skill": "Communication",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 35,
     "links": [
      {
       "c": "sta2023",
       "u": "desc",
       "code": "STA 2023",
       "t": "Describing data (Fall)"
      },
      {
       "c": "cgs1540c",
       "u": "bi",
       "code": "CGS 1540C",
       "t": "Business intelligence (this semester)"
      }
     ],
     "why": "Clients don't read tables. They look at charts. One good chart in a meeting can win a project, and one misleading chart can lose trust forever. Picking the right chart is part of an FDE's job, not a design extra.",
     "learn": [
      {
       "h": "Pick the chart from the question",
       "list": [
        "<b>How is one number spread out?</b> → <b>histogram</b> (bars showing how many values fall in each range).",
        "<b>How do two numbers move together?</b> → <b>scatter plot</b> (one dot per example).",
        "<b>How do groups compare?</b> → <b>bar chart</b>.",
        "<b>How does something change over time?</b> → <b>line chart</b>.",
        "Pie charts are hard to read beyond 2 or 3 slices. A bar chart usually does it better."
       ]
      },
      {
       "h": "Explore first, then explain",
       "p": [
        "<b>Exploratory charts</b> are for you: quick, messy, looking for patterns and problems (like outliers). <b>Explanatory charts</b> are for the client: one clear point, a title that states the finding (\"Leads from referrals close 3× more often\"), and nothing extra."
       ]
      },
      {
       "h": "Don't mislead",
       "list": [
        "Start bar charts at zero, or small differences look huge.",
        "Label your axes and units.",
        "Don't cherry-pick the time range that tells the story you want."
       ]
      }
     ],
     "analogy": "Your trading charts. You'd never read price action from a table of numbers: the candlestick chart shows the story at a glance. And you know how a zoomed-in chart can make a tiny move look like a crash. Data viz is the same skill: pick the view that shows the truth fast.",
     "worked": {
      "setup": "The brokerage asks: \"Which lead source should we spend more on?\" You have 2,000 leads with source and whether they closed.",
      "steps": [
       {
        "do": "Explore: a histogram of budgets.",
        "why": "You spot a few $50M \"budgets\" (typos) to clean before anything else."
       },
       {
        "do": "Compute the close rate per source.",
        "why": "The question is about comparing groups."
       },
       {
        "do": "Show it as a <b>bar chart</b>, sorted high to low, starting at zero.",
        "why": "Comparing groups = bars. Sorting makes the answer jump out."
       },
       {
        "do": "Title it with the finding: \"Referrals close at 18%, 3× the rate of paid ads.\"",
        "why": "The client gets the point without decoding the chart."
       }
      ],
      "result": "One chart, one sentence, one decision: shift budget toward referrals."
     },
     "lab": {
      "tool": "Google Colab",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Load the practice data: <code>import seaborn as sns</code> then <code>tips = sns.load_dataset(\"tips\")</code>",
       "How are bills spread out? <code>sns.histplot(tips[\"total_bill\"])</code>",
       "Do bigger bills get bigger tips? <code>sns.scatterplot(data=tips, x=\"total_bill\", y=\"tip\")</code>",
       "Which day has the biggest average bill? <code>sns.barplot(data=tips, x=\"day\", y=\"total_bill\")</code>",
       "Write one explanatory title (a full-sentence finding) for each chart in a comment."
      ],
      "check": "You made three charts that answer three different questions, and each has a title that states a finding, not just \"Total bill.\""
     },
     "best": {
      "t": "Kaggle Learn · Data Visualization",
      "u": "https://www.kaggle.com/learn/data-visualization",
      "by": "Kaggle",
      "date": "checked Dec 2026",
      "mins": 240,
      "tag": "Free · certificate",
      "s": "Hands-on seaborn lessons on choosing and building the right chart."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "You have 10 minutes with the owner to show what the data says.",
      "you": [
       "Bring 1 to 3 explanatory charts, not a dashboard of 20.",
       "Title each chart with its finding.",
       "End with the decision the chart supports."
      ],
      "say": "One chart: referrals close at three times the rate of paid ads. If we move 20% of the ad budget to a referral program, here's what that could mean."
     },
     "explain": "A client hands you a table of monthly sales by store. Explain which chart you'd use for three different questions they might ask, and why.",
     "quiz": [
      {
       "q": "To show how home prices are spread out, use a…",
       "o": [
        "Histogram",
        "Pie chart",
        "Line chart",
        "Scatter plot"
       ],
       "a": 0,
       "why": "Histograms show the spread of one number."
      },
      {
       "q": "To see if square feet and price move together, use a…",
       "o": [
        "Scatter plot",
        "Pie chart",
        "Histogram",
        "Bar chart of colors"
       ],
       "a": 0,
       "why": "Two numbers, one dot per example."
      },
      {
       "q": "To compare close rates across lead sources, use a…",
       "o": [
        "Bar chart",
        "Scatter plot",
        "Histogram",
        "Map"
       ],
       "a": 0,
       "why": "Comparing groups = bars."
      },
      {
       "q": "Monthly sales over two years is best as a…",
       "o": [
        "Line chart",
        "Pie chart",
        "Histogram",
        "Scatter plot"
       ],
       "a": 0,
       "why": "Change over time = line."
      },
      {
       "q": "A bar chart starting at 95 instead of 0 makes a 2% difference look huge. This is…",
       "o": [
        "Misleading",
        "Best practice",
        "Required by law",
        "An explanatory chart"
       ],
       "a": 0,
       "why": "Bars should start at zero."
      },
      {
       "q": "An explanatory chart's title should…",
       "o": [
        "State the finding, like \"Referrals close 3× more often\"",
        "Just name the columns",
        "Be left blank",
        "Be as long as possible"
       ],
       "a": 0,
       "why": "The client should get the point without decoding."
      },
      {
       "q": "Exploratory charts are mainly for…",
       "o": [
        "You, to find patterns and problems",
        "The final client deck",
        "Printing posters",
        "Replacing data cleaning"
       ],
       "a": 0,
       "why": "Explore first, explain later."
      },
      {
       "q": "Why avoid pie charts with many slices?",
       "o": [
        "Angles are hard to compare; bars do it better",
        "They're illegal",
        "Python can't draw them",
        "They use too much color"
       ],
       "a": 0,
       "why": "People judge lengths better than angles."
      },
      {
       "q": "For a 10-minute client meeting, the best plan is…",
       "o": [
        "1 to 3 clear charts, each with a finding and a decision",
        "A 20-chart dashboard",
        "Raw tables only",
        "No charts at all"
       ],
       "a": 0,
       "why": "Focus wins meetings."
      }
     ],
     "cards": [
      [
       "Histogram",
       "Shows how one number is spread out."
      ],
      [
       "Scatter plot",
       "Shows how two numbers move together."
      ],
      [
       "Bar chart",
       "Compares groups."
      ],
      [
       "Line chart",
       "Shows change over time."
      ],
      [
       "Exploratory chart",
       "For you: finding patterns and problems."
      ],
      [
       "Explanatory chart",
       "For the client: one point, with a title that states it."
      ]
     ],
     "exam": {
      "comp": "Competency 3: visualize data sets",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): exploratory data analysis in the ML lifecycle",
      "tip": "Match the chart to the question: spread, relationship, comparison or time."
     },
     "teacher": {
      "notes": [
       "Show the same data as a misleading chart and an honest one.",
       "Have students write explanatory titles for each other's charts.",
       "Live-build the three seaborn charts."
      ]
     }
    },
    {
     "id": "3-6",
     "t": "Getting data ready to train: train/test splits",
     "skill": "Data, building",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 35,
     "links": [
      {
       "c": "cai2100c",
       "u": "eval",
       "code": "CAI 2100C",
       "t": "Evaluation & deployment (Summer)"
      }
     ],
     "why": "The single most common way models fool people (including their builders) is being tested on data they already saw. A proper split is the honesty check behind every number you'll ever report to a client.",
     "learn": [
      {
       "h": "Why split",
       "p": [
        "You hold back part of your data that the model never sees during training. That <b>test set</b> plays the role of \"the future.\" The rest is the <b>training set</b>. A common split is 80% train, 20% test.",
        "Many projects add a third slice, the <b>validation set</b>, for tuning settings, so the test set stays untouched until the very end."
       ]
      },
      {
       "h": "Data leakage",
       "p": [
        "<b>Data leakage</b> is when information from the test set, or from the future, sneaks into training. The model looks brilliant in testing and fails in real life.",
        "Classic example: predicting whether a lead will close, with a column called \"commission paid.\" That column only exists after the deal closes, so the model is basically cheating."
       ]
      },
      {
       "h": "Split smart",
       "list": [
        "<b>Shuffle</b> randomly, unless time matters.",
        "<b>Time-based split</b>: for anything over time (prices, sales), train on the past and test on the most recent period, exactly like real life.",
        "<b>Stratify</b>: if only 10% of leads close, make sure both sets keep about 10% closers."
       ]
      }
     ],
     "analogy": "Forward-testing a strategy. You build your rules on 2023 to 2025 data, then run it on 2026 data you never peeked at. If you tuned it while looking at 2026, the test means nothing. A train/test split is the ML version of \"don't peek at the forward test.\"",
     "worked": {
      "setup": "You're building a \"will this lead close?\" model on 5,000 leads from 2024 to 2026. 12% closed.",
      "steps": [
       {
        "do": "Drop columns that only exist after the outcome: \"commission paid,\" \"closing date.\"",
        "why": "They'd leak the answer."
       },
       {
        "do": "Split by time: train on 2024 to mid-2026, test on the last 6 months.",
        "why": "Real use means predicting new leads from past patterns."
       },
       {
        "do": "Check both sets have roughly 12% closers.",
        "why": "If the test set has almost no closers, the score is meaningless."
       },
       {
        "do": "Train only on the training set. Touch the test set once, at the end.",
        "why": "Every peek at the test set makes it less honest."
       },
       {
        "do": "Report the test score to the client.",
        "why": "That's your best preview of next month."
       }
      ],
      "result": "A score you can stand behind, and a model with no hidden cheating."
     },
     "lab": {
      "tool": "Google Colab",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Load data: <code>tips = sns.load_dataset(\"tips\")</code> (after <code>import seaborn as sns</code>).",
       "Pick features and a target: <code>X = tips[[\"total_bill\", \"size\"]]</code> and <code>y = tips[\"tip\"]</code>",
       "Split: <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)</code>",
       "Check sizes: <code>len(X_train), len(X_test)</code>",
       "Leakage hunt: in a comment, name a column you would <b>never</b> use to predict the tip if it existed (hint: something only known after the tip is left)."
      ],
      "check": "You get about 195 training rows and 49 test rows, and you named a leaky column, like \"tip percentage\" or \"server's nightly tip total.\""
     },
     "best": {
      "t": "Kaggle Learn · Intro to Machine Learning (Model validation)",
      "u": "https://www.kaggle.com/learn/intro-to-machine-learning",
      "by": "Kaggle",
      "date": "checked Dec 2026",
      "mins": 45,
      "tag": "Free · certificate",
      "s": "Your first real model in Python, with the train/validation split done properly. A bridge straight into Unit 4."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "A vendor's lead model scored 97% in their demo. You notice \"days until closing\" is one of its features.",
      "you": [
       "Point out that \"days until closing\" only exists after a lead closes: that's leakage.",
       "Ask the vendor to retrain without it and test on recent leads.",
       "Expect the real score to drop, and use that number for the decision."
      ],
      "say": "That 97% is using information you won't have when a new lead comes in. Let's see the score without it. That's the number that will match real life."
     },
     "explain": "Explain data leakage to a trader using a backtest example, then explain why you'd split house-price data by time instead of randomly.",
     "quiz": [
      {
       "q": "The <b>test set</b> is…",
       "o": [
        "Data held back that the model never sees during training",
        "The biggest part of the data",
        "Data used to tune every setting",
        "Data you delete"
       ],
       "a": 0,
       "why": "It stands in for the future."
      },
      {
       "q": "A common train/test split is…",
       "o": [
        "80% train, 20% test",
        "10% train, 90% test",
        "50% train, 0% test",
        "100% train"
       ],
       "a": 0,
       "why": "Enough to learn, enough to test."
      },
      {
       "q": "Using \"commission paid\" to predict whether a lead closes is…",
       "o": [
        "Data leakage",
        "Feature scaling",
        "Clustering",
        "Good practice"
       ],
       "a": 0,
       "why": "That column only exists after the outcome."
      },
      {
       "q": "For predicting next month's prices, you should split…",
       "o": [
        "By time: train on the past, test on the most recent period",
        "Completely at random",
        "By alphabetical order",
        "Not at all"
       ],
       "a": 0,
       "why": "Real use is predicting the future from the past."
      },
      {
       "q": "Only 10% of leads close. \"Stratifying\" the split means…",
       "o": [
        "Both sets keep about 10% closers",
        "Removing all closers",
        "Doubling the data",
        "Using only closers"
       ],
       "a": 0,
       "why": "Balanced sets give a meaningful score."
      },
      {
       "q": "A validation set is used to…",
       "o": [
        "Tune settings, so the test set stays untouched until the end",
        "Replace the training set",
        "Store backups",
        "Draw charts"
       ],
       "a": 0,
       "why": "It protects the test set's honesty."
      },
      {
       "q": "A model scores 97% in testing but fails in real life. A likely cause is…",
       "o": [
        "Data leakage",
        "Too few charts",
        "A correct split",
        "Using pandas"
       ],
       "a": 0,
       "why": "Leaked info makes test scores look too good."
      },
      {
       "q": "In <code>train_test_split(X, y, test_size=0.2)</code>, test_size=0.2 means…",
       "o": [
        "20% of rows go to the test set",
        "0.2 rows are tested",
        "20 columns are used",
        "Training stops at 20%"
       ],
       "a": 0,
       "why": "0.2 = 20%."
      },
      {
       "q": "Tuning your trading rules while looking at the forward-test data is like…",
       "o": [
        "Peeking at the test set: the result means nothing",
        "Good validation",
        "Stratifying",
        "Scaling features"
       ],
       "a": 0,
       "why": "Any peek makes the test dishonest."
      }
     ],
     "cards": [
      [
       "Training set",
       "The data the model learns from."
      ],
      [
       "Test set",
       "Held-back data that plays \"the future.\""
      ],
      [
       "Validation set",
       "A slice for tuning settings, protecting the test set."
      ],
      [
       "Data leakage",
       "Answer or future info sneaking into training."
      ],
      [
       "Time-based split",
       "Train on the past, test on the most recent period."
      ],
      [
       "Stratify",
       "Keep the same mix of outcomes in each split."
      ]
     ],
     "exam": {
      "comp": "Competency 3: prepare data sets for training and testing",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): training, validation and test sets; evaluating models",
      "tip": "If a model is \"too good to be true\" in testing, suspect leakage."
     },
     "teacher": {
      "notes": [
       "Tell the forward-testing story, then reveal a leaky column in a fake dataset.",
       "Run train_test_split live.",
       "Debate: random split or time split for five different business problems."
      ]
     }
    }
   ]
  },
  {
   "id": "classify",
   "title": "Classification in Python",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Supervised vs. unsupervised learning and the classic classifiers in Python.",
   "learn": [
    {
     "h": "Supervised vs. unsupervised",
     "list": [
      "<b>Supervised</b>: you give labeled examples (\"this is spam\") and the model learns to predict the label.",
      "<b>Unsupervised</b>: no labels. The model finds groups on its own, like customer types."
     ]
    },
    {
     "h": "The classifier lineup",
     "list": [
      "<b>k-nearest neighbor (k-NN)</b>: label a new point like its closest neighbors.",
      "<b>Decision tree</b>: a flowchart of yes/no questions.",
      "<b>Support vector machine (SVM)</b>: draws the widest possible line between classes.",
      "<b>Linear classifier</b>: a weighted sum of features, then a cutoff.",
      "<b>Neural network</b>: layers of weighted sums that can learn very curvy boundaries."
     ],
     "ex": "Decision tree for a trade: Is volume above average? → Is price above VWAP? → Take it / skip it."
    }
   ],
   "terms": [
    [
     "Classification",
     "Predicting a category, like yes/no or cat/dog."
    ],
    [
     "Supervised learning",
     "Learning from labeled examples."
    ],
    [
     "Unsupervised learning",
     "Finding patterns with no labels."
    ],
    [
     "k-NN",
     "Classify by the closest known examples."
    ],
    [
     "Decision tree",
     "A model that asks a chain of yes/no questions."
    ]
   ],
   "fde": "Clients rarely need the fanciest model. A decision tree they can read often beats a black box they won't trust. Pick the simplest model that works.",
   "res": [
    {
     "t": "Kaggle · Intro to Machine Learning",
     "u": "https://www.kaggle.com/learn/intro-to-machine-learning",
     "s": "Build a decision tree in Python, step by step.",
     "tag": "Free"
    },
    {
     "t": "Google ML Crash Course · Classification",
     "u": "https://developers.google.com/machine-learning/crash-course",
     "s": "Thresholds, accuracy, and why accuracy can lie.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Grouping customers into types with <b>no labels</b> is…",
     "o": [
      "Unsupervised learning",
      "Supervised learning",
      "A decision tree",
      "Data cleaning"
     ],
     "a": 0,
     "why": "No labels = unsupervised."
    },
    {
     "q": "Which classifier works like a flowchart of yes/no questions?",
     "o": [
      "Decision tree",
      "k-NN",
      "SVM",
      "Linear regression"
     ],
     "a": 0,
     "why": "Decision trees split data with yes/no questions."
    },
    {
     "q": "k-NN labels a new example by…",
     "o": [
      "Looking at its closest known examples",
      "Drawing a random line",
      "Asking a human every time",
      "Counting the columns"
     ],
     "a": 0,
     "why": "k-nearest neighbor copies its neighbors' label."
    }
   ],
   "teach": "Explain supervised vs. unsupervised learning using an example from your AI services clients.",
   "lessons": [
    {
     "id": "4-1",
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
     "best": {
      "t": "Machine Learning Crash Course · Classification: accuracy, precision, recall",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 45,
      "tag": "Free",
      "s": "Interactive exercises on the confusion matrix and the precision-recall tradeoff."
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
     }
    },
    {
     "id": "4-2",
     "t": "Linear classifiers: the perceptron and logistic regression, in Python",
     "skill": "Building",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 40,
     "links": [
      {
       "c": "mac1105",
       "u": "functions",
       "code": "MAC 1105",
       "t": "Slope and lines (Summer)"
      },
      {
       "l": "2-5",
       "t": "Lesson 2.5: neurons and weights"
      }
     ],
     "why": "Logistic regression is the workhorse of business classification: lead scoring, churn, fraud flags. It's fast, cheap and <b>explainable</b>, so when a client asks \"why did it score this lead low?\" you can actually answer. Many real projects ship it and never need anything fancier.",
     "learn": [
      {
       "h": "A line that splits two groups",
       "p": [
        "A <b>linear classifier</b> draws a straight line (or a flat surface, with more features) that separates two classes. Points on one side get one label; points on the other side get the other. The line is called the <b>decision boundary</b>."
       ]
      },
      {
       "h": "The perceptron",
       "p": [
        "The <b>perceptron</b> (from Unit 1's history lesson) is the simplest linear classifier: weigh the features, add them up, and say yes if the total is above zero. It nudges its weights every time it gets an example wrong."
       ]
      },
      {
       "h": "Logistic regression",
       "p": [
        "<b>Logistic regression</b> works the same way but squeezes the total through an S-shaped curve (the <b>sigmoid</b>) to give a <b>probability</b> between 0 and 1: \"72% likely to buy.\" You pick a <b>threshold</b> (often 0.5) to turn that into yes or no.",
        "Despite the name, it's a classifier. Each feature gets a <b>coefficient</b> (a weight) you can read: positive pushes toward yes, negative pushes toward no."
       ]
      }
     ],
     "analogy": "A trading checklist with points: +2 if above the 200-day average, +1 if volume is up, −2 if earnings are tomorrow. Add it up; above a cutoff, you take the trade. That's a linear classifier. Logistic regression just turns your score into a probability: \"this setup wins 68% of the time.\"",
     "worked": {
      "setup": "Logistic regression on leads gives these coefficients: site visits +0.8, opened emails +0.5, days since contact −0.3.",
      "steps": [
       {
        "do": "Read the signs: visits and emails push toward \"buys\"; long silence pushes away.",
        "why": "Coefficients are the explanation clients ask for."
       },
       {
        "do": "A lead scores 0.81 probability. Threshold 0.5 → <b>hot</b>.",
        "why": "The threshold turns a probability into a decision."
       },
       {
        "do": "The brokerage wants fewer misses, so lower the threshold to 0.3.",
        "why": "A lower threshold means more yeses: higher recall, lower precision (Lesson 4.1)."
       },
       {
        "do": "Check the new confusion matrix on the test set.",
        "why": "Every threshold change is a business tradeoff you can measure."
       }
      ],
      "result": "A model you can explain in one sentence, with a dial (the threshold) the client controls."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 25,
      "steps": [
       "Setup cell (run first): <code>import seaborn as sns, pandas as pd</code> then <code>df = sns.load_dataset(\"penguins\").dropna()</code>, <code>X = df[[\"bill_length_mm\",\"flipper_length_mm\"]]</code>, <code>y = df[\"species\"]</code>, and <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)</code>",
       "Keep two species for a yes/no problem: <code>m = y_train != \"Gentoo\"</code> and <code>m2 = y_test != \"Gentoo\"</code>",
       "<code>from sklearn.linear_model import LogisticRegression</code> then <code>clf = LogisticRegression().fit(X_train[m], y_train[m])</code>",
       "Score it: <code>clf.score(X_test[m2], y_test[m2])</code> and look at the probabilities: <code>clf.predict_proba(X_test[m2])[:5]</code>",
       "Read the weights: <code>clf.coef_</code>. Which feature matters more for telling Adelie from Chinstrap?"
      ],
      "check": "You get high accuracy (around 0.9 or better) and can say which coefficient is bigger, meaning that measurement does more of the separating."
     },
     "best": {
      "t": "CS50's Introduction to AI with Python · Lecture 4: Learning",
      "u": "https://cs50.harvard.edu/ai/",
      "by": "Brian Yu, Harvard University",
      "date": "checked Dec 2026",
      "mins": 100,
      "tag": "Free"
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "Agents don't trust \"black box\" scores. They want to know why a lead is hot.",
      "you": [
       "Start with logistic regression, not a complex model.",
       "Show the top 3 coefficients in plain English next to each score.",
       "Give the sales manager the threshold dial and show what moving it does."
      ],
      "say": "Every score comes with its reasons: \"hot because they viewed 6 listings and opened every email.\" And you control how strict the cutoff is."
     },
     "explain": "Explain logistic regression to an agent using a points checklist, and explain what moving the threshold up or down does.",
     "quiz": [
      {
       "q": "A linear classifier separates classes with…",
       "o": [
        "A straight line or flat surface",
        "A random guess",
        "A tree of questions",
        "A cluster center"
       ],
       "a": 0,
       "why": "The decision boundary is linear."
      },
      {
       "q": "Logistic regression outputs…",
       "o": [
        "A probability between 0 and 1",
        "A price in dollars",
        "A cluster number",
        "An image"
       ],
       "a": 0,
       "why": "The sigmoid squeezes the score into a probability."
      },
      {
       "q": "Despite its name, logistic regression is used for…",
       "o": [
        "Classification",
        "Predicting exact prices",
        "Clustering",
        "Generating text"
       ],
       "a": 0,
       "why": "It predicts which class, via a probability."
      },
      {
       "q": "Lowering the threshold from 0.5 to 0.3 usually…",
       "o": [
        "Raises recall and lowers precision",
        "Raises precision and lowers recall",
        "Changes nothing",
        "Deletes data"
       ],
       "a": 0,
       "why": "More yeses: catch more, but more false alarms."
      },
      {
       "q": "A negative coefficient on \"days since contact\" means…",
       "o": [
        "More days of silence push the prediction toward \"won't buy\"",
        "More days push toward \"will buy\"",
        "The feature is broken",
        "The model is overfitting"
       ],
       "a": 0,
       "why": "Negative weights pull toward the \"no\" side."
      },
      {
       "q": "Why do clients like logistic regression?",
       "o": [
        "It's fast and explainable: you can read its weights",
        "It's always the most accurate",
        "It needs no data",
        "It generates images"
       ],
       "a": 0,
       "why": "Explainability builds trust."
      },
      {
       "q": "The perceptron updates its weights…",
       "o": [
        "Every time it gets an example wrong",
        "Never",
        "Only on correct answers",
        "Randomly every hour"
       ],
       "a": 0,
       "why": "Mistakes drive its learning."
      },
      {
       "q": "The line where the classifier switches from one label to the other is the…",
       "o": [
        "Decision boundary",
        "Loss function",
        "Learning rate",
        "Test set"
       ],
       "a": 0,
       "why": "One side yes, the other side no."
      },
      {
       "q": "In scikit-learn, <code>clf.predict_proba(X)</code> returns…",
       "o": [
        "The probability of each class for each row",
        "The accuracy",
        "The training data",
        "The coefficients"
       ],
       "a": 0,
       "why": "Probabilities per class."
      }
     ],
     "cards": [
      [
       "Linear classifier",
       "Splits classes with a straight line or flat surface."
      ],
      [
       "Decision boundary",
       "Where predictions switch from one class to the other."
      ],
      [
       "Perceptron",
       "The simplest linear classifier; learns from mistakes."
      ],
      [
       "Logistic regression",
       "A linear classifier that outputs a probability."
      ],
      [
       "Sigmoid",
       "The S-curve that turns any score into 0 to 1."
      ],
      [
       "Threshold",
       "The probability cutoff for saying yes."
      ],
      [
       "Coefficient",
       "A feature's learned weight; its sign shows direction."
      ]
     ],
     "exam": {
      "comp": "Competency 4: linear and logistic classifiers, implemented in Python",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): selecting algorithms; explainability",
      "tip": "\"Needs to be explainable\" in a question often points to a simple linear model."
     },
     "teacher": {
      "notes": [
       "Draw two colors of dots and have students place a ruler as the boundary.",
       "Show the sigmoid curve and move the threshold live.",
       "Run the penguin lab and read the coefficients together."
      ]
     }
    },
    {
     "id": "4-3",
     "t": "k-Nearest Neighbors, built in Python",
     "skill": "Building",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 35,
     "links": [
      {
       "c": "mac1105",
       "u": "geo",
       "code": "MAC 1105",
       "t": "The distance formula (Summer)"
      }
     ],
     "why": "<b>k-Nearest Neighbors (k-NN)</b> is how \"comps\" work, and it's the idea behind modern recommendation and search systems that find \"items like this one.\" It's the easiest model to explain to a client, because it's literally \"we looked at the most similar past cases.\"",
     "learn": [
      {
       "h": "Ask the neighbors",
       "p": [
        "To classify a new point, k-NN finds the <b>k</b> closest points in the training data and takes a vote. If k = 5 and 4 of the 5 nearest leads bought, it predicts \"buys.\"",
        "There's no real training step: the model just stores the examples. The work happens when you predict."
       ]
      },
      {
       "h": "Distance and scaling",
       "p": [
        "\"Closest\" is measured with <b>distance</b>, usually the straight-line (Euclidean) distance you'll meet in College Algebra.",
        "Because it's all about distance, <b>scaling</b> is critical: if price is in the hundreds of thousands and bedrooms is 1 to 5, price swamps everything. Scale features first (Lesson 3.4)."
       ]
      },
      {
       "h": "Choosing k",
       "list": [
        "Small k (like 1): follows every quirk, so it overfits.",
        "Large k: smooths too much, so it underfits.",
        "Try several and pick the best on validation data. Odd k avoids tie votes."
       ]
      }
     ],
     "analogy": "Real estate comps. To price a condo, an agent finds the 5 most similar recent sales nearby and looks at what they sold for. That's k-NN with k = 5. Pick weird comps (wrong neighborhood) and the estimate is off, just like bad features or no scaling.",
     "worked": {
      "setup": "A new lead: 4 site visits, $600K budget. Its 5 nearest past leads (after scaling) were: bought, bought, didn't, bought, bought.",
      "steps": [
       {
        "do": "Scale visits and budget so both count fairly.",
        "why": "Without it, budget dollars would decide \"nearest\" alone."
       },
       {
        "do": "Find the 5 nearest neighbors by distance.",
        "why": "k = 5 is a common starting point."
       },
       {
        "do": "Vote: 4 bought, 1 didn't → predict <b>buys</b> (80% of neighbors).",
        "why": "The share of votes works like a confidence score."
       },
       {
        "do": "Explain it: \"Leads most like this one bought 4 out of 5 times.\"",
        "why": "That sentence is the whole model, and clients get it instantly."
       }
      ],
      "result": "A prediction plus a built-in explanation: here are the similar past cases."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Setup cell (run first): <code>import seaborn as sns, pandas as pd</code> then <code>df = sns.load_dataset(\"penguins\").dropna()</code>, <code>X = df[[\"bill_length_mm\",\"flipper_length_mm\"]]</code>, <code>y = df[\"species\"]</code>, and <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)</code>",
       "<code>from sklearn.neighbors import KNeighborsClassifier</code>",
       "Try k = 1, 5 and 25: <code>for k in [1,5,25]: print(k, KNeighborsClassifier(n_neighbors=k).fit(X_train, y_train).score(X_test, y_test))</code>",
       "Add scaling: <code>from sklearn.preprocessing import StandardScaler</code> and <code>from sklearn.pipeline import make_pipeline</code>, then repeat with <code>make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))</code>",
       "Write which k worked best and whether scaling helped."
      ],
      "check": "You compared three values of k and saw scaling change the score. You can say why k = 1 is risky."
     },
     "best": {
      "t": "CS50's Introduction to AI with Python · Lecture 4: Learning",
      "u": "https://cs50.harvard.edu/ai/",
      "by": "Brian Yu, Harvard University",
      "date": "checked Dec 2026",
      "mins": 100,
      "tag": "Free"
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "Agents want a \"price this listing\" helper they'll actually trust.",
      "you": [
       "Build k-NN on recent nearby sales: it mirrors how agents already pull comps.",
       "Show the 5 comps it used, not just the number.",
       "Let agents remove a bad comp and re-run."
      ],
      "say": "It works exactly like your comps: the five most similar recent sales, shown right there. If one doesn't fit, toss it out."
     },
     "explain": "Explain k-NN to an agent using comps, and explain why you have to scale features first.",
     "quiz": [
      {
       "q": "k-NN classifies a new point by…",
       "o": [
        "A vote among the k closest training points",
        "Drawing a straight line",
        "Asking a chain of yes/no questions",
        "Generating new data"
       ],
       "a": 0,
       "why": "Nearest neighbors vote."
      },
      {
       "q": "Why scale features before k-NN?",
       "o": [
        "Big-number features would dominate the distance",
        "It makes the code shorter",
        "k-NN needs text data",
        "It removes labels"
       ],
       "a": 0,
       "why": "Distance treats all units the same unless you scale."
      },
      {
       "q": "k = 1 tends to…",
       "o": [
        "Overfit, following every quirk",
        "Underfit",
        "Always be best",
        "Ignore the data"
       ],
       "a": 0,
       "why": "One neighbor is very sensitive to noise."
      },
      {
       "q": "A very large k tends to…",
       "o": [
        "Underfit by smoothing too much",
        "Overfit",
        "Crash",
        "Need no data"
       ],
       "a": 0,
       "why": "Too many voters wash out real patterns."
      },
      {
       "q": "Why use an odd k for a two-class problem?",
       "o": [
        "To avoid tie votes",
        "It's faster",
        "Even numbers are illegal",
        "It adds features"
       ],
       "a": 0,
       "why": "5 voters can't split 50/50."
      },
      {
       "q": "Real estate comps are closest to which model?",
       "o": [
        "k-Nearest Neighbors",
        "Logistic regression",
        "Clustering with no labels",
        "Reinforcement learning"
       ],
       "a": 0,
       "why": "Find similar past cases and use their outcomes."
      },
      {
       "q": "k-NN's \"training\" step is mostly…",
       "o": [
        "Storing the examples",
        "Adjusting millions of weights",
        "Drawing a boundary line",
        "Clustering"
       ],
       "a": 0,
       "why": "The work happens at prediction time."
      },
      {
       "q": "What makes k-NN easy to explain to a client?",
       "o": [
        "You can show the similar past cases it used",
        "It has no data",
        "It's always 100% accurate",
        "It uses the sigmoid"
       ],
       "a": 0,
       "why": "The neighbors are the explanation."
      },
      {
       "q": "The usual way k-NN measures \"closest\" is…",
       "o": [
        "Straight-line (Euclidean) distance",
        "Alphabetical order",
        "File size",
        "Random choice"
       ],
       "a": 0,
       "why": "The distance formula from algebra."
      }
     ],
     "cards": [
      [
       "k-Nearest Neighbors",
       "Predict by a vote of the k most similar training examples."
      ],
      [
       "k",
       "How many neighbors vote."
      ],
      [
       "Euclidean distance",
       "Straight-line distance between two points."
      ],
      [
       "Scaling",
       "Putting features on similar ranges so none dominates."
      ],
      [
       "Lazy learner",
       "A model that stores data and does the work at prediction time."
      ]
     ],
     "exam": {
      "comp": "Competency 4: k-NN classification, implemented in Python",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): common ML algorithms and when to use them",
      "tip": "\"Find similar items\" or \"recommend like this one\" points to nearest-neighbor thinking."
     },
     "teacher": {
      "notes": [
       "Comps role-play: students price a condo from five similar sales.",
       "Show the unscaled vs. scaled result in Colab.",
       "Plot accuracy vs. k on the board."
      ]
     }
    },
    {
     "id": "4-4",
     "t": "Decision trees and random forests, built in Python",
     "skill": "Building",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 40,
     "links": [
      {
       "c": "cai2100c",
       "u": "models",
       "code": "CAI 2100C",
       "t": "Random forests and boosting (Summer)"
      }
     ],
     "why": "Trees and forests are among the most-used models on real business tables. Trees read like a flowchart a client can follow, and random forests are a go-to \"strong default\" when you need accuracy fast on spreadsheet-style data.",
     "learn": [
      {
       "h": "A decision tree is 20 questions",
       "p": [
        "A <b>decision tree</b> asks a chain of yes/no questions about the features (\"Budget over $500K?\" → \"Visited 3+ times?\") until it reaches a <b>leaf</b> with a prediction. The computer picks the questions that split the data most cleanly.",
        "<b>Depth</b> is how many questions deep it goes. A very deep tree memorizes the training data (overfitting)."
       ]
      },
      {
       "h": "Random forests",
       "p": [
        "A <b>random forest</b> trains hundreds of trees, each on a random sample of rows and features, and lets them vote. Each tree is a bit wrong in its own way; together their mistakes cancel out. Combining many models like this is called an <b>ensemble</b>."
       ]
      },
      {
       "h": "Feature importance",
       "p": [
        "Forests report <b>feature importance</b>: which columns helped most. Clients love this, but remember it shows what the model used, not what causes buying."
       ]
      }
     ],
     "analogy": "A cooking decision tree: \"Is the oil smoking? Yes → lower heat. No → is the onion clear? Yes → add garlic.\" A random forest is asking 300 cooks the same question and going with the majority. Any one cook might be off, but the crowd rarely is.",
     "worked": {
      "setup": "A tree predicts whether a listing sells in 30 days.",
      "steps": [
       {
        "do": "First split: \"Priced within 5% of comps?\" No → mostly slow sales.",
        "why": "The tree picked the question that separated fast and slow sales best."
       },
       {
        "do": "Second split (yes branch): \"Has pro photos?\" Yes → 80% sell fast.",
        "why": "Each split makes the groups purer."
       },
       {
        "do": "Limit depth to 4.",
        "why": "Deeper trees start memorizing single listings."
       },
       {
        "do": "Switch to a random forest of 300 trees; test accuracy rises.",
        "why": "Voting smooths out each tree's quirks."
       },
       {
        "do": "Show feature importance: price-vs-comps first, photos second.",
        "why": "Gives the client two actions: price right, shoot pro photos."
       }
      ],
      "result": "A flowchart the client can follow, then a stronger forest with clear priorities."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 25,
      "steps": [
       "Setup cell (run first): <code>import seaborn as sns, pandas as pd</code> then <code>df = sns.load_dataset(\"penguins\").dropna()</code>, <code>X = df[[\"bill_length_mm\",\"flipper_length_mm\"]]</code>, <code>y = df[\"species\"]</code>, and <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)</code>",
       "<code>from sklearn.tree import DecisionTreeClassifier, plot_tree</code>",
       "Train a small tree: <code>tree = DecisionTreeClassifier(max_depth=3).fit(X_train, y_train)</code> and score it on the test set.",
       "See it: <code>plot_tree(tree, feature_names=X.columns, class_names=tree.classes_, filled=True)</code>",
       "Now a forest: <code>from sklearn.ensemble import RandomForestClassifier</code>, <code>rf = RandomForestClassifier(n_estimators=300, random_state=1).fit(X_train, y_train)</code>, score it, then print <code>rf.feature_importances_</code>."
      ],
      "check": "You can read your tree's first question out loud, the forest scores at least as well as the single tree, and you know which feature mattered most."
     },
     "best": {
      "t": "Kaggle Learn · Intro to Machine Learning (decision trees and random forests)",
      "u": "https://www.kaggle.com/learn/intro-to-machine-learning",
      "by": "Kaggle",
      "date": "checked Dec 2026",
      "mins": 180,
      "tag": "Free · certificate",
      "s": "Build trees and forests on real housing data, step by step."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The owner wants to know what actually makes listings sell faster.",
      "you": [
       "Train a forest on past listings, then show feature importance.",
       "Show one shallow tree as a flowchart for the team meeting.",
       "Warn that importance shows what predicts speed, not proof of what causes it."
      ],
      "say": "The strongest signals are pricing close to comps and pro photos. That's a pattern, not proof, so let's test it: pro photos on the next 20 listings."
     },
     "explain": "Explain a random forest to a client using \"ask 300 experts and take the vote,\" and explain why one deep tree is risky.",
     "quiz": [
      {
       "q": "A decision tree predicts by…",
       "o": [
        "Asking a chain of yes/no questions",
        "Drawing one straight line",
        "Voting among nearest neighbors",
        "Generating text"
       ],
       "a": 0,
       "why": "Like 20 questions."
      },
      {
       "q": "A very deep tree tends to…",
       "o": [
        "Overfit the training data",
        "Underfit",
        "Be easier to read",
        "Need no data"
       ],
       "a": 0,
       "why": "It memorizes single examples."
      },
      {
       "q": "A random forest is…",
       "o": [
        "Many trees trained on random samples that vote",
        "One very big tree",
        "A clustering method",
        "A neural network"
       ],
       "a": 0,
       "why": "An ensemble of trees."
      },
      {
       "q": "Combining many models into one prediction is called…",
       "o": [
        "An ensemble",
        "A threshold",
        "A proxy",
        "A loss function"
       ],
       "a": 0,
       "why": "The crowd beats the individual."
      },
      {
       "q": "Feature importance tells you…",
       "o": [
        "Which features the model relied on most",
        "What causes customers to buy",
        "The model's accuracy",
        "How many trees to use"
       ],
       "a": 0,
       "why": "Use, not cause."
      },
      {
       "q": "Why can a client follow a shallow decision tree?",
       "o": [
        "It reads like a flowchart",
        "It has no math at all",
        "It's always correct",
        "It uses images"
       ],
       "a": 0,
       "why": "Each step is a plain yes/no question."
      },
      {
       "q": "An end point of a tree that gives the prediction is a…",
       "o": [
        "Leaf",
        "Root",
        "Weight",
        "Neighbor"
       ],
       "a": 0,
       "why": "Leaves hold the answers."
      },
      {
       "q": "Why does a forest usually beat one tree?",
       "o": [
        "Each tree's mistakes partly cancel out in the vote",
        "Forests use more colors",
        "Trees can't classify",
        "Forests don't need data"
       ],
       "a": 0,
       "why": "Averaging reduces variance."
      },
      {
       "q": "In scikit-learn, <code>max_depth=3</code> means…",
       "o": [
        "The tree can ask at most 3 questions in a row",
        "Use 3 trees",
        "Use 3 features",
        "Train for 3 epochs"
       ],
       "a": 0,
       "why": "Depth limits overfitting."
      }
     ],
     "cards": [
      [
       "Decision tree",
       "A chain of yes/no questions ending in a prediction."
      ],
      [
       "Leaf",
       "The end of a branch, holding the prediction."
      ],
      [
       "Depth",
       "How many questions deep a tree goes."
      ],
      [
       "Random forest",
       "Many trees on random samples, voting together."
      ],
      [
       "Ensemble",
       "Combining many models into one prediction."
      ],
      [
       "Feature importance",
       "Which features the model relied on most."
      ]
     ],
     "exam": {
      "comp": "Competency 4: decision trees and ensembles, implemented in Python",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): common algorithms; Domain 4: explainability and interpretability",
      "tip": "\"Interpretable model\" questions often point to decision trees."
     },
     "teacher": {
      "notes": [
       "Play 20 questions to guess a mystery listing.",
       "Draw the tree from plot_tree on the board.",
       "Poll the class (the forest) vs. one student (the tree)."
      ]
     }
    },
    {
     "id": "4-5",
     "t": "Support vector machines, built in Python",
     "skill": "Building",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 35,
     "links": [
      {
       "c": "mad2104",
       "u": "matrix",
       "code": "MAD 2104",
       "t": "Vectors (Spring 2028)"
      }
     ],
     "why": "Support vector machines (SVMs) are a classic, strong classifier for smaller datasets with clear separation, and they show up on exams and in interviews. Understanding them also teaches a key idea: the <b>margin</b>, or how confidently a model separates classes.",
     "learn": [
      {
       "h": "The widest street",
       "p": [
        "Many lines can split two groups. An <b>SVM</b> picks the line with the widest <b>margin</b>: the biggest empty \"street\" between the closest points of each class. A wide street means new points are less likely to land on the wrong side.",
        "The points sitting right on the edge of the street are the <b>support vectors</b>. They alone decide where the line goes."
       ]
      },
      {
       "h": "Soft margins",
       "p": [
        "Real data is messy, so SVMs allow a few points inside the street. The setting <b>C</b> controls how strict that is: big C = strict, few mistakes allowed (risk of overfitting); small C = relaxed, a wider and smoother street."
       ]
      },
      {
       "h": "The kernel trick",
       "p": [
        "When no straight line works, a <b>kernel</b> lets the SVM draw curved boundaries by imagining the data in a higher dimension. The popular <b>RBF kernel</b> handles blobs and swirls. You'll see curved boundaries again in Lesson 4.6."
       ]
      }
     ],
     "analogy": "Support and resistance. You don't draw the line through the middle of a chart; you draw it off the few key touch points, and those few candles define the level. The support vectors are those touch points, and the margin is the room between support and resistance.",
     "worked": {
      "setup": "Two groups of leads, \"cash buyers\" and \"financed buyers,\" plotted by budget and days to close.",
      "steps": [
       {
        "do": "Several lines could split them. The SVM picks the one with the widest gap.",
        "why": "More room for error on new leads."
       },
       {
        "do": "Only 4 leads sit on the street's edges: the support vectors.",
        "why": "Moving any other point wouldn't change the line."
       },
       {
        "do": "Set C = 1 as a balanced start.",
        "why": "It tolerates a few messy points instead of contorting around them."
       },
       {
        "do": "Groups overlap in a curve? Switch to <code>kernel=\"rbf\"</code>.",
        "why": "The kernel lets the boundary bend."
       }
      ],
      "result": "A clean, confident separation, and you know which handful of cases define it."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Setup cell (run first): <code>import seaborn as sns, pandas as pd</code> then <code>df = sns.load_dataset(\"penguins\").dropna()</code>, <code>X = df[[\"bill_length_mm\",\"flipper_length_mm\"]]</code>, <code>y = df[\"species\"]</code>, and <code>from sklearn.model_selection import train_test_split</code> then <code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=1)</code>",
       "<code>from sklearn.svm import SVC</code>, <code>from sklearn.preprocessing import StandardScaler</code> and <code>from sklearn.pipeline import make_pipeline</code>",
       "Linear SVM: <code>make_pipeline(StandardScaler(), SVC(kernel=\"linear\")).fit(X_train, y_train).score(X_test, y_test)</code>",
       "RBF SVM: same line with <code>SVC(kernel=\"rbf\")</code>.",
       "Try <code>SVC(kernel=\"rbf\", C=0.01)</code> and <code>C=100</code>. Write what happened and why."
      ],
      "check": "You compared linear vs. RBF and saw C change the score. You can explain C as \"how strict the street is.\""
     },
     "best": {
      "t": "CS50's Introduction to AI with Python · Lecture 4: Learning",
      "u": "https://cs50.harvard.edu/ai/",
      "by": "Brian Yu, Harvard University",
      "date": "checked Dec 2026",
      "mins": 100,
      "tag": "Free"
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "A small dataset: only 300 labeled leads. Which model?",
      "you": [
       "Try logistic regression, an SVM and a small forest.",
       "Use cross-validation, since 300 rows is small.",
       "Pick the most accurate that you can still explain, and report test results honestly."
      ],
      "say": "With 300 leads, I tested three solid models fairly and picked the one that held up best on leads it never saw."
     },
     "explain": "Explain the SVM's \"widest street\" idea using support and resistance on a chart.",
     "quiz": [
      {
       "q": "An SVM chooses the boundary with…",
       "o": [
        "The widest margin between classes",
        "The most points on it",
        "The shortest length",
        "A random angle"
       ],
       "a": 0,
       "why": "Widest street = safest separation."
      },
      {
       "q": "<b>Support vectors</b> are…",
       "o": [
        "The points on the edge of the margin that define the boundary",
        "All the training data",
        "The test set",
        "The features"
       ],
       "a": 0,
       "why": "Only these points set the line."
      },
      {
       "q": "A very large C makes an SVM…",
       "o": [
        "Strict about mistakes, risking overfitting",
        "Relaxed and smooth",
        "Ignore the data",
        "Faster always"
       ],
       "a": 0,
       "why": "High C punishes every misclassified point."
      },
      {
       "q": "The kernel trick lets an SVM…",
       "o": [
        "Draw curved boundaries",
        "Skip training",
        "Use text only",
        "Remove labels"
       ],
       "a": 0,
       "why": "It works in an imagined higher dimension."
      },
      {
       "q": "The most common curved-boundary kernel is…",
       "o": [
        "RBF",
        "CSV",
        "JSON",
        "GPU"
       ],
       "a": 0,
       "why": "RBF handles blobs and swirls."
      },
      {
       "q": "In the trading analogy, support vectors are like…",
       "o": [
        "The few touch points that define a support line",
        "Every candle on the chart",
        "The volume bars",
        "The news"
       ],
       "a": 0,
       "why": "A few key points set the level."
      },
      {
       "q": "SVMs are a strong choice for…",
       "o": [
        "Smaller datasets with fairly clear separation",
        "Generating images",
        "Unlabeled clustering",
        "Reinforcement learning"
       ],
       "a": 0,
       "why": "They shine on modest, clean data."
      },
      {
       "q": "Why scale features before an SVM?",
       "o": [
        "The margin is measured by distance, so big units would dominate",
        "It's not needed",
        "To add labels",
        "To make the dataset bigger"
       ],
       "a": 0,
       "why": "Like k-NN, distance-based."
      },
      {
       "q": "A margin is…",
       "o": [
        "The empty \"street\" between the classes",
        "The model's accuracy",
        "The learning rate",
        "The test split"
       ],
       "a": 0,
       "why": "Wider is safer."
      }
     ],
     "cards": [
      [
       "Support vector machine (SVM)",
       "A classifier that finds the widest street between classes."
      ],
      [
       "Margin",
       "The gap between the boundary and the nearest points."
      ],
      [
       "Support vectors",
       "The edge points that define the boundary."
      ],
      [
       "C",
       "How strict the SVM is about mistakes."
      ],
      [
       "Kernel",
       "A trick for curved boundaries."
      ],
      [
       "RBF kernel",
       "The most common curved-boundary kernel."
      ]
     ],
     "exam": {
      "comp": "Competency 4: support vector machines, implemented in Python",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): common supervised algorithms",
      "tip": "Margin, support vectors and kernel are the three SVM words to know."
     },
     "teacher": {
      "notes": [
       "Use tape on the floor as the street; students are data points.",
       "Show linear vs. RBF boundaries on make_moons.",
       "Let students slide C and predict the result."
      ]
     }
    },
    {
     "id": "4-6",
     "t": "Quadratic classifiers: curved decision boundaries",
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "links": [
      {
       "c": "mac1105",
       "u": "quad",
       "code": "MAC 1105",
       "t": "Quadratics and parabolas (Summer)"
      }
     ],
     "why": "Real patterns are rarely straight lines. Knowing how models bend their boundaries, and when bending goes too far, helps you pick the right model and explain why a \"simple\" model is missing obvious cases.",
     "learn": [
      {
       "h": "When a line isn't enough",
       "p": [
        "Imagine buyers who only purchase in a middle price band: too cheap and too expensive both say \"no.\" No single straight line can separate that. You need a curve."
       ]
      },
      {
       "h": "Two ways to bend",
       "list": [
        "<b>Add curved features</b>: include squared terms (price²) or products (price × beds). A linear model on these new features draws a curved boundary. This is called <b>polynomial features</b> or feature crosses.",
        "<b>Quadratic Discriminant Analysis (QDA)</b>: a model that assumes each class forms its own oval-shaped cloud, which naturally gives curved (quadratic) boundaries."
       ]
      },
      {
       "h": "Don't over-bend",
       "p": [
        "More curve = more flexibility = more risk of overfitting. Degree 2 is often plenty; degree 10 wraps around noise. Always check on test data."
       ]
      }
     ],
     "analogy": "Tempo in music. A song that's too slow drags and too fast feels rushed; the sweet spot is in the middle. \"Faster is always better\" is a straight-line rule, and it fails. You need a curve that rises then falls, and that's what a quadratic boundary captures.",
     "worked": {
      "setup": "Leads only convert when their budget is $400K to $900K, the brokerage's sweet spot.",
      "steps": [
       {
        "do": "Plain logistic regression on budget: weak results.",
        "why": "One straight cutoff can't capture \"middle band yes, both ends no.\""
       },
       {
        "do": "Add a squared feature: budget².",
        "why": "Now the model can draw a curved, U-shaped boundary."
       },
       {
        "do": "Retrain: accuracy jumps on the test set.",
        "why": "The model now matches the real shape of the pattern."
       },
       {
        "do": "Try degree 8 out of curiosity: training score rises, test score drops.",
        "why": "Too much bending memorizes noise."
       }
      ],
      "result": "Degree 2 wins: curved enough for the real pattern, simple enough to trust."
     },
     "lab": {
      "tool": "Google Colab + scikit-learn",
      "u": "https://colab.research.google.com/",
      "mins": 20,
      "steps": [
       "Make curved data: <code>from sklearn.datasets import make_circles</code> then <code>X, y = make_circles(n_samples=400, noise=0.1, factor=0.5, random_state=1)</code>, and split it with <code>train_test_split</code>.",
       "Straight line: <code>LogisticRegression().fit(X_train, y_train).score(X_test, y_test)</code>. Expect about 50%.",
       "Add curves: <code>from sklearn.preprocessing import PolynomialFeatures</code> then <code>make_pipeline(PolynomialFeatures(2), LogisticRegression()).fit(X_train, y_train).score(X_test, y_test)</code>",
       "Try QDA: <code>from sklearn.discriminant_analysis import QuadraticDiscriminantAnalysis</code> and score it.",
       "Write why the straight line failed on circles."
      ],
      "check": "The straight line scores near 50% (a coin flip), and both curved models score far higher. You can explain why in one sentence."
     },
     "best": {
      "t": "Machine Learning Crash Course · Feature crosses and nonlinearity",
      "u": "https://developers.google.com/machine-learning/crash-course",
      "by": "Google for Developers",
      "date": "rebuilt Nov 2024 · checked Dec 2026",
      "mins": 30,
      "tag": "Free",
      "s": "Visual lessons on how adding feature crosses lets simple models learn curved patterns."
     },
     "field": {
      "client": "Biscayne Bay Realty",
      "ask": "The lead model misses that only mid-budget leads convert well.",
      "you": [
       "Plot conversion rate by budget to show the curve.",
       "Add a squared budget feature rather than jumping to a complex model.",
       "Confirm the gain on test data and keep it explainable."
      ],
      "say": "Your buyers convert best in a middle band, so I let the model bend instead of drawing one straight cutoff. Same simple model, better fit."
     },
     "explain": "Explain why a straight-line model fails when the \"yes\" cases sit in the middle, using the tempo example, and name one fix.",
     "quiz": [
      {
       "q": "Yes cases sit only in a middle band. A straight-line model will…",
       "o": [
        "Struggle, because one line can't split middle from both ends",
        "Work perfectly",
        "Need no data",
        "Overfit immediately"
       ],
       "a": 0,
       "why": "You need a curve."
      },
      {
       "q": "Adding a squared feature like budget² lets a linear model…",
       "o": [
        "Draw a curved boundary",
        "Train faster",
        "Skip testing",
        "Use images"
       ],
       "a": 0,
       "why": "Curved features make curved boundaries."
      },
      {
       "q": "QDA gives…",
       "o": [
        "Quadratic (curved) boundaries",
        "Only straight lines",
        "Clusters with no labels",
        "Text output"
       ],
       "a": 0,
       "why": "Quadratic Discriminant Analysis."
      },
      {
       "q": "Polynomial degree 10 on simple data most likely…",
       "o": [
        "Overfits",
        "Underfits",
        "Improves test scores every time",
        "Removes noise"
       ],
       "a": 0,
       "why": "Too much flexibility memorizes noise."
      },
      {
       "q": "On circle-shaped data, logistic regression without new features scores about…",
       "o": [
        "50%, a coin flip",
        "100%",
        "0%",
        "99%"
       ],
       "a": 0,
       "why": "No straight line can separate rings."
      },
      {
       "q": "Feature crosses multiply features together, like…",
       "o": [
        "price × beds",
        "price + 1",
        "deleting price",
        "renaming price"
       ],
       "a": 0,
       "why": "Products let effects combine."
      },
      {
       "q": "How do you know if a curve is too bendy?",
       "o": [
        "Training score rises while test score drops",
        "The chart looks pretty",
        "It trains slowly",
        "It has many colors"
       ],
       "a": 0,
       "why": "The overfitting signal from Unit 2."
      },
      {
       "q": "Which kernel from Lesson 4.5 also gives curved boundaries?",
       "o": [
        "RBF",
        "Linear",
        "CSV",
        "None"
       ],
       "a": 0,
       "why": "RBF SVMs bend too."
      },
      {
       "q": "The best first fix for a curved pattern is usually…",
       "o": [
        "Add a simple curved feature (degree 2)",
        "Jump to a giant neural network",
        "Delete half the data",
        "Ignore it"
       ],
       "a": 0,
       "why": "Smallest change that works."
      }
     ],
     "cards": [
      [
       "Nonlinear pattern",
       "A relationship a straight line can't capture."
      ],
      [
       "Polynomial features",
       "Adding squared or higher terms so models can curve."
      ],
      [
       "Feature cross",
       "Multiplying features together."
      ],
      [
       "QDA",
       "A classifier with curved (quadratic) boundaries."
      ],
      [
       "Degree",
       "How bendy the polynomial is."
      ]
     ],
     "exam": {
      "comp": "Competency 4: quadratic classifiers",
      "cert": "AWS AI Practitioner (AIF-C01) · Domain 1 (20%): feature engineering; overfitting",
      "tip": "If a linear model underfits a curved pattern, engineer features before switching models."
     },
     "teacher": {
      "notes": [
       "Show the circles dataset and ask students to draw one line. Impossible.",
       "Add budget² live and watch accuracy jump.",
       "Crank the degree until it breaks."
      ]
     }
    },
    {
     "id": "4-7",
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
     "best": {
      "t": "MIT 6.S191 · Lab 1: Intro to deep learning in Python",
      "u": "http://introtodeeplearning.com/",
      "by": "Alexander Amini & Ava Amini, MIT",
      "date": "2026 edition · checked Dec 2026",
      "mins": 60,
      "tag": "Free",
      "s": "MIT's first hands-on lab building neural networks in code. A step past this lesson toward CAI 2100C."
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
     }
    }
   ]
  },
  {
   "id": "vision",
   "title": "Computer Vision",
   "lanes": [
    "A"
   ],
   "sum": "Image segmentation, object and motion detection, and facial recognition.",
   "learn": [
    {
     "h": "How computers \"see\"",
     "p": [
      "To a computer, an image is a grid of numbers: one number per pixel per color. Vision models learn patterns in that grid."
     ]
    },
    {
     "h": "The main vision jobs",
     "list": [
      "<b>Classification</b>: what is in this picture?",
      "<b>Object detection</b>: where is each object? (boxes around them)",
      "<b>Segmentation</b>: which exact pixels belong to each object?",
      "<b>Motion detection</b>: what changed between video frames?"
     ],
     "ex": "A flooring client like Mr. Wood could snap a photo and get the room's square footage estimated by segmentation."
    }
   ],
   "terms": [
    [
     "Pixel",
     "One dot of an image, stored as numbers."
    ],
    [
     "Object detection",
     "Finding and boxing objects in an image."
    ],
    [
     "Segmentation",
     "Labeling every pixel by what it belongs to."
    ],
    [
     "Facial recognition",
     "Matching a face to an identity. High privacy risk."
    ]
   ],
   "fde": "Vision is where clients get excited, and where privacy gets real. Always ask whose faces or property are in the images and whether they agreed.",
   "res": [
    {
     "t": "Elements of AI",
     "u": "https://www.elementsofai.com/",
     "s": "Neural networks and image recognition basics.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Drawing boxes around every car in a photo is…",
     "o": [
      "Object detection",
      "Segmentation",
      "Sentiment analysis",
      "Clustering"
     ],
     "a": 0,
     "why": "Boxes around objects = object detection."
    },
    {
     "q": "To a computer, an image is…",
     "o": [
      "A grid of numbers",
      "A sentence",
      "A sound wave",
      "A decision tree"
     ],
     "a": 0,
     "why": "Pixels are numbers."
    },
    {
     "q": "Which vision task has the biggest privacy risk?",
     "o": [
      "Facial recognition",
      "Counting boxes on a shelf",
      "Detecting rust",
      "Reading a barcode"
     ],
     "a": 0,
     "why": "Faces identify real people."
    }
   ],
   "teach": "Pitch one computer-vision idea for a real Miami business and name one risk.",
   "lessons": [
    {
     "id": "5-1",
     "t": "How computers see: pixels, channels and CNNs",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Image and object classification",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Object detection and motion detection",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Image segmentation",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Facial recognition: how it works and where it's legal",
     "skill": "Ethics, compliance",
     "soon": true
    }
   ]
  },
  {
   "id": "nlp",
   "title": "Language AI & Chatbots",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Translation, sentiment, speech, and building a Python chatbot.",
   "learn": [
    {
     "h": "NLP in plain English",
     "p": [
      "<b>Natural language processing</b> lets computers read, write and talk in human language. ChatGPT and Claude are the big modern examples."
     ]
    },
    {
     "h": "Common NLP jobs",
     "list": [
      "<b>Sentiment analysis</b>: is this review positive or negative?",
      "<b>Machine translation</b>: English → Spanish.",
      "<b>Speech recognition</b>: voice → text. <b>Speech synthesis</b>: text → voice.",
      "<b>Chatbots</b>: answer questions in conversation."
     ],
     "ex": "In class you'll build a simple Python chatbot. Think about what one would do for David's art gallery."
    }
   ],
   "terms": [
    [
     "NLP",
     "AI that works with human language."
    ],
    [
     "Sentiment analysis",
     "Detecting the feeling in text."
    ],
    [
     "Chatbot",
     "A program that holds a conversation."
    ],
    [
     "Speech recognition",
     "Turning spoken words into text."
    ]
   ],
   "fde": "Chatbots and LLM tools are the #1 thing clients ask an FDE for right now. CAI 2300C goes deep on this in Fall 2027.",
   "res": [
    {
     "t": "Hugging Face LLM Course · Chapter 1",
     "u": "https://huggingface.co/learn/llm-course/chapter1/1",
     "s": "What language models are and how they're used. Skim it now, finish it in CAI 2300C.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Classifying restaurant reviews as positive or negative is…",
     "o": [
      "Sentiment analysis",
      "Speech synthesis",
      "Object detection",
      "Segmentation"
     ],
     "a": 0,
     "why": "Sentiment = the feeling in text."
    },
    {
     "q": "Turning a voice memo into text is…",
     "o": [
      "Speech recognition",
      "Speech synthesis",
      "Translation",
      "Clustering"
     ],
     "a": 0,
     "why": "Voice → text is recognition."
    },
    {
     "q": "Claude and ChatGPT are examples of…",
     "o": [
      "NLP / language models",
      "Computer vision only",
      "Databases",
      "Robotics"
     ],
     "a": 0,
     "why": "They are large language models, the modern face of NLP."
    }
   ],
   "teach": "Describe a chatbot you could build for one of your clients: what it answers, where its info comes from, and what it should never say.",
   "lessons": [
    {
     "id": "6-1",
     "t": "How machines read: tokens and embeddings",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Sentiment analysis, built in Python",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Machine translation, transformers and attention",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Speech recognition and speech synthesis",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "A rule-based chatbot in Python",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "An LLM chatbot in Python (API calls and prompt basics)",
     "skill": "Building, applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "robots",
   "title": "Robots, RL & Self-Driving",
   "lanes": [
    "A"
   ],
   "sum": "Sensing, navigation, reinforcement learning, and self-driving cars.",
   "learn": [
    {
     "h": "Robots = sense, think, act",
     "p": [
      "Robots use <b>sensors</b> (cameras, lidar) to sense the world, a model to decide, and motors to act."
     ]
    },
    {
     "h": "Reinforcement learning (RL)",
     "p": [
      "RL learns by trial and error. The agent tries actions and gets <b>rewards</b> or penalties, and slowly learns what works."
     ],
     "ex": "Like learning to scalp: try a setup, see the P&L, adjust. Over thousands of tries the agent finds the best policy."
    }
   ],
   "terms": [
    [
     "Sensor",
     "A device that measures the world, like a camera or lidar."
    ],
    [
     "Reinforcement learning",
     "Learning by trial, error and rewards."
    ],
    [
     "Reward",
     "The score RL tries to maximize."
    ],
    [
     "Path planning",
     "Finding a safe route from A to B."
    ]
   ],
   "fde": "Robotics clients are rare for a new FDE, but RL ideas (rewards, feedback loops) show up in recommendation systems and AI agents.",
   "res": [
    {
     "t": "Elements of AI",
     "u": "https://www.elementsofai.com/",
     "s": "Search and problem-solving chapters cover planning basics.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "An AI that learns by getting rewards and penalties uses…",
     "o": [
      "Reinforcement learning",
      "Unsupervised learning",
      "Segmentation",
      "SQL"
     ],
     "a": 0,
     "why": "Rewards and penalties = RL."
    },
    {
     "q": "Lidar on a self-driving car is a…",
     "o": [
      "Sensor",
      "Label",
      "Database",
      "Loss function"
     ],
     "a": 0,
     "why": "It senses distance to objects."
    },
    {
     "q": "Robots follow which loop?",
     "o": [
      "Sense, think, act",
      "Train, test, sell",
      "Read, write, delete",
      "Plan, guess, quit"
     ],
     "a": 0,
     "why": "Sense the world, decide, then move."
    }
   ],
   "teach": "Explain reinforcement learning using your own trading as the example.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Robots: sensing and manipulation",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-2",
     "t": "Navigation and path planning (search and A*)",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "7-3",
     "t": "Reinforcement learning: agents, rewards, Q-learning",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-4",
     "t": "Humans and robots working together",
     "skill": "Ethics",
     "soon": true
    },
    {
     "id": "7-5",
     "t": "Self-driving cars: levels of autonomy and the impact on society",
     "skill": "Ethics, government",
     "soon": true
    }
   ]
  },
  {
   "id": "ethics",
   "title": "AI Ethics & Law",
   "lanes": [
    "L"
   ],
   "sum": "Privacy, fairness, bias, and who is responsible when AI gets it wrong.",
   "learn": [
    {
     "h": "Where AI goes wrong",
     "list": [
      "<b>Bias</b>: the model treats groups unfairly because the training data did.",
      "<b>Privacy</b>: the model uses or leaks personal data people didn't agree to share.",
      "<b>Transparency</b>: nobody can explain why it made a decision."
     ],
     "ex": "A hiring model trained on 10 years of mostly-male hires learns to rank women lower. (You covered this in PHI 2680.)"
    },
    {
     "h": "Algorithmic fairness",
     "p": [
      "Fairness means checking results across groups (age, race, gender) before you ship, not after a news story.",
      "<b>Human-in-the-loop</b> means a person reviews high-stakes AI decisions like loans, hiring and health."
     ]
    }
   ],
   "terms": [
    [
     "Algorithmic bias",
     "Unfair results that come from skewed data or design."
    ],
    [
     "Algorithmic privacy",
     "Protecting personal data used or produced by AI."
    ],
    [
     "Human-in-the-loop",
     "A person checks the AI before the decision counts."
    ],
    [
     "Explainability",
     "Being able to say why the model decided what it did."
    ]
   ],
   "fde": "Clients trust the engineer who brings up risk first. Your AI Ethics class already gave you the vocabulary. Use it in every scoping doc as a short \"risks and safeguards\" section.",
   "res": [
    {
     "t": "Elements of AI · Chapter 6",
     "u": "https://www.elementsofai.com/",
     "s": "Implications of AI: bias, privacy, jobs.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A loan model approves fewer applicants from one zip code because past data was skewed. This is…",
     "o": [
      "Algorithmic bias",
      "Overclocking",
      "Explainability",
      "Cloud computing"
     ],
     "a": 0,
     "why": "Skewed data led to unfair results: that's algorithmic bias."
    },
    {
     "q": "\"Human-in-the-loop\" means…",
     "o": [
      "A person reviews important AI decisions",
      "Humans label every pixel",
      "The AI runs on a human brain",
      "The AI asks humans for passwords"
     ],
     "a": 0,
     "why": "A human checks high-stakes outputs before they count."
    },
    {
     "q": "When should you check a model for fairness?",
     "o": [
      "Before you deploy it",
      "Only if a client complains",
      "Never, math is neutral",
      "After a year in production"
     ],
     "a": 0,
     "why": "Test across groups before shipping."
    }
   ],
   "teach": "A client wants to use AI to screen job applicants. In 4–5 sentences, what risks do you raise and what safeguards do you suggest?",
   "lessons": [
    {
     "id": "8-1",
     "t": "Ethics vocabulary: privacy, fairness, transparency, accountability",
     "skill": "Ethics",
     "soon": true
    },
    {
     "id": "8-2",
     "t": "Ethics while building AI: data and bias",
     "skill": "Ethics, data",
     "soon": true
    },
    {
     "id": "8-3",
     "t": "Ethics while running AI: monitoring and human oversight",
     "skill": "Ethics, compliance",
     "soon": true
    },
    {
     "id": "8-4",
     "t": "AI law: NIST AI RMF, the EU AI Act and US state laws",
     "skill": "Compliance, government",
     "soon": true
    }
   ]
  },
  {
   "id": "projects",
   "title": "AI Projects (the FDE unit)",
   "lanes": [
    "L",
    "I"
   ],
   "sum": "The AI project cycle, scoping with a client, readiness, deployment and handoff.",
   "lessons": [
    {
     "id": "9-1",
     "t": "The AI project cycle: scoping, data, modeling, evaluation, deployment",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "9-2",
     "t": "Scoping an AI project with a real client",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "9-3",
     "t": "Enterprise AI readiness: scale, tradeoffs, build vs. buy",
     "skill": "Discovery, cloud",
     "soon": true
    },
    {
     "id": "9-4",
     "t": "Data pipelines and deploying a model",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "9-5",
     "t": "Measuring success and handing it off to the client",
     "skill": "Communication",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "AI Readiness Scan",
  "why": "Your first real FDE deliverable: a one-page scan that tells a small business where AI fits. Do it for a real client (David, Mr. Wood, or the injector lead).",
  "steps": [
   "Interview the owner for 15 minutes: their 3 most time-wasting tasks.",
   "For each task, name the AI type that could help (classification, vision, NLP, none).",
   "List the data they already have and what's missing.",
   "Flag one ethics or privacy risk per idea.",
   "Pick the one idea with the best value-to-effort and write a 3-step pilot plan."
  ],
  "deliver": "A one-page \"AI Readiness Scan\" PDF with the top idea, data needed, risks, and a 2-week pilot.",
  "stretch": "Turn the scan into a reusable template for every new AI services client."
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
 "cert": {
  "name": "AWS Certified AI Practitioner (AIF-C01)",
  "why": "The entry-level AI certification employers recognize. It tests concepts and business use, not heavy coding, which makes it a great match for this class. Take it right after the semester while it's fresh.",
  "domains": [
   [
    "Fundamentals of AI and ML",
    "20%",
    "Units 1–4"
   ],
   [
    "Fundamentals of generative AI",
    "24%",
    "Lessons 1.3, 1.6, Unit 6"
   ],
   [
    "Applications of foundation models",
    "28%",
    "Unit 6, Unit 9"
   ],
   [
    "Guidelines for responsible AI",
    "14%",
    "Unit 8"
   ],
   [
    "Security, compliance and governance for AI",
    "14%",
    "Lesson 1.2, Unit 8, Unit 9"
   ]
  ],
  "plan": "Exam: 50 scored questions plus 15 unscored, passing score 700 out of 1,000. After the class, add AWS Skill Builder's free AI Practitioner exam prep and its official practice questions. Check the price on the AWS page before booking.",
  "u": "https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html",
  "date": "Dec 2026"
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
 ]
};
