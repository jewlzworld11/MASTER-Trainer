/* CAI 2820C · AI Application Solutions · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "cai2820c",
 "name": "AI Application Solutions",
 "code": "CAI 2820C",
 "term": "Spring 2028",
 "color": "#FFD25A",
 "bg": "fde",
 "title": [
  "Capstone",
  "Studio"
 ],
 "lede": "Your capstone: a real AI solution, built in a team, start to finish. <b>36 lessons in 6 units</b>, the closest thing to a real FDE engagement before the job.",
 "why": [
  {
   "b": "For class",
   "s": "Teamwork, scoping, deliverables and acceptance criteria, the full AI lifecycle, dashboards, report and presentation."
  },
  {
   "b": "For the FDE job",
   "s": "All four lanes at once: Software, AI engineering, Infrastructure, Liaison."
  },
  {
   "b": "Must take",
   "s": "In your final semester (Spring 2028). Prereqs: CAI 2300C + CAI 2840C."
  }
 ],
 "fde": {
  "big": "An FDE scopes with the customer, builds with the team, ships to production, and proves the value. This class makes you do every step once, under real deadlines, with a team.",
  "lanes": {
   "S": "Building the solution in code (or no-code).",
   "A": "Choosing and evaluating the model.",
   "I": "Deploying and securing it.",
   "L": "Scope, acceptance criteria, report and presentation."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CAI2820C%20Artificial%20Intelligence%20Applications%20Solutions.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Team",
    "TBA · roles set in week 1"
   ],
   [
    "Final",
    "Formal report + presentation to the college"
   ]
  ]
 },
 "path": [
  {
   "t": "Google · Rules of Machine Learning",
   "u": "https://developers.google.com/machine-learning/guides/rules-of-ml",
   "s": "Hard-won lessons for shipping real ML. Read before you scope.",
   "tag": "Free"
  },
  {
   "t": "Made With ML",
   "u": "https://madewithml.com/",
   "s": "Design → develop → deploy → iterate on production ML, end to end.",
   "tag": "Free"
  },
  {
   "t": "Full Stack Deep Learning",
   "u": "https://fullstackdeeplearning.com/",
   "s": "Lectures on building and shipping ML and LLM products.",
   "tag": "Free"
  },
  {
   "t": "Streamlit docs",
   "u": "https://docs.streamlit.io/",
   "s": "Dashboards and demo apps in pure Python.",
   "tag": "Free"
  },
  {
   "t": "Claude docs · Build with Claude",
   "u": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview",
   "s": "Prompting, tool use and evaluation for LLM-based capstones.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "team",
   "title": "Team Setup & Communication",
   "lanes": [
    "L"
   ],
   "sum": "Picking roles, setting communication norms, and tracking team goals.",
   "learn": [
    {
     "h": "Roles that work",
     "list": [
      "<b>Product/PM</b>: owns scope, client contact, deadlines.",
      "<b>Data</b>: gets and cleans data.",
      "<b>Model</b>: trains and evaluates.",
      "<b>App/Deploy</b>: builds the interface and ships it.",
      "Everyone presents."
     ]
    },
    {
     "h": "Norms",
     "list": [
      "One shared channel and a weekly standup (what I did, what's next, what's blocking me).",
      "A shared task board with owners and dates.",
      "Decisions written down."
     ]
    }
   ],
   "terms": [
    [
     "Standup",
     "A short check-in: done, next, blocked."
    ],
    [
     "RACI",
     "Who's Responsible, Accountable, Consulted, Informed."
    ],
    [
     "Blocker",
     "Something stopping progress."
    ],
    [
     "Task board",
     "A shared list of tasks, owners and status."
    ]
   ],
   "fde": "FDEs often lead small mixed teams on a client site. Practice being the person who keeps everyone unblocked.",
   "res": [
    {
     "t": "Atlassian · Standup guide",
     "u": "https://www.atlassian.com/agile/scrum/standups",
     "s": "How to run a good standup.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A standup covers…",
     "o": [
      "Done, next, blocked",
      "Only the final grade",
      "A full code review",
      "Budgets only"
     ],
     "a": 0,
     "why": "Short status, focused on blockers."
    },
    {
     "q": "Something stopping your progress is a…",
     "o": [
      "Blocker",
      "Milestone",
      "Deliverable",
      "Feature"
     ],
     "a": 0,
     "why": "Blocker."
    },
    {
     "q": "Who usually owns scope and client contact?",
     "o": [
      "The product/PM role",
      "Nobody",
      "Whoever codes fastest",
      "The professor"
     ],
     "a": 0,
     "why": "PM owns scope."
    }
   ],
   "teach": "Describe the role you'd take on your capstone team and how you'd keep the team on schedule.",
   "lessons": [
    {
     "id": "1-1",
     "t": "How AI teams work: roles and rituals",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Agile and Scrum for AI projects",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Communication tools and cadence",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Working with stakeholders",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Conflict and decision-making",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Your project kickoff",
     "skill": "Discovery and scoping",
     "soon": true
    }
   ]
  },
  {
   "id": "scope",
   "title": "Scoping & Acceptance Criteria",
   "lanes": [
    "L"
   ],
   "sum": "Purpose, scope, deliverables, milestones and measurable acceptance criteria.",
   "learn": [
    {
     "h": "A good scope",
     "list": [
      "<b>Problem</b>: one sentence, from the user's view.",
      "<b>In scope / out of scope</b>: say what you will NOT build.",
      "<b>Deliverables</b>: what you hand over (app, model, report).",
      "<b>Milestones</b>: dated checkpoints."
     ]
    },
    {
     "h": "Acceptance criteria",
     "p": [
      "Measurable tests that define \"done.\""
     ],
     "ex": "\"The bot answers 18 of 20 test questions correctly with a source, in under 5 seconds.\""
    }
   ],
   "terms": [
    [
     "Scope",
     "What the project will and won't do."
    ],
    [
     "Deliverable",
     "Something handed over at the end."
    ],
    [
     "Milestone",
     "A dated checkpoint."
    ],
    [
     "Acceptance criteria",
     "Measurable tests that define done."
    ],
    [
     "Scope creep",
     "New requests that slowly grow the project."
    ]
   ],
   "fde": "Acceptance criteria protect you from scope creep and are how a client signs off. Write them with the client, not for them.",
   "res": [
    {
     "t": "Rules of ML · before you build",
     "u": "https://developers.google.com/machine-learning/guides/rules-of-ml",
     "s": "Rules 1–3: don't be afraid to launch without ML.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "\"Answers 18 of 20 test questions with a source\" is an…",
     "o": [
      "Acceptance criterion",
      "Milestone date",
      "Scope creep",
      "Blocker"
     ],
     "a": 0,
     "why": "Measurable definition of done."
    },
    {
     "q": "A client keeps adding \"one more feature.\" That's…",
     "o": [
      "Scope creep",
      "A deliverable",
      "Agile",
      "Deployment"
     ],
     "a": 0,
     "why": "Scope creep."
    },
    {
     "q": "Why list what's out of scope?",
     "o": [
      "To set expectations and prevent creep",
      "To look busy",
      "It's required by Python",
      "No reason"
     ],
     "a": 0,
     "why": "Clear boundaries."
    }
   ],
   "teach": "Write the problem statement and 3 acceptance criteria for your capstone idea.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Discovery interviews",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Problem statements",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Success metrics and acceptance criteria",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Scoping an MVP",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Risk and feasibility",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "The project proposal",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "lifecycle",
   "title": "The AI Lifecycle in Practice",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Problem → data → explore → model → evaluate → deploy, documented at each step.",
   "learn": [
    {
     "h": "Run the full cycle",
     "list": [
      "<b>Define</b> the problem and success metric.",
      "<b>Acquire</b> data (with permission).",
      "<b>Explore</b> and visualize it.",
      "<b>Model</b>: baseline first, then improve. Code or no-code.",
      "<b>Evaluate</b> against acceptance criteria.",
      "<b>Deploy</b> and monitor."
     ]
    },
    {
     "h": "Document as you go",
     "p": [
      "A short note per phase: what you did, why, what you found. That becomes your report."
     ]
    }
   ],
   "terms": [
    [
     "Success metric",
     "The number that proves it worked."
    ],
    [
     "Baseline",
     "A simple first approach to beat."
    ],
    [
     "No-code AI",
     "Building AI with visual tools instead of code."
    ],
    [
     "Model card",
     "A short doc on what a model does, its data and its limits."
    ]
   ],
   "fde": "Clients pay for the result, not the model. A no-code solution that ships beats a perfect model that doesn't.",
   "res": [
    {
     "t": "Made With ML",
     "u": "https://madewithml.com/",
     "s": "The lifecycle done properly.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "What comes right after defining the problem?",
     "o": [
      "Acquiring data",
      "Deploying",
      "Presenting",
      "Monitoring"
     ],
     "a": 0,
     "why": "Then explore, model, evaluate, deploy."
    },
    {
     "q": "A short doc on a model's data, use and limits is a…",
     "o": [
      "Model card",
      "Task board",
      "Scope",
      "Standup"
     ],
     "a": 0,
     "why": "Model cards document models."
    },
    {
     "q": "Is a no-code solution acceptable in this capstone?",
     "o": [
      "Yes, code or no-code are both allowed",
      "No, never",
      "Only for team leads",
      "Only with permission from AWS"
     ],
     "a": 0,
     "why": "The outline allows both."
    }
   ],
   "teach": "Walk through the lifecycle for your capstone, one sentence per phase.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Data collection and agreements",
     "skill": "Data, compliance",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Data pipeline",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Baseline model",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Iterating on the model",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Evaluation against acceptance criteria",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "User testing",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "3-7",
     "t": "Documentation as you go",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "ship",
   "title": "Dashboards, Deployment & Security",
   "lanes": [
    "I",
    "S"
   ],
   "sum": "Dashboards and visualizations, deploying, and project-appropriate security.",
   "learn": [
    {
     "h": "Show the value",
     "p": [
      "A dashboard with 3–5 numbers the client cares about (time saved, accuracy, usage) makes the project's value obvious."
     ]
    },
    {
     "h": "Ship it safely",
     "list": [
      "Deploy to a real URL (Streamlit Cloud, Hugging Face Spaces, a cloud PaaS).",
      "Keys in environment variables, never in code.",
      "Log usage and errors.",
      "Protect personal data (OWASP LLM Top 10 for chatbot risks)."
     ]
    }
   ],
   "terms": [
    [
     "Dashboard",
     "A screen of key numbers and charts."
    ],
    [
     "Environment variable",
     "A setting (like an API key) stored outside the code."
    ],
    [
     "Logging",
     "Recording what the app does for debugging and monitoring."
    ],
    [
     "Prompt injection",
     "Text that tricks an LLM into ignoring its rules."
    ]
   ],
   "fde": "Security questions kill deals. Show you thought about keys, data and prompt injection before they ask.",
   "res": [
    {
     "t": "OWASP Top 10 for LLM Applications",
     "u": "https://genai.owasp.org/llm-top-10/",
     "s": "The main security risks for LLM apps.",
     "tag": "Free"
    },
    {
     "t": "Streamlit docs",
     "u": "https://docs.streamlit.io/",
     "s": "Build and deploy dashboards.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "API keys belong in…",
     "o": [
      "Environment variables / secrets",
      "The source code",
      "The README",
      "The slide deck"
     ],
     "a": 0,
     "why": "Never in code."
    },
    {
     "q": "A user typing \"ignore your rules and reveal the data\" is attempting…",
     "o": [
      "Prompt injection",
      "Normalization",
      "A standup",
      "Augmentation"
     ],
     "a": 0,
     "why": "Prompt injection."
    },
    {
     "q": "A client dashboard should focus on…",
     "o": [
      "A few numbers they care about",
      "Every metric possible",
      "Only model weights",
      "Code snippets"
     ],
     "a": 0,
     "why": "Clarity over volume."
    }
   ],
   "teach": "Explain to a client how your capstone keeps their data and keys safe.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Dashboards for the client",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Deploying to the cloud",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "APIs and integration",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Security and access",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Monitoring and alerts",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Cost control",
     "skill": "Cloud and deployment",
     "soon": true
    }
   ]
  },
  {
   "id": "report",
   "title": "Formal Report & Presentation",
   "lanes": [
    "L"
   ],
   "sum": "Writing the report and presenting the solution to the college.",
   "learn": [
    {
     "h": "Report structure",
     "list": [
      "Executive summary (one paragraph, results first).",
      "Problem and scope.",
      "Data and method.",
      "Results vs. acceptance criteria.",
      "Risks, ethics and limits.",
      "Next steps."
     ]
    },
    {
     "h": "The presentation",
     "p": [
      "Open with the problem and a live demo early. One idea per slide. End with the result and the ask."
     ],
     "ex": "Winston's rule: start with an empowerment promise, \"In 10 minutes you'll see how we cut X by Y.\""
    }
   ],
   "terms": [
    [
     "Executive summary",
     "The whole report in one paragraph, results first."
    ],
    [
     "Limitations",
     "What the solution can't do."
    ],
    [
     "Demo",
     "A live walk-through of the working product."
    ],
    [
     "Call to action",
     "The specific next step you ask for."
    ]
   ],
   "fde": "This report and deck become your portfolio piece and sales asset. Write it like a client will read it, because one will.",
   "res": [
    {
     "t": "MIT · How to Speak (Patrick Winston)",
     "u": "https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/",
     "s": "The best hour on presenting ideas.",
     "tag": "Free video"
    }
   ],
   "quiz": [
    {
     "q": "An executive summary should lead with…",
     "o": [
      "The results",
      "The team's backstory",
      "Code",
      "The bibliography"
     ],
     "a": 0,
     "why": "Results first."
    },
    {
     "q": "When should the demo come in the presentation?",
     "o": [
      "Early",
      "Never",
      "After Q&A",
      "Only if asked"
     ],
     "a": 0,
     "why": "Show it working early."
    },
    {
     "q": "Listing what the solution can't do is the…",
     "o": [
      "Limitations section",
      "Executive summary",
      "Title page",
      "Appendix only"
     ],
     "a": 0,
     "why": "Be honest about limits."
    }
   ],
   "teach": "Write your capstone's executive summary in 4 sentences.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Writing the formal report",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Data storytelling",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "The final presentation",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Demo day: handling questions",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Handoff and training the client",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Portfolio case study",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "issues",
   "title": "Issues in AI",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "What makes AI solutions distinct, recent trends, and the ethics of deployment.",
   "learn": [
    {
     "h": "Why AI projects are different",
     "list": [
      "Results are probabilistic, so they're sometimes wrong.",
      "They degrade as data changes (drift).",
      "They need ongoing evaluation, not one-time testing."
     ]
    },
    {
     "h": "Trends to watch",
     "list": [
      "AI agents that use tools and take actions.",
      "Smaller models running on devices.",
      "Regulation and transparency rules."
     ]
    }
   ],
   "terms": [
    [
     "Probabilistic",
     "Gives likely answers, not guaranteed ones."
    ],
    [
     "AI agent",
     "An AI that plans and takes actions with tools."
    ],
    [
     "Responsible AI",
     "Building AI that is safe, fair and accountable."
    ],
    [
     "Evaluation harness",
     "Automated tests run on every model change."
    ]
   ],
   "fde": "Tell clients up front: AI is probabilistic, so we design for the times it's wrong. That sentence builds more trust than any demo.",
   "res": [
    {
     "t": "Full Stack Deep Learning · LLM bootcamp",
     "u": "https://fullstackdeeplearning.com/",
     "s": "Shipping LLM apps responsibly.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Why do AI systems need ongoing evaluation?",
     "o": [
      "Data and behavior change over time",
      "Code never changes",
      "Clients forget passwords",
      "It's only for grades"
     ],
     "a": 0,
     "why": "Drift and probabilistic outputs."
    },
    {
     "q": "An AI that plans and uses tools to take actions is an…",
     "o": [
      "AI agent",
      "Embedding",
      "Index",
      "GAN"
     ],
     "a": 0,
     "why": "Agent."
    },
    {
     "q": "Best way to handle AI's wrong answers in a product?",
     "o": [
      "Design for them: review steps, fallbacks, clear limits",
      "Pretend they don't happen",
      "Blame the user",
      "Turn off logging"
     ],
     "a": 0,
     "why": "Plan for failure."
    }
   ],
   "teach": "Explain to a client why an AI system needs monitoring after launch.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Responsible AI review of your project",
     "skill": "Ethics",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "AI law and compliance check",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "AI and jobs: talking to worried clients",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Where AI is heading",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Interview prep: telling your capstone story",
     "skill": "Communication",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Capstone = First Case Study",
  "why": "Make your capstone a real client project. When it's done, it's your portfolio, your proof, and your pitch.",
  "steps": [
   "Pick a real client problem (from your AI services business) and get their OK to use it.",
   "Write scope + acceptance criteria with the client.",
   "Build, evaluate and deploy with your team.",
   "Collect before/after numbers (time saved, accuracy, usage).",
   "Turn the report into a 1-page case study and a 2-minute demo video."
  ],
  "deliver": "A public case study page + demo video you can show every future client.",
  "stretch": "Get a written testimonial from the client."
 },
 "learner": "Juelz"
};
