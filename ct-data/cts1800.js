/* CTS 1800 · Web Page Development · Fall 2027 · built to LESSON_STANDARD.md (12/13/2026).
   36 lessons in 9 units: the 30 from master-trainer-drafts/CTS1800 plus a 6-lesson "Craft and tooling" unit (cts1800-build/craft-lessons.js) that folds in old-outline topics the drafts skip: editor + DevTools, Git/GitHub, type/color/motion, media + SEO, Lighthouse, localStorage.
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cts1800.*). When the syllabus arrives: set syllabus.loaded = true, fill syllabus.info, add SCHOOL tags. */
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
 "lede": "Build and ship websites, the front door of every AI product. <b>36 lessons in 9 units</b>: how the web works, HTML, CSS, JavaScript, running a site, daily tools, client skills and React/Next.js, ending with a live client rebuild in your portfolio.",
 "why": [
  {
   "b": "For class",
   "s": "How the web works, HTML, CSS, JavaScript basics, publishing, testing and maintaining a site."
  },
  {
   "b": "For the FDE job",
   "s": "Software lane: demos and client tools that look professional, work on phones and are handed off cleanly."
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
   "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development",
   "s": "The web's official reference, with a full beginner path for HTML, CSS and JS.",
   "tag": "Free",
   "start": {
    "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Browsing_the_web",
    "t": "Start with Browsing the web ›"
   }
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
   "title": "Web basics",
   "lanes": [
    "I"
   ],
   "sum": "How a page gets from a server to your screen, where the web came from, design basics for real people, and the ethics, law and security you owe a client.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "How a page gets from a server to your screen, where the web came from, design basics for real people, and the ethics, law and security you owe a client."
     ]
    }
   ],
   "terms": [
    [
     "URL",
     "The full address of a page, like https://example.com/menu.html."
    ],
    [
     "DNS",
     "The internet's address book."
    ],
    [
     "HTTP request",
     "A message that says \"give me this page\"."
    ],
    [
     "browser",
     "The app that shows web pages."
    ],
    [
     "server",
     "A computer that stores a site and sends it out when asked."
    ],
    [
     "HTML",
     "The language that structures a page."
    ],
    [
     "CSS",
     "The language that styles a page."
    ],
    [
     "JavaScript",
     "The language that makes pages react."
    ]
   ],
   "fde": "Know where a page comes from before you touch it, and never put a client AI key in browser code. Anyone can read it.",
   "res": [
    {
     "t": "MDN · Browsing the web",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Browsing_the_web",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · Web standards",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "W3C WAI · Introduction to Web Accessibility",
     "u": "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
     "s": "W3C Web Accessibility Initiative",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which part of a URL names the server?",
     "o": [
      "The domain",
      "The path",
      "The protocol",
      "The file extension"
     ],
     "a": 0,
     "why": "The domain, like example.com, points to the server."
    },
    {
     "q": "Which language gives a page its structure?",
     "o": [
      "SQL",
      "HTML",
      "CSS",
      "Python"
     ],
     "a": 1,
     "why": "HTML marks up headings, paragraphs and links."
    },
    {
     "q": "What should you write down before designing?",
     "o": [
      "The font",
      "The hosting price",
      "Audience and goal",
      "The color palette"
     ],
     "a": 2,
     "why": "Design serves who is using the site and why."
    },
    {
     "q": "Where must an API key never go?",
     "o": [
      "On a server",
      "In a secret store",
      "In an environment variable on the server",
      "In front-end page code"
     ],
     "a": 3,
     "why": "Browser code is readable by anyone."
    }
   ],
   "teach": "Explain what happens between typing a URL and seeing the page, in 5 sentences, to a client.",
   "lessons": [
    {
     "id": "1-1",
     "t": "How the web works: browser, server, URL",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client texts you: \"my site is down, fix it.\" Before you touch anything you need to know where a page actually comes from. A <b>browser</b> is the app that shows web pages. A <b>server</b> is a computer that stores a site and sends it out when asked.",
     "learn": [
      {
       "h": "The request loop",
       "p": [
        "You type a <b>URL</b> (the full address of a page, like https://example.com/menu.html).",
        "The browser asks a <b>DNS</b> service (the internet's address book) which server owns that name.",
        "The browser sends an <b>HTTP request</b> (a message that says \"give me this page\") to that server.",
        "The server replies with files: HTML, CSS, JavaScript, images. The browser draws them."
       ]
      },
      {
       "h": "Reading a URL",
       "p": [
        "<b>https</b> is the protocol (the rules for the conversation; the s means encrypted).",
        "<b>example.com</b> is the domain. <b>/menu.html</b> is the path to one file on that server."
       ]
      }
     ],
     "worked": {
      "setup": "Name the three parts of https://shop.test/cart.html.",
      "steps": [
       {
        "do": "https is the protocol",
        "why": "The first part says how browser and server talk."
       },
       {
        "do": "shop.test is the domain",
        "why": "It names the server."
       },
       {
        "do": "/cart.html is the path",
        "why": "It names the file."
       }
      ],
      "result": "Protocol https, domain shop.test, path /cart.html."
     },
     "turn": {
      "q": "What do you call the app that sends the request and draws the page? One word.",
      "a": [
       "browser"
      ],
      "hint": "It is the app you open to visit sites.",
      "sol": "The browser (the client) makes the request."
     },
     "field": {
      "client": "Triage",
      "ask": "A client says the site is down. You check whether the domain resolves, whether the server answers, then whether the page files are right. Knowing the loop tells you where to look first."
     },
     "explain": "Explain to a client, in three sentences, what happens between typing a URL and seeing the page.",
     "quiz": [
      {
       "q": "Which part of a URL names the server?",
       "o": [
        "The domain",
        "The path",
        "The protocol",
        "The file extension"
       ],
       "a": 0,
       "why": "The domain, like example.com, points to the server."
      },
      {
       "q": "What does DNS do?",
       "o": [
        "Compresses images",
        "Turns a domain name into a server address",
        "Colors the page",
        "Encrypts passwords"
       ],
       "a": 1,
       "why": "DNS is the address book of the internet."
      },
      {
       "q": "What does the server send back to a browser?",
       "o": [
        "A screenshot",
        "A browser",
        "Files such as HTML, CSS and images",
        "Only a phone number"
       ],
       "a": 2,
       "why": "The browser builds the page from those files."
      },
      {
       "q": "The s in https means...",
       "o": [
        "Slow",
        "Server",
        "Static",
        "Encrypted connection"
       ],
       "a": 3,
       "why": "https encrypts traffic between browser and server."
      },
      {
       "q": "In a request, the browser is the...",
       "o": [
        "Client",
        "Server",
        "Domain",
        "Host"
       ],
       "a": 0,
       "why": "The one asking is the client."
      }
     ],
     "best": {
      "t": "MDN · Browsing the web",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Browsing_the_web",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.1_1",
     "cards": [
      [
       "URL",
       "The full address of a page, like https://example.com/menu.html."
      ],
      [
       "DNS",
       "The internet's address book."
      ],
      [
       "HTTP request",
       "A message that says \"give me this page\"."
      ],
      [
       "browser",
       "The app that shows web pages."
      ],
      [
       "server",
       "A computer that stores a site and sends it out when asked."
      ]
     ],
     "img": "media/lesson-cts1800-1-1.jpg",
     "imgAlt": "A brass pneumatic tube system with a sealed canister arriving at a wooden desk"
    },
    {
     "id": "1-2",
     "t": "History and who builds the web",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Communication",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "A client asks why their 2012 site looks broken on a phone. The answer is history: the web changed a lot, and old tools and habits still sit inside many sites you will inherit.",
     "learn": [
      {
       "h": "Short version",
       "p": [
        "The web started as linked text documents shared between researchers. <b>HTML</b> (the language that structures a page) came first.",
        "<b>CSS</b> (the language that styles a page) was added so looks could live apart from content. <b>JavaScript</b> (the language that makes pages react) came later.",
        "Standards bodies and browser makers agree on how these work, so one page works in many browsers."
       ]
      },
      {
       "h": "Who builds sites today",
       "p": [
        "<b>Front-end</b> developers build what the browser shows. <b>Back-end</b> developers build the server side. <b>Designers</b> plan how it looks and feels. An FDE often does a bit of all three for one client."
       ]
      }
     ],
     "worked": {
      "setup": "Which job would change the button color on a page?",
      "steps": [
       {
        "do": "Button color is looks",
        "why": "Looks are styled by CSS."
       },
       {
        "do": "That is front-end work",
        "why": "The browser shows it."
       },
       {
        "do": "Answer: a front-end developer, using CSS",
        "why": "No server change is needed."
       }
      ],
      "result": "Front-end developer, with CSS."
     },
     "turn": {
      "q": "What language styles a page? Type its short name.",
      "a": [
       "css"
      ],
      "hint": "It stands for Cascading Style Sheets.",
      "sol": "CSS styles the page."
     },
     "field": {
      "client": "Inherited sites",
      "ask": "Many FDE jobs start with an old site. You read its history in its code: old tags, old layout tricks. You explain what to keep and what to replace."
     },
     "explain": "In your own words, what are HTML, CSS and JavaScript each in charge of?",
     "quiz": [
      {
       "q": "Which language gives a page its structure?",
       "o": [
        "SQL",
        "HTML",
        "CSS",
        "Python"
       ],
       "a": 1,
       "why": "HTML marks up headings, paragraphs and links."
      },
      {
       "q": "Which language styles a page?",
       "o": [
        "Bash",
        "JSON",
        "CSS",
        "HTML"
       ],
       "a": 2,
       "why": "CSS handles colors, spacing and layout."
      },
      {
       "q": "Which language makes a page react when you click?",
       "o": [
        "HTML",
        "CSS",
        "Markdown",
        "JavaScript"
       ],
       "a": 3,
       "why": "JavaScript runs in the browser."
      },
      {
       "q": "Who mainly builds what the browser shows?",
       "o": [
        "Front-end developer",
        "Database admin",
        "Network cable installer",
        "Hosting salesperson"
       ],
       "a": 0,
       "why": "Front-end covers the visible page."
      },
      {
       "q": "Why do standards matter?",
       "o": [
        "They are only for designers",
        "One page can work in many browsers",
        "They make pages slower",
        "They remove the need for HTML"
       ],
       "a": 1,
       "why": "Shared rules let different browsers agree."
      }
     ],
     "best": {
      "t": "MDN · Web standards",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.1_2",
     "cards": [
      [
       "HTML",
       "The language that structures a page."
      ],
      [
       "CSS",
       "The language that styles a page."
      ],
      [
       "JavaScript",
       "The language that makes pages react."
      ],
      [
       "Front-end",
       "Front-end developers build what the browser shows."
      ],
      [
       "Back-end",
       "Back-end developers build the server side."
      ]
     ],
     "img": "media/lesson-cts1800-1-2.jpg",
     "imgAlt": "A glass case of old brass instruments and early typewriters in a quiet museum room"
    },
    {
     "id": "1-3",
     "t": "Design basics: audience, usability, accessibility",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A bakery owner wants a site \"like Apple's.\" You ask one question first: who visits and what do they need to do? Most visitors want hours, a menu and a phone number, fast, on a phone.",
     "learn": [
      {
       "h": "Start with people",
       "p": [
        "<b>Audience</b> means who will use the site. <b>Goal</b> means what they need to do. Write both before you design.",
        "<b>Usability</b> means how easily people reach their goal. Clear labels, big tap targets, short paths."
       ]
      },
      {
       "h": "Accessibility",
       "p": [
        "<b>Accessibility</b> means people with disabilities can use the site: screen readers, keyboard-only use, enough color contrast, text alternatives for images.",
        "It is part of good design, not an extra. Build it in from the first page."
       ]
      }
     ],
     "worked": {
      "setup": "A page has a gray button with light gray text. What is the usability problem?",
      "steps": [
       {
        "do": "Check contrast",
        "why": "Light on light is hard to read."
       },
       {
        "do": "This hurts low-vision users and everyone in sunlight",
        "why": "Accessibility and usability overlap."
       },
       {
        "do": "Fix it",
        "why": "Use a darker text color."
       }
      ],
      "result": "Low color contrast. Use dark text on the light button."
     },
     "turn": {
      "q": "A picture of the bakery front needs a text description for screen readers. What is that description attribute called? Type the attribute name.",
      "a": [
       "alt"
      ],
      "hint": "It is a three-letter word in the img tag.",
      "sol": "The alt attribute holds the text alternative."
     },
     "field": {
      "client": "Discovery call",
      "ask": "First call with a client: you ask who their visitors are and what they must do. That one answer decides the whole page plan."
     },
     "explain": "Describe the audience and one goal for a site you know.",
     "quiz": [
      {
       "q": "What should you write down before designing?",
       "o": [
        "The font",
        "The hosting price",
        "Audience and goal",
        "The color palette"
       ],
       "a": 2,
       "why": "Design serves who is using the site and why."
      },
      {
       "q": "Which helps screen reader users?",
       "o": [
        "Auto-playing sound",
        "Tiny text",
        "Images of text only",
        "Text alternatives for images"
       ],
       "a": 3,
       "why": "Screen readers read text, not pictures."
      },
      {
       "q": "Usability means...",
       "o": [
        "How easily people reach their goal",
        "How pretty it is",
        "How fast you type",
        "How many pages exist"
       ],
       "a": 0,
       "why": "It is about ease of use."
      },
      {
       "q": "Accessibility is best...",
       "o": [
        "Only for government sites",
        "Built in from the start",
        "Added the day before launch",
        "Skipped for small sites"
       ],
       "a": 1,
       "why": "Retrofitting costs more."
      },
      {
       "q": "Which is a keyboard accessibility need?",
       "o": [
        "Hover-only tooltips",
        "Drag only",
        "Every control reachable without a mouse",
        "Mouse-only menus"
       ],
       "a": 2,
       "why": "Some users never use a mouse."
      }
     ],
     "best": {
      "t": "W3C WAI · Introduction to Web Accessibility",
      "u": "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
      "by": "W3C Web Accessibility Initiative",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "20SHvU2PKsM",
       "t": "Introduction to Web Accessibility and W3C Standards",
       "by": "W3C Web Accessibility Initiative"
      }
     },
     "refresh": "cts1800.1_3",
     "cards": [
      [
       "Audience",
       "Who will use the site."
      ],
      [
       "Goal",
       "What they need to do."
      ],
      [
       "Usability",
       "How easily people reach their goal."
      ],
      [
       "Accessibility",
       "People with disabilities can use the site: screen readers, keyboard-only use, enough color contrast, text alternatives for images."
      ]
     ],
     "img": "media/lesson-cts1800-1-3.jpg",
     "imgAlt": "A drafting table with a hand sketching a layout on graph paper beside a brass ruler"
    },
    {
     "id": "1-4",
     "t": "Ethics, law and security basics",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Quality control",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client asks you to copy a competitor's photos and hide their \"cookies\" notice. You need to know why both are bad ideas before you say yes to anything.",
     "learn": [
      {
       "h": "Ethics",
       "p": [
        "Be honest with clients about what you can deliver. Do not copy others' work. Do not collect data you do not need.",
        "Tell visitors what you collect and why. People should know when they are being tracked."
       ]
      },
      {
       "h": "Security basics",
       "p": [
        "<b>HTTPS</b> encrypts the connection. Use it everywhere.",
        "Never put passwords or API keys in a page's code. Anyone can read what the browser receives.",
        "Never trust form input. Treat it as unsafe until checked on the server."
       ]
      }
     ],
     "worked": {
      "setup": "A teammate hard-codes an API key in a script tag. What is wrong?",
      "steps": [
       {
        "do": "The browser downloads every script",
        "why": "Visitors can open it and read the key."
       },
       {
        "do": "A stolen key can be used by others",
        "why": "It may cost money or leak data."
       },
       {
        "do": "Fix: keep the key on a server",
        "why": "The page asks your server, which holds the key."
       }
      ],
      "result": "The key is public. Move it to the server."
     },
     "turn": {
      "q": "Should passwords be stored in plain text in front-end code? Answer yes or no.",
      "a": [
       "no"
      ],
      "hint": "Anyone can view the code.",
      "sol": "No. Front-end code is public."
     },
     "field": {
      "client": "Trust",
      "ask": "Clients hand you their brand and their customers' data. Honest scoping and safe defaults are what get you rehired."
     },
     "explain": "List two things you would refuse to do on a client site and why.",
     "quiz": [
      {
       "q": "Where must an API key never go?",
       "o": [
        "On a server",
        "In a secret store",
        "In an environment variable on the server",
        "In front-end page code"
       ],
       "a": 3,
       "why": "Browser code is readable by anyone."
      },
      {
       "q": "What does HTTPS give you?",
       "o": [
        "An encrypted connection",
        "Faster images",
        "Better colors",
        "Free hosting"
       ],
       "a": 0,
       "why": "It protects data in transit."
      },
      {
       "q": "Form input should be treated as...",
       "o": [
        "Pre-approved",
        "Untrusted until checked",
        "Always safe",
        "Only dangerous on phones"
       ],
       "a": 1,
       "why": "Attackers can send anything."
      },
      {
       "q": "Copying a competitor's photos without permission is...",
       "o": [
        "Required",
        "Free marketing",
        "An IP and trust problem",
        "Standard practice"
       ],
       "a": 2,
       "why": "It can be infringement and damages trust."
      },
      {
       "q": "Tracking visitors should be...",
       "o": [
        "Hidden",
        "Done for every field possible",
        "Skipped only on weekends",
        "Disclosed"
       ],
       "a": 3,
       "why": "Be open about data collection."
      }
     ],
     "best": {
      "t": "MDN · Web security",
      "u": "https://developer.mozilla.org/en-US/docs/Web/Security",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.1_4",
     "cards": [
      [
       "HTTPS",
       "HTTPS encrypts the connection."
      ]
     ],
     "img": "media/lesson-cts1800-1-4.jpg",
     "imgAlt": "A brass padlock on a leather ledger beside a wax seal and a quill"
    }
   ]
  },
  {
   "id": "html",
   "title": "HTML",
   "lanes": [
    "I"
   ],
   "sum": "Page structure, text, lists and images, links and navigation, files and paths, and tables (and why they are not for layout).",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Page structure, text, lists and images, links and navigation, files and paths, and tables (and why they are not for layout)."
     ]
    }
   ],
   "terms": [
    [
     "tags",
     "Words in angle brackets."
    ],
    [
     "HTML",
     "HTML uses tags (words in angle brackets) to label content."
    ],
    [
     "alt",
     "The text description for people who cannot see it."
    ],
    [
     "src",
     "Src is the file, alt is the text description for people who cannot see it."
    ],
    [
     "href",
     "Where it goes."
    ],
    [
     "relative",
     "A relative link points to a file on your own site (menu.html)."
    ],
    [
     "absolute",
     "An absolute link has the full address (https://example.com)."
    ],
    [
     "path",
     "A path says where a file is."
    ]
   ],
   "fde": "Clean structure is the base of every client page, and the first thing you read when you inherit someone else site.",
   "res": [
    {
     "t": "MDN · Structuring documents",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · HTML images",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · Creating links",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_hyperlinks",
     "s": "MDN Web Docs",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Where does visible content go?",
     "o": [
      "meta",
      "body",
      "head",
      "title"
     ],
     "a": 1,
     "why": "The body is the visible page."
    },
    {
     "q": "How many h1 tags should a page normally have?",
     "o": [
      "Zero",
      "As many as images",
      "One",
      "Six"
     ],
     "a": 2,
     "why": "One main heading names the page."
    },
    {
     "q": "What does href hold?",
     "o": [
      "The link color",
      "The link size",
      "The alt text",
      "The link destination"
     ],
     "a": 3,
     "why": "Where the link goes."
    },
    {
     "q": "index.html is usually...",
     "o": [
      "The default home page of a folder",
      "A backup file",
      "A style sheet",
      "An image"
     ],
     "a": 0,
     "why": "Servers serve it by default."
    },
    {
     "q": "Tables are best for...",
     "o": [
      "Fonts",
      "Data in rows and columns",
      "Page layout",
      "Backgrounds"
     ],
     "a": 1,
     "why": "Tables show data."
    }
   ],
   "teach": "Explain why a page is built from structure first and style second, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Page structure",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Your first client page needs to work in every browser. That starts with a skeleton every HTML page shares.",
     "learn": [
      {
       "h": "The skeleton",
       "p": [
        "<b>HTML</b> uses <b>tags</b> (words in angle brackets) to label content. Most tags come in pairs: an opening tag and a closing tag with a slash.",
        "Every page has <code><!doctype html></code>, an <code><html></code> element, a <code><head></code> (info about the page, like its title) and a <code><body></code> (what visitors see)."
       ]
      },
      {
       "h": "Meaningful sections",
       "p": [
        "Use <code><header></code>, <code><nav></code>, <code><main></code> and <code><footer></code> instead of generic boxes. They tell browsers and screen readers what each area is."
       ]
      }
     ],
     "worked": {
      "setup": "Where does the page title shown in the browser tab go?",
      "steps": [
       {
        "do": "The title describes the whole page",
        "why": "It is info about the page, not visible content."
       },
       {
        "do": "Info about a page lives in head",
        "why": "So title goes inside head."
       }
      ],
      "result": "<head><title>Cafe Luna</title></head>"
     },
     "turn": {
      "q": "Which tag holds everything visitors see? Type it with angle brackets, like <x>.",
      "a": [
       "<body>",
       "body"
      ],
      "hint": "It is the other main part besides head.",
      "sol": "<body> holds the visible content."
     },
     "field": {
      "client": "Handoff",
      "ask": "A clean skeleton lets the next developer find things. Clients change vendors; readable code protects them."
     },
     "explain": "Sketch the skeleton of a page from memory and say what each part is for.",
     "quiz": [
      {
       "q": "Where does visible content go?",
       "o": [
        "meta",
        "body",
        "head",
        "title"
       ],
       "a": 1,
       "why": "The body is the visible page."
      },
      {
       "q": "Which tag shows the browser tab title?",
       "o": [
        "header",
        "nav",
        "title",
        "h1"
       ],
       "a": 2,
       "why": "title lives inside head."
      },
      {
       "q": "Why use main and nav instead of div for everything?",
       "o": [
        "They make text bigger",
        "They are required for CSS",
        "They load faster",
        "They describe each area to browsers and screen readers"
       ],
       "a": 3,
       "why": "Meaning helps assistive tools."
      },
      {
       "q": "A closing tag looks like...",
       "o": [
        "</p>",
        "<p/>",
        "<p>>",
        "p/"
       ],
       "a": 0,
       "why": "A slash starts the closing tag."
      },
      {
       "q": "What does doctype html do?",
       "o": [
        "Sets the language to Spanish",
        "Tells the browser to use modern HTML rules",
        "Adds a title",
        "Links CSS"
       ],
       "a": 1,
       "why": "It switches on standard mode."
      }
     ],
     "best": {
      "t": "MDN · Structuring documents",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "kUMe1FH4CHE",
       "start": 55,
       "end": 1742,
       "t": "Learn HTML – Full Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.2_1",
     "cards": [
      [
       "tags",
       "Words in angle brackets."
      ],
      [
       "HTML",
       "HTML uses tags (words in angle brackets) to label content."
      ]
     ],
     "img": "media/lesson-cts1800-2-1.jpg",
     "imgAlt": "A wooden architect's scale model of a house frame with beams and no walls, on a leather desk"
    },
    {
     "id": "2-2",
     "t": "Text, lists and images",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A restaurant needs a menu page: headings, a list of dishes and a photo. These are the three tags you will use every single week.",
     "learn": [
      {
       "h": "Text",
       "p": [
        "<code><h1></code> to <code><h6></code> are headings. Use one h1 per page, then h2 and h3 in order. <code><p></code> is a paragraph.",
        "Headings are an outline, not a font size. Size comes from CSS."
       ]
      },
      {
       "h": "Lists and images",
       "p": [
        "<code><ul></code> is a bulleted list, <code><ol></code> a numbered one, <code><li></code> one item.",
        "<code><img src=\"cake.jpg\" alt=\"Chocolate cake slice\"></code> shows a picture. <b>src</b> is the file, <b>alt</b> is the text description for people who cannot see it."
       ]
      }
     ],
     "worked": {
      "setup": "Mark up a two-item menu list.",
      "steps": [
       {
        "do": "Pick the list type",
        "why": "Order does not matter, so ul."
       },
       {
        "do": "Wrap each item in li",
        "why": "li means list item."
       }
      ],
      "result": "<ul><li>Soup</li><li>Salad</li></ul>"
     },
     "turn": {
      "q": "What attribute gives an image its text description? Type it.",
      "a": [
       "alt"
      ],
      "hint": "Three letters.",
      "sol": "alt"
     },
     "field": {
      "client": "Content entry",
      "ask": "Clients send menus in Word. You turn them into real headings and lists so they are searchable and accessible."
     },
     "explain": "Explain the difference between a heading's level and its size.",
     "quiz": [
      {
       "q": "How many h1 tags should a page normally have?",
       "o": [
        "Zero",
        "As many as images",
        "One",
        "Six"
       ],
       "a": 2,
       "why": "One main heading names the page."
      },
      {
       "q": "Which tag makes a numbered list?",
       "o": [
        "ul",
        "li",
        "nl",
        "ol"
       ],
       "a": 3,
       "why": "ol is ordered list."
      },
      {
       "q": "What is src?",
       "o": [
        "The file path of the image",
        "The color",
        "The alt text",
        "The size"
       ],
       "a": 0,
       "why": "It points to the file."
      },
      {
       "q": "Why not use h3 just to get smaller text?",
       "o": [
        "It deletes the page",
        "Headings are an outline; use CSS for size",
        "h3 is banned",
        "It breaks the server"
       ],
       "a": 1,
       "why": "Structure and style are separate."
      },
      {
       "q": "li must live inside...",
       "o": [
        "title",
        "img",
        "ul or ol",
        "p"
       ],
       "a": 2,
       "why": "List items belong to a list."
      }
     ],
     "best": {
      "t": "MDN · HTML images",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "kUMe1FH4CHE",
       "start": 1742,
       "end": 3595,
       "t": "Learn HTML – Full Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.2_2",
     "cards": [
      [
       "alt",
       "The text description for people who cannot see it."
      ],
      [
       "src",
       "Src is the file, alt is the text description for people who cannot see it."
      ]
     ],
     "img": "media/lesson-cts1800-2-2.jpg",
     "imgAlt": "A letterpress tray of brass type beside a printed menu card and a small plate of pastries"
    },
    {
     "id": "2-3",
     "t": "Links and navigation",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Visitors leave when they cannot find the phone number. Links and menus are how they move around, so they get tested first.",
     "learn": [
      {
       "h": "Links",
       "p": [
        "<code><a href=\"menu.html\">Menu</a></code> makes a link. <b>href</b> is where it goes.",
        "A <b>relative</b> link points to a file on your own site (menu.html). An <b>absolute</b> link has the full address (https://example.com).",
        "Use <code><nav></code> around your main menu."
       ]
      },
      {
       "h": "Good link habits",
       "p": [
        "Link text should make sense alone. Write \"See the menu,\" not \"click here.\"",
        "Check every link works. Broken links frustrate visitors and look careless."
       ]
      }
     ],
     "worked": {
      "setup": "Link the words Contact us to contact.html.",
      "steps": [
       {
        "do": "Use the a tag",
        "why": "a is for anchor, a link."
       },
       {
        "do": "href holds the destination",
        "why": "The text goes between the tags."
       }
      ],
      "result": "<a href=\"contact.html\">Contact us</a>"
     },
     "turn": {
      "q": "Which attribute sets a link's destination? Type it.",
      "a": [
       "href"
      ],
      "hint": "Four letters.",
      "sol": "href"
     },
     "field": {
      "client": "Launch checklist",
      "ask": "Link checking is on every launch list. It is quick and clients notice when it is skipped."
     },
     "explain": "Rewrite three bad link labels so they work without surrounding text.",
     "quiz": [
      {
       "q": "What does href hold?",
       "o": [
        "The link color",
        "The link size",
        "The alt text",
        "The link destination"
       ],
       "a": 3,
       "why": "Where the link goes."
      },
      {
       "q": "A link to another site's full URL is...",
       "o": [
        "Absolute",
        "Relative",
        "Hidden",
        "Local"
       ],
       "a": 0,
       "why": "Full address means absolute."
      },
      {
       "q": "Better link text is...",
       "o": [
        "Link",
        "See the menu",
        "Click here",
        "Here"
       ],
       "a": 1,
       "why": "It makes sense out of context."
      },
      {
       "q": "Main menu links are usually wrapped in...",
       "o": [
        "head",
        "title",
        "nav",
        "footer"
       ],
       "a": 2,
       "why": "nav marks navigation."
      },
      {
       "q": "Why check for broken links?",
       "o": [
        "They speed up the site",
        "They are invisible",
        "Browsers fix them",
        "They frustrate visitors and hurt trust"
       ],
       "a": 3,
       "why": "A dead link is a dead end."
      }
     ],
     "best": {
      "t": "MDN · Creating links",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_hyperlinks",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "kUMe1FH4CHE",
       "start": 3595,
       "end": 5438,
       "t": "Learn HTML – Full Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.2_3",
     "cards": [
      [
       "href",
       "Where it goes."
      ],
      [
       "relative",
       "A relative link points to a file on your own site (menu.html)."
      ],
      [
       "absolute",
       "An absolute link has the full address (https://example.com)."
      ]
     ],
     "img": "media/lesson-cts1800-2-3.jpg",
     "imgAlt": "A brass compass on an antique map with a thread tracing a route between two pins"
    },
    {
     "id": "2-4",
     "t": "Files, folders and paths",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "You upload a site and every image is broken. Nine times out of ten the cause is a wrong path.",
     "learn": [
      {
       "h": "Organize first",
       "p": [
        "Keep one folder per site. Inside, use simple names: <code>index.html</code>, <code>css/</code>, <code>images/</code>.",
        "Use lowercase and no spaces in file names. Some servers care about capital letters."
       ]
      },
      {
       "h": "Paths",
       "p": [
        "A <b>path</b> says where a file is. <code>images/cake.jpg</code> means: from this page's folder, go into images, find cake.jpg.",
        "<code>../</code> means go up one folder. <code>/</code> at the start means start from the site's root."
       ]
      }
     ],
     "worked": {
      "setup": "A page in /blog/post.html needs /images/logo.png. Write a relative path.",
      "steps": [
       {
        "do": "Go up one folder from blog",
        "why": "../ leaves blog."
       },
       {
        "do": "Then into images",
        "why": "../images/logo.png"
       }
      ],
      "result": "../images/logo.png"
     },
     "turn": {
      "q": "What two characters mean go up one folder? Type them.",
      "a": [
       "../"
      ],
      "hint": "Two dots and a slash.",
      "sol": "../"
     },
     "field": {
      "client": "Handoff",
      "ask": "A tidy folder layout lets a client or colleague update the site without you."
     },
     "explain": "Draw the folder tree for a five-page site.",
     "quiz": [
      {
       "q": "index.html is usually...",
       "o": [
        "The default home page of a folder",
        "A backup file",
        "A style sheet",
        "An image"
       ],
       "a": 0,
       "why": "Servers serve it by default."
      },
      {
       "q": "../ means...",
       "o": [
        "Go home",
        "Go up one folder",
        "Go into images",
        "Delete a file"
       ],
       "a": 1,
       "why": "Two dots means parent."
      },
      {
       "q": "Best file names are...",
       "o": [
        "With emojis",
        "Very long",
        "Lowercase, no spaces",
        "Anything"
       ],
       "a": 2,
       "why": "They avoid server surprises."
      },
      {
       "q": "A broken image is most often caused by...",
       "o": [
        "A slow phone",
        "A short title",
        "Too many links",
        "A wrong path"
       ],
       "a": 3,
       "why": "The file is not where the path says."
      },
      {
       "q": "Which folder holds pictures in a tidy site?",
       "o": [
        "images",
        "head",
        "body",
        "nav"
       ],
       "a": 0,
       "why": "A simple, standard name."
      }
     ],
     "best": {
      "t": "MDN · Dealing with files",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.2_4",
     "cards": [
      [
       "path",
       "A path says where a file is."
      ]
     ],
     "img": "media/lesson-cts1800-2-4.jpg",
     "imgAlt": "An antique wooden filing cabinet with labeled brass drawer pulls, one drawer open"
    },
    {
     "id": "2-5",
     "t": "Tables, and why layout is not their job",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "Old sites used tables to place everything on the page. You will meet that code. Tables are still right for one thing: data.",
     "learn": [
      {
       "h": "What tables are for",
       "p": [
        "A <b>table</b> shows rows and columns of data, like a price list or schedule.",
        "Tags: <code><table></code>, <code><tr></code> (row), <code><th></code> (header cell), <code><td></code> (data cell)."
       ]
      },
      {
       "h": "Not for layout",
       "p": [
        "Old sites cut pages into table cells to position things. That breaks on phones and confuses screen readers.",
        "Use CSS (flexbox and grid) for layout. Your school's course may mention table layouts; know them to read old code, then build with CSS."
       ]
      }
     ],
     "worked": {
      "setup": "Which tag is a header cell?",
      "steps": [
       {
        "do": "th means table header",
        "why": "It labels a column or row."
       },
       {
        "do": "td is a normal data cell",
        "why": "It holds the data."
       }
      ],
      "result": "th"
     },
     "turn": {
      "q": "Which tag makes one table row? Type it without brackets.",
      "a": [
       "tr"
      ],
      "hint": "Two letters, t then r.",
      "sol": "tr"
     },
     "field": {
      "client": "Legacy rescue",
      "ask": "Inherited sites often use table layouts. Spotting them tells you the page needs a rebuild, not a patch."
     },
     "explain": "Explain to a client why their table-based layout is hard to use on a phone.",
     "quiz": [
      {
       "q": "Tables are best for...",
       "o": [
        "Fonts",
        "Data in rows and columns",
        "Page layout",
        "Backgrounds"
       ],
       "a": 1,
       "why": "Tables show data."
      },
      {
       "q": "th is...",
       "o": [
        "A row",
        "A link",
        "A header cell",
        "A table"
       ],
       "a": 2,
       "why": "It labels cells."
      },
      {
       "q": "Layout today should use...",
       "o": [
        "Tables",
        "Images",
        "Frames",
        "CSS flexbox and grid"
       ],
       "a": 3,
       "why": "CSS is built for layout."
      },
      {
       "q": "Why avoid table layouts?",
       "o": [
        "They break on phones and confuse screen readers",
        "They are too fast",
        "They need Python",
        "They are illegal"
       ],
       "a": 0,
       "why": "They are not responsive or semantic."
      },
      {
       "q": "tr stands for...",
       "o": [
        "Type render",
        "Table row",
        "Text raw",
        "Top right"
       ],
       "a": 1,
       "why": "One row of cells."
      }
     ],
     "best": {
      "t": "MDN · HTML table element",
      "u": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "kUMe1FH4CHE",
       "start": 8693,
       "end": 9642,
       "t": "Learn HTML – Full Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.2_5",
     "cards": [
      [
       "table",
       "A table shows rows and columns of data, like a price list or schedule."
      ]
     ],
     "img": "media/lesson-cts1800-2-5.jpg",
     "imgAlt": "A hand-ruled ledger with neat columns and rows under a brass lamp"
    }
   ]
  },
  {
   "id": "css",
   "title": "CSS",
   "lanes": [
    "I"
   ],
   "sum": "Selectors and rules, where CSS lives, the box model, flexbox and grid, responsive design for phones, and reusing templates.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Selectors and rules, where CSS lives, the box model, flexbox and grid, responsive design for phones, and reusing templates."
     ]
    }
   ],
   "terms": [
    [
     "selector",
     "What to style."
    ],
    [
     "CSS rule",
     "A CSS rule has a selector (what to style) and declarations (how)."
    ],
    [
     "property",
     "A declaration is a property and a value: color is the property, green the value."
    ],
    [
     "class",
     "A class selector styles anything with that class: .note."
    ],
    [
     "id",
     "An id selector styles one item: #logo."
    ],
    [
     "Inline",
     "Inline: a style attribute on one tag."
    ],
    [
     "Embedded",
     "Embedded: a style element in the head."
    ],
    [
     "External",
     "External: a separate .css file linked with ."
    ]
   ],
   "fde": "Most client complaints are layout on a phone. Flexbox, grid and the box model are how you fix them fast.",
   "res": [
    {
     "t": "MDN · Basic CSS selectors",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · What is CSS?",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · The box model",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
     "s": "MDN Web Docs",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "In color: green, color is the...",
     "o": [
      "Value",
      "Tag",
      "Property",
      "Selector"
     ],
     "a": 2,
     "why": "The property is what you change."
    },
    {
     "q": "Where does the link tag for CSS go?",
     "o": [
      "body",
      "footer",
      "title",
      "head"
     ],
     "a": 3,
     "why": "Styles load in the head."
    },
    {
     "q": "Space outside the border is...",
     "o": [
      "Margin",
      "Padding",
      "Content",
      "Outline only"
     ],
     "a": 0,
     "why": "Margin separates elements."
    },
    {
     "q": "display: flex goes on...",
     "o": [
      "The head",
      "The parent",
      "The child only",
      "The image"
     ],
     "a": 1,
     "why": "The container controls its children."
    },
    {
     "q": "Mobile first means...",
     "o": [
      "Ignore desktop",
      "Use only images",
      "Design the phone layout first",
      "Only build phones"
     ],
     "a": 2,
     "why": "Then add changes for larger screens."
    },
    {
     "q": "A template shares...",
     "o": [
      "Passwords",
      "Orders",
      "Colors only",
      "Layout across pages"
     ],
     "a": 3,
     "why": "Common structure."
    }
   ],
   "teach": "Explain the box model to a client with a picture frame, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Selectors and rules",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client says \"make the headings green.\" CSS lets you say that once and have it apply everywhere.",
     "learn": [
      {
       "h": "A rule",
       "p": [
        "A <b>CSS rule</b> has a <b>selector</b> (what to style) and <b>declarations</b> (how). <code>h1 { color: green; }</code>.",
        "A declaration is a <b>property</b> and a <b>value</b>: color is the property, green the value."
       ]
      },
      {
       "h": "Choosing targets",
       "p": [
        "A tag selector styles every tag of that kind: <code>p</code>. A <b>class</b> selector styles anything with that class: <code>.note</code>. An <b>id</b> selector styles one item: <code>#logo</code>.",
        "Prefer classes. They are reusable and easy to reason about."
       ]
      }
     ],
     "worked": {
      "setup": "Make every paragraph gray.",
      "steps": [
       {
        "do": "Selector p",
        "why": "Targets every paragraph."
       },
       {
        "do": "Property color, value gray",
        "why": "One declaration."
       }
      ],
      "result": "p { color: gray; }"
     },
     "turn": {
      "q": "Which symbol starts a class selector? Type it.",
      "a": [
       "."
      ],
      "hint": "It is a punctuation mark you see in file names.",
      "sol": "A dot."
     },
     "field": {
      "client": "Rebrand",
      "ask": "A client changes their brand color. One CSS rule updates every page."
     },
     "explain": "Write a rule that makes all links dark blue.",
     "quiz": [
      {
       "q": "In color: green, color is the...",
       "o": [
        "Value",
        "Tag",
        "Property",
        "Selector"
       ],
       "a": 2,
       "why": "The property is what you change."
      },
      {
       "q": "A class selector starts with...",
       "o": [
        "# (hash)",
        "@ (at)",
        "& (and)",
        ". (dot)"
       ],
       "a": 3,
       "why": "Dot for class."
      },
      {
       "q": "An id selector starts with...",
       "o": [
        "# (hash)",
        ". (dot)",
        "$",
        "%"
       ],
       "a": 0,
       "why": "Hash for id."
      },
      {
       "q": "Why prefer classes?",
       "o": [
        "They only work once",
        "They are reusable",
        "They are slower",
        "They need JavaScript"
       ],
       "a": 1,
       "why": "One class can style many elements."
      },
      {
       "q": "A rule has...",
       "o": [
        "Only a tag",
        "A server",
        "A selector and declarations",
        "Only a color"
       ],
       "a": 2,
       "why": "Selector plus declarations in braces."
      }
     ],
     "best": {
      "t": "MDN · Basic CSS selectors",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "c0kfcP_nD9E",
       "t": "CSS Specificity explained",
       "by": "Kevin Powell"
      }
     },
     "refresh": "cts1800.3_1",
     "cards": [
      [
       "selector",
       "What to style."
      ],
      [
       "CSS rule",
       "A CSS rule has a selector (what to style) and declarations (how)."
      ],
      [
       "property",
       "A declaration is a property and a value: color is the property, green the value."
      ],
      [
       "class",
       "A class selector styles anything with that class: .note."
      ],
      [
       "id",
       "An id selector styles one item: #logo."
      ]
     ],
     "img": "media/lesson-cts1800-3-1.jpg",
     "imgAlt": "A set of brass paint stamps in labeled leather rolls, one pressed on paper in forest green"
    },
    {
     "id": "3-2",
     "t": "Inline, embedded and external CSS",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "You will inherit sites with styles in three places at once. Knowing which wins saves hours.",
     "learn": [
      {
       "h": "Three ways",
       "p": [
        "<b>Inline</b>: a style attribute on one tag. <b>Embedded</b>: a style element in the head. <b>External</b>: a separate .css file linked with <code><link rel=\"stylesheet\" href=\"site.css\"></code>."
       ]
      },
      {
       "h": "Which to use",
       "p": [
        "Use external. One file styles the whole site and browsers cache it.",
        "When rules clash, a more specific selector wins, and inline beats both. That is why scattered inline styles are painful to maintain."
       ]
      }
     ],
     "worked": {
      "setup": "Link the stylesheet css/site.css.",
      "steps": [
       {
        "do": "Use the link tag in head",
        "why": "It loads another file."
       },
       {
        "do": "rel says it is a stylesheet",
        "why": "href is the path."
       }
      ],
      "result": "<link rel=\"stylesheet\" href=\"css/site.css\">"
     },
     "turn": {
      "q": "Which of inline, embedded and external is best for a whole site? Type one word.",
      "a": [
       "external"
      ],
      "hint": "It lives in its own file.",
      "sol": "External."
     },
     "field": {
      "client": "Cleanup",
      "ask": "A common first job: move scattered inline styles into one stylesheet, then a rebrand takes minutes."
     },
     "explain": "Explain why one external file beats a style attribute on every tag.",
     "quiz": [
      {
       "q": "Where does the link tag for CSS go?",
       "o": [
        "body",
        "footer",
        "title",
        "head"
       ],
       "a": 3,
       "why": "Styles load in the head."
      },
      {
       "q": "Inline CSS is...",
       "o": [
        "A style attribute on one tag",
        "A separate file",
        "A script",
        "A font"
       ],
       "a": 0,
       "why": "It applies to a single element."
      },
      {
       "q": "Best for a site-wide look?",
       "o": [
        "None",
        "External",
        "Inline",
        "Embedded on every page"
       ],
       "a": 1,
       "why": "One file, many pages."
      },
      {
       "q": "A conflict is usually settled by...",
       "o": [
        "File size",
        "Color",
        "Specificity and order",
        "Alphabet"
       ],
       "a": 2,
       "why": "More specific rules win."
      },
      {
       "q": "Why avoid lots of inline styles?",
       "o": [
        "They are slow to type",
        "They are blocked",
        "They are private",
        "Hard to change later"
       ],
       "a": 3,
       "why": "Changes must be made tag by tag."
      }
     ],
     "best": {
      "t": "MDN · What is CSS?",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.3_2",
     "cards": [
      [
       "Inline",
       "Inline: a style attribute on one tag."
      ],
      [
       "Embedded",
       "Embedded: a style element in the head."
      ],
      [
       "External",
       "External: a separate .css file linked with ."
      ]
     ],
     "img": "media/lesson-cts1800-3-2.jpg",
     "imgAlt": "Three labeled wooden drawers holding fabric swatches, one pulled halfway out"
    },
    {
     "id": "3-3",
     "t": "The box model",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client's button looks cramped. The fix is spacing, and CSS spacing follows one idea: every element is a box.",
     "learn": [
      {
       "h": "Four layers",
       "p": [
        "Every element is a box: <b>content</b> in the middle, then <b>padding</b> (space inside), <b>border</b>, and <b>margin</b> (space outside).",
        "Padding pushes content away from the border. Margin pushes other elements away."
       ]
      },
      {
       "h": "Sizing tip",
       "p": [
        "Add <code>box-sizing: border-box;</code> so width includes padding and border. It prevents surprise overflows."
       ]
      }
     ],
     "worked": {
      "setup": "Give a button breathing room inside.",
      "steps": [
       {
        "do": "Inside space is padding",
        "why": "Margin would move other things."
       },
       {
        "do": "Choose a size",
        "why": "About 12px top and bottom."
       }
      ],
      "result": ".btn { padding: 12px 20px; }"
     },
     "turn": {
      "q": "Which property adds space inside an element? Type it.",
      "a": [
       "padding"
      ],
      "hint": "It is not margin.",
      "sol": "padding"
     },
     "field": {
      "client": "Polish",
      "ask": "Spacing is most of what makes a site look professional. Clients feel it even when they cannot name it."
     },
     "explain": "Draw a box with its four layers and label each.",
     "quiz": [
      {
       "q": "Space outside the border is...",
       "o": [
        "Margin",
        "Padding",
        "Content",
        "Outline only"
       ],
       "a": 0,
       "why": "Margin separates elements."
      },
      {
       "q": "Space between content and border is...",
       "o": [
        "Grid",
        "Padding",
        "Margin",
        "Float"
       ],
       "a": 1,
       "why": "Padding is inside."
      },
      {
       "q": "The innermost layer is...",
       "o": [
        "Margin",
        "Padding",
        "Content",
        "Border"
       ],
       "a": 2,
       "why": "Content is the middle."
      },
      {
       "q": "box-sizing: border-box makes width include...",
       "o": [
        "Margin",
        "Nothing",
        "Only content",
        "Padding and border"
       ],
       "a": 3,
       "why": "Sizing is predictable."
      },
      {
       "q": "A cramped button needs more...",
       "o": [
        "Padding",
        "Margin only",
        "Alt text",
        "Links"
       ],
       "a": 0,
       "why": "Padding gives inner room."
      }
     ],
     "best": {
      "t": "MDN · The box model",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "D_akuQHIPtg",
       "t": "HTML & CSS for Absolute Beginners: The box model",
       "by": "Kevin Powell"
      }
     },
     "refresh": "cts1800.3_3",
     "cards": [
      [
       "padding",
       "Space inside."
      ],
      [
       "margin",
       "Space outside."
      ],
      [
       "content",
       "Every element is a box: content in the middle, then padding (space inside), border, and margin (space outside)."
      ]
     ],
     "img": "media/lesson-cts1800-3-3.jpg",
     "imgAlt": "A leather picture frame with a mat, glass and wooden border shown in cross-section, on a desk"
    },
    {
     "id": "3-4",
     "t": "Layout with flexbox and grid",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "A client wants three service cards side by side on a laptop. Flexbox does this in one line. Table layouts are the old way; this is the current one.",
     "learn": [
      {
       "h": "Flexbox",
       "p": [
        "<b>Flexbox</b> lines items up in one direction. Put <code>display: flex;</code> on the parent and the children sit in a row. <code>gap</code> sets space between them. <code>justify-content</code> and <code>align-items</code> position them."
       ]
      },
      {
       "h": "Grid",
       "p": [
        "<b>Grid</b> arranges items in rows and columns at once. <code>display: grid; grid-template-columns: repeat(3, 1fr);</code> makes three equal columns.",
        "Flexbox for one row or column, grid for a whole page area."
       ]
      }
     ],
     "worked": {
      "setup": "Put three cards in a row with a gap.",
      "steps": [
       {
        "do": "Set display flex on the parent",
        "why": "Children line up."
       },
       {
        "do": "Add a gap",
        "why": "16px space between them."
       }
      ],
      "result": ".cards { display: flex; gap: 16px; }"
     },
     "turn": {
      "q": "Which display value lines children up in a row? Type the value.",
      "a": [
       "flex"
      ],
      "hint": "It rhymes with the word rex.",
      "sol": "flex"
     },
     "field": {
      "client": "Rebuild",
      "ask": "Most client rebuilds replace table or float layouts with flexbox or grid, and the page suddenly works on phones."
     },
     "explain": "Say when you would pick flexbox and when grid.",
     "quiz": [
      {
       "q": "display: flex goes on...",
       "o": [
        "The head",
        "The parent",
        "The child only",
        "The image"
       ],
       "a": 1,
       "why": "The container controls its children."
      },
      {
       "q": "gap sets...",
       "o": [
        "Border color",
        "Link target",
        "Space between items",
        "Font size"
       ],
       "a": 2,
       "why": "It spaces flex or grid items."
      },
      {
       "q": "Grid is best for...",
       "o": [
        "Only text color",
        "Images only",
        "Servers",
        "Rows and columns together"
       ],
       "a": 3,
       "why": "Two dimensions."
      },
      {
       "q": "repeat(3, 1fr) creates...",
       "o": [
        "Three equal columns",
        "Three rows only",
        "A border",
        "A link"
       ],
       "a": 0,
       "why": "1fr is one share of space."
      },
      {
       "q": "Table layouts have been replaced by...",
       "o": [
        "Flash",
        "Flexbox and grid",
        "More tables",
        "Frames"
       ],
       "a": 1,
       "why": "Modern layout is CSS."
      }
     ],
     "best": {
      "t": "MDN · CSS layout",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "u044iM9xsWU",
       "t": "Learn flexbox the easy way",
       "by": "Kevin Powell"
      }
     },
     "refresh": "cts1800.3_4",
     "cards": [
      [
       "Flexbox",
       "Flexbox lines items up in one direction."
      ],
      [
       "Grid",
       "Grid arranges items in rows and columns at once."
      ]
     ],
     "img": "media/lesson-cts1800-3-4.jpg",
     "imgAlt": "Wooden blocks arranged neatly in a row and a grid on a walnut table"
    },
    {
     "id": "3-5",
     "t": "Responsive design for phones",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Most of a small business's visitors arrive on a phone. A page that needs pinching and zooming loses them in seconds.",
     "learn": [
      {
       "h": "Mobile first",
       "p": [
        "<b>Responsive</b> means one page adapts to any screen size. Start with the phone layout, then add changes for wider screens.",
        "Add <code><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"></code> in the head so phones do not pretend to be desktops."
       ]
      },
      {
       "h": "Media queries",
       "p": [
        "A <b>media query</b> applies rules only at some widths: <code>@media (min-width: 700px) { ... }</code>.",
        "Use relative sizes (%, rem, fr) instead of fixed pixels where you can."
       ]
      }
     ],
     "worked": {
      "setup": "Make cards sit in a row only on wide screens.",
      "steps": [
       {
        "do": "Default: stacked",
        "why": "Phone first."
       },
       {
        "do": "At min-width 700px switch to flex",
        "why": "Add a media query."
       }
      ],
      "result": "@media (min-width: 700px) { .cards { display: flex; } }"
     },
     "turn": {
      "q": "What tag in the head makes a page fit phone widths? Type its name only.",
      "a": [
       "meta"
      ],
      "hint": "It is also used for page info.",
      "sol": "meta (viewport)."
     },
     "field": {
      "client": "Acceptance",
      "ask": "The client opens the site on their own phone first. Test there before you send the link."
     },
     "explain": "Explain why mobile first saves work.",
     "quiz": [
      {
       "q": "Mobile first means...",
       "o": [
        "Ignore desktop",
        "Use only images",
        "Design the phone layout first",
        "Only build phones"
       ],
       "a": 2,
       "why": "Then add changes for larger screens."
      },
      {
       "q": "A media query applies rules...",
       "o": [
        "To fonts only",
        "On the server",
        "To links only",
        "At certain screen sizes"
       ],
       "a": 3,
       "why": "Based on conditions like width."
      },
      {
       "q": "The viewport meta tag...",
       "o": [
        "Fits the page to the device width",
        "Adds music",
        "Changes DNS",
        "Blocks ads"
       ],
       "a": 0,
       "why": "Without it phones zoom out."
      },
      {
       "q": "Prefer sizes in...",
       "o": [
        "None",
        "Relative units like rem and %",
        "Fixed pixels everywhere",
        "Images"
       ],
       "a": 1,
       "why": "They scale with the screen."
      },
      {
       "q": "Best test for responsiveness?",
       "o": [
        "Skip testing",
        "Ask a friend to guess",
        "Open it on a real phone",
        "Trust the desktop"
       ],
       "a": 2,
       "why": "Real devices show real problems."
      }
     ],
     "best": {
      "t": "MDN · CSS layout",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Official page for this topic (covers it partway).",
      "yt": {
       "id": "yU7jJ3NbPdA",
       "t": "Learn CSS Media Query In 7 Minutes",
       "by": "Web Dev Simplified"
      }
     },
     "refresh": "cts1800.3_5",
     "cards": [
      [
       "Responsive",
       "One page adapts to any screen size."
      ],
      [
       "media query",
       "A media query applies rules only at some widths: @media (min-width: 700px) { ..."
      ]
     ],
     "img": "media/lesson-cts1800-3-5.jpg",
     "imgAlt": "A small wooden dollhouse chair next to a full-size chair of the same design"
    },
    {
     "id": "3-6",
     "t": "Templates and reuse",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "A five-page site has the same header on every page. Copy-pasting it five times means five edits when the phone number changes.",
     "learn": [
      {
       "h": "Why reuse",
       "p": [
        "A <b>template</b> is a shared layout reused across pages: same header, nav and footer, different main content.",
        "One external CSS file already reuses styling. Reuse for markup comes from templates or components."
       ]
      },
      {
       "h": "How, later",
       "p": [
        "Plain HTML has no built-in include, so tools handle it. In this course's later React and Next.js lessons, a layout component is your template.",
        "Older tools like Dreamweaver offered templates too. The idea is the same."
       ]
      }
     ],
     "worked": {
      "setup": "List what changes per page and what stays the same.",
      "steps": [
       {
        "do": "Same: header, nav, footer, CSS",
        "why": "These belong in the template."
       },
       {
        "do": "Changes: the main content",
        "why": "That is the slot."
       }
      ],
      "result": "Template: header, nav, footer. Slot: main content."
     },
     "turn": {
      "q": "Is a site's footer a good thing to put in a template? yes or no.",
      "a": [
       "yes"
      ],
      "hint": "It repeats on every page.",
      "sol": "Yes."
     },
     "field": {
      "client": "Maintenance",
      "ask": "The phone number changes once a year. A template makes that a one-minute edit."
     },
     "explain": "Explain template reuse in one sentence a client would understand.",
     "quiz": [
      {
       "q": "A template shares...",
       "o": [
        "Passwords",
        "Orders",
        "Colors only",
        "Layout across pages"
       ],
       "a": 3,
       "why": "Common structure."
      },
      {
       "q": "Why avoid copy-pasting headers?",
       "o": [
        "Changes must be made everywhere",
        "It is illegal",
        "It is faster",
        "It is invisible"
       ],
       "a": 0,
       "why": "Maintenance cost."
      },
      {
       "q": "What varies per page in a template?",
       "o": [
        "The domain",
        "Main content",
        "The footer always",
        "The CSS file name"
       ],
       "a": 1,
       "why": "The slot."
      },
      {
       "q": "In later lessons, your template becomes a...",
       "o": [
        "DNS record",
        "Image",
        "Layout component",
        "Database"
       ],
       "a": 2,
       "why": "React and Next.js use components."
      },
      {
       "q": "Plain HTML includes shared parts...",
       "o": [
        "Automatically",
        "Only on phones",
        "With alt text",
        "Not natively; tools handle it"
       ],
       "a": 3,
       "why": "HTML lacks includes."
      }
     ],
     "refresh": "cts1800.3_6",
     "cards": [
      [
       "template",
       "A shared layout reused across pages: same header, nav and footer, different main content."
      ]
     ],
     "img": "media/lesson-cts1800-3-6.jpg",
     "imgAlt": "A brass stencil plate laid over a sheet of paper, repeating a pattern"
    }
   ]
  },
  {
   "id": "js",
   "title": "JavaScript",
   "lanes": [
    "I"
   ],
   "sum": "Variables and functions, the DOM, events, forms and validation, and calling an API with fetch.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Variables and functions, the DOM, events, forms and validation, and calling an API with fetch."
     ]
    }
   ],
   "terms": [
    [
     "function",
     "A named block you can run again."
    ],
    [
     "variable",
     "A variable stores a value."
    ],
    [
     "DOM",
     "Document Object Model."
    ],
    [
     "event",
     "Something that happens: a click, a key press, a form submit."
    ],
    [
     "fetch",
     "Fetch sends an HTTP request from JavaScript and returns a result later."
    ]
   ],
   "fde": "A page that calls an API is how an AI feature reaches a client customer. Keep the key on the server.",
   "res": [
    {
     "t": "MDN · Variables",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · DOM scripting introduction",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting",
     "s": "MDN Web Docs",
     "tag": "Free"
    },
    {
     "t": "MDN · Introduction to events",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events",
     "s": "MDN Web Docs",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "const declares a variable that...",
     "o": [
      "Is always a number",
      "Is public",
      "Is deleted",
      "Cannot be reassigned"
     ],
     "a": 3,
     "why": "Use it by default."
    },
    {
     "q": "The DOM is...",
     "o": [
      "The browser's live tree of the page",
      "A file format",
      "A server",
      "A font"
     ],
     "a": 0,
     "why": "JavaScript edits it."
    },
    {
     "q": "An event is...",
     "o": [
      "A tag",
      "Something that happens, like a click",
      "A server",
      "A style"
     ],
     "a": 1,
     "why": "Browsers announce events."
    },
    {
     "q": "A label should be tied to its input with...",
     "o": [
      "alt",
      "src",
      "for and id",
      "class"
     ],
     "a": 2,
     "why": "The for value matches the id."
    },
    {
     "q": "fetch is...",
     "o": [
      "Instant",
      "Server-side only",
      "A style",
      "Asynchronous"
     ],
     "a": 3,
     "why": "Waiting does not freeze the page."
    }
   ],
   "teach": "Explain what fetch does and why the API key stays off the page, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Variables and functions",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client wants a \"Book now\" button that does something. That needs JavaScript, the language that runs in the browser. Start with two ideas you already know from Python: variables and functions.",
     "learn": [
      {
       "h": "Variables",
       "p": [
        "A <b>variable</b> stores a value. <code>let count = 0;</code> can change later. <code>const name = \"Luna\";</code> cannot be reassigned.",
        "Text goes in quotes. Statements end with a semicolon by habit."
       ]
      },
      {
       "h": "Functions",
       "p": [
        "A <b>function</b> is a named block you can run again. <code>function greet(name) { return \"Hi \" + name; }</code>.",
        "Compare with Python: braces instead of indentation, and <code>function</code> instead of <code>def</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Write a function that doubles a number.",
      "steps": [
       {
        "do": "Name it and take a parameter",
        "why": "double(n)"
       },
       {
        "do": "Return the result",
        "why": "n * 2"
       }
      ],
      "result": "function double(n) { return n * 2; }"
     },
     "turn": {
      "q": "Which keyword declares a variable that cannot be reassigned? Type it.",
      "a": [
       "const"
      ],
      "hint": "It is short for constant.",
      "sol": "const"
     },
     "field": {
      "client": "Glue code",
      "ask": "FDE work is often small functions that clean or reshape data between a form and an API."
     },
     "explain": "Translate a two-line Python function into JavaScript out loud.",
     "quiz": [
      {
       "q": "const declares a variable that...",
       "o": [
        "Is always a number",
        "Is public",
        "Is deleted",
        "Cannot be reassigned"
       ],
       "a": 3,
       "why": "Use it by default."
      },
      {
       "q": "let declares...",
       "o": [
        "A variable that can change",
        "A function",
        "A link",
        "A class"
       ],
       "a": 0,
       "why": "let allows reassignment."
      },
      {
       "q": "Function bodies are wrapped in...",
       "o": [
        "Quotes",
        "Curly braces",
        "Indentation only",
        "Square brackets"
       ],
       "a": 1,
       "why": "JavaScript uses braces."
      },
      {
       "q": "Which Python word matches function?",
       "o": [
        "pass",
        "del",
        "def",
        "for"
       ],
       "a": 2,
       "why": "def defines a function in Python."
      },
      {
       "q": "return does what?",
       "o": [
        "Prints a page",
        "Deletes a variable",
        "Starts a loop",
        "Sends a value back"
       ],
       "a": 3,
       "why": "It hands a result to the caller."
      }
     ],
     "best": {
      "t": "MDN · Variables",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "PkZNo7MFNFg",
       "start": 356,
       "t": "Learn JavaScript - Full Course for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.4_1",
     "cards": [
      [
       "function",
       "A named block you can run again."
      ],
      [
       "variable",
       "A variable stores a value."
      ]
     ],
     "img": "media/lesson-cts1800-4-1.jpg",
     "imgAlt": "A brass mechanical calculator with a small notebook of formulas"
    },
    {
     "id": "4-2",
     "t": "The DOM",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "To change what a page shows after it loads, such as a message after someone clicks, JavaScript needs a handle on the page's parts. That handle is the DOM.",
     "learn": [
      {
       "h": "The tree",
       "p": [
        "The <b>DOM</b> (Document Object Model) is the browser's live tree of your HTML. Each tag is an object JavaScript can read and change."
       ]
      },
      {
       "h": "Finding and changing",
       "p": [
        "<code>document.querySelector(\".note\")</code> finds the first element with class note.",
        "Set its text with <code>el.textContent = \"Saved\"</code>. Change a class with <code>el.classList.add(\"done\")</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Change the text of the element with id status to Saved.",
      "steps": [
       {
        "do": "Find it",
        "why": "document.querySelector('#status')"
       },
       {
        "do": "Set the text",
        "why": "textContent"
       }
      ],
      "result": "document.querySelector('#status').textContent = 'Saved';"
     },
     "turn": {
      "q": "Which property sets an element's text? Type it.",
      "a": [
       "textContent",
       "el.textContent"
      ],
      "hint": "It has the word text in it.",
      "sol": "textContent"
     },
     "field": {
      "client": "Demo front end",
      "ask": "Your AI demo will drop each answer into the DOM. This is the move."
     },
     "explain": "Explain the DOM to someone who knows HTML but not JavaScript.",
     "quiz": [
      {
       "q": "The DOM is...",
       "o": [
        "The browser's live tree of the page",
        "A file format",
        "A server",
        "A font"
       ],
       "a": 0,
       "why": "JavaScript edits it."
      },
      {
       "q": "querySelector finds...",
       "o": [
        "A file",
        "The first matching element",
        "All elements",
        "The server"
       ],
       "a": 1,
       "why": "It returns the first match."
      },
      {
       "q": "textContent sets...",
       "o": [
        "The URL",
        "The title bar",
        "The text inside an element",
        "The color"
       ],
       "a": 2,
       "why": "The visible text."
      },
      {
       "q": "The selector for class note is...",
       "o": [
        "#note",
        "note()",
        "<note>",
        ".note"
       ],
       "a": 3,
       "why": "Same dot rule as CSS."
      },
      {
       "q": "Changing the DOM changes...",
       "o": [
        "What the visitor sees",
        "The server's files",
        "The domain",
        "The CSS file"
       ],
       "a": 0,
       "why": "Only the loaded page."
      }
     ],
     "best": {
      "t": "MDN · DOM scripting introduction",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "y17RuWkWdn8",
       "t": "Learn DOM Manipulation In 18 Minutes",
       "by": "Web Dev Simplified"
      }
     },
     "refresh": "cts1800.4_2",
     "cards": [
      [
       "DOM",
       "Document Object Model."
      ]
     ],
     "img": "media/lesson-cts1800-4-2.jpg",
     "imgAlt": "A branching wooden tree model with brass labels on each branch"
    },
    {
     "id": "4-3",
     "t": "Events and dynamic elements",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A menu that opens on tap, a sound on click, a banner that closes. All of these listen for something the visitor does, called an event.",
     "learn": [
      {
       "h": "Listen",
       "p": [
        "An <b>event</b> is something that happens: a click, a key press, a form submit.",
        "<code>button.addEventListener(\"click\", () => { ... })</code> runs your code when the click happens."
       ]
      },
      {
       "h": "Your school's older terms",
       "p": [
        "Older course material may say rollovers and behaviors. Today you do those with CSS (:hover) and event listeners. Sound and video use the audio and video tags with controls."
       ]
      }
     ],
     "worked": {
      "setup": "Hide a banner when its close button is clicked.",
      "steps": [
       {
        "do": "Find both elements",
        "why": "Banner and button."
       },
       {
        "do": "Listen for click",
        "why": "Then add a hidden class."
       }
      ],
      "result": "btn.addEventListener('click', () => banner.classList.add('hidden'));"
     },
     "turn": {
      "q": "Which method attaches an event handler? Type its name.",
      "a": [
       "addEventListener"
      ],
      "hint": "It begins with add.",
      "sol": "addEventListener"
     },
     "field": {
      "client": "Interactivity",
      "ask": "Clients ask for \"a bit of motion.\" Most of it is a class toggle on a click or hover."
     },
     "explain": "Describe one event on a site you use and what code might respond.",
     "quiz": [
      {
       "q": "An event is...",
       "o": [
        "A tag",
        "Something that happens, like a click",
        "A server",
        "A style"
       ],
       "a": 1,
       "why": "Browsers announce events."
      },
      {
       "q": "addEventListener takes...",
       "o": [
        "A URL only",
        "A file",
        "An event name and a function",
        "Only a color"
       ],
       "a": 2,
       "why": "What to listen for and what to do."
      },
      {
       "q": "A rollover effect today uses...",
       "o": [
        "Flash",
        "Tables",
        "Frames",
        "CSS :hover"
       ],
       "a": 3,
       "why": "Modern replacement."
      },
      {
       "q": "Video on a page uses...",
       "o": [
        "The video tag",
        "A table",
        "The title tag",
        "The head"
       ],
       "a": 0,
       "why": "HTML has built-in media tags."
      },
      {
       "q": "Why give media controls?",
       "o": [
        "Required by law everywhere",
        "Visitors need to pause or mute",
        "It is slower",
        "It hides it"
       ],
       "a": 1,
       "why": "Never trap users in autoplay."
      }
     ],
     "best": {
      "t": "MDN · Introduction to events",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "XF1_MlZ5l6M",
       "t": "Learn JavaScript Event Listeners In 18 Minutes",
       "by": "Web Dev Simplified"
      }
     },
     "refresh": "cts1800.4_3",
     "cards": [
      [
       "event",
       "Something that happens: a click, a key press, a form submit."
      ]
     ],
     "img": "media/lesson-cts1800-4-3.jpg",
     "imgAlt": "A brass doorbell button mounted on a walnut door frame, warm hall light"
    },
    {
     "id": "4-4",
     "t": "Forms and validation",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Quality control",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "A contact form that loses leads is worse than no form. Forms collect input; validation checks it before you trust it.",
     "learn": [
      {
       "h": "Building a form",
       "p": [
        "<code><form></code> wraps fields. <code><label for=\"email\"></code> names a field, and <code><input id=\"email\" type=\"email\" required></code> collects it.",
        "Always pair a label with its input. It helps screen readers and makes tapping easier."
       ]
      },
      {
       "h": "Validation",
       "p": [
        "HTML helps: <code>required</code>, <code>type=\"email\"</code>, <code>minlength</code>. JavaScript can add friendlier messages.",
        "Client-side checks only guide users. A server must check again, because anyone can bypass the page."
       ]
      }
     ],
     "worked": {
      "setup": "Make an email field that must be filled in.",
      "steps": [
       {
        "do": "type email",
        "why": "Browser checks the shape."
       },
       {
        "do": "required",
        "why": "Blocks empty submit."
       }
      ],
      "result": "<input id=\"email\" type=\"email\" required>"
     },
     "turn": {
      "q": "Which attribute stops a form submitting with an empty field? Type it.",
      "a": [
       "required"
      ],
      "hint": "It means the field is mandatory.",
      "sol": "required"
     },
     "field": {
      "client": "Lead capture",
      "ask": "The contact form is the point of most client sites. If it breaks, you hear about it fast."
     },
     "explain": "List three checks a contact form should do and where each runs.",
     "quiz": [
      {
       "q": "A label should be tied to its input with...",
       "o": [
        "alt",
        "src",
        "for and id",
        "class"
       ],
       "a": 2,
       "why": "The for value matches the id."
      },
      {
       "q": "type=\"email\" does what?",
       "o": [
        "Sends an email",
        "Hides the field",
        "Saves it",
        "Checks the basic email shape"
       ],
       "a": 3,
       "why": "Browser-level hint."
      },
      {
       "q": "Why must the server validate again?",
       "o": [
        "Page checks can be bypassed",
        "Browsers do not support them",
        "Servers are faster",
        "Law requires it"
       ],
       "a": 0,
       "why": "Anyone can send requests directly."
      },
      {
       "q": "required means...",
       "o": [
        "The field is optional",
        "The field must be filled",
        "The field is hidden",
        "The field is a password"
       ],
       "a": 1,
       "why": "Blocks empty submit."
      },
      {
       "q": "Good error messages...",
       "o": [
        "Show codes",
        "Are hidden",
        "Say what to fix",
        "Say invalid"
       ],
       "a": 2,
       "why": "Help the person finish."
      }
     ],
     "best": {
      "t": "MDN · Web forms",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "kUMe1FH4CHE",
       "start": 9642,
       "end": 12316,
       "t": "Learn HTML – Full Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.4_4",
     "cards": [],
     "img": "media/lesson-cts1800-4-4.jpg",
     "imgAlt": "A hand-lettered guest book beside a brass pen and a stack of envelopes"
    },
    {
     "id": "4-5",
     "t": "Calling an API with fetch",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Integration",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "Your AI demo has to ask a server for an answer and show it without reloading the page. The tool is fetch.",
     "learn": [
      {
       "h": "What fetch does",
       "p": [
        "<b>fetch</b> sends an HTTP request from JavaScript and returns a result later. It is asynchronous, meaning the page keeps working while it waits.",
        "<code>const res = await fetch(\"/api/answer\"); const data = await res.json();</code> reads JSON from a server."
       ]
      },
      {
       "h": "Do it safely",
       "p": [
        "Check <code>res.ok</code> before using data. Show a message on failure.",
        "Never put secret API keys in this code. The browser calls your server, and your server calls the AI service."
       ]
      }
     ],
     "worked": {
      "setup": "Fetch /api/menu and show the first item's name.",
      "steps": [
       {
        "do": "Await the request",
        "why": "fetch returns a response."
       },
       {
        "do": "Parse JSON",
        "why": "res.json()"
       },
       {
        "do": "Use the data",
        "why": "data[0].name"
       }
      ],
      "result": "const res = await fetch('/api/menu'); const data = await res.json(); el.textContent = data[0].name;"
     },
     "turn": {
      "q": "Which method turns a response into JavaScript data? Type it with parentheses.",
      "a": [
       "res.json()",
       "json()"
      ],
      "hint": "It starts with the format name.",
      "sol": "res.json()"
     },
     "field": {
      "client": "Demo front end",
      "ask": "This is the call at the heart of the capstone and of every client AI demo."
     },
     "explain": "Explain why the browser should not hold the AI API key.",
     "quiz": [
      {
       "q": "fetch is...",
       "o": [
        "Instant",
        "Server-side only",
        "A style",
        "Asynchronous"
       ],
       "a": 3,
       "why": "Waiting does not freeze the page."
      },
      {
       "q": "Before using data, check...",
       "o": [
        "res.ok",
        "res.color",
        "res.id",
        "res.src"
       ],
       "a": 0,
       "why": "Confirms success."
      },
      {
       "q": "Where should API keys live?",
       "o": [
        "In CSS",
        "On your server",
        "In page code",
        "In HTML"
       ],
       "a": 1,
       "why": "Browser code is public."
      },
      {
       "q": "res.json() gives you...",
       "o": [
        "A style",
        "A link",
        "Parsed data",
        "A picture"
       ],
       "a": 2,
       "why": "JSON turned into objects."
      },
      {
       "q": "A failed fetch should...",
       "o": [
        "Crash silently",
        "Reload forever",
        "Hide the page",
        "Show the visitor a clear message"
       ],
       "a": 3,
       "why": "Handle errors visibly."
      }
     ],
     "best": {
      "t": "MDN · Making network requests",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests",
      "by": "MDN Web Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "cuEtnrL9-H0",
       "t": "Learn Fetch API In 6 Minutes",
       "by": "Web Dev Simplified"
      }
     },
     "refresh": "cts1800.4_5",
     "cards": [
      [
       "fetch",
       "Fetch sends an HTTP request from JavaScript and returns a result later."
      ]
     ],
     "img": "media/lesson-cts1800-4-5.jpg",
     "imgAlt": "A brass telephone switchboard with cables connecting two sockets"
    }
   ]
  },
  {
   "id": "run",
   "title": "Running a site",
   "lanes": [
    "I"
   ],
   "sum": "Getting a site online securely, testing it, and reading the numbers after launch.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Getting a site online securely, testing it, and reading the numbers after launch."
     ]
    }
   ],
   "terms": [
    [
     "Hosting",
     "Renting a server that serves your files to the world."
    ],
    [
     "domain",
     "The name pointing to it."
    ],
    [
     "FTP",
     "Old-school way: upload files by FTP."
    ],
    [
     "SFTP",
     "Use the secure version, SFTP, which encrypts the transfer."
    ],
    [
     "Analytics",
     "Analytics counts visits, where visitors come from, which pages they read and where they leave."
    ]
   ],
   "fde": "A site is not done until it is live, tested and measured. Hand-offs are where trust is won.",
   "res": [
    {
     "t": "Next.js docs · Deploying",
     "u": "https://nextjs.org/docs/app/getting-started/deploying",
     "s": "Next.js",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Hosting is...",
     "o": [
      "Renting a server to serve your site",
      "Choosing colors",
      "Writing CSS",
      "A kind of domain"
     ],
     "a": 0,
     "why": "It keeps your files online."
    },
    {
     "q": "Before launch, test on...",
     "o": [
      "One image",
      "Real phones and more than one browser",
      "Only your laptop",
      "Nothing"
     ],
     "a": 1,
     "why": "Differences show up."
    },
    {
     "q": "Analytics counts...",
     "o": [
      "Fonts",
      "Images only",
      "Visits and behavior",
      "Server fans"
     ],
     "a": 2,
     "why": "Behavior on your site."
    }
   ],
   "teach": "Explain a launch checklist to a client in 5 sentences.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Uploading, secure transfer and hosting",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "The site works on your laptop. A client needs it at their address. Moving it there is deployment, and doing it safely is your job.",
     "learn": [
      {
       "h": "Hosting",
       "p": [
        "<b>Hosting</b> is renting a server that serves your files to the world. A <b>domain</b> is the name pointing to it.",
        "Old-school way: upload files by <b>FTP</b>. Use the secure version, <b>SFTP</b>, which encrypts the transfer."
       ]
      },
      {
       "h": "Today",
       "p": [
        "Many hosts deploy straight from a Git repository: push your code, the host builds and publishes it.",
        "Keep passwords out of the repo. Use the host's settings for secrets."
       ]
      }
     ],
     "worked": {
      "setup": "Why use SFTP instead of FTP?",
      "steps": [
       {
        "do": "Plain FTP sends passwords readable",
        "why": "Anyone on the network can read them."
       },
       {
        "do": "SFTP encrypts",
        "why": "Safer for credentials and files."
       }
      ],
      "result": "Use SFTP so the transfer is encrypted."
     },
     "turn": {
      "q": "Which is the secure file transfer, FTP or SFTP? Type one.",
      "a": [
       "sftp"
      ],
      "hint": "The s stands for secure.",
      "sol": "SFTP."
     },
     "field": {
      "client": "Launch day",
      "ask": "Deployment is part of the job. Clients judge you on the site being live and secure, not on your laptop."
     },
     "explain": "Describe the steps to put a finished site at a client's domain.",
     "quiz": [
      {
       "q": "Hosting is...",
       "o": [
        "Renting a server to serve your site",
        "Choosing colors",
        "Writing CSS",
        "A kind of domain"
       ],
       "a": 0,
       "why": "It keeps your files online."
      },
      {
       "q": "A domain is...",
       "o": [
        "A form",
        "The name pointing to your site",
        "The server's fan",
        "A style"
       ],
       "a": 1,
       "why": "A readable address."
      },
      {
       "q": "SFTP differs from FTP by...",
       "o": [
        "Needing no password",
        "Hosting images",
        "Encrypting the transfer",
        "Being slower only"
       ],
       "a": 2,
       "why": "Security."
      },
      {
       "q": "Where should secrets go?",
       "o": [
        "In the repo",
        "In the HTML",
        "In a comment",
        "Host settings, not the repo"
       ],
       "a": 3,
       "why": "Repos get shared."
      },
      {
       "q": "Git-based deploys let you...",
       "o": [
        "Push code and have the host publish it",
        "Skip testing",
        "Avoid domains",
        "Hide files"
       ],
       "a": 0,
       "why": "Automatic publishing."
      }
     ],
     "best": {
      "t": "Next.js docs · Deploying",
      "u": "https://nextjs.org/docs/app/getting-started/deploying",
      "by": "Next.js",
      "tag": "Free",
      "s": "Official page for this topic (covers it partway)."
     },
     "refresh": "cts1800.5_1",
     "cards": [
      [
       "Hosting",
       "Renting a server that serves your files to the world."
      ],
      [
       "domain",
       "The name pointing to it."
      ],
      [
       "FTP",
       "Old-school way: upload files by FTP."
      ],
      [
       "SFTP",
       "Use the secure version, SFTP, which encrypts the transfer."
      ]
     ],
     "img": "media/lesson-cts1800-5-1.jpg",
     "imgAlt": "A wooden shipping crate with brass fittings on a loading dock at dusk"
    },
    {
     "id": "5-2",
     "t": "Testing and broken-link checks",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Quality control",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Before launch you check the site on a phone, a laptop and a different browser, then click every link. A boring habit that prevents embarrassing calls.",
     "learn": [
      {
       "h": "What to test",
       "p": [
        "Open every page on at least two browsers and a real phone.",
        "Click every link and every form. Check images load.",
        "Run a link checker, a tool that crawls pages and reports dead links."
       ]
      },
      {
       "h": "Tools",
       "p": [
        "Browser DevTools (press F12) show errors in the console and failed network requests in red.",
        "Write down each bug and fix it before launch. Retest after fixing."
       ]
      }
     ],
     "worked": {
      "setup": "A page shows a broken image. Where do you look first?",
      "steps": [
       {
        "do": "DevTools Network tab",
        "why": "Shows a 404 for the image."
       },
       {
        "do": "Check the path",
        "why": "Often a typo or wrong folder."
       }
      ],
      "result": "Open DevTools, find the red 404, fix the path."
     },
     "turn": {
      "q": "Which key opens DevTools in most browsers? Type it.",
      "a": [
       "f12"
      ],
      "hint": "A function key near the top.",
      "sol": "F12."
     },
     "field": {
      "client": "QA",
      "ask": "A launch checklist is part of every handoff. Clients trust people who test."
     },
     "explain": "Write a five-item launch checklist for a small business site.",
     "quiz": [
      {
       "q": "Before launch, test on...",
       "o": [
        "One image",
        "Real phones and more than one browser",
        "Only your laptop",
        "Nothing"
       ],
       "a": 1,
       "why": "Differences show up."
      },
      {
       "q": "A link checker...",
       "o": [
        "Hosts sites",
        "Edits images",
        "Finds dead links",
        "Writes CSS"
       ],
       "a": 2,
       "why": "It crawls pages."
      },
      {
       "q": "A red 404 in the Network tab means...",
       "o": [
        "Page loaded",
        "Slow",
        "Secure",
        "File not found"
       ],
       "a": 3,
       "why": "The path is wrong or file missing."
      },
      {
       "q": "After fixing a bug...",
       "o": [
        "Retest",
        "Skip",
        "Ship at once",
        "Delete the page"
       ],
       "a": 0,
       "why": "Confirm it is fixed."
      },
      {
       "q": "The console shows...",
       "o": [
        "Links only",
        "Script errors",
        "Passwords",
        "The domain"
       ],
       "a": 1,
       "why": "Where JavaScript complains."
      }
     ],
     "refresh": "cts1800.5_2",
     "cards": [],
     "img": "media/lesson-cts1800-5-2.jpg",
     "imgAlt": "A brass magnifying glass above a checklist with check marks, on a leather desk"
    },
    {
     "id": "5-3",
     "t": "Analytics and statistics",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Communication",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "Three months after launch the owner asks, \"is the site working?\" Analytics is how you answer with numbers.",
     "learn": [
      {
       "h": "What analytics shows",
       "p": [
        "<b>Analytics</b> counts visits, where visitors come from, which pages they read and where they leave.",
        "Start with a question: how many people used the booking form? Choose a number that answers it."
       ]
      },
      {
       "h": "Be careful",
       "p": [
        "Tell visitors what you track and follow privacy rules. Prefer tools that collect little.",
        "Numbers need context. 200 visits is great for a local bakery, tiny for a national store."
       ]
      }
     ],
     "worked": {
      "setup": "What number tells you if the contact form works?",
      "steps": [
       {
        "do": "Count form submissions",
        "why": "That is the goal."
       },
       {
        "do": "Compare with visits",
        "why": "Conversion rate = submissions / visits."
       }
      ],
      "result": "Form submissions divided by visits."
     },
     "turn": {
      "q": "What do you call the share of visitors who complete a goal? Type one word.",
      "a": [
       "conversion",
       "conversionrate"
      ],
      "hint": "It starts with con.",
      "sol": "Conversion rate."
     },
     "field": {
      "client": "Reporting",
      "ask": "Clients renew when they see numbers go up. A monthly one-page summary is an easy retainer."
     },
     "explain": "Pick one metric for a florist's site and explain why.",
     "quiz": [
      {
       "q": "Analytics counts...",
       "o": [
        "Fonts",
        "Images only",
        "Visits and behavior",
        "Server fans"
       ],
       "a": 2,
       "why": "Behavior on your site."
      },
      {
       "q": "A good analytics question is...",
       "o": [
        "How is the internet",
        "What is a server",
        "Any number",
        "Specific, like how many used the form"
       ],
       "a": 3,
       "why": "Questions drive metrics."
      },
      {
       "q": "Conversion rate is...",
       "o": [
        "Goal completions divided by visits",
        "Page count",
        "File size",
        "Font count"
       ],
       "a": 0,
       "why": "A simple ratio."
      },
      {
       "q": "You should...",
       "o": [
        "Sell data",
        "Disclose tracking",
        "Hide tracking",
        "Track everything"
       ],
       "a": 1,
       "why": "Be transparent."
      },
      {
       "q": "200 visits means...",
       "o": [
        "Terrible always",
        "Nothing",
        "It depends on context",
        "Great always"
       ],
       "a": 2,
       "why": "Compare to goals."
      }
     ],
     "refresh": "cts1800.5_3",
     "cards": [
      [
       "Analytics",
       "Analytics counts visits, where visitors come from, which pages they read and where they leave."
      ]
     ],
     "img": "media/lesson-cts1800-5-3.jpg",
     "imgAlt": "A brass desk barometer-style gauge on a walnut desk beside a notebook of tallies"
    }
   ]
  },
  {
   "id": "craft",
   "title": "Craft and tooling",
   "lanes": [
    "S",
    "I",
    "A"
   ],
   "sum": "The daily tools of a working web builder: an editor and browser DevTools, Git and GitHub, type and color, media and search basics, speed, and saving data in the browser.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "The daily tools of a working web builder: an editor and browser DevTools, Git and GitHub, type and color, media and search basics, speed, and saving data in the browser."
     ]
    }
   ],
   "terms": [
    [
     "live preview",
     "A page that reloads by itself when you save."
    ],
    [
     "code editor",
     "The app where you write the files (VS Code is a common free one)."
    ],
    [
     "DevTools",
     "The toolbox built into every desktop browser."
    ],
    [
     "inspect",
     "They open the page, inspect the broken part and see exactly which rule is winning."
    ],
    [
     "index.html",
     "Keep one folder per site, with index.html at the top."
    ],
    [
     "Git",
     "A tool that saves a snapshot history of your files, so you can see every change and go back."
    ],
    [
     "GitHub",
     "A website that stores a Git project online so you can share it and publish from it."
    ],
    [
     "commit",
     "One saved snapshot with a short message that says what changed and why."
    ]
   ],
   "fde": "These are the habits that make you fast and trusted: inspect before you guess, keep history, polish the type, and measure speed.",
   "res": [],
   "quiz": [
    {
     "q": "Where do you look first when JavaScript seems to do nothing?",
     "o": [
      "The page title",
      "The Console tab",
      "The Network tab only",
      "The phone settings"
     ],
     "a": 1,
     "why": "The Console shows errors with a file and line number."
    },
    {
     "q": "What is a commit?",
     "o": [
      "A browser tab",
      "A CSS rule",
      "A saved snapshot of your changes with a message",
      "A web server"
     ],
     "a": 2,
     "why": "Each commit is a point you can return to."
    },
    {
     "q": "Why add a generic family like serif at the end of font-family?",
     "o": [
      "It speeds up the page",
      "It makes text bold",
      "It hides the text",
      "It is the fallback if the first font is missing"
     ],
     "a": 3,
     "why": "If a font does not load, the browser uses the fallback."
    },
    {
     "q": "Why use header and nav instead of div?",
     "o": [
      "They say what the content is",
      "They are faster to type",
      "They change colors",
      "They add images"
     ],
     "a": 0,
     "why": "Meaning helps assistive tools and search engines."
    },
    {
     "q": "What is the most common cause of a slow page?",
     "o": [
      "A title tag",
      "Oversized images",
      "Short headings",
      "Too few links"
     ],
     "a": 1,
     "why": "Big images are often most of the bytes."
    },
    {
     "q": "What can localStorage store directly?",
     "o": [
      "Whole servers",
      "Videos only",
      "Text",
      "Images only"
     ],
     "a": 2,
     "why": "It stores strings. Use JSON to store lists and objects."
    }
   ],
   "teach": "Explain to a client why you keep their site in Git and measure its speed, in 5 sentences.",
   "lessons": [
    {
     "id": "9-1",
     "t": "Your setup: editor, live preview and DevTools",
     "tags": [
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client says \"the button looks wrong on my phone\" and you have ten minutes. The fastest builders do not guess. They open the page, <b>inspect</b> the broken part and see exactly which rule is winning. A <b>code editor</b> is the app where you write the files (VS Code is a common free one). <b>DevTools</b> is the toolbox built into every desktop browser.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "Edit a file in the editor, save, refresh the browser, look. Many editors have a <b>live preview</b> (a page that reloads by itself when you save), which makes the loop seconds long.",
        "Keep one folder per site, with <b>index.html</b> at the top. A browser opens that file first."
       ]
      },
      {
       "h": "DevTools in four tabs",
       "p": [
        "<b>Elements</b> shows the page as the browser understands it, plus the CSS rules on each element. You can edit them live to test an idea. Nothing is saved to your files.",
        "<b>Console</b> shows errors and messages from JavaScript. A red line tells you the file and line number.",
        "<b>Network</b> lists every file the page asked for, with its size and whether it loaded. A red row is a missing file.",
        "<b>Device toolbar</b> pretends to be a phone so you can test a narrow screen without a phone."
       ]
      },
      {
       "h": "A debugging habit",
       "p": [
        "Reproduce the problem, then ask what you expected and what happened. Check the Console first, then Elements. Change one thing at a time."
       ]
      }
     ],
     "worked": {
      "setup": "A heading is blue but your CSS says it should be green. Find out why.",
      "steps": [
       {
        "do": "Right-click the heading and choose Inspect",
        "why": "This opens Elements with that heading selected."
       },
       {
        "do": "Read the Styles panel",
        "why": "Crossed-out rules lost. The rule that is not crossed out is the one winning."
       },
       {
        "do": "Find the blue rule and note its file and line",
        "why": "DevTools shows where each rule came from, so you know what to edit."
       }
      ],
      "result": "A more specific rule elsewhere sets blue. Fix that rule in your file, save, refresh."
     },
     "turn": {
      "q": "Which DevTools tab lists every file a page asked for, with a red row for a missing one? One word.",
      "a": [
       "network"
      ],
      "hint": "Think about files traveling across the web.",
      "sol": "The Network tab shows each request, its size and whether it loaded."
     },
     "field": {
      "client": "Triage",
      "ask": "A client sends a screenshot of a broken page. You open the live site, check Console and Network, and tell them the cause in one sentence before you change a thing."
     },
     "explain": "Explain to a new teammate how you would find out why one button looks wrong on a phone.",
     "quiz": [
      {
       "q": "Where do you look first when JavaScript seems to do nothing?",
       "o": [
        "The page title",
        "The Console tab",
        "The Network tab only",
        "The phone settings"
       ],
       "a": 1,
       "why": "The Console shows errors with a file and line number."
      },
      {
       "q": "What happens to a CSS change you make by editing in the Elements tab?",
       "o": [
        "It updates every visitor",
        "It is saved to your files",
        "It is lost on refresh and not saved to your files",
        "It is saved to the server"
       ],
       "a": 2,
       "why": "DevTools edits are for testing. Copy a working change into your own file."
      },
      {
       "q": "A red row in the Network tab most likely means...",
       "o": [
        "The page is secure",
        "The page is fast",
        "A font is bold",
        "A file failed to load"
       ],
       "a": 3,
       "why": "Red usually marks a failed or missing request."
      },
      {
       "q": "What is the device toolbar for?",
       "o": [
        "Testing a narrow phone-sized screen",
        "Printing",
        "Editing images",
        "Starting a server"
       ],
       "a": 0,
       "why": "It resizes the page the way a phone would."
      },
      {
       "q": "What is a good debugging habit?",
       "o": [
        "Ignore the Console",
        "Change one thing at a time",
        "Change everything at once",
        "Delete the file"
       ],
       "a": 1,
       "why": "One change at a time shows which change mattered."
      }
     ],
     "refresh": "cts1800.9_1",
     "cards": [
      [
       "live preview",
       "A page that reloads by itself when you save."
      ],
      [
       "code editor",
       "The app where you write the files (VS Code is a common free one)."
      ],
      [
       "DevTools",
       "The toolbox built into every desktop browser."
      ],
      [
       "inspect",
       "They open the page, inspect the broken part and see exactly which rule is winning."
      ],
      [
       "index.html",
       "Keep one folder per site, with index.html at the top."
      ]
     ],
     "img": "media/lesson-cts1800-9-1.jpg",
     "imgAlt": "A brass magnifying glass over an open leather notebook of sketched page layouts beside a small brass toolbox",
     "best": {
      "t": "Fun and powerful: Intro to Chrome DevTools",
      "u": "https://www.youtube.com/watch?v=t1c5tNPpXjs",
      "by": "Chrome for Developers",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "t1c5tNPpXjs",
       "t": "Fun and powerful: Intro to Chrome DevTools",
       "by": "Chrome for Developers"
      }
     }
    },
    {
     "id": "9-2",
     "t": "Git and GitHub for a site",
     "tags": [
      "FDE"
     ],
     "skill": "Delivery",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 25,
     "why": "You \"improve\" a client page on Friday and it breaks. Without history you rebuild from memory. <b>Git</b> is a tool that saves a snapshot history of your files, so you can see every change and go back. <b>GitHub</b> is a website that stores a Git project online so you can share it and publish from it.",
     "learn": [
      {
       "h": "Four words",
       "p": [
        "A <b>repository</b> (repo) is a project folder that Git tracks.",
        "A <b>commit</b> is one saved snapshot with a short message that says what changed and why.",
        "A <b>branch</b> is a separate line of work, so you can try something without touching the working version. The main one is usually called <b>main</b>.",
        "A <b>pull request</b> asks to merge a branch into main, and lets someone review it first."
       ]
      },
      {
       "h": "The daily loop",
       "p": [
        "<code>git status</code> shows what changed. <code>git add .</code> chooses the changes. <code>git commit -m \"Fix mobile menu\"</code> saves the snapshot. <code>git push</code> sends your commits to GitHub."
       ]
      },
      {
       "h": "Rules that protect clients",
       "p": [
        "Never commit passwords or API keys. Once pushed, treat them as leaked. Keep them in environment variables or a file that Git is told to ignore (<code>.gitignore</code>).",
        "Write commit messages a stranger could read. \"Fix mobile menu overlap\" beats \"stuff\"."
       ]
      }
     ],
     "worked": {
      "setup": "You fixed a typo in about.html. Save it with Git and send it to GitHub.",
      "steps": [
       {
        "do": "git status",
        "why": "Confirms only about.html changed."
       },
       {
        "do": "git add about.html",
        "why": "Chooses that file for the next snapshot."
       },
       {
        "do": "git commit -m \"Fix typo in About page\"",
        "why": "Saves the snapshot with a clear message."
       },
       {
        "do": "git push",
        "why": "Sends the commit to GitHub."
       }
      ],
      "result": "The fix is in the history and online, and you can undo it later if needed."
     },
     "turn": {
      "q": "What do you call one saved snapshot in Git, the thing you create with git commit? One word.",
      "a": [
       "commit"
      ],
      "hint": "It is also the name of the command.",
      "sol": "A commit is one saved snapshot with a message."
     },
     "field": {
      "client": "Handoff",
      "ask": "A client asks what changed last week. You show the list of commits with their messages instead of trying to remember."
     },
     "explain": "Explain to a client, in three sentences, why you keep their site in Git.",
     "quiz": [
      {
       "q": "What is a commit?",
       "o": [
        "A browser tab",
        "A CSS rule",
        "A saved snapshot of your changes with a message",
        "A web server"
       ],
       "a": 2,
       "why": "Each commit is a point you can return to."
      },
      {
       "q": "Why use a branch?",
       "o": [
        "To make the site faster",
        "To hide a bug from Git",
        "To compress images",
        "To try changes without touching the working version"
       ],
       "a": 3,
       "why": "A branch keeps experiments separate until you merge."
      },
      {
       "q": "You pushed an API key to GitHub by mistake. What should you do?",
       "o": [
        "Treat it as leaked and replace it",
        "Nothing, it is hidden",
        "Delete the repo name",
        "Rename the file"
       ],
       "a": 0,
       "why": "Git keeps history, so the key can still be read. Replace the key."
      },
      {
       "q": "What does git push do?",
       "o": [
        "Writes CSS",
        "Sends your commits to GitHub",
        "Deletes files",
        "Opens the browser"
       ],
       "a": 1,
       "why": "Push uploads your commits to the online repo."
      },
      {
       "q": "Which commit message helps the most?",
       "o": [
        "stuff",
        "asdf",
        "Fix mobile menu overlap",
        "update"
       ],
       "a": 2,
       "why": "A clear message says what changed."
      }
     ],
     "refresh": "cts1800.9_2",
     "cards": [
      [
       "Git",
       "A tool that saves a snapshot history of your files, so you can see every change and go back."
      ],
      [
       "GitHub",
       "A website that stores a Git project online so you can share it and publish from it."
      ],
      [
       "commit",
       "One saved snapshot with a short message that says what changed and why."
      ],
      [
       "branch",
       "A separate line of work, so you can try something without touching the working version."
      ],
      [
       "main",
       "The main one is usually called main."
      ]
     ],
     "img": "media/lesson-cts1800-9-2.jpg",
     "imgAlt": "A leather-bound ledger with ribbon bookmarks marking several pages, and a brass key on a chain",
     "best": {
      "t": "Git & GitHub Crash Course for Beginners [2026]",
      "u": "https://www.youtube.com/watch?v=mAFoROnOfHs",
      "by": "freeCodeCamp.org",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "mAFoROnOfHs",
       "t": "Git & GitHub Crash Course for Beginners [2026]",
       "by": "freeCodeCamp.org"
      }
     }
    },
    {
     "id": "9-3",
     "t": "Type, color and a little motion",
     "tags": [
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Two sites hold the same words. One feels trustworthy and one feels cheap, and the difference is mostly type, color and spacing. These are CSS properties you already know how to set, used with care.",
     "learn": [
      {
       "h": "Type that reads",
       "p": [
        "<code>font-family</code> picks the typeface. Always add a fallback list that ends with a generic family: <code>font-family: Georgia, serif;</code>.",
        "Body text around 16px, a <code>line-height</code> near 1.5 and a line length under about 75 characters read comfortably. Use <b>rem</b> units (relative to the base text size) so people who enlarge text in settings are respected."
       ]
      },
      {
       "h": "Color that works",
       "p": [
        "Pick one main color, one accent and neutrals. Text must have enough <b>contrast</b> (the difference in brightness between text and background). Many people cannot read pale gray on white.",
        "Never use color as the only signal. A required field needs a word or symbol too, not just a red border."
       ]
      },
      {
       "h": "Motion, lightly",
       "p": [
        "<code>transition: background-color 0.2s;</code> makes a change ease in instead of snapping. Keep motion short and purposeful, and honor people who ask their device for less motion with <code>@media (prefers-reduced-motion: reduce)</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Make a button color change gently on hover.",
      "steps": [
       {
        "do": "Style the button with a background color",
        "why": "This is the starting state."
       },
       {
        "do": "Add transition: background-color 0.2s;",
        "why": "It tells the browser to ease any change to that property."
       },
       {
        "do": "Add button:hover { background-color: #1d5; }",
        "why": "This is the end state. The browser animates between the two."
       }
      ],
      "result": "Hovering fades the color in over 0.2 seconds."
     },
     "turn": {
      "q": "Which CSS property sets the space between lines of text? Give the property name.",
      "a": [
       "line-height"
      ],
      "hint": "Two words joined by a dash.",
      "sol": "line-height controls the spacing between lines."
     },
     "field": {
      "client": "Brand polish",
      "ask": "A client says their site \"looks off\". You fix the type scale, spacing and one low-contrast gray, and it feels professional without changing a word."
     },
     "explain": "Explain why a pale gray on white text is a business problem and not only a taste problem.",
     "quiz": [
      {
       "q": "Why add a generic family like serif at the end of font-family?",
       "o": [
        "It speeds up the page",
        "It makes text bold",
        "It hides the text",
        "It is the fallback if the first font is missing"
       ],
       "a": 3,
       "why": "If a font does not load, the browser uses the fallback."
      },
      {
       "q": "Why is low contrast a problem?",
       "o": [
        "Many people cannot read it",
        "It slows the server",
        "It breaks HTML",
        "It deletes the text"
       ],
       "a": 0,
       "why": "Readable contrast is part of accessibility and usability."
      },
      {
       "q": "What does a transition do?",
       "o": [
        "Saves a form",
        "Eases a change over time instead of snapping",
        "Loads a file",
        "Adds a link"
       ],
       "a": 1,
       "why": "It animates between two states of a property."
      },
      {
       "q": "What does prefers-reduced-motion let you do?",
       "o": [
        "Block ads",
        "Validate forms",
        "Tone down animation for people who ask for it",
        "Speed up images"
       ],
       "a": 2,
       "why": "It respects a device setting for less motion."
      },
      {
       "q": "Is a red border alone enough to mark a required field?",
       "o": [
        "Yes",
        "Only on phones",
        "Only in Chrome",
        "No, add a word or symbol too"
       ],
       "a": 3,
       "why": "Color alone excludes people who cannot tell the colors apart."
      }
     ],
     "refresh": "cts1800.9_3",
     "cards": [
      [
       "rem",
       "Relative to the base text size."
      ],
      [
       "contrast",
       "The difference in brightness between text and background."
      ]
     ],
     "img": "media/lesson-cts1800-9-3.jpg",
     "imgAlt": "A wooden drawer of type specimens and fabric color swatches in muted greens and ochre, one swatch pulled out"
    },
    {
     "id": "9-4",
     "t": "Media, semantic HTML and search basics",
     "tags": [
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 20,
     "why": "A client asks why their bakery does not show up when people search the town. Often the page is a pile of generic boxes with a missing title and no description. <b>Semantic HTML</b> means using tags that say what a thing is (a header, a nav, an article), which helps screen readers and search engines understand the page.",
     "learn": [
      {
       "h": "Say what it is",
       "p": [
        "Use <code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code> and <code>footer</code> instead of a <code>div</code> for everything. Use one <code>h1</code> per page and keep headings in order."
       ]
      },
      {
       "h": "Search basics (SEO)",
       "p": [
        "<b>SEO</b> (search engine optimization) means making a page easy to find honestly. Give every page a unique <code>title</code> and a <code>meta name=\"description\"</code> that says in a sentence what is there. Use real text for headings (not text baked into an image) and write clear link text, not \"click here\"."
       ]
      },
      {
       "h": "Audio, video and embeds",
       "p": [
        "<code>video</code> and <code>audio</code> tags play files with built-in controls. Add the <code>controls</code> attribute, and captions or a transcript for people who cannot hear.",
        "An <code>iframe</code> embeds another page, like a map or a video player. Treat embeds as third-party code: they can slow your page and track visitors."
       ]
      }
     ],
     "worked": {
      "setup": "Replace a page made of div boxes with meaningful structure.",
      "steps": [
       {
        "do": "Wrap the top area in header and the menu links in nav",
        "why": "Screen readers can jump straight to the menu."
       },
       {
        "do": "Put the page content in main with one h1",
        "why": "Tools can find the primary content and the page topic."
       },
       {
        "do": "Add a unique title and a meta description in head",
        "why": "Search results show these."
       }
      ],
      "result": "The page looks the same and is easier for people, assistive tools and search to understand."
     },
     "turn": {
      "q": "Which HTML tag holds the page navigation links, instead of a plain div? One word.",
      "a": [
       "nav"
      ],
      "hint": "Short for navigation.",
      "sol": "The nav element marks the navigation links."
     },
     "field": {
      "client": "Local business",
      "ask": "A client wants to be found. You fix titles, descriptions and headings first, because they cost nothing and make the biggest difference."
     },
     "explain": "Explain to a client why \"click here\" is a poor link and what to write instead.",
     "quiz": [
      {
       "q": "Why use header and nav instead of div?",
       "o": [
        "They say what the content is",
        "They are faster to type",
        "They change colors",
        "They add images"
       ],
       "a": 0,
       "why": "Meaning helps assistive tools and search engines."
      },
      {
       "q": "How many h1 tags should a page normally have?",
       "o": [
        "One per paragraph",
        "One",
        "Ten",
        "None"
       ],
       "a": 1,
       "why": "One h1 names the page topic."
      },
      {
       "q": "What does the meta description do?",
       "o": [
        "Plays video",
        "Blocks bots",
        "Summarizes the page, often shown in search results",
        "Colors the page"
       ],
       "a": 2,
       "why": "It is a short summary of the page."
      },
      {
       "q": "Why add captions or a transcript to a video?",
       "o": [
        "It plays faster",
        "It removes ads",
        "It changes the font",
        "People who cannot hear can still use it"
       ],
       "a": 3,
       "why": "It is an accessibility requirement and helps everyone in a quiet place."
      },
      {
       "q": "What is a risk of an iframe embed?",
       "o": [
        "Third-party code can slow the page or track visitors",
        "It breaks the browser",
        "It deletes your HTML",
        "It disables CSS"
       ],
       "a": 0,
       "why": "An embed loads someone else code into your page."
      }
     ],
     "refresh": "cts1800.9_4",
     "cards": [
      [
       "SEO",
       "Search engine optimization."
      ],
      [
       "Semantic HTML",
       "Using tags that say what a thing is (a header, a nav, an article), which helps screen readers and search engines understand the page."
      ]
     ],
     "img": "media/lesson-cts1800-9-4.jpg",
     "imgAlt": "An old library card catalog drawer open with labeled cards, a brass reading lamp above",
     "best": {
      "t": "Learn HTML – Full Tutorial for Beginners",
      "u": "https://www.youtube.com/watch?v=kUMe1FH4CHE&t=7258s",
      "by": "freeCodeCamp.org",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "kUMe1FH4CHE",
       "start": 7258,
       "end": 8693,
       "t": "Learn HTML – Full Tutorial for Beginners",
       "by": "freeCodeCamp.org"
      }
     }
    },
    {
     "id": "9-5",
     "t": "Speed and Lighthouse",
     "tags": [
      "FDE"
     ],
     "skill": "Quality control",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 20,
     "why": "A client says the site \"feels slow\". People leave pages that take a few seconds to show. <b>Performance</b> means how fast a page loads and responds. <b>Lighthouse</b> is a free audit built into Chrome DevTools that scores a page for performance, accessibility, best practices and search basics, and lists fixes.",
     "learn": [
      {
       "h": "Why pages are slow",
       "p": [
        "Big images are the usual cause. A phone photo can be many megabytes. Resize to the size it is shown, use a modern format such as WebP, and add <code>loading=\"lazy\"</code> to images below the fold so they load only when scrolled near.",
        "Too many files and too much JavaScript also slow the page. Every extra font, script and embed costs time."
       ]
      },
      {
       "h": "Reading a Lighthouse report",
       "p": [
        "Run it on a phone profile. A score is a guide, not a goal. Read the list of opportunities and fix the biggest first.",
        "Measure before and after each fix so you know it worked."
       ]
      },
      {
       "h": "Always give images a size",
       "p": [
        "Set <code>width</code> and <code>height</code> on images so the page does not jump while they load."
       ]
      }
     ],
     "worked": {
      "setup": "A home page scores low and the report blames a 4 MB hero photo.",
      "steps": [
       {
        "do": "Resize the photo to the width it is shown, then export as WebP",
        "why": "Fewer pixels and a smaller format means far fewer bytes."
       },
       {
        "do": "Add width and height attributes to the image",
        "why": "The browser reserves space, so nothing jumps."
       },
       {
        "do": "Run Lighthouse again",
        "why": "You prove the change helped instead of assuming."
       }
      ],
      "result": "The page loads faster and you have before and after numbers for the client."
     },
     "turn": {
      "q": "Which attribute makes an image load only when the visitor scrolls near it? Give it as name=\"value\".",
      "a": [
       "loading=\"lazy\"",
       "loading='lazy'"
      ],
      "hint": "The attribute is loading.",
      "sol": "loading=\"lazy\" delays offscreen images."
     },
     "field": {
      "client": "Before and after",
      "ask": "You hand a client a Lighthouse report from before and after your fixes. Numbers beat opinions in a renewal meeting."
     },
     "explain": "Explain why a 4 MB photo can make a whole page feel slow, to a client with no technical background.",
     "quiz": [
      {
       "q": "What is the most common cause of a slow page?",
       "o": [
        "A title tag",
        "Oversized images",
        "Short headings",
        "Too few links"
       ],
       "a": 1,
       "why": "Big images are often most of the bytes."
      },
      {
       "q": "What does loading=\"lazy\" do?",
       "o": [
        "Hides the image",
        "Compresses CSS",
        "Loads offscreen images later",
        "Makes the page slower"
       ],
       "a": 2,
       "why": "Images load when the visitor scrolls near them."
      },
      {
       "q": "Why set width and height on images?",
       "o": [
        "To change color",
        "To add alt text",
        "To sort links",
        "So the page does not jump while loading"
       ],
       "a": 3,
       "why": "The browser reserves the space ahead of time."
      },
      {
       "q": "What is Lighthouse?",
       "o": [
        "An audit tool in Chrome DevTools",
        "A hosting company",
        "A JavaScript library",
        "A font"
       ],
       "a": 0,
       "why": "It scores a page and suggests fixes."
      },
      {
       "q": "How do you know a fix helped?",
       "o": [
        "Wait a week",
        "Measure before and after",
        "Assume it did",
        "Ask a friend"
       ],
       "a": 1,
       "why": "Comparing numbers shows whether it worked."
      }
     ],
     "refresh": "cts1800.9_5",
     "cards": [
      [
       "Performance",
       "How fast a page loads and responds."
      ],
      [
       "Lighthouse",
       "A free audit built into Chrome DevTools that scores a page for performance, accessibility, best practices and search basics, and lists fixes."
      ]
     ],
     "img": "media/lesson-cts1800-9-5.jpg",
     "imgAlt": "A brass stopwatch on a walnut desk beside two small wooden crates, one large and one small",
     "best": {
      "t": "Use Lighthouse and Chrome UX Report to optimize web performance",
      "u": "https://www.youtube.com/watch?v=UvK9zAsSM8Q",
      "by": "Chrome for Developers",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "UvK9zAsSM8Q",
       "t": "Use Lighthouse and Chrome UX Report to optimize web performance",
       "by": "Chrome for Developers"
      }
     }
    },
    {
     "id": "9-6",
     "t": "Saving small data in the browser",
     "tags": [
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client wants a \"dark mode\" button that remembers the choice next visit. A page forgets everything when it reloads unless you save it somewhere. <b>localStorage</b> is a small place inside the visitor browser where your JavaScript can save text that stays after the page closes.",
     "learn": [
      {
       "h": "The three calls",
       "p": [
        "<code>localStorage.setItem(\"theme\", \"dark\")</code> saves a value under a name.",
        "<code>localStorage.getItem(\"theme\")</code> reads it back, or gives <code>null</code> if nothing was saved.",
        "<code>localStorage.removeItem(\"theme\")</code> deletes it.",
        "It only stores text. To save a list or object, turn it into text with <code>JSON.stringify(x)</code> and back with <code>JSON.parse(text)</code>."
       ]
      },
      {
       "h": "What not to store",
       "p": [
        "Anyone can read and change localStorage from DevTools, and scripts on the page can read it. Never store passwords, tokens or private data there. It is for harmless preferences like theme or last tab."
       ]
      },
      {
       "h": "Not a database",
       "p": [
        "The data lives on one browser on one device. A different phone sees nothing. Real user data belongs on a server."
       ]
      }
     ],
     "worked": {
      "setup": "Remember the visitor theme choice.",
      "steps": [
       {
        "do": "On click, call localStorage.setItem(\"theme\", \"dark\")",
        "why": "This saves the choice."
       },
       {
        "do": "On page load, read const t = localStorage.getItem(\"theme\")",
        "why": "It returns the saved value or null."
       },
       {
        "do": "If t is \"dark\", add the dark class to the body",
        "why": "The page applies the remembered choice."
       }
      ],
      "result": "The theme stays after a reload on that browser."
     },
     "turn": {
      "q": "What does localStorage.getItem return when nothing was saved under that name? One word.",
      "a": [
       "null"
      ],
      "hint": "It is a special value that means nothing here.",
      "sol": "It returns null."
     },
     "field": {
      "client": "Small convenience",
      "ask": "You add a remembered theme and a saved form draft. You do not store anything private, and you tell the client why."
     },
     "explain": "Explain to a client why a saved password must never go in localStorage.",
     "quiz": [
      {
       "q": "What can localStorage store directly?",
       "o": [
        "Whole servers",
        "Videos only",
        "Text",
        "Images only"
       ],
       "a": 2,
       "why": "It stores strings. Use JSON to store lists and objects."
      },
      {
       "q": "How do you save a list in localStorage?",
       "o": [
        "Pass the list directly",
        "Use CSS",
        "You cannot",
        "Turn it into text with JSON.stringify"
       ],
       "a": 3,
       "why": "JSON.stringify converts it to text."
      },
      {
       "q": "Which is safe to put in localStorage?",
       "o": [
        "A theme preference",
        "A password",
        "A bank number",
        "A private key"
       ],
       "a": 0,
       "why": "Only harmless preferences belong there."
      },
      {
       "q": "You saved a setting on your laptop. What does your phone show?",
       "o": [
        "The laptop screen",
        "Nothing, it is stored in one browser",
        "The same setting",
        "An error page"
       ],
       "a": 1,
       "why": "localStorage is per browser and device."
      },
      {
       "q": "What does getItem return for a missing name?",
       "o": [
        "An error that stops the site",
        "The number zero",
        "null",
        "An empty page"
       ],
       "a": 2,
       "why": "It returns null, so check for it."
      }
     ],
     "refresh": "cts1800.9_6",
     "cards": [
      [
       "localStorage",
       "A small place inside the visitor browser where your JavaScript can save text that stays after the page closes."
      ]
     ],
     "img": "media/lesson-cts1800-9-6.jpg",
     "imgAlt": "A small wooden box with a brass latch holding a few index cards, on a leather desk",
     "best": {
      "t": "How to use Local Storage in JavaScript for Beginners",
      "u": "https://www.youtube.com/watch?v=NQMs0rn6kwM",
      "by": "Web Dev Tutorial",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "NQMs0rn6kwM",
       "t": "How to use Local Storage in JavaScript for Beginners",
       "by": "Web Dev Tutorial"
      }
     }
    }
   ]
  },
  {
   "id": "pro",
   "title": "Professional",
   "lanes": [
    "I"
   ],
   "sum": "Setting client expectations, and the licensing, copyright and accessibility rules that apply to a site.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Setting client expectations, and the licensing, copyright and accessibility rules that apply to a site."
     ]
    }
   ],
   "terms": [
    [
     "scope",
     "This is the scope."
    ],
    [
     "IP",
     "Intellectual property."
    ],
    [
     "license",
     "A license says how you may use something."
    ],
    [
     "WCAG",
     "The W3C's WCAG guidelines are the usual yardstick."
    ]
   ],
   "fde": "Clear scope and legal basics protect you and the client. Accessibility is a legal and business issue, not a nice-to-have.",
   "res": [
    {
     "t": "W3C WAI · WCAG 2 overview",
     "u": "https://www.w3.org/WAI/standards-guidelines/wcag/",
     "s": "W3C Web Accessibility Initiative",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Scope is...",
     "o": [
      "The server",
      "The footer",
      "What the project includes",
      "The font"
     ],
     "a": 2,
     "why": "Agreed boundaries."
    },
    {
     "q": "Before using a photo, check...",
     "o": [
      "The file size only",
      "The color",
      "The caption",
      "The license"
     ],
     "a": 3,
     "why": "License rules decide use."
    }
   ],
   "teach": "Explain how you would set expectations on a site project, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Managing client expectations",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Communication",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client says \"just a small change\" that touches every page. Setting expectations early is the difference between a happy client and a free rebuild.",
     "learn": [
      {
       "h": "Scope",
       "p": [
        "Write down what is included: pages, features, rounds of changes, deadline. This is the <b>scope</b>.",
        "When a request is outside scope, say so kindly and offer a price or a later phase."
       ]
      },
      {
       "h": "Communication",
       "p": [
        "Share short updates on a regular schedule. Show work in progress on a real link, not screenshots only.",
        "Confirm decisions in writing."
       ]
      }
     ],
     "worked": {
      "setup": "A client asks for a new page after approval. Respond.",
      "steps": [
       {
        "do": "Check scope",
        "why": "Is it included?"
       },
       {
        "do": "Offer options",
        "why": "Add it with a quote, or a later phase."
       }
      ],
      "result": "That page is outside the agreed scope. I can add it for a quote."
     },
     "turn": {
      "q": "What do you call the written list of what a project includes? Type one word.",
      "a": [
       "scope"
      ],
      "hint": "It is also a word for how far something reaches.",
      "sol": "Scope."
     },
     "field": {
      "client": "Retainers",
      "ask": "FDEs live on repeat work. Clear scope and updates are why clients come back."
     },
     "explain": "Write a two-sentence reply declining an extra feature while keeping the client happy.",
     "quiz": [
      {
       "q": "Scope is...",
       "o": [
        "The server",
        "The footer",
        "What the project includes",
        "The font"
       ],
       "a": 2,
       "why": "Agreed boundaries."
      },
      {
       "q": "Out-of-scope requests should get...",
       "o": [
        "Free work",
        "Silence",
        "A refund",
        "A kind no or a quote"
       ],
       "a": 3,
       "why": "Protect time and trust."
      },
      {
       "q": "Confirm decisions...",
       "o": [
        "In writing",
        "Never",
        "Only by phone",
        "By guessing"
       ],
       "a": 0,
       "why": "Avoid disputes."
      },
      {
       "q": "Updates should be...",
       "o": [
        "Secret",
        "Regular and short",
        "Rare",
        "Only at the end"
       ],
       "a": 1,
       "why": "No surprises."
      },
      {
       "q": "Show work in progress with...",
       "o": [
        "A rumor",
        "A PDF only",
        "A live preview link",
        "Nothing"
       ],
       "a": 2,
       "why": "Real pages beat mockups."
      }
     ],
     "refresh": "cts1800.6_1",
     "cards": [
      [
       "scope",
       "This is the scope."
      ]
     ],
     "img": "media/lesson-cts1800-6-1.jpg",
     "imgAlt": "Two coffee cups and a signed paper contract on a walnut table, warm lamp light"
    },
    {
     "id": "6-2",
     "t": "Licensing, IP and accessibility law basics",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Quality control",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client sends a photo they found online and a font a friend gave them. If either is not licensed, the client can be sued, and so can you. This lesson is general information, not legal advice.",
     "learn": [
      {
       "h": "Licensing and IP",
       "p": [
        "<b>IP</b> (intellectual property) means creations like photos, text, code and fonts that belong to someone. Use only what you made, bought or have a license for.",
        "A <b>license</b> says how you may use something. Read it; credit when required; keep proof of purchase."
       ]
      },
      {
       "h": "Accessibility",
       "p": [
        "Many places expect sites to be usable by people with disabilities. The W3C's <b>WCAG</b> guidelines are the usual yardstick.",
        "Ask the client which rules apply to them and check with a lawyer for legal questions."
       ]
      }
     ],
     "worked": {
      "setup": "A client sends a photo with no license. What do you do?",
      "steps": [
       {
        "do": "Do not publish",
        "why": "Unknown rights are risk."
       },
       {
        "do": "Ask for proof or replace it",
        "why": "Use a licensed or own photo."
       }
      ],
      "result": "Ask for the license or use a photo with a clear license."
     },
     "turn": {
      "q": "What do the letters IP stand for? Type two words.",
      "a": [
       "intellectualproperty"
      ],
      "hint": "It protects creations.",
      "sol": "Intellectual property."
     },
     "field": {
      "client": "Compliance",
      "ask": "Public and larger clients ask about accessibility in contracts. Knowing the guideline names makes you credible."
     },
     "explain": "Explain to a client why using a found photo is risky.",
     "quiz": [
      {
       "q": "Before using a photo, check...",
       "o": [
        "The file size only",
        "The color",
        "The caption",
        "The license"
       ],
       "a": 3,
       "why": "License rules decide use."
      },
      {
       "q": "WCAG is...",
       "o": [
        "A set of accessibility guidelines",
        "A server",
        "A hosting plan",
        "A font"
       ],
       "a": 0,
       "why": "W3C's accessibility guidelines."
      },
      {
       "q": "Legal questions go to...",
       "o": [
        "Search results",
        "A lawyer",
        "The browser",
        "The host"
       ],
       "a": 1,
       "why": "You are not their counsel."
      },
      {
       "q": "Keep proof of...",
       "o": [
        "Colors",
        "Nothing",
        "Purchase and permission",
        "Your lunch"
       ],
       "a": 2,
       "why": "Evidence protects the client."
      },
      {
       "q": "An unlicensed font on a client site is...",
       "o": [
        "Fine",
        "Faster",
        "Required",
        "A risk for the client"
       ],
       "a": 3,
       "why": "Licenses cover fonts too."
      }
     ],
     "best": {
      "t": "W3C WAI · WCAG 2 overview",
      "u": "https://www.w3.org/WAI/standards-guidelines/wcag/",
      "by": "W3C Web Accessibility Initiative",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.6_2",
     "cards": [
      [
       "IP",
       "Intellectual property."
      ],
      [
       "license",
       "A license says how you may use something."
      ],
      [
       "WCAG",
       "The W3C's WCAG guidelines are the usual yardstick."
      ]
     ],
     "img": "media/lesson-cts1800-6-2.jpg",
     "imgAlt": "A brass scale of justice on a library table next to a stack of bound books"
    }
   ]
  },
  {
   "id": "plus",
   "title": "Bachelor's+: React, servers and Next.js",
   "lanes": [
    "I"
   ],
   "sum": "Bachelor's+: React components, props and state, talking to a server, and a Next.js overview.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Bachelor's+: React components, props and state, talking to a server, and a Next.js overview."
     ]
    }
   ],
   "terms": [
    [
     "component",
     "A function that returns a piece of the page."
    ],
    [
     "State",
     "Memory a component keeps between draws, like whether a menu is open."
    ],
    [
     "Props",
     "Props are the inputs you pass in: ."
    ],
    [
     "JSON",
     "Text shaped like objects."
    ],
    [
     "Next.js",
     "A framework (a set of ready-made conventions on top of React)."
    ]
   ],
   "fde": "React and Next.js are how modern client front ends and AI demos are built. Read the pattern, then ship it.",
   "res": [
    {
     "t": "React · Your first component",
     "u": "https://react.dev/learn/your-first-component",
     "s": "React",
     "tag": "Free"
    },
    {
     "t": "Full Stack Open · Getting data from server",
     "u": "https://fullstackopen.com/en/part2/getting_data_from_server",
     "s": "Full Stack Open (University of Helsinki)",
     "tag": "Free"
    },
    {
     "t": "Next.js docs · Layouts and pages",
     "u": "https://nextjs.org/docs/app/getting-started/layouts-and-pages",
     "s": "Next.js",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A component is...",
     "o": [
      "A style file",
      "A server",
      "A database",
      "A reusable piece of UI written as a function"
     ],
     "a": 3,
     "why": "Write once, reuse."
    },
    {
     "q": "GET is used to...",
     "o": [
      "Read data",
      "Delete the server",
      "Style pages",
      "Encrypt"
     ],
     "a": 0,
     "why": "Read-only request."
    },
    {
     "q": "Next.js builds on...",
     "o": [
      "Excel",
      "React",
      "Python",
      "PHP"
     ],
     "a": 1,
     "why": "A React framework."
    }
   ],
   "teach": "Explain components and state to a non-programmer, in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "React: components, props and state",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 30,
     "why": "Your client's site now has a dozen repeated cards and a menu that opens. Copy-paste does not scale. React lets you write each piece once as a component and reuse it.",
     "learn": [
      {
       "h": "Components and props",
       "p": [
        "A <b>component</b> is a function that returns a piece of the page. <code>function Card({ title }) { return <h2>{title}</h2>; }</code>.",
        "<b>Props</b> are the inputs you pass in: <code><Card title=\"Cakes\" /></code>. One component, many cards."
       ]
      },
      {
       "h": "State",
       "p": [
        "<b>State</b> is memory a component keeps between draws, like whether a menu is open. <code>const [open, setOpen] = useState(false);</code>.",
        "When you call setOpen, React redraws the part of the page that changed."
       ]
      }
     ],
     "worked": {
      "setup": "Make a Card component that shows a price prop.",
      "steps": [
       {
        "do": "Accept props",
        "why": "function Card({ price })"
       },
       {
        "do": "Return markup",
        "why": "Show the value in braces."
       }
      ],
      "result": "function Card({ price }) { return <p>{price}</p>; }"
     },
     "turn": {
      "q": "Which function lets a component remember a value? Type its name.",
      "a": [
       "usestate"
      ],
      "hint": "It starts with use.",
      "sol": "useState."
     },
     "field": {
      "client": "Demo front end",
      "ask": "Most client AI demos you ship will be React or Next.js. Components make reskinning fast."
     },
     "explain": "Explain props and state with an everyday analogy.",
     "quiz": [
      {
       "q": "A component is...",
       "o": [
        "A style file",
        "A server",
        "A database",
        "A reusable piece of UI written as a function"
       ],
       "a": 3,
       "why": "Write once, reuse."
      },
      {
       "q": "Props are...",
       "o": [
        "Inputs passed to a component",
        "Stored passwords",
        "Fonts",
        "Hooks only"
       ],
       "a": 0,
       "why": "Data coming in."
      },
      {
       "q": "State is...",
       "o": [
        "A route",
        "Memory kept by a component",
        "A CSS rule",
        "A file"
       ],
       "a": 1,
       "why": "It changes over time."
      },
      {
       "q": "Changing state causes...",
       "o": [
        "Nothing",
        "A new domain",
        "A redraw of that part",
        "A server restart"
       ],
       "a": 2,
       "why": "React updates the UI."
      },
      {
       "q": "useState returns...",
       "o": [
        "A page",
        "A color",
        "An id",
        "The value and a function to change it"
       ],
       "a": 3,
       "why": "A pair."
      }
     ],
     "best": {
      "t": "React · Your first component",
      "u": "https://react.dev/learn/your-first-component",
      "by": "React",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "Tn6-PIqc4UM",
       "t": "React in 100 Seconds",
       "by": "Fireship"
      }
     },
     "refresh": "cts1800.7_1",
     "cards": [
      [
       "component",
       "A function that returns a piece of the page."
      ],
      [
       "State",
       "Memory a component keeps between draws, like whether a menu is open."
      ],
      [
       "Props",
       "Props are the inputs you pass in: ."
      ]
     ],
     "img": "media/lesson-cts1800-7-1.jpg",
     "imgAlt": "Stacks of identical wooden building blocks each stamped differently, a tidy workbench"
    },
    {
     "id": "7-2",
     "t": "Talking to a server",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Integration",
     "lanes": [
      "I"
     ],
     "mins": 30,
     "why": "The booking form must save to a real list, not just show a message. The browser talks to a server, and the server owns the data.",
     "learn": [
      {
       "h": "The pattern",
       "p": [
        "The page sends a request (GET to read, POST to send). The server answers with data, usually <b>JSON</b> (text shaped like objects).",
        "A server written in Node and Express, or Python, holds secrets and the database. The browser never does."
       ]
      },
      {
       "h": "In React",
       "p": [
        "Load data once with a side effect, show a loading state, handle errors, then draw. The Full Stack Open course covers this in its Part 2 and Part 3."
       ]
      }
     ],
     "worked": {
      "setup": "Name the HTTP method for sending a booking.",
      "steps": [
       {
        "do": "Sending new data",
        "why": "POST creates."
       },
       {
        "do": "Reading is GET",
        "why": "Not this."
       }
      ],
      "result": "POST"
     },
     "turn": {
      "q": "Which HTTP method reads data? Type it.",
      "a": [
       "get"
      ],
      "hint": "Three letters.",
      "sol": "GET."
     },
     "field": {
      "client": "Real integrations",
      "ask": "Almost every FDE task joins a front end to a client's API. This pattern repeats."
     },
     "explain": "Draw the path of a form submit from browser to server and back.",
     "quiz": [
      {
       "q": "GET is used to...",
       "o": [
        "Read data",
        "Delete the server",
        "Style pages",
        "Encrypt"
       ],
       "a": 0,
       "why": "Read-only request."
      },
      {
       "q": "POST is used to...",
       "o": [
        "Cache",
        "Send new data",
        "Only read",
        "Style"
       ],
       "a": 1,
       "why": "Create something."
      },
      {
       "q": "JSON is...",
       "o": [
        "A language server",
        "A font",
        "Text shaped like objects",
        "An image"
       ],
       "a": 2,
       "why": "A common data format."
      },
      {
       "q": "Secrets belong...",
       "o": [
        "In React state",
        "In HTML",
        "In props",
        "On the server"
       ],
       "a": 3,
       "why": "Never in the browser."
      },
      {
       "q": "Show the visitor...",
       "o": [
        "A loading state and an error state",
        "Nothing while waiting",
        "Only success",
        "A blank page"
       ],
       "a": 0,
       "why": "Handle every outcome."
      }
     ],
     "best": {
      "t": "Full Stack Open · Getting data from server",
      "u": "https://fullstackopen.com/en/part2/getting_data_from_server",
      "by": "Full Stack Open (University of Helsinki)",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.7_2",
     "cards": [
      [
       "JSON",
       "Text shaped like objects."
      ]
     ],
     "img": "media/lesson-cts1800-7-2.jpg",
     "imgAlt": "A brass pneumatic tube junction with two labeled tubes and arriving canisters"
    },
    {
     "id": "7-3",
     "t": "Next.js overview",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "For the capstone you need pages, layouts, and deployment in one place. Next.js is a framework built on React that provides them.",
     "learn": [
      {
       "h": "What it gives you",
       "p": [
        "<b>Next.js</b> is a framework (a set of ready-made conventions on top of React). Files in the app folder become pages. A <code>layout</code> file is your template.",
        "Server code can live beside page code, so secrets stay on the server."
       ]
      },
      {
       "h": "Deploy",
       "p": [
        "Push to Git and a host such as Vercel builds and serves the site. Read the official getting-started pages first, and check that your version matches the docs."
       ]
      }
     ],
     "worked": {
      "setup": "Which file acts as your shared header and footer?",
      "steps": [
       {
        "do": "Layouts wrap pages",
        "why": "A layout file."
       },
       {
        "do": "Pages go inside it",
        "why": "As children."
       }
      ],
      "result": "layout"
     },
     "turn": {
      "q": "In Next.js, the shared wrapper around pages is called a what? Type one word.",
      "a": [
       "layout"
      ],
      "hint": "It is the template idea from lesson 3-6.",
      "sol": "Layout."
     },
     "field": {
      "client": "Capstone",
      "ask": "This is the toolset for your rebuild project."
     },
     "explain": "Explain why a framework helps when a site grows from 5 pages to 50.",
     "quiz": [
      {
       "q": "Next.js builds on...",
       "o": [
        "Excel",
        "React",
        "Python",
        "PHP"
       ],
       "a": 1,
       "why": "A React framework."
      },
      {
       "q": "A layout is...",
       "o": [
        "A bug",
        "A database",
        "Shared structure for pages",
        "A color"
       ],
       "a": 2,
       "why": "Your template."
      },
      {
       "q": "Server code in Next.js...",
       "o": [
        "Is public",
        "Runs in CSS",
        "Is not allowed",
        "Can keep secrets off the browser"
       ],
       "a": 3,
       "why": "Helps with keys."
      },
      {
       "q": "Files in the app folder become...",
       "o": [
        "Pages and routes",
        "Images only",
        "Secrets",
        "Tests"
       ],
       "a": 0,
       "why": "File-based routing."
      },
      {
       "q": "Before relying on docs, check...",
       "o": [
        "The domain",
        "Your version",
        "The color",
        "The font"
       ],
       "a": 1,
       "why": "APIs change."
      }
     ],
     "best": {
      "t": "Next.js docs · Layouts and pages",
      "u": "https://nextjs.org/docs/app/getting-started/layouts-and-pages",
      "by": "Next.js",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "1WmNXEVia8I",
       "t": "Next.js for Beginners - Full Course",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "cts1800.7_3",
     "cards": [
      [
       "Next.js",
       "A framework (a set of ready-made conventions on top of React)."
      ]
     ],
     "img": "media/lesson-cts1800-7-3.jpg",
     "imgAlt": "A wooden blueprint cabinet with rolled plans and a brass key"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: rebuild one client site in Next.js",
   "lanes": [
    "I"
   ],
   "sum": "Capstone: plan, build and deploy a client site rebuild in Next.js, with a handoff and a case study.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Capstone: plan, build and deploy a client site rebuild in Next.js, with a handoff and a case study."
     ]
    }
   ],
   "terms": [
    [
     "Scope",
     "What is included in the project and what is not."
    ],
    [
     "Handoff note",
     "A short document that tells the client what was built and how to update it."
    ],
    [
     "Launch checklist",
     "A list of checks run before a site goes live."
    ],
    [
     "Component",
     "A reusable piece of a page, like a header or a card."
    ]
   ],
   "fde": "A live, handed-off client rebuild with a case study is portfolio proof that you can ship.",
   "res": [
    {
     "t": "Next.js docs · Deploying",
     "u": "https://nextjs.org/docs/app/getting-started/deploying",
     "s": "Next.js",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Audit means...",
     "o": [
      "Inventory problems and content",
      "Write code",
      "Pick colors",
      "Buy a domain"
     ],
     "a": 0,
     "why": "Look before you leap."
    },
    {
     "q": "The first build step is...",
     "o": [
      "Hosting",
      "Layout and header",
      "The footer styles",
      "Analytics"
     ],
     "a": 1,
     "why": "Foundation first."
    }
   ],
   "teach": "Walk a client through your rebuild plan and what is out of scope, in 5 sentences.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Plan the rebuild of one client site",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "I"
     ],
     "mins": 35,
     "why": "You are given an existing small-business site. Before writing code you plan: what exists, what the client needs, and what you will build.",
     "learn": [
      {
       "h": "Audit first",
       "p": [
        "List every page, image and form. Note broken links, missing alt text, mobile problems and slow images.",
        "Use public content only. No client data goes into this trainer or into the repo you share."
       ]
      },
      {
       "h": "Write the plan",
       "p": [
        "One page: goals, sitemap, components you will build (header, card, form), what you will not do, and a test list.",
        "Share it with the client and get a yes before you build. That is your scope."
       ]
      }
     ],
     "worked": {
      "setup": "List three audit findings for an old table-layout site.",
      "steps": [
       {
        "do": "Layout",
        "why": "Tables break on phones."
       },
       {
        "do": "Accessibility",
        "why": "Images may lack alt text."
       },
       {
        "do": "Links",
        "why": "Some may be dead."
       }
      ],
      "result": "Table layout, missing alt text, broken links."
     },
     "turn": {
      "q": "What document does the client approve before you build? Type one word.",
      "a": [
       "plan"
      ],
      "hint": "Not the code.",
      "sol": "The plan."
     },
     "field": {
      "client": "Discovery",
      "ask": "Discovery is half of the FDE job. The plan is the deliverable."
     },
     "explain": "Write a one-page plan for a site you know.",
     "quiz": [
      {
       "q": "Audit means...",
       "o": [
        "Inventory problems and content",
        "Write code",
        "Pick colors",
        "Buy a domain"
       ],
       "a": 0,
       "why": "Look before you leap."
      },
      {
       "q": "Which content may you use in the trainer?",
       "o": [
        "Invoices",
        "Public content only",
        "Client private data",
        "Passwords"
       ],
       "a": 1,
       "why": "Privacy rule."
      },
      {
       "q": "A sitemap lists...",
       "o": [
        "Passwords",
        "Colors",
        "Pages and how they connect",
        "Fonts"
       ],
       "a": 2,
       "why": "The plan for navigation."
      },
      {
       "q": "Why list what you will not do?",
       "o": [
        "It is rude",
        "It is optional",
        "It hides work",
        "It sets scope"
       ],
       "a": 3,
       "why": "Prevents surprises."
      },
      {
       "q": "Get approval...",
       "o": [
        "Before building",
        "After launch",
        "Never",
        "Only verbally"
       ],
       "a": 0,
       "why": "Protects both sides."
      }
     ],
     "refresh": "cts1800.8_1",
     "cards": [],
     "img": "media/lesson-cts1800-8-1.jpg",
     "imgAlt": "An architect's desk with floor plan sheets, a ruler and a pencil, warm lamp light"
    },
    {
     "id": "8-2",
     "t": "Build and deploy it in Next.js",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Delivery",
     "lanes": [
      "I"
     ],
     "mins": 40,
     "why": "Now you build what the plan says and put it live.",
     "learn": [
      {
       "h": "Build",
       "p": [
        "Start with the layout and header. Add one page at a time. Make each reusable piece a component.",
        "Test on a phone after every page, not at the end."
       ]
      },
      {
       "h": "Ship",
       "p": [
        "Deploy from Git. Run the launch checklist from lesson 5-2. Check accessibility basics. Send the client a short handoff note."
       ]
      }
     ],
     "worked": {
      "setup": "Order these: deploy, plan, build, test.",
      "steps": [
       {
        "do": "Plan first",
        "why": "Scope."
       },
       {
        "do": "Build, then test",
        "why": "Repeat."
       },
       {
        "do": "Deploy last",
        "why": "After checks."
       }
      ],
      "result": "Plan, build, test, deploy."
     },
     "turn": {
      "q": "Which step comes right after build: test or deploy? Type one.",
      "a": [
       "test"
      ],
      "hint": "Check before shipping.",
      "sol": "Test."
     },
     "field": {
      "client": "Delivery",
      "ask": "This one project is your first portfolio case study. Keep screenshots and a short story."
     },
     "explain": "Write the handoff note for your rebuild.",
     "quiz": [
      {
       "q": "The first build step is...",
       "o": [
        "Hosting",
        "Layout and header",
        "The footer styles",
        "Analytics"
       ],
       "a": 1,
       "why": "Foundation first."
      },
      {
       "q": "Test on a phone...",
       "o": [
        "Never",
        "Once a year",
        "After every page",
        "Only at the end"
       ],
       "a": 2,
       "why": "Catch problems early."
      },
      {
       "q": "Deploy from...",
       "o": [
        "A USB stick",
        "Email",
        "A text file",
        "Git"
       ],
       "a": 3,
       "why": "Repeatable and safe."
      },
      {
       "q": "Handoff note includes...",
       "o": [
        "What was built and how to update it",
        "Passwords in plain text",
        "Nothing",
        "Only invoices"
       ],
       "a": 0,
       "why": "Never include passwords in plain text."
      },
      {
       "q": "Done means...",
       "o": [
        "Idle",
        "Live, tested and handed off",
        "Compiled",
        "Pretty"
       ],
       "a": 1,
       "why": "The client can use it."
      }
     ],
     "best": {
      "t": "Next.js docs · Deploying",
      "u": "https://nextjs.org/docs/app/getting-started/deploying",
      "by": "Next.js",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cts1800.8_2",
     "cards": [],
     "img": "media/lesson-cts1800-8-2.jpg",
     "imgAlt": "A finished wooden model house on a plinth beside a brass key and a ribbon"
    }
   ]
  }
 ],
 "mission": {
  "title": "Rebuild one client site in Next.js",
  "why": "Take one real small-business or portfolio site (public content only) and rebuild it as a fast, phone-ready, accessible Next.js site that you deploy and hand off.",
  "steps": [
   "Audit every page, image and form, and list the problems (layout, alt text, dead links, phone, speed).",
   "Write a one-page plan: goals, sitemap, components, out-of-scope list, test list. Get the client yes in writing.",
   "Build a Next.js site: shared layout, at least 4 pages, one component reused 3+ times, and a working form that posts to a server route.",
   "Run the launch checklist (lesson 5.2) and an accessibility pass: alt text, input labels, keyboard use, contrast.",
   "Deploy it and write the handoff note: what was built, how to update content, where the secrets live (never the secrets).",
   "Write a case-study page: before and after, what you decided and why."
  ],
  "deliver": "A live link that passes the launch checklist on a real phone and a laptop, a handoff note the client has, and a case study for your FDE portfolio.",
  "stretch": "Add a small AI answer box behind a server route with the key kept on the server. Connects to the CAI 2300C chatbot."
 },
 "learner": "Juelz",
 "crumb": "Web"
};
