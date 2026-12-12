/* CGS 1060C · Intro to Computer Technology · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "cgs1060c",
 "name": "Intro to Computer Technology",
 "code": "CGS 1060C",
 "term": "Summer 2027",
 "color": "#6FC3FF",
 "bg": "english",
 "title": [
  "Computer",
  "Tech"
 ],
 "lede": "The computer and internet basics every engineer is assumed to know. <b>36 lessons in 6 units</b>, aligned to CompTIA Tech+.",
 "why": [
  {
   "b": "For class",
   "s": "Hardware, web, cloud, mobile, security, data, email, coding basics, Office, social media, AI, ethics."
  },
  {
   "b": "For the FDE job",
   "s": "The Excel and PowerPoint parts are what clients use every day."
  },
  {
   "b": "Shortcut",
   "s": "Master every unit here, then try the credit-by-exam route before summer."
  }
 ],
 "fde": {
  "big": "Clients live in Excel, Outlook and PowerPoint. Meeting them where they work (a clean spreadsheet, a tight deck, a clear email) is part of being deployed with them.",
  "lanes": {
   "L": "Office tools clients use: Excel, PowerPoint, email.",
   "I": "Hardware, networks, cloud and security basics.",
   "S": "Programming concepts and algorithms."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
  "info": [
   [
    "Credit by exam",
    "DSST Computing & IT can earn the 4 credits (see MDC testing page in the path)"
   ],
   [
    "Professor",
    "TBA if you take the class"
   ],
   [
    "Software",
    "Microsoft 365 (free for MDC students)"
   ]
  ]
 },
 "path": [
  {
   "t": "GCFGlobal · Computer basics & tech",
   "u": "https://edu.gcfglobal.org/en/subjects/tech/",
   "s": "Short free lessons on hardware, the internet, security and more.",
   "tag": "Free"
  },
  {
   "t": "GCFGlobal · Excel",
   "u": "https://edu.gcfglobal.org/en/excel/",
   "s": "Formulas, charts and tables, step by step.",
   "tag": "Free"
  },
  {
   "t": "Microsoft Learn · Microsoft 365 training",
   "u": "https://support.microsoft.com/en-us/training",
   "s": "Official training for Word, Excel, PowerPoint and Outlook.",
   "tag": "Free"
  },
  {
   "t": "MDC · Computer competency testing",
   "u": "https://mdc.edu/testing/tests/cct",
   "s": "Test format, passing score and the credit-by-exam option.",
   "tag": "Official"
  }
 ],
 "units": [
  {
   "id": "hw",
   "title": "Hardware, Software & the Web",
   "lanes": [
    "I"
   ],
   "sum": "Device types, components, operating systems, files, browsers, URLs.",
   "learn": [
    {
     "h": "Inside a computer",
     "list": [
      "<b>CPU</b>: the processor that runs instructions.",
      "<b>RAM</b>: short-term memory, cleared when off.",
      "<b>Storage</b> (SSD): long-term files.",
      "<b>GPU</b>: graphics chip, now also the engine of AI training."
     ]
    },
    {
     "h": "Software & the web",
     "p": [
      "The <b>operating system</b> (macOS, Windows) runs everything else. Apps sit on top.",
      "A <b>URL</b> like https://mdc.edu/testing has a protocol (https), a domain (mdc.edu) and a path (/testing)."
     ]
    }
   ],
   "terms": [
    [
     "CPU",
     "The main processor."
    ],
    [
     "RAM",
     "Fast short-term memory."
    ],
    [
     "GPU",
     "Graphics processor; also powers AI."
    ],
    [
     "Operating system",
     "Software that runs the computer."
    ],
    [
     "URL",
     "A web address."
    ]
   ],
   "fde": "Your M4 Pro Mac's unified memory and GPU decide how big a local AI model you can run. Hardware basics matter for AI work.",
   "res": [
    {
     "t": "GCFGlobal · Computer basics",
     "u": "https://edu.gcfglobal.org/en/computerbasics/",
     "s": "Parts of a computer and how they work.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which part does most AI training run on?",
     "o": [
      "GPU",
      "Keyboard",
      "Monitor",
      "Power cord"
     ],
     "a": 0,
     "why": "GPUs do massive parallel math."
    },
    {
     "q": "RAM is…",
     "o": [
      "Short-term memory cleared on shutdown",
      "Permanent file storage",
      "The internet",
      "A type of virus"
     ],
     "a": 0,
     "why": "RAM is temporary working memory."
    },
    {
     "q": "In https://mdc.edu/testing, \"mdc.edu\" is the…",
     "o": [
      "Domain",
      "Protocol",
      "Path",
      "Browser"
     ],
     "a": 0,
     "why": "The domain names the site."
    }
   ],
   "teach": "Explain CPU vs. GPU vs. RAM to someone shopping for a laptop for AI work.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Inside a computer: CPU, RAM, storage, GPU",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Operating systems",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Software, apps and licenses",
     "skill": "Tools",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "How the internet and the web work",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Browsers, URLs and HTTP",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Binary, bits and file sizes",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "cloudmobile",
   "title": "Cloud, Mobile & Networks",
   "lanes": [
    "I"
   ],
   "sum": "Cloud basics, mobile apps and privacy settings, how the internet connects.",
   "learn": [
    {
     "h": "Cloud",
     "p": [
      "Cloud = using someone else's computers over the internet. IaaS, PaaS and SaaS (you'll go deeper in CTS 1145)."
     ]
    },
    {
     "h": "Mobile",
     "list": [
      "Apps for productivity, notes, fitness and voice assistants.",
      "Check app permissions: location, mic, contacts.",
      "Turn on device encryption and a passcode."
     ]
    }
   ],
   "terms": [
    [
     "Cloud computing",
     "Using remote computers over the internet."
    ],
    [
     "SaaS",
     "Software you use online."
    ],
    [
     "App permission",
     "Access an app has to your data or hardware."
    ],
    [
     "Wi-Fi",
     "Wireless local network."
    ]
   ],
   "fde": "Everything you build has to work on a phone (that's how you demo to people). Mobile basics keep you thinking that way.",
   "res": [
    {
     "t": "GCFGlobal · Internet basics",
     "u": "https://edu.gcfglobal.org/en/internetbasics/",
     "s": "How the internet works.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Google Docs is an example of…",
     "o": [
      "SaaS",
      "IaaS",
      "Hardware",
      "An operating system"
     ],
     "a": 0,
     "why": "Software used online."
    },
    {
     "q": "A flashlight app asking for your contacts is a…",
     "o": [
      "Permission red flag",
      "Normal requirement",
      "Cloud service",
      "Firmware update"
     ],
     "a": 0,
     "why": "It doesn't need contacts."
    },
    {
     "q": "Cloud computing means…",
     "o": [
      "Using remote computers over the internet",
      "Weather software",
      "Only storing photos",
      "A type of cable"
     ],
     "a": 0,
     "why": "Remote resources over the net."
    }
   ],
   "teach": "Explain cloud computing to a family member in two sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Networks: LAN, Wi-Fi, routers",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "IP addresses and DNS",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Mobile devices and apps",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Cloud services in everyday life",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Internet of Things at home and work",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Troubleshooting like a pro",
     "skill": "Client communication",
     "soon": true
    }
   ]
  },
  {
   "id": "security",
   "title": "Cybersecurity & Ethics",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "CIA triad, common threats, safe habits, privacy, copyright and plagiarism.",
   "learn": [
    {
     "h": "The CIA triad",
     "list": [
      "<b>Confidentiality</b>: only the right people see it.",
      "<b>Integrity</b>: data isn't changed improperly.",
      "<b>Availability</b>: it's there when needed."
     ]
    },
    {
     "h": "Threats and habits",
     "list": [
      "<b>Phishing</b>: fake messages that steal logins.",
      "<b>Malware</b> and <b>ransomware</b>.",
      "Habits: password manager, MFA everywhere, updates on."
     ]
    },
    {
     "h": "Ethical use",
     "p": [
      "Copyright, fair use, plagiarism, privacy. Don't paste client data into tools you aren't allowed to use."
     ]
    }
   ],
   "terms": [
    [
     "CIA triad",
     "Confidentiality, integrity, availability."
    ],
    [
     "Phishing",
     "Fake messages that trick you into giving info."
    ],
    [
     "MFA",
     "Multi-factor authentication: a second proof besides a password."
    ],
    [
     "Ransomware",
     "Malware that locks files for payment."
    ]
   ],
   "fde": "Clients hand you sensitive data. Basic security hygiene is non-negotiable and goes deeper in CTS 1120.",
   "res": [
    {
     "t": "GCFGlobal · Internet safety",
     "u": "https://edu.gcfglobal.org/en/internetsafety/",
     "s": "Passwords, scams, privacy.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "An email \"from your bank\" asking you to log in through a link is likely…",
     "o": [
      "Phishing",
      "Encryption",
      "A backup",
      "Integrity"
     ],
     "a": 0,
     "why": "Classic login-stealing trick."
    },
    {
     "q": "A website staying up during heavy traffic relates to…",
     "o": [
      "Availability",
      "Confidentiality",
      "Integrity",
      "Copyright"
     ],
     "a": 0,
     "why": "Being there when needed."
    },
    {
     "q": "A code texted to your phone after your password is…",
     "o": [
      "MFA",
      "Malware",
      "A cookie",
      "Plagiarism"
     ],
     "a": 0,
     "why": "A second factor."
    }
   ],
   "teach": "Explain the CIA triad using a client's customer database as the example.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Threats: malware, phishing, social engineering",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Passwords, MFA and password managers",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Encryption in plain English",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Backups and recovery",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Privacy online",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Tech ethics and digital citizenship",
     "skill": "Ethics",
     "soon": true
    }
   ]
  },
  {
   "id": "data",
   "title": "Data, Databases & AI",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Relational databases, big data, querying, business intelligence, and AI's role.",
   "learn": [
    {
     "h": "Data basics",
     "p": [
      "Relational databases store tables you query with SQL. <b>Big data</b> means data too large or fast for normal tools. <b>Business intelligence</b> turns data into reports and dashboards."
     ]
    },
    {
     "h": "AI in everyday tech",
     "p": [
      "Recommendations, spam filters, voice assistants and chatbots are all AI. Know the benefits and the risks: bias, privacy, mistakes."
     ]
    }
   ],
   "terms": [
    [
     "Database",
     "Organized stored data."
    ],
    [
     "Query",
     "A question asked of a database."
    ],
    [
     "Big data",
     "Data too large or fast for normal tools."
    ],
    [
     "Business intelligence",
     "Turning data into reports and decisions."
    ]
   ],
   "fde": "You're ahead here after CGS 1540C. Use this unit to practice explaining it simply.",
   "res": [
    {
     "t": "SQLBolt",
     "u": "https://sqlbolt.com/",
     "s": "Refresh your SQL in 15 minutes.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A question you ask a database is a…",
     "o": [
      "Query",
      "Virus",
      "Chart",
      "Domain"
     ],
     "a": 0,
     "why": "Queries retrieve data."
    },
    {
     "q": "Turning sales data into dashboards is…",
     "o": [
      "Business intelligence",
      "Phishing",
      "Compiling",
      "Encryption"
     ],
     "a": 0,
     "why": "BI = data to decisions."
    },
    {
     "q": "Netflix suggesting shows is an example of…",
     "o": [
      "AI recommendations",
      "A spreadsheet",
      "An operating system",
      "Hardware"
     ],
     "a": 0,
     "why": "Recommendation AI."
    }
   ],
   "teach": "Explain big data and AI recommendations to a small business owner.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Data, information and knowledge",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Spreadsheets for analysis",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Databases in daily life",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Big data",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "AI in everyday products",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Using AI tools safely at work",
     "skill": "Quality control",
     "soon": true
    }
   ]
  },
  {
   "id": "code",
   "title": "Programming Concepts",
   "lanes": [
    "S"
   ],
   "sum": "How software is made, algorithms, popular languages, a first coding activity.",
   "learn": [
    {
     "h": "How software is made",
     "list": [
      "Plan → write code → test → fix bugs → release → maintain.",
      "An <b>algorithm</b> is a step-by-step recipe to solve a problem."
     ]
    },
    {
     "h": "Languages",
     "list": [
      "<b>Python</b>: AI and data (you know this one).",
      "<b>JavaScript</b>: the web.",
      "<b>SQL</b>: databases.",
      "<b>Swift</b>: iPhone apps."
     ]
    }
   ],
   "terms": [
    [
     "Algorithm",
     "Step-by-step instructions to solve a problem."
    ],
    [
     "Bug",
     "A mistake in code."
    ],
    [
     "Compiler/interpreter",
     "Turns code into something the computer runs."
    ],
    [
     "Pseudocode",
     "Plain-language steps before real code."
    ]
   ],
   "fde": "You already passed Python, so this is review. Teach it back to lock it in for the DSST exam.",
   "res": [
    {
     "t": "GCFGlobal · Computer science",
     "u": "https://edu.gcfglobal.org/en/computer-science/",
     "s": "Programming concepts for beginners.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A step-by-step recipe to solve a problem is an…",
     "o": [
      "Algorithm",
      "Operating system",
      "URL",
      "Spreadsheet"
     ],
     "a": 0,
     "why": "That's the definition."
    },
    {
     "q": "Which language mainly runs in web browsers?",
     "o": [
      "JavaScript",
      "SQL",
      "Swift",
      "COBOL"
     ],
     "a": 0,
     "why": "JavaScript is the web's language."
    },
    {
     "q": "A mistake in code is a…",
     "o": [
      "Bug",
      "Byte",
      "Bit",
      "Browser"
     ],
     "a": 0,
     "why": "Bug."
    }
   ],
   "teach": "Write pseudocode for a simple trading checklist, then explain what an algorithm is.",
   "lessons": [
    {
     "id": "5-1",
     "t": "What programming is",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Algorithms and flowcharts",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Variables, conditions and loops (language-free)",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Programming languages compared",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "How software gets built and tested",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Version control basics",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "office",
   "title": "Office, Email & Social Media",
   "lanes": [
    "L"
   ],
   "sum": "Word, Excel, PowerPoint, email etiquette and professional social media.",
   "learn": [
    {
     "h": "Excel essentials",
     "list": [
      "Formulas: <code>=SUM(B2:B20)</code>, <code>=AVERAGE()</code>, <code>=IF(B2>0,\"Win\",\"Loss\")</code>.",
      "Tables, sorting, filtering, charts.",
      "Absolute references: <code>$B$1</code> stays fixed when copied."
     ]
    },
    {
     "h": "Word, PowerPoint, email",
     "list": [
      "Word: styles, templates, citations.",
      "PowerPoint: one idea per slide, big text, simple visuals.",
      "Email: clear subject, ask first, short body."
     ]
    },
    {
     "h": "Social media for work",
     "p": [
      "Professional profiles (LinkedIn), privacy settings, and content that shows your work. Your Instagram skills apply here."
     ]
    }
   ],
   "terms": [
    [
     "Formula",
     "An Excel calculation starting with =."
    ],
    [
     "Absolute reference",
     "A cell address that stays fixed when copied ($B$1)."
    ],
    [
     "Template",
     "A reusable starting layout."
    ],
    [
     "Email etiquette",
     "Clear, polite, professional email habits."
    ]
   ],
   "fde": "A clean Excel summary or a 5-slide deck often closes a client faster than the AI demo. These are Liaison-lane power tools.",
   "res": [
    {
     "t": "GCFGlobal · Excel",
     "u": "https://edu.gcfglobal.org/en/excel/",
     "s": "Formulas and functions.",
     "tag": "Free"
    },
    {
     "t": "GCFGlobal · PowerPoint",
     "u": "https://edu.gcfglobal.org/en/powerpoint/",
     "s": "Slide design basics.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which Excel formula adds B2 through B20?",
     "o": [
      "=SUM(B2:B20)",
      "=ADD(B2-B20)",
      "SUM B2 B20",
      "=TOTAL(B2,B20)"
     ],
     "a": 0,
     "why": "SUM with a range."
    },
    {
     "q": "$B$1 in a copied formula…",
     "o": [
      "Stays pointing at B1",
      "Shifts with the copy",
      "Deletes B1",
      "Formats B1 as money"
     ],
     "a": 0,
     "why": "Absolute reference."
    },
    {
     "q": "Best email to a client starts with…",
     "o": [
      "A clear subject and your ask up front",
      "A long backstory",
      "No subject",
      "All caps"
     ],
     "a": 0,
     "why": "Lead with the point."
    }
   ],
   "teach": "Show how you'd use =IF and a chart to summarize your trading week in Excel.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Professional documents",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Presentations that land",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Professional email",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Collaboration tools",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Social media for professionals",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Building your online presence as an FDE",
     "skill": "Communication",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Client Report Kit",
  "why": "Build the reusable Office kit you'll send every client: it makes you look like a firm, not a freelancer.",
  "steps": [
   "Excel: a project tracker template with formulas and a status chart.",
   "PowerPoint: a 5-slide proposal template (problem, solution, plan, cost, next step).",
   "Word: a one-page scope-of-work template.",
   "Email: 3 saved templates (intro, update, wrap-up).",
   "Try the DSST Computing & IT exam if you want the 4 credits without the class."
  ],
  "deliver": "A branded \"Jewlz World\" client kit folder you reuse on every project.",
  "stretch": "Recreate the tracker as a Sheets artifact or a small web app."
 },
 "learner": "Juelz"
};
