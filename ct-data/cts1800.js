/* CTS 1800 · Web Page Development · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "cts1800",
 "name": "Web Page Development",
 "code": "CTS 1800",
 "term": "Fall 2027",
 "color": "#FF4FB0",
 "bg": "python",
 "title": [
  "Web",
  "Builder"
 ],
 "lede": "Build and ship websites, the front door of every AI product. <b>36 lessons in 5 units</b>, ending with a live site in your portfolio.",
 "why": [
  {
   "b": "For class",
   "s": "How the web works, HTML, CSS, JavaScript basics, publishing and maintaining a site."
  },
  {
   "b": "For the FDE job",
   "s": "Software lane: demos and client tools that look professional and work on phones."
  },
  {
   "b": "Your edge",
   "s": "You already ship pages with Claude. This makes you able to read, fix and own them."
  }
 ],
 "fde": {
  "big": "Clients judge AI by what they can click. An FDE who can put a clean, mobile-ready interface on a model ships demos in a day and gets the yes.",
  "lanes": {
   "S": "HTML, CSS and JavaScript for client-facing tools.",
   "I": "Hosting, domains and deployment.",
   "L": "Demos that sell the project in the meeting."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CTS1800%20Introduction%20to%20Web%20Page%20Design.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Prereq",
    "CGS 1060C"
   ],
   [
    "Counts as",
    "Program elective (CTS prefix)"
   ]
  ]
 },
 "path": [
  {
   "t": "MDN · Learn web development",
   "u": "https://developer.mozilla.org/en-US/docs/Learn",
   "s": "The web's official reference, with a full beginner path for HTML, CSS and JS.",
   "tag": "Free"
  },
  {
   "t": "freeCodeCamp · Responsive Web Design",
   "u": "https://www.freecodecamp.org/learn",
   "s": "Build projects step by step in the browser. Earn a free certification.",
   "tag": "Free · certificate"
  },
  {
   "t": "The Odin Project · Foundations",
   "u": "https://www.theodinproject.com/",
   "s": "Project-based full-stack path. Do Foundations during this class.",
   "tag": "Free"
  },
  {
   "t": "javascript.info",
   "u": "https://javascript.info/",
   "s": "The clearest modern JavaScript tutorial. Read Part 1.",
   "tag": "Free"
  },
  {
   "t": "web.dev · Learn CSS",
   "u": "https://web.dev/learn/css",
   "s": "Google's CSS course: layout, flexbox, grid, responsive design.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "web",
   "title": "How the Web Works",
   "lanes": [
    "I"
   ],
   "sum": "Internet vs. web, browsers, servers, HTTP, client-side vs. server-side.",
   "learn": [
    {
     "h": "The request loop",
     "list": [
      "You type a URL → DNS finds the server's address.",
      "Your <b>browser</b> (the client) sends an <b>HTTP request</b>.",
      "The <b>server</b> sends back HTML, CSS, JS and images.",
      "The browser draws the page."
     ]
    },
    {
     "h": "Client vs. server",
     "p": [
      "<b>Client-side</b> code runs in the browser (HTML, CSS, JavaScript). <b>Server-side</b> code runs on the server (Python, Node). AI calls usually go through a server so API keys stay secret."
     ]
    }
   ],
   "terms": [
    [
     "HTTP/HTTPS",
     "The protocol browsers and servers use (S = secure)."
    ],
    [
     "DNS",
     "Turns domain names into server addresses."
    ],
    [
     "Client-side",
     "Code that runs in the browser."
    ],
    [
     "Server-side",
     "Code that runs on the server."
    ],
    [
     "API key",
     "A secret password for a service. Never put it in front-end code."
    ]
   ],
   "fde": "Never ship a client's AI API key in browser JavaScript. Anyone can read it. Route calls through a server.",
   "res": [
    {
     "t": "MDN · How the web works",
     "u": "https://developer.mozilla.org/en-US/docs/Learn",
     "s": "The request–response cycle.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Where should an AI API key live?",
     "o": [
      "On the server",
      "In the HTML",
      "In browser JavaScript",
      "In the page title"
     ],
     "a": 0,
     "why": "Front-end code is public."
    },
    {
     "q": "DNS does what?",
     "o": [
      "Turns domain names into server addresses",
      "Styles pages",
      "Stores passwords",
      "Compresses images"
     ],
     "a": 0,
     "why": "It's the internet's phone book."
    },
    {
     "q": "JavaScript in the browser is…",
     "o": [
      "Client-side",
      "Server-side",
      "A database",
      "A DNS record"
     ],
     "a": 0,
     "why": "It runs on the client."
    }
   ],
   "teach": "Explain what happens when you type a URL, step by step, to a client.",
   "lessons": [
    {
     "id": "1-1",
     "t": "How the web works: clients, servers, HTTP",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Domains, DNS and hosting",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Your dev setup: VS Code and browser tools",
     "skill": "Tools",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Planning a site: users, goals, sitemap",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Accessibility from day one",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Wireframes and design basics",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "html",
   "title": "HTML Structure",
   "lanes": [
    "S"
   ],
   "sum": "Elements, semantic tags, links, images, forms and accessibility.",
   "learn": [
    {
     "h": "Elements",
     "p": [
      "HTML marks up content with tags: <code><h1></code> heading, <code><p></code> paragraph, <code><a href></code> link, <code><img alt></code> image, <code><button></code>.",
      "<b>Semantic</b> tags (<code>header, nav, main, section, footer</code>) describe meaning, which helps screen readers and search engines."
     ]
    },
    {
     "h": "Forms",
     "p": [
      "<code><form></code>, <code><input></code>, <code><label></code>, <code><textarea></code>: how users send info, like a chatbot box or a lead form."
     ]
    },
    {
     "h": "Accessibility",
     "list": [
      "Every image gets <code>alt</code> text.",
      "Every input gets a <code>label</code>.",
      "Use real buttons, not clickable divs."
     ]
    }
   ],
   "terms": [
    [
     "Element",
     "A piece of HTML, like a heading or link."
    ],
    [
     "Attribute",
     "Extra info on a tag, like href or alt."
    ],
    [
     "Semantic HTML",
     "Tags that describe meaning."
    ],
    [
     "alt text",
     "Image description for screen readers."
    ],
    [
     "Form",
     "Collects user input."
    ]
   ],
   "fde": "Accessible pages aren't optional for many clients (some face legal requirements). Build it right the first time.",
   "res": [
    {
     "t": "MDN · HTML basics",
     "u": "https://developer.mozilla.org/en-US/docs/Learn",
     "s": "Structuring content with HTML.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which tag makes a link?",
     "o": [
      "<a href=\"…\">",
      "<link-to>",
      "<p>",
      "<img>"
     ],
     "a": 0,
     "why": "Anchor tag with href."
    },
    {
     "q": "alt text on images is mainly for…",
     "o": [
      "Screen readers and accessibility",
      "Making images bigger",
      "SEO only",
      "Colors"
     ],
     "a": 0,
     "why": "It describes the image."
    },
    {
     "q": "<main> and <nav> are examples of…",
     "o": [
      "Semantic HTML",
      "CSS rules",
      "JavaScript functions",
      "Server code"
     ],
     "a": 0,
     "why": "They describe meaning."
    }
   ],
   "teach": "Explain semantic HTML and why it matters for a client's website.",
   "lessons": [
    {
     "id": "2-1",
     "t": "HTML structure and tags",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Text, links and images",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Lists and tables",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Forms",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Semantic HTML",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Media: video, audio and embeds",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-7",
     "t": "SEO basics",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "css",
   "title": "CSS & Responsive Design",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "Selectors, the box model, flexbox, grid, and mobile-first design.",
   "learn": [
    {
     "h": "Styling",
     "p": [
      "CSS = selector + rules: <code>.card { padding: 16px; border-radius: 12px; }</code>.",
      "<b>Box model</b>: content → padding → border → margin."
     ]
    },
    {
     "h": "Layout",
     "list": [
      "<b>Flexbox</b>: lay things in a row or column.",
      "<b>Grid</b>: rows and columns at once.",
      "<b>Media queries</b>: change layout by screen size."
     ]
    },
    {
     "h": "Mobile-first",
     "p": [
      "Design for the phone first, then add space for big screens. Your rule that everything must work on your phone is exactly this."
     ]
    }
   ],
   "terms": [
    [
     "Selector",
     "Picks which elements a rule styles."
    ],
    [
     "Box model",
     "Content, padding, border, margin."
    ],
    [
     "Flexbox",
     "One-direction layout system."
    ],
    [
     "CSS Grid",
     "Two-direction layout system."
    ],
    [
     "Media query",
     "CSS that applies at certain screen sizes."
    ]
   ],
   "fde": "You demo on your phone in person. Mobile-first CSS is how every client tool you build passes that test.",
   "res": [
    {
     "t": "web.dev · Learn CSS",
     "u": "https://web.dev/learn/css",
     "s": "Box model, flexbox, grid, responsive.",
     "tag": "Free"
    },
    {
     "t": "Flexbox Froggy",
     "u": "https://flexboxfroggy.com/",
     "s": "A game that teaches flexbox in 20 minutes.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Space inside a box, between content and border, is…",
     "o": [
      "Padding",
      "Margin",
      "Outline",
      "Grid"
     ],
     "a": 0,
     "why": "Padding is inside."
    },
    {
     "q": "CSS that changes layout on small screens uses…",
     "o": [
      "Media queries",
      "Alt text",
      "DNS",
      "APIs"
     ],
     "a": 0,
     "why": "@media rules."
    },
    {
     "q": "Mobile-first means…",
     "o": [
      "Design for phones first, then scale up",
      "Ignore phones",
      "Only build apps",
      "Use bigger fonts only"
     ],
     "a": 0,
     "why": "Start small, add for big screens."
    }
   ],
   "teach": "Explain the box model and mobile-first design using one of your own pages.",
   "lessons": [
    {
     "id": "3-1",
     "t": "CSS selectors and the cascade",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "The box model",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Typography and color",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Flexbox",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "CSS Grid",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Responsive design and media queries",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-7",
     "t": "Mobile-first design",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-8",
     "t": "Animations and transitions",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "js",
   "title": "JavaScript Basics",
   "lanes": [
    "S"
   ],
   "sum": "Variables, functions, objects, the DOM, events and fetch.",
   "learn": [
    {
     "h": "Same ideas as Python",
     "p": [
      "<code>let x = 5;</code>, <code>if</code>/<code>else</code>, loops, functions, arrays (like lists) and objects (like dictionaries). You already know the logic."
     ]
    },
    {
     "h": "The DOM and events",
     "p": [
      "The <b>DOM</b> is the page as objects JavaScript can change: <code>document.querySelector(\"#out\").textContent = \"Hi\";</code>.",
      "<b>Events</b> react to users: <code>btn.addEventListener(\"click\", run)</code>."
     ]
    },
    {
     "h": "Talking to APIs",
     "p": [
      "<code>fetch(\"/api/ask\", {method:\"POST\", body})</code> sends data to your server and gets the AI's answer back."
     ]
    }
   ],
   "terms": [
    [
     "DOM",
     "The page as objects JavaScript can read and change."
    ],
    [
     "Event listener",
     "Code that runs when something happens, like a click."
    ],
    [
     "fetch",
     "JavaScript's way to call an API."
    ],
    [
     "JSON",
     "The text format APIs use to send data."
    ],
    [
     "Object",
     "Key-value data, like a Python dictionary."
    ]
   ],
   "fde": "A text box + a button + fetch to your server = a working AI demo. That's most client prototypes.",
   "res": [
    {
     "t": "javascript.info · Part 1",
     "u": "https://javascript.info/",
     "s": "The language fundamentals.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A JavaScript object is most like a Python…",
     "o": [
      "Dictionary",
      "Tuple",
      "Set",
      "String"
     ],
     "a": 0,
     "why": "Key-value pairs."
    },
    {
     "q": "Running code when a button is clicked uses…",
     "o": [
      "An event listener",
      "A media query",
      "An alt tag",
      "DNS"
     ],
     "a": 0,
     "why": "Events trigger code."
    },
    {
     "q": "fetch() is used to…",
     "o": [
      "Call an API",
      "Style a page",
      "Add an image",
      "Create a database"
     ],
     "a": 0,
     "why": "It makes HTTP requests."
    }
   ],
   "teach": "Explain how a chatbot page sends a question and shows the answer, using DOM, events and fetch.",
   "lessons": [
    {
     "id": "4-1",
     "t": "JavaScript basics",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "The DOM: changing the page",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Events and interactivity",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Fetching data from APIs",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Adding an AI feature with an API",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Debugging in the browser",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-7",
     "t": "Storing data in the browser",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "ship",
   "title": "Publish & Maintain a Site",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "Hosting, domains, version control, testing and upkeep.",
   "learn": [
    {
     "h": "Getting it live",
     "list": [
      "Static hosting: GitHub Pages, Netlify, Vercel (free tiers).",
      "Buy a domain and point DNS to the host.",
      "HTTPS everywhere."
     ]
    },
    {
     "h": "Keeping it healthy",
     "list": [
      "<b>Git</b> tracks every change so you can roll back.",
      "Test on Chrome, Safari and a real phone.",
      "Check speed and accessibility with Lighthouse in Chrome DevTools."
     ]
    }
   ],
   "terms": [
    [
     "Hosting",
     "Where your site's files live online."
    ],
    [
     "Domain",
     "Your site's name, like jewlzworld.com."
    ],
    [
     "Git",
     "Version control: a history of every change."
    ],
    [
     "Lighthouse",
     "Chrome tool that scores speed, accessibility and SEO."
    ]
   ],
   "fde": "Hand clients a live link on their own domain, with the code in a repo they own. That's professional.",
   "res": [
    {
     "t": "GitHub Pages",
     "u": "https://pages.github.com/",
     "s": "Free hosting straight from a repo.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Version control that tracks every change is…",
     "o": [
      "Git",
      "DNS",
      "CSS",
      "HTTP"
     ],
     "a": 0,
     "why": "Git."
    },
    {
     "q": "A free tool to check speed and accessibility is…",
     "o": [
      "Lighthouse",
      "Excel",
      "NLTK",
      "Tableau"
     ],
     "a": 0,
     "why": "Built into Chrome DevTools."
    },
    {
     "q": "To point jewlzworld.com at your host, you edit…",
     "o": [
      "DNS records",
      "Alt text",
      "Media queries",
      "The DOM"
     ],
     "a": 0,
     "why": "DNS maps the domain."
    }
   ],
   "teach": "Walk a client through how their site goes live on their own domain and stays maintained.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Git and GitHub",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Deploying with GitHub Pages or Netlify",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Performance and Lighthouse",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Security basics for websites",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Maintaining and updating a client site",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Portfolio site launch",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "5-7",
     "t": "Analytics and measuring success",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-8",
     "t": "Handing a site off to a client",
     "skill": "Client communication",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "AI Demo Front End",
  "why": "Build the reusable front end you'll put on every client AI demo.",
  "steps": [
   "Hand-code a mobile-first page: header, input box, answer area, footer.",
   "Style it with CSS grid/flexbox and test it on your phone.",
   "Use fetch to call a small server endpoint (Python FastAPI or a serverless function).",
   "Keep the API key on the server only.",
   "Publish it on a free host under a real domain and run Lighthouse."
  ],
  "deliver": "A live, phone-ready demo template you can reskin for each client in an hour.",
  "stretch": "Hook it to your CAI 2300C chatbot."
 },
 "learner": "Juelz"
};
