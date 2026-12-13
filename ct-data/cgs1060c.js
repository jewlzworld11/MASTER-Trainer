/* CGS 1060C · Intro to Computer Technology · Summer 2027 · built to LESSON_STANDARD.md (2026-12-13).
   28 lessons in 9 units from master-trainer-drafts/CGS1060C (replaces the old 36-lesson placeholder map). Rebuild: /mnt/project-files/cgs1060c-build/build.js.
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cgs1060c.*). When the syllabus arrives: set syllabus.loaded = true and fill syllabus.info. */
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
 "lede": "The computer and internet basics every engineer is assumed to know, plus the tools clients use daily. <b>28 lessons in 9 units</b>: hardware, web and cloud, phones, security, data, Office skills and AI, with a Bachelor’s+ unit on the shell and Git, and a dev-setup capstone.",
 "why": [
  {
   "b": "For class",
   "s": "Hardware, web, cloud, mobile, security, data, email, coding basics, Office, social media, AI and ethics."
  },
  {
   "b": "For the FDE job",
   "s": "The Excel and PowerPoint parts are what clients use every day. The shell and Git unit goes past the MDC sheet."
  },
  {
   "b": "Credit by exam",
   "s": "MDC lists a Computer Competency Test. Ask an advisor if it counts for your degree before you decide anything."
  }
 ],
 "fde": {
  "big": "Clients do not see your code first. They see your email, your report, your security habits and whether the project runs on their machine. This class builds all of that.",
  "lanes": {
   "S": "Security habits and client data care.",
   "L": "Clear email, reports and slides.",
   "A": "Data and AI basics.",
   "I": "Shell, Git and project setup."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
  "info": [
   [
    "Format",
    "3 hr lecture + 2 hr lab per week (MDC competency sheet)"
   ],
   [
    "Credits / prerequisite",
    "Not on the sheet; check the MDC catalog"
   ],
   [
    "Computer Competency Test",
    "MDC lists a test (50 questions, 1 hour, 60% to pass). Ask an advisor whether it counts for your degree; this trainer does not recommend skipping the class."
   ]
  ]
 },
 "path": [
  {
   "t": "MDC · CGS 1060C competencies (official)",
   "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
   "s": "What the class covers.",
   "tag": "Official"
  },
  {
   "t": "MDC · Computer Competency Test",
   "u": "https://mdc.edu/testing/tests/cct",
   "s": "Test format and areas.",
   "tag": "Official"
  },
  {
   "t": "Harvard CS50x",
   "u": "https://cs50.harvard.edu/x/",
   "s": "Optional deeper course for unit 5 and 8.",
   "tag": "Free"
  },
  {
   "t": "MIT Missing Semester 2026",
   "u": "https://missing.csail.mit.edu/2026/",
   "s": "The shell, Git, packaging and code quality lectures.",
   "tag": "Free"
  },
  {
   "t": "AWS Cloud Practitioner training",
   "u": "https://aws.amazon.com/training/learn-about/cloud-practitioner/",
   "s": "Cloud ideas from the provider.",
   "tag": "Official"
  }
 ],
 "units": [
  {
   "id": "hw",
   "title": "How computers work",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "Devices, files, operating systems and networks.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Devices, files, operating systems and networks."
     ]
    }
   ],
   "terms": [
    [
     "CPU",
     "The CPU (processor) does the calculating."
    ],
    [
     "RAM",
     "RAM (memory) holds what is open right now and is wiped when power goes off."
    ],
    [
     "Storage",
     "Storage (SSD or hard drive) keeps files for the long term."
    ],
    [
     "System software",
     "System software runs the machine (the operating system)."
    ],
    [
     "Application software",
     "Application software does a job for you (a browser, a spreadsheet)."
    ],
    [
     "file",
     "A file is one saved item."
    ],
    [
     "folder",
     "A folder groups files."
    ],
    [
     "tree",
     "Folders can hold folders, which makes a tree."
    ]
   ],
   "fde": "You can say where slowness lives (the device, the program or the network) before anyone starts guessing.",
   "res": [
    {
     "t": "Official CGS 1060C competency list (starts partway in)",
     "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
     "s": "Miami Dade College",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "Which part holds the programs and files that are open right now and loses them when power is off?",
     "o": [
      "RAM",
      "SSD",
      "CPU",
      "Firmware"
     ],
     "a": 0,
     "why": "RAM is short-term working memory."
    },
    {
     "q": "Which is the best backup?",
     "o": [
      "Deleting the old version",
      "A copy on a different device or in the cloud",
      "A second copy in the same folder",
      "Renaming the file"
     ],
     "a": 1,
     "why": "A backup has to survive the original failing, so it must live elsewhere."
    },
    {
     "q": "The operating system's main job is to:",
     "o": [
      "Browse the web",
      "Store only photos",
      "Manage hardware and run programs",
      "Make documents"
     ],
     "a": 2,
     "why": "It is the layer between programs and hardware."
    },
    {
     "q": "DNS does what?",
     "o": [
      "Blocks viruses",
      "Stores your files",
      "Speeds up Wi-Fi",
      "Turns names into IP addresses"
     ],
     "a": 3,
     "why": "It works like a phone book."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "1-1",
     "t": "Devices, hardware and software",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "A client says their dashboard is \"slow\". Is it the laptop, the program, or the network? You can only answer if you know what <b>hardware</b> (the physical parts) and <b>software</b> (the instructions that run on them) actually are.",
     "learn": [
      {
       "h": "Hardware you can touch",
       "p": [
        "The <b>CPU</b> (processor) does the calculating. <b>RAM</b> (memory) holds what is open right now and is wiped when power goes off. <b>Storage</b> (SSD or hard drive) keeps files for the long term.",
        "Input devices send data in (keyboard, mic, camera). Output devices send it out (screen, speakers, printer)."
       ]
      },
      {
       "h": "Software you cannot touch",
       "p": [
        "<b>System software</b> runs the machine (the operating system). <b>Application software</b> does a job for you (a browser, a spreadsheet). <b>Firmware</b> is small software built into a device."
       ]
      },
      {
       "h": "Beyond laptops",
       "p": [
        "Phones, tablets, smart watches and smart home gadgets are computers too. The <b>Internet of Things (IoT)</b> means everyday objects with sensors that talk over a network. AI and AR/VR run on the same basic parts, only with more power."
       ]
      }
     ],
     "worked": {
      "setup": "A laptop with 4 GB of RAM freezes when you open 30 browser tabs. Which part is the likely limit?",
      "steps": [
       {
        "do": "Think about what is open right now.",
        "why": "RAM holds open programs and tabs."
       },
       {
        "do": "Compare with storage.",
        "why": "Storage only holds files, it is not where running work lives."
       },
       {
        "do": "Match the symptom.",
        "why": "Too many open things for the memory available makes it slow or freeze."
       }
      ],
      "result": "Answer: RAM."
     },
     "turn": {
      "q": "Which part keeps your files when the power is off? Type one word.",
      "a": [
       "storage",
       "ssd",
       "harddrive",
       "harddisk"
      ],
      "hint": "RAM forgets at power off. This one does not.",
      "sol": "Storage (an SSD or hard drive) keeps files without power."
     },
     "field": {
      "client": "Support call",
      "ask": "A client's report tool runs slowly. You ask what the machine has, what else is open, and whether the slowness is on one device or all."
     },
     "quiz": [
      {
       "q": "Which part holds the programs and files that are open right now and loses them when power is off?",
       "o": [
        "RAM",
        "SSD",
        "CPU",
        "Firmware"
       ],
       "a": 0,
       "why": "RAM is short-term working memory."
      },
      {
       "q": "A spreadsheet is which kind of software?",
       "o": [
        "Hardware",
        "Application software",
        "System software",
        "Firmware"
       ],
       "a": 1,
       "why": "It does a user job, so it is an application."
      },
      {
       "q": "A smart thermostat that sends data over Wi-Fi is an example of:",
       "o": [
        "Firmware only",
        "Output hardware only",
        "The Internet of Things",
        "A server farm"
       ],
       "a": 2,
       "why": "IoT means everyday objects with sensors on a network."
      },
      {
       "q": "Which is an input device?",
       "o": [
        "Speaker",
        "Monitor",
        "Printer",
        "Microphone"
       ],
       "a": 3,
       "why": "A microphone sends data in."
      },
      {
       "q": "Which part carries out the calculations?",
       "o": [
        "CPU",
        "Monitor",
        "Router",
        "Keyboard"
       ],
       "a": 0,
       "why": "The CPU is the processor."
      }
     ],
     "img": "media/lesson-cgs1060c-1-1.jpg",
     "imgAlt": "Devices, hardware and software",
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in."
     },
     "cards": [
      [
       "CPU",
       "The CPU (processor) does the calculating."
      ],
      [
       "RAM",
       "RAM (memory) holds what is open right now and is wiped when power goes off."
      ],
      [
       "Storage",
       "Storage (SSD or hard drive) keeps files for the long term."
      ],
      [
       "System software",
       "System software runs the machine (the operating system)."
      ],
      [
       "Application software",
       "Application software does a job for you (a browser, a spreadsheet)."
      ]
     ],
     "refresh": "cgs1060c.1_1"
    },
    {
     "id": "1-2",
     "t": "Files, folders and storage",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "A client emails you \"the file\" and you find four copies named final, final2, FINAL_real and final_v3. Knowing how files, folders and storage work keeps client work findable and safe.",
     "learn": [
      {
       "h": "Files and folders",
       "p": [
        "A <b>file</b> is one saved item. A <b>folder</b> groups files. Folders can hold folders, which makes a <b>tree</b>. The <b>path</b> is the address, like <code>Documents/Clients/report.xlsx</code>.",
        "A <b>file extension</b> (the letters after the dot, like .pdf or .csv) tells the computer which program opens it."
       ]
      },
      {
       "h": "Where files live",
       "p": [
        "<b>Local storage</b> is inside your device. <b>External storage</b> is a drive or USB stick you plug in. <b>Cloud storage</b> is someone else's computers reached over the internet. Units: a byte is one character, a kilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB) step up by roughly a thousand each time."
       ]
      },
      {
       "h": "Backups",
       "p": [
        "A <b>backup</b> is a second copy somewhere else. A copy on the same drive does not protect you if that drive dies. Name files so you can find them later: date first (2027-06-01_report) sorts well."
       ]
      }
     ],
     "worked": {
      "setup": "Your report is at Documents/Clients/Acme/q2.csv. Name the folder that sits directly above q2.csv.",
      "steps": [
       {
        "do": "Read the path left to right.",
        "why": "Each slash goes one level deeper."
       },
       {
        "do": "The last name is the file.",
        "why": "q2.csv is the file."
       },
       {
        "do": "The name before it is its folder.",
        "why": "Acme holds q2.csv."
       }
      ],
      "result": "Answer: Acme."
     },
     "turn": {
      "q": "What does the extension in <b>sales.csv</b> tell you? Type just the extension, with the dot.",
      "a": [
       ".csv",
       "csv"
      ],
      "hint": "It is the letters after the last dot.",
      "sol": "The extension is .csv, a plain-text table file."
     },
     "field": {
      "client": "Client records",
      "ask": "You set up one folder per client with year subfolders, and a weekly backup to a second location, so nothing lives in only one place."
     },
     "quiz": [
      {
       "q": "Which is the best backup?",
       "o": [
        "Deleting the old version",
        "A copy on a different device or in the cloud",
        "A second copy in the same folder",
        "Renaming the file"
       ],
       "a": 1,
       "why": "A backup has to survive the original failing, so it must live elsewhere."
      },
      {
       "q": "A path shows:",
       "o": [
        "Who owns a file",
        "When it will be deleted",
        "Where a file sits in the folder tree",
        "How big a file is"
       ],
       "a": 2,
       "why": "It is the address of the file."
      },
      {
       "q": "Which is largest?",
       "o": [
        "1 MB",
        "1 KB",
        "1 byte",
        "1 GB"
       ],
       "a": 3,
       "why": "Each unit is about a thousand times the one before."
      },
      {
       "q": "Which file name sorts best by date?",
       "o": [
        "2027-06-01_report",
        "report_June1",
        "June 1 report",
        "report final"
       ],
       "a": 0,
       "why": "Year-month-day first sorts in time order."
      },
      {
       "q": "Cloud storage means files are kept:",
       "o": [
        "Only in RAM",
        "On a provider's computers reached over the internet",
        "Only inside your laptop",
        "Only on a USB stick"
       ],
       "a": 1,
       "why": "The provider hosts them."
      }
     ],
     "img": "media/lesson-cgs1060c-1-2.jpg",
     "imgAlt": "Files, folders and storage",
     "cards": [
      [
       "file",
       "A file is one saved item."
      ],
      [
       "folder",
       "A folder groups files."
      ],
      [
       "tree",
       "Folders can hold folders, which makes a tree."
      ],
      [
       "path",
       "The path is the address, like Documents/Clients/report.xlsx."
      ],
      [
       "file extension",
       "A file extension (the letters after the dot, like .pdf or .csv) tells the computer which program opens it."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "KN8YgJnShPM",
       "t": "Files & File Systems: Crash Course Computer Science #20",
       "by": "CrashCourse"
      }
     },
     "refresh": "cgs1060c.1_2"
    },
    {
     "id": "1-3",
     "t": "Operating systems",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "Your client runs Windows, you work on a Mac, and the deploy server runs Linux. The same program can behave differently on each, because the <b>operating system (OS)</b> sits between programs and hardware.",
     "learn": [
      {
       "h": "What an OS does",
       "p": [
        "It starts the computer, shares the CPU and RAM among programs, manages files, talks to devices through <b>drivers</b> (small programs for each device), and shows the screen you use (the <b>interface</b>)."
       ]
      },
      {
       "h": "Common systems",
       "p": [
        "<b>Windows</b> and <b>macOS</b> are desktop systems. <b>Linux</b> is open source (its code is free to read) and runs most servers. <b>Android</b> and <b>iOS</b> run phones."
       ]
      },
      {
       "h": "Updates and settings",
       "p": [
        "Updates fix bugs and security holes. Install them. The <b>GUI</b> (graphical interface) uses windows and icons; the <b>CLI</b> (command-line interface) uses typed commands, which you meet in lesson 24."
       ]
      }
     ],
     "worked": {
      "setup": "A printer will not work after an update. What small program connects the OS to the printer?",
      "steps": [
       {
        "do": "Think of the OS as a manager.",
        "why": "It needs a translator for each device."
       },
       {
        "do": "That translator has a name.",
        "why": "Drivers."
       },
       {
        "do": "So check it.",
        "why": "Reinstall or update the printer driver."
       }
      ],
      "result": "Answer: the driver."
     },
     "turn": {
      "q": "Is Linux a hardware or a software? Type one word.",
      "a": [
       "software"
      ],
      "hint": "The OS is a program.",
      "sol": "Software. Linux is an operating system."
     },
     "field": {
      "client": "Cross-platform work",
      "ask": "A script works on your Mac but fails on the client's Windows machine because file paths and line endings differ. Knowing the OS is the first thing you check."
     },
     "quiz": [
      {
       "q": "The operating system's main job is to:",
       "o": [
        "Browse the web",
        "Store only photos",
        "Manage hardware and run programs",
        "Make documents"
       ],
       "a": 2,
       "why": "It is the layer between programs and hardware."
      },
      {
       "q": "Which usually runs on servers?",
       "o": [
        "iOS",
        "Android",
        "A printer driver",
        "Linux"
       ],
       "a": 3,
       "why": "Linux is common on servers."
      },
      {
       "q": "A driver is:",
       "o": [
        "Software that lets the OS use a device",
        "A kind of battery",
        "A cloud service",
        "A file folder"
       ],
       "a": 0,
       "why": "Each device needs one."
      },
      {
       "q": "GUI means:",
       "o": [
        "Guided user input",
        "Graphical user interface",
        "General update item",
        "Global user index"
       ],
       "a": 1,
       "why": "Windows, icons and a pointer."
      },
      {
       "q": "Why install OS updates?",
       "o": [
        "They delete old files",
        "They remove the need for passwords",
        "They fix bugs and security holes",
        "They make the screen bigger"
       ],
       "a": 2,
       "why": "Updates patch known problems."
      }
     ],
     "img": "media/lesson-cgs1060c-1-3.jpg",
     "imgAlt": "Operating systems",
     "cards": [
      [
       "drivers",
       "It starts the computer, shares the CPU and RAM among programs, manages files, talks to devices through drivers (small programs for each device), and shows the screen you use (the interface)."
      ],
      [
       "Windows",
       "Windows and macOS are desktop systems."
      ],
      [
       "Linux",
       "Linux is open source (its code is free to read) and runs most servers."
      ],
      [
       "Android",
       "Android and iOS run phones."
      ],
      [
       "GUI",
       "The GUI (graphical interface) uses windows and icons; the CLI (command-line interface) uses typed commands, which you meet in lesson 24."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "26QPDBe-NB8",
       "t": "Operating Systems: Crash Course Computer Science #18",
       "by": "CrashCourse"
      }
     },
     "refresh": "cgs1060c.1_3"
    },
    {
     "id": "1-4",
     "t": "Networks and the internet",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "A client's app works in the office but not from home. The answer is almost always somewhere in the network. You need the vocabulary to ask the right question.",
     "learn": [
      {
       "h": "Network basics",
       "p": [
        "A <b>network</b> is devices connected so they can share data. A <b>LAN</b> is a local network (one home or office). A <b>WAN</b> is a wide one. The <b>internet</b> is a huge set of networks joined together."
       ]
      },
      {
       "h": "The pieces",
       "p": [
        "A <b>router</b> sends data between networks. A <b>modem</b> connects you to your internet provider (ISP). <b>Wi-Fi</b> is wireless; <b>Ethernet</b> uses a cable. Every device gets an <b>IP address</b>, a number that works like a mailing address."
       ]
      },
      {
       "h": "Names and speed",
       "p": [
        "<b>DNS</b> turns a name like example.com into an IP address, the way a phone book turns a name into a number. <b>Bandwidth</b> is how much data fits through per second; <b>latency</b> is the delay for one message."
       ]
      }
     ],
     "worked": {
      "setup": "You type a website name and nothing loads, but a site's IP address works. Which service is failing?",
      "steps": [
       {
        "do": "Names versus numbers.",
        "why": "Your computer needs a number to connect."
       },
       {
        "do": "Which service converts name to number?",
        "why": "DNS."
       },
       {
        "do": "So the likely fault is DNS.",
        "why": "The path to the server itself works."
       }
      ],
      "result": "Answer: DNS."
     },
     "turn": {
      "q": "What device sends data between your home network and the internet? Type one word.",
      "a": [
       "router"
      ],
      "hint": "It routes.",
      "sol": "The router."
     },
     "field": {
      "client": "Remote work",
      "ask": "A client cannot reach your demo link. You ask: are they on the office network or a phone? Can they open other sites? That separates a client network problem from your server problem."
     },
     "quiz": [
      {
       "q": "DNS does what?",
       "o": [
        "Blocks viruses",
        "Stores your files",
        "Speeds up Wi-Fi",
        "Turns names into IP addresses"
       ],
       "a": 3,
       "why": "It works like a phone book."
      },
      {
       "q": "An IP address is:",
       "o": [
        "A number that identifies a device on a network",
        "A password",
        "A kind of cable",
        "A website theme"
       ],
       "a": 0,
       "why": "It is the device's address."
      },
      {
       "q": "Higher latency means:",
       "o": [
        "More colors",
        "More delay",
        "More storage",
        "Better security"
       ],
       "a": 1,
       "why": "Latency is delay."
      },
      {
       "q": "A LAN is:",
       "o": [
        "A virus",
        "A type of file",
        "A local network such as one office",
        "The whole internet"
       ],
       "a": 2,
       "why": "Local area network."
      },
      {
       "q": "Which connects your home to the ISP?",
       "o": [
        "Mouse",
        "Monitor",
        "Memory",
        "Modem"
       ],
       "a": 3,
       "why": "The modem links you to the provider."
      }
     ],
     "img": "media/lesson-cgs1060c-1-4.jpg",
     "imgAlt": "Networks and the internet",
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "AEaKrq3SpW8",
       "t": "The Internet: Crash Course Computer Science #29",
       "by": "CrashCourse"
      }
     },
     "cards": [
      [
       "network",
       "A network is devices connected so they can share data."
      ],
      [
       "LAN",
       "A LAN is a local network (one home or office)."
      ],
      [
       "WAN",
       "A WAN is a wide one."
      ],
      [
       "internet",
       "The internet is a huge set of networks joined together."
      ],
      [
       "router",
       "A router sends data between networks."
      ]
     ],
     "refresh": "cgs1060c.1_4"
    }
   ]
  },
  {
   "id": "web",
   "title": "Web and cloud",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "URLs and search, cloud models, e-commerce.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "URLs and search, cloud models, e-commerce."
     ]
    }
   ],
   "terms": [
    [
     "URL",
     "A URL is a web address, like https://www.mdc.edu/page."
    ],
    [
     "browser",
     "A browser is the program that opens websites."
    ],
    [
     "Cloud computing",
     "Cloud computing means renting computing power, storage or software over the internet instead of owning the machines."
    ],
    [
     "IaaS",
     "IaaS rents you the raw machines."
    ],
    [
     "PaaS",
     "PaaS gives you a ready platform to run your own code."
    ],
    [
     "SaaS",
     "SaaS is finished software you just use, like web email."
    ],
    [
     "Public cloud",
     "Public cloud is shared infrastructure from a provider."
    ],
    [
     "B2C",
     "B2C is business to consumer, like a store selling to shoppers."
    ]
   ],
   "fde": "You explain cloud, URLs and e-commerce in client words, and you search like someone who checks sources.",
   "res": [
    {
     "t": "Official CGS 1060C competency list (starts partway in)",
     "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
     "s": "Miami Dade College",
     "tag": "Official"
    },
    {
     "t": "What is cloud computing?",
     "u": "https://cloud.google.com/learn/what-is-cloud-computing",
     "s": "Google Cloud",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The path in https://a.com/b/c is:",
     "o": [
      "a",
      "/b/c",
      "a.com",
      "https"
     ],
     "a": 1,
     "why": "The path follows the domain."
    },
    {
     "q": "SaaS means:",
     "o": [
      "A programming language",
      "A cable type",
      "Finished software delivered over the internet",
      "Raw servers only"
     ],
     "a": 2,
     "why": "You just use it."
    },
    {
     "q": "B2C means:",
     "o": [
      "Consumers sell to businesses",
      "Two businesses",
      "Two consumers",
      "Business sells to consumers"
     ],
     "a": 3,
     "why": "Business to consumer."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "2-1",
     "t": "URLs, browsers and searching well",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "A client asks you to find the latest rules for something. The first result is an ad and the second is a blog. Knowing how to read a URL and judge a source is a core skill.",
     "learn": [
      {
       "h": "Parts of a URL",
       "p": [
        "A <b>URL</b> is a web address, like <code>https://www.mdc.edu/page</code>. <code>https</code> is the protocol (the <b>s</b> means traffic is encrypted). <code>www.mdc.edu</code> is the domain. <code>/page</code> is the path to one page. Endings like .edu, .gov, .com hint at the owner type."
       ]
      },
      {
       "h": "Browser skills",
       "p": [
        "A <b>browser</b> is the program that opens websites. Know tabs, bookmarks, history, cookies (small files sites store about you), private mode and clearing data."
       ]
      },
      {
       "h": "Searching well",
       "p": [
        "Use specific words, quotes for an exact phrase, and a minus sign to drop a word. Judge a source by who wrote it, when, and whether it shows evidence. Prefer official sources and cross-check anything important."
       ]
      }
     ],
     "worked": {
      "setup": "In https://docs.example.com/guide/setup, name the domain.",
      "steps": [
       {
        "do": "Skip the protocol.",
        "why": "https:// is how, not where."
       },
       {
        "do": "Read until the first slash.",
        "why": "docs.example.com"
       },
       {
        "do": "Everything after is the path.",
        "why": "/guide/setup"
       }
      ],
      "result": "Answer: docs.example.com."
     },
     "turn": {
      "q": "Which protocol letter shows an encrypted connection? Type the full protocol name.",
      "a": [
       "https"
      ],
      "hint": "It ends with s.",
      "sol": "https."
     },
     "field": {
      "client": "Research",
      "ask": "You are asked for a policy detail. You go to the organization's own site, note the date, and keep the link, instead of quoting a random summary."
     },
     "quiz": [
      {
       "q": "The path in https://a.com/b/c is:",
       "o": [
        "a",
        "/b/c",
        "a.com",
        "https"
       ],
       "a": 1,
       "why": "The path follows the domain."
      },
      {
       "q": "The s in https stands for:",
       "o": [
        "Server",
        "Speed",
        "Secure",
        "Search"
       ],
       "a": 2,
       "why": "Traffic is encrypted."
      },
      {
       "q": "Which source is usually most reliable for college rules?",
       "o": [
        "An anonymous forum post",
        "A social media comment",
        "An ad",
        "The college's own website"
       ],
       "a": 3,
       "why": "Go to the owner of the information."
      },
      {
       "q": "Quotes around search words:",
       "o": [
        "Search for the exact phrase",
        "Hide results",
        "Add ads",
        "Translate the page"
       ],
       "a": 0,
       "why": "They force an exact phrase."
      },
      {
       "q": "A cookie is:",
       "o": [
        "A cable",
        "A small file a site stores in your browser",
        "A virus",
        "A search engine"
       ],
       "a": 1,
       "why": "Sites use them to remember you."
      }
     ],
     "img": "media/lesson-cgs1060c-2-1.jpg",
     "imgAlt": "URLs, browsers and searching well",
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "guvsH5OFizE",
       "t": "The World Wide Web: Crash Course Computer Science #30",
       "by": "CrashCourse"
      }
     },
     "cards": [
      [
       "URL",
       "A URL is a web address, like https://www.mdc.edu/page."
      ],
      [
       "browser",
       "A browser is the program that opens websites."
      ]
     ],
     "refresh": "cgs1060c.2_1"
    },
    {
     "id": "2-2",
     "t": "Cloud models in plain words",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "A client wants to \"move to the cloud\". Your first job is to ask which kind, because the answer decides who maintains what and what it costs.",
     "learn": [
      {
       "h": "What the cloud is",
       "p": [
        "<b>Cloud computing</b> means renting computing power, storage or software over the internet instead of owning the machines. Traits: pay for what you use, grow or shrink quickly, reach it from anywhere."
       ]
      },
      {
       "h": "Service models",
       "p": [
        "<b>IaaS</b> rents you the raw machines. <b>PaaS</b> gives you a ready platform to run your own code. <b>SaaS</b> is finished software you just use, like web email. The further toward SaaS, the less you manage."
       ]
      },
      {
       "h": "Deployment models",
       "p": [
        "<b>Public cloud</b> is shared infrastructure from a provider. <b>Private cloud</b> is dedicated to one organization. <b>Hybrid</b> mixes both."
       ]
      }
     ],
     "worked": {
      "setup": "A company uses web email run entirely by the provider. IaaS, PaaS or SaaS?",
      "steps": [
       {
        "do": "Who runs everything?",
        "why": "The provider."
       },
       {
        "do": "What does the user do?",
        "why": "Just use it."
       },
       {
        "do": "That is finished software.",
        "why": "SaaS."
       }
      ],
      "result": "Answer: SaaS."
     },
     "turn": {
      "q": "Which model rents you raw servers while you manage the rest yourself? Type its 4-letter short name.",
      "a": [
       "iaas"
      ],
      "hint": "Infrastructure as a service.",
      "sol": "IaaS."
     },
     "field": {
      "client": "Scoping",
      "ask": "A clinic wants patient data kept off shared machines. You discuss a private or hybrid setup instead of a purely public one."
     },
     "quiz": [
      {
       "q": "SaaS means:",
       "o": [
        "A programming language",
        "A cable type",
        "Finished software delivered over the internet",
        "Raw servers only"
       ],
       "a": 2,
       "why": "You just use it."
      },
      {
       "q": "Which model mixes private and public?",
       "o": [
        "Single",
        "Local",
        "Offline",
        "Hybrid"
       ],
       "a": 3,
       "why": "Hybrid combines them."
      },
      {
       "q": "A key cloud trait is:",
       "o": [
        "Pay for what you use",
        "You must buy every server",
        "It works offline only",
        "It cannot grow"
       ],
       "a": 0,
       "why": "On-demand, metered use."
      },
      {
       "q": "PaaS gives you:",
       "o": [
        "A hard drive",
        "A platform to run your own code",
        "Only a mouse",
        "A finished email app"
       ],
       "a": 1,
       "why": "You bring the code."
      },
      {
       "q": "Which gives you the most control and the most to manage?",
       "o": [
        "PaaS",
        "A web page",
        "IaaS",
        "SaaS"
       ],
       "a": 2,
       "why": "You manage almost everything above the hardware."
      }
     ],
     "img": "media/lesson-cgs1060c-2-2.jpg",
     "imgAlt": "Cloud models in plain words",
     "best": {
      "t": "What is cloud computing?",
      "u": "https://cloud.google.com/learn/what-is-cloud-computing",
      "by": "Google Cloud",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "kzKFuHk8ovk",
       "t": "What is Google Cloud?",
       "by": "Google Cloud Tech"
      }
     },
     "cards": [
      [
       "Cloud computing",
       "Cloud computing means renting computing power, storage or software over the internet instead of owning the machines."
      ],
      [
       "IaaS",
       "IaaS rents you the raw machines."
      ],
      [
       "PaaS",
       "PaaS gives you a ready platform to run your own code."
      ],
      [
       "SaaS",
       "SaaS is finished software you just use, like web email."
      ],
      [
       "Public cloud",
       "Public cloud is shared infrastructure from a provider."
      ]
     ],
     "refresh": "cgs1060c.2_2"
    },
    {
     "id": "2-3",
     "t": "E-commerce models",
     "tags": [
      "SCHOOL"
     ],
     "mins": 15,
     "why": "A small business owner asks you how to start selling online. Knowing who sells to whom helps you pick the right setup.",
     "learn": [
      {
       "h": "Who sells to whom",
       "p": [
        "<b>B2C</b> is business to consumer, like a store selling to shoppers. <b>B2B</b> is business to business, like a supplier selling to a store. <b>C2C</b> is consumer to consumer, like a marketplace for used items. Remember <b>B</b> business, <b>C</b> consumer."
       ]
      },
      {
       "h": "Pieces of an online store",
       "p": [
        "Product pages, a <b>shopping cart</b>, <b>checkout</b> with a payment processor (the company that moves the money), shipping and returns. Customers need to trust the site: look for https, clear policies and contact info."
       ]
      },
      {
       "h": "Shopping safely",
       "p": [
        "Check the web address, use a card with fraud protection, avoid deals that seem too good, and keep receipts."
       ]
      }
     ],
     "worked": {
      "setup": "A wholesaler sells boxes of coffee to cafés. Which model?",
      "steps": [
       {
        "do": "Who is the seller?",
        "why": "A business."
       },
       {
        "do": "Who is the buyer?",
        "why": "Another business."
       },
       {
        "do": "So the label is B2B.",
        "why": "B2B."
       }
      ],
      "result": "Answer: B2B."
     },
     "turn": {
      "q": "A resale app where people sell to each other is C2C or B2B? Type the letters.",
      "a": [
       "c2c"
      ],
      "hint": "Consumers on both sides.",
      "sol": "C2C."
     },
     "field": {
      "client": "Small business",
      "ask": "You help a bakery choose between selling on a marketplace (quick start) and its own site (more control)."
     },
     "quiz": [
      {
       "q": "B2C means:",
       "o": [
        "Consumers sell to businesses",
        "Two businesses",
        "Two consumers",
        "Business sells to consumers"
       ],
       "a": 3,
       "why": "Business to consumer."
      },
      {
       "q": "A payment processor:",
       "o": [
        "Moves money between buyer and seller",
        "Designs the site",
        "Ships the box",
        "Writes reviews"
       ],
       "a": 0,
       "why": "It handles payment."
      },
      {
       "q": "Which is a safer sign on a store site?",
       "o": [
        "Only wire transfer",
        "https and clear policies",
        "No contact info",
        "Prices far below everywhere"
       ],
       "a": 1,
       "why": "Trust signals matter."
      },
      {
       "q": "eBay-style resale between individuals is:",
       "o": [
        "B2G",
        "P2P hardware",
        "C2C",
        "B2B"
       ],
       "a": 2,
       "why": "Consumer to consumer."
      },
      {
       "q": "The shopping cart holds:",
       "o": [
        "Your passwords",
        "Your history",
        "Your files",
        "Items you plan to buy"
       ],
       "a": 3,
       "why": "Until checkout."
      }
     ],
     "img": "media/lesson-cgs1060c-2-3.jpg",
     "imgAlt": "E-commerce models",
     "cards": [
      [
       "B2C",
       "B2C is business to consumer, like a store selling to shoppers."
      ],
      [
       "B2B",
       "B2B is business to business, like a supplier selling to a store."
      ],
      [
       "C2C",
       "C2C is consumer to consumer, like a marketplace for used items."
      ],
      [
       "shopping cart",
       "Product pages, a shopping cart, checkout with a payment processor (the company that moves the money), shipping and returns."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in."
     },
     "refresh": "cgs1060c.2_3"
    }
   ]
  },
  {
   "id": "mobile",
   "title": "Mobile and communication",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "Phone setup, email and calendar, social media.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Phone setup, email and calendar, social media."
     ]
    }
   ],
   "terms": [
    [
     "Permissions",
     "Permissions control what each app can reach: location, camera, microphone, contacts."
    ],
    [
     "To",
     "To is who must act."
    ],
    [
     "Cc",
     "Cc is who should know."
    ],
    [
     "Bcc",
     "Bcc hides recipients from each other."
    ],
    [
     "calendar",
     "Put meetings on a calendar with a clear title and time zone."
    ],
    [
     "task list",
     "Use a task list with due dates."
    ]
   ],
   "fde": "Clients run on phones, calendars and social accounts. A clean setup and clear etiquette are part of looking professional.",
   "res": [
    {
     "t": "Official CGS 1060C competency list (starts partway in)",
     "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
     "s": "Miami Dade College",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "Least permission means:",
     "o": [
      "Block the screen",
      "Delete the OS",
      "Give each app only what it needs",
      "Allow everything"
     ],
     "a": 2,
     "why": "Minimum access."
    },
    {
     "q": "A good subject line is:",
     "o": [
      "Blank",
      "All caps",
      "Just 'Hi'",
      "Specific and short"
     ],
     "a": 3,
     "why": "It tells the reader what the email is about."
    },
    {
     "q": "Which is the safest habit?",
     "o": [
      "Think before you post, it can last",
      "Post when angry",
      "Share your password",
      "Accept all friend requests"
     ],
     "a": 0,
     "why": "Posts spread and persist."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "3-1",
     "t": "Phone productivity and privacy setup",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "A client hands you their phone and says \"it is full and I think apps are tracking me\". You need to know where storage and permissions live.",
     "learn": [
      {
       "h": "Productivity",
       "p": [
        "Use a calendar, notes, reminders, voice assistant and cloud sync so your data follows you between devices. Voice assistants listen for a wake word; know how to review and delete what they saved."
       ]
      },
      {
       "h": "Privacy settings",
       "p": [
        "<b>Permissions</b> control what each app can reach: location, camera, microphone, contacts. Give the minimum. Turn off location for apps that do not need it, and review the list every few months. Use a screen lock and enable find-my-device."
       ]
      },
      {
       "h": "Updates and backups",
       "p": [
        "Update the OS and apps. Back up photos and contacts. Delete apps you no longer use."
       ]
      }
     ],
     "worked": {
      "setup": "A flashlight app asks for contacts and location. What should you do?",
      "steps": [
       {
        "do": "Ask what the app needs.",
        "why": "A light needs neither."
       },
       {
        "do": "Apply least permission.",
        "why": "Deny them."
       },
       {
        "do": "Or remove the app.",
        "why": "If it will not work without them, delete it."
       }
      ],
      "result": "Answer: deny or uninstall."
     },
     "turn": {
      "q": "Which setting stops an app from knowing where you are? Type one word.",
      "a": [
       "location"
      ],
      "hint": "Think of maps.",
      "sol": "Turn off location permission."
     },
     "field": {
      "client": "Client phone",
      "ask": "You walk a client through permissions app by app and cut access for anything that does not need it."
     },
     "quiz": [
      {
       "q": "Least permission means:",
       "o": [
        "Block the screen",
        "Delete the OS",
        "Give each app only what it needs",
        "Allow everything"
       ],
       "a": 2,
       "why": "Minimum access."
      },
      {
       "q": "A screen lock protects against:",
       "o": [
        "Slow Wi-Fi",
        "Low battery",
        "Cloud costs",
        "Someone else using your unlocked phone"
       ],
       "a": 3,
       "why": "It blocks casual access."
      },
      {
       "q": "Voice assistants usually start listening after:",
       "o": [
        "A wake word",
        "A power cycle only",
        "A full backup",
        "A password reset"
       ],
       "a": 0,
       "why": "They wait for the phrase."
      },
      {
       "q": "Why update apps and the OS?",
       "o": [
        "Change the brand",
        "Fix security holes",
        "Add storage",
        "Reduce RAM"
       ],
       "a": 1,
       "why": "Patches close known holes."
      },
      {
       "q": "A backup of photos protects you if:",
       "o": [
        "The case is scratched",
        "The app is free",
        "The phone is lost or broken",
        "The screen is dim"
       ],
       "a": 2,
       "why": "A second copy survives."
      }
     ],
     "img": "media/lesson-cgs1060c-3-1.jpg",
     "imgAlt": "Phone productivity and privacy setup",
     "cards": [
      [
       "Permissions",
       "Permissions control what each app can reach: location, camera, microphone, contacts."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in."
     },
     "refresh": "cgs1060c.3_1"
    },
    {
     "id": "3-2",
     "t": "Email, calendar, tasks and etiquette",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "A client's first impression of you is often an email. Clear subject lines, tone and timing show professionalism before you write a line of code.",
     "learn": [
      {
       "h": "Email parts",
       "p": [
        "<b>To</b> is who must act. <b>Cc</b> is who should know. <b>Bcc</b> hides recipients from each other. Write a specific subject line, lead with the point, and keep it short. Reply-all only when everyone needs it."
       ]
      },
      {
       "h": "Etiquette",
       "p": [
        "Greet, state the ask, give a date, say thanks. Proofread. Never write in anger. Assume anything you send can be forwarded. Attach only what is needed and check the file before sending."
       ]
      },
      {
       "h": "Calendar and tasks",
       "p": [
        "Put meetings on a <b>calendar</b> with a clear title and time zone. Use a <b>task list</b> with due dates. Invite only people who need to be there."
       ]
      }
     ],
     "worked": {
      "setup": "You email the whole team to say \"thanks\" with reply-all. What is the better move?",
      "steps": [
       {
        "do": "Who needs the message?",
        "why": "Only the sender."
       },
       {
        "do": "Which button?",
        "why": "Reply, not reply-all."
       },
       {
        "do": "Why?",
        "why": "It spares others an unneeded email."
       }
      ],
      "result": "Answer: reply to the sender only."
     },
     "turn": {
      "q": "Which field hides other recipients? Type the 3-letter name.",
      "a": [
       "bcc"
      ],
      "hint": "Blind copy.",
      "sol": "Bcc."
     },
     "field": {
      "client": "Client email",
      "ask": "You write: subject \"Q2 report: need your approval by Friday\" and a three-line body. The client knows exactly what to do."
     },
     "quiz": [
      {
       "q": "A good subject line is:",
       "o": [
        "Blank",
        "All caps",
        "Just 'Hi'",
        "Specific and short"
       ],
       "a": 3,
       "why": "It tells the reader what the email is about."
      },
      {
       "q": "Bcc is used to:",
       "o": [
        "Hide recipients from each other",
        "Make bold text",
        "Add an attachment",
        "Block spam"
       ],
       "a": 0,
       "why": "Blind carbon copy."
      },
      {
       "q": "Before you send an email with an attachment you should:",
       "o": [
        "Change the font",
        "Check it is the right file",
        "Delete the body",
        "Add more recipients"
       ],
       "a": 1,
       "why": "Wrong attachments are common."
      },
      {
       "q": "Time zones matter for:",
       "o": [
        "Passwords",
        "File extension",
        "Calendar invites",
        "Font size"
       ],
       "a": 2,
       "why": "Say which zone you mean."
      },
      {
       "q": "Reply-all should be used when:",
       "o": [
        "You are annoyed",
        "You are unsure",
        "Never",
        "Everyone needs the answer"
       ],
       "a": 3,
       "why": "Only when the whole list needs it."
      }
     ],
     "img": "media/lesson-cgs1060c-3-2.jpg",
     "imgAlt": "Email, calendar, tasks and etiquette",
     "cards": [
      [
       "To",
       "To is who must act."
      ],
      [
       "Cc",
       "Cc is who should know."
      ],
      [
       "Bcc",
       "Bcc hides recipients from each other."
      ],
      [
       "calendar",
       "Put meetings on a calendar with a clear title and time zone."
      ],
      [
       "task list",
       "Use a task list with due dates."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "1XctnF7C74s",
       "t": "8 Email Etiquette Tips - How to Write Better Emails",
       "by": "Harvard Business Review"
      }
     },
     "refresh": "cgs1060c.3_2"
    },
    {
     "id": "3-3",
     "t": "Social media: etiquette, privacy, networking",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "Recruiters and clients will look you up. Your public profile is part of your portfolio, for better or worse.",
     "learn": [
      {
       "h": "Etiquette",
       "p": [
        "Be respectful, accurate and brief. Do not post when angry. Assume anything posted can be screenshotted and stay forever. Do not share other people's private information or photos without permission."
       ]
      },
      {
       "h": "Privacy",
       "p": [
        "Review who can see each post, who can tag you and what location sharing is on. Use strong, different passwords and two-step sign-in. Share less than you think you need to."
       ]
      },
      {
       "h": "Networking",
       "p": [
        "A professional profile with a clear photo, a short headline and links to your work helps. Connect with a short note saying why. Share what you learn; credit sources."
       ]
      }
     ],
     "worked": {
      "setup": "Before posting a photo of your team, what should you check?",
      "steps": [
       {
        "do": "Whose faces are in it?",
        "why": "Others'."
       },
       {
        "do": "Do they agree?",
        "why": "Ask first."
       },
       {
        "do": "What is visible behind them?",
        "why": "Screens, badges or addresses may leak data."
       }
      ],
      "result": "Answer: consent and what is visible."
     },
     "turn": {
      "q": "Two-step sign-in adds a second what? Type one word.",
      "a": [
       "factor",
       "step",
       "check",
       "code"
      ],
      "hint": "After the password.",
      "sol": "A second factor or code."
     },
     "field": {
      "client": "Professional presence",
      "ask": "You tidy your profile, pin one project, and set old personal posts to private before applying to jobs."
     },
     "quiz": [
      {
       "q": "Which is the safest habit?",
       "o": [
        "Think before you post, it can last",
        "Post when angry",
        "Share your password",
        "Accept all friend requests"
       ],
       "a": 0,
       "why": "Posts spread and persist."
      },
      {
       "q": "A profile headline should be:",
       "o": [
        "A password",
        "Clear about what you do",
        "Empty",
        "A joke only"
       ],
       "a": 1,
       "why": "It tells viewers who you are."
      },
      {
       "q": "Tagging settings let you control:",
       "o": [
        "Your keyboard",
        "Your Wi-Fi speed",
        "Who can tag you",
        "Your screen size"
       ],
       "a": 2,
       "why": "They protect your name."
      },
      {
       "q": "When you share someone else's work you should:",
       "o": [
        "Hide the source",
        "Claim it",
        "Delete the link",
        "Credit them"
       ],
       "a": 3,
       "why": "Always credit."
      },
      {
       "q": "Two-step sign-in helps because:",
       "o": [
        "A stolen password alone is not enough",
        "It makes posts load faster",
        "It deletes old posts",
        "It hides your name"
       ],
       "a": 0,
       "why": "A second check blocks most takeovers."
      }
     ],
     "img": "media/lesson-cgs1060c-3-3.jpg",
     "imgAlt": "Social media: etiquette, privacy, networking",
     "cards": [],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in."
     },
     "refresh": "cgs1060c.3_3"
    }
   ]
  },
  {
   "id": "security",
   "title": "Security",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "The CIA triad, threats, protecting yourself and clients.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "The CIA triad, threats, protecting yourself and clients."
     ]
    }
   ],
   "terms": [
    [
     "Malware",
     "Malware is harmful software."
    ],
    [
     "virus",
     "A virus attaches to files."
    ],
    [
     "Ransomware",
     "Ransomware locks your files and demands payment."
    ],
    [
     "Spyware",
     "Spyware watches you."
    ],
    [
     "Hacking",
     "Hacking is breaking into a system."
    ],
    [
     "password manager",
     "Use long, unique passwords, ideally from a password manager that stores them for you."
    ],
    [
     "multi-factor authentication (MFA)",
     "Turn on multi-factor authentication (MFA), which asks for a second proof like a code."
    ],
    [
     "firewall",
     "Keep software updated, use antivirus where appropriate, a firewall (a filter for network traffic), a screen lock, encryption on laptops, and only trusted Wi-Fi."
    ]
   ],
   "fde": "You protect client data by habit: strong passwords, two-factor, and a plan for phishing.",
   "res": [
    {
     "t": "Data Security (business guidance)",
     "u": "https://www.ftc.gov/business-guidance/privacy-security/data-security",
     "s": "US Federal Trade Commission",
     "tag": "Free"
    },
    {
     "t": "Protecting Personal Information: A Guide for Business",
     "u": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business",
     "s": "U.S. Federal Trade Commission",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Confidentiality means:",
     "o": [
      "Data is always fast",
      "Data never changes",
      "Data is large",
      "Only authorized people can see data"
     ],
     "a": 3,
     "why": "Keeping it private."
    },
    {
     "q": "Ransomware:",
     "o": [
      "Locks files and demands payment",
      "Speeds up the computer",
      "Cleans email",
      "Makes backups"
     ],
     "a": 0,
     "why": "It holds your data hostage."
    },
    {
     "q": "A password manager helps by:",
     "o": [
      "Deleting files",
      "Storing unique passwords",
      "Making Wi-Fi faster",
      "Blocking all ads"
     ],
     "a": 1,
     "why": "You use one strong master login."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "4-1",
     "t": "Confidentiality, integrity, availability",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "A client asks \"is our data secure?\" That question has three parts. Security people call them the <b>CIA triad</b>, and it gives you a checklist for any system.",
     "learn": [
      {
       "h": "Confidentiality",
       "p": [
        "Only the right people can see the data. Tools: passwords, encryption (scrambling data so only a key holder can read it), access limits."
       ]
      },
      {
       "h": "Integrity",
       "p": [
        "The data is correct and has not been changed by mistake or by an attacker. Tools: backups, checks that detect changes, limited edit rights."
       ]
      },
      {
       "h": "Availability",
       "p": [
        "The data and systems are there when needed. Tools: backups, spare equipment, updates, protection from overload. A system locked by an attacker has failed availability."
       ]
      }
     ],
     "worked": {
      "setup": "A power cut keeps staff from opening the customer database for two hours. Which part of the triad failed?",
      "steps": [
       {
        "do": "Was data leaked?",
        "why": "No."
       },
       {
        "do": "Was data changed?",
        "why": "No."
       },
       {
        "do": "Was it reachable when needed?",
        "why": "No. Availability."
       }
      ],
      "result": "Answer: availability."
     },
     "turn": {
      "q": "Someone edits invoice amounts without permission. Which letter of the triad is that attacking? Type the word.",
      "a": [
       "integrity"
      ],
      "hint": "The data is no longer correct.",
      "sol": "Integrity."
     },
     "field": {
      "client": "Security review",
      "ask": "You walk a client's system through the three parts and list one control for each. It turns a vague worry into a plan."
     },
     "quiz": [
      {
       "q": "Confidentiality means:",
       "o": [
        "Data is always fast",
        "Data never changes",
        "Data is large",
        "Only authorized people can see data"
       ],
       "a": 3,
       "why": "Keeping it private."
      },
      {
       "q": "Backups mainly help:",
       "o": [
        "Availability and integrity",
        "Typing speed",
        "Screen color",
        "Email etiquette"
       ],
       "a": 0,
       "why": "They let you restore."
      },
      {
       "q": "Encryption mainly protects:",
       "o": [
        "Printing",
        "Confidentiality",
        "Screen brightness",
        "Battery"
       ],
       "a": 1,
       "why": "Scrambled data is useless without the key."
      },
      {
       "q": "Unauthorized changes to a record attack:",
       "o": [
        "Hardware",
        "Networking",
        "Integrity",
        "Availability"
       ],
       "a": 2,
       "why": "The data is no longer trustworthy."
      },
      {
       "q": "What does CIA stand for here?",
       "o": [
        "Cloud, internet, apps",
        "Code, index, access",
        "Copy, install, archive",
        "Confidentiality, integrity, availability"
       ],
       "a": 3,
       "why": "The three goals of security."
      }
     ],
     "img": "media/lesson-cgs1060c-4-1.jpg",
     "imgAlt": "Confidentiality, integrity, availability",
     "best": {
      "t": "Data Security (business guidance)",
      "u": "https://www.ftc.gov/business-guidance/privacy-security/data-security",
      "by": "US Federal Trade Commission",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15,
      "yt": {
       "id": "bPVaOlJ6ln0",
       "t": "Cybersecurity: Crash Course Computer Science #31",
       "by": "CrashCourse"
      }
     },
     "cards": [],
     "refresh": "cgs1060c.4_1"
    },
    {
     "id": "4-2",
     "t": "Threats: malware, hacking, DDoS, phishing",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "Clients get fake invoice emails weekly. You need to name the attack and say what to do in plain words.",
     "learn": [
      {
       "h": "Malware",
       "p": [
        "<b>Malware</b> is harmful software. A <b>virus</b> attaches to files. <b>Ransomware</b> locks your files and demands payment. <b>Spyware</b> watches you. Most spread by attachments, fake downloads or unpatched software."
       ]
      },
      {
       "h": "Attacks",
       "p": [
        "<b>Hacking</b> is breaking into a system. A <b>DDoS</b> attack floods a service with traffic until real users cannot get in (an availability attack). <b>Social engineering</b> tricks people instead of machines."
       ]
      },
      {
       "h": "Phishing",
       "p": [
        "<b>Phishing</b> is a message that pretends to be someone you trust to get you to click or hand over information. Signs: urgency, odd sender address, mismatched links, requests for passwords. Hover over a link before clicking."
       ]
      }
     ],
     "worked": {
      "setup": "An email from \"your bank\" says your account closes in 1 hour unless you click a link. Name the attack.",
      "steps": [
       {
        "do": "Is it pretending to be someone?",
        "why": "Yes."
       },
       {
        "do": "Does it push urgency?",
        "why": "Yes."
       },
       {
        "do": "It wants a click and your details.",
        "why": "Phishing."
       }
      ],
      "result": "Answer: phishing."
     },
     "turn": {
      "q": "Which attack floods a service so real users cannot get in? Type the 4-letter short name.",
      "a": [
       "ddos"
      ],
      "hint": "Distributed denial of service.",
      "sol": "DDoS."
     },
     "field": {
      "client": "Training",
      "ask": "You show a client's staff three real-looking fake emails and teach the three signs. Reporting rates go up."
     },
     "quiz": [
      {
       "q": "Ransomware:",
       "o": [
        "Locks files and demands payment",
        "Speeds up the computer",
        "Cleans email",
        "Makes backups"
       ],
       "a": 0,
       "why": "It holds your data hostage."
      },
      {
       "q": "A DDoS attack mostly hits:",
       "o": [
        "Typing",
        "Availability",
        "Confidentiality",
        "Color depth"
       ],
       "a": 1,
       "why": "It overloads the service."
      },
      {
       "q": "A safe response to a suspicious link is:",
       "o": [
        "Forward to all",
        "Reply with your password",
        "Do not click, report it",
        "Click to check"
       ],
       "a": 2,
       "why": "Report and delete."
      },
      {
       "q": "Social engineering targets:",
       "o": [
        "Only routers",
        "Only printers",
        "Only RAM",
        "People"
       ],
       "a": 3,
       "why": "It tricks humans."
      },
      {
       "q": "A common phishing sign is:",
       "o": [
        "False urgency",
        "A short subject",
        "Correct spelling",
        "A known sender"
       ],
       "a": 0,
       "why": "Pressure to act quickly."
      }
     ],
     "img": "media/lesson-cgs1060c-4-2.jpg",
     "imgAlt": "Threats: malware, hacking, DDoS, phishing",
     "cards": [
      [
       "Malware",
       "Malware is harmful software."
      ],
      [
       "virus",
       "A virus attaches to files."
      ],
      [
       "Ransomware",
       "Ransomware locks your files and demands payment."
      ],
      [
       "Spyware",
       "Spyware watches you."
      ],
      [
       "Hacking",
       "Hacking is breaking into a system."
      ]
     ],
     "best": {
      "t": "Protecting Personal Information: A Guide for Business",
      "u": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business",
      "by": "U.S. Federal Trade Commission",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 25,
      "yt": {
       "id": "_GzE99AmAQU",
       "t": "Hackers & Cyber Attacks: Crash Course Computer Science #32",
       "by": "CrashCourse"
      }
     },
     "refresh": "cgs1060c.4_2"
    },
    {
     "id": "4-3",
     "t": "Protecting yourself and client data",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "The moment you hold a client's customer list, you are responsible for it. Basic habits stop most real-world breaches.",
     "learn": [
      {
       "h": "Passwords and sign-in",
       "p": [
        "Use long, unique passwords, ideally from a <b>password manager</b> that stores them for you. Turn on <b>multi-factor authentication (MFA)</b>, which asks for a second proof like a code. Never reuse a password."
       ]
      },
      {
       "h": "Everyday protection",
       "p": [
        "Keep software updated, use antivirus where appropriate, a <b>firewall</b> (a filter for network traffic), a screen lock, encryption on laptops, and only trusted Wi-Fi. A <b>VPN</b> encrypts traffic on public networks."
       ]
      },
      {
       "h": "Client data rules",
       "p": [
        "Collect only what you need, share only with those who need it, store it in approved places, delete when done, and report a problem immediately. Never paste client data into tools the client has not approved, including AI tools."
       ]
      }
     ],
     "worked": {
      "setup": "You must send a client file with names and emails. What do you do first?",
      "steps": [
       {
        "do": "Is the channel approved?",
        "why": "Check."
       },
       {
        "do": "Can you remove extra columns?",
        "why": "Yes."
       },
       {
        "do": "Then send securely.",
        "why": "Use the agreed method with minimum data."
       }
      ],
      "result": "Answer: check the channel and minimize the data."
     },
     "turn": {
      "q": "What does the M in MFA stand for? Type one word.",
      "a": [
       "multi"
      ],
      "hint": "More than one.",
      "sol": "Multi."
     },
     "field": {
      "client": "Client data",
      "ask": "A client lets you run reports on their orders. You get written approval, use only the columns needed, and delete your copy after delivery."
     },
     "quiz": [
      {
       "q": "A password manager helps by:",
       "o": [
        "Deleting files",
        "Storing unique passwords",
        "Making Wi-Fi faster",
        "Blocking all ads"
       ],
       "a": 1,
       "why": "You use one strong master login."
      },
      {
       "q": "MFA means:",
       "o": [
        "A free plan",
        "A mobile phone brand",
        "A second proof beyond the password",
        "A faster login"
       ],
       "a": 2,
       "why": "Multi-factor authentication."
      },
      {
       "q": "Public Wi-Fi is safer with:",
       "o": [
        "A brighter screen",
        "More tabs",
        "A larger font",
        "A VPN"
       ],
       "a": 3,
       "why": "It encrypts your traffic."
      },
      {
       "q": "Collect client data:",
       "o": [
        "Only what you need",
        "Everything possible",
        "Nothing ever",
        "Only passwords"
       ],
       "a": 0,
       "why": "Minimize it."
      },
      {
       "q": "If you suspect a leak you should:",
       "o": [
        "Tell no one",
        "Report it immediately",
        "Wait a week",
        "Delete the evidence"
       ],
       "a": 1,
       "why": "Fast reporting limits harm."
      }
     ],
     "img": "media/lesson-cgs1060c-4-3.jpg",
     "imgAlt": "Protecting yourself and client data",
     "cards": [
      [
       "password manager",
       "Use long, unique passwords, ideally from a password manager that stores them for you."
      ],
      [
       "multi-factor authentication (MFA)",
       "Turn on multi-factor authentication (MFA), which asks for a second proof like a code."
      ],
      [
       "firewall",
       "Keep software updated, use antivirus where appropriate, a firewall (a filter for network traffic), a screen lock, encryption on laptops, and only trusted Wi-Fi."
      ],
      [
       "VPN",
       "A VPN encrypts traffic on public networks."
      ]
     ],
     "best": {
      "t": "Protecting Personal Information: A Guide for Business",
      "u": "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business",
      "by": "U.S. Federal Trade Commission",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 25
     },
     "refresh": "cgs1060c.4_3"
    }
   ]
  },
  {
   "id": "data",
   "title": "Data and programming",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "Databases, big data, algorithms and a first program.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Databases, big data, algorithms and a first program."
     ]
    }
   ],
   "terms": [
    [
     "database",
     "A database stores organized data."
    ],
    [
     "table",
     "A table is like one sheet."
    ],
    [
     "row",
     "A row (record) is one item, like one customer."
    ],
    [
     "column",
     "A column (field) is one detail, like email."
    ],
    [
     "primary key",
     "A primary key is a unique ID for each row."
    ],
    [
     "Big data",
     "Big data means data so large, fast or varied that ordinary tools struggle."
    ],
    [
     "Analytics",
     "Analytics finds patterns."
    ],
    [
     "flowchart",
     "You can write one as plain steps or a flowchart (boxes and arrows)."
    ]
   ],
   "fde": "You know what a database holds, why big data changes decisions, and what an algorithm is, before the first project meeting.",
   "res": [
    {
     "t": "Notes: What is a database?",
     "u": "https://cs50.harvard.edu/sql/notes/0/#what-is-a-database",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "The analytics process that turns data into insights",
     "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
     "s": "Microsoft Learn",
     "tag": "Free"
    },
    {
     "t": "Notes: Pseudocode",
     "u": "https://cs50.harvard.edu/python/notes/0/#pseudocode",
     "s": "Harvard CS50P",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A row in a table is:",
     "o": [
      "One record",
      "One column",
      "One database",
      "One file type"
     ],
     "a": 0,
     "why": "It is one item."
    },
    {
     "q": "The three V's of big data include:",
     "o": [
      "Vowel",
      "Volume",
      "Vanilla",
      "Visa"
     ],
     "a": 1,
     "why": "Volume, velocity, variety."
    },
    {
     "q": "An algorithm is:",
     "o": [
      "A kind of file",
      "A screen",
      "A clear ordered list of steps",
      "A computer virus"
     ],
     "a": 2,
     "why": "Steps that solve a problem."
    },
    {
     "q": "A variable is:",
     "o": [
      "A kind of virus",
      "A cable",
      "A screen",
      "A named place holding a value"
     ],
     "a": 3,
     "why": "It stores a value."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "5-1",
     "t": "What a database is",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "A client keeps orders in three spreadsheets that disagree. A <b>database</b> is the fix: one organized, shared store of data.",
     "learn": [
      {
       "h": "Tables, rows, fields",
       "p": [
        "A <b>database</b> stores organized data. A <b>table</b> is like one sheet. A <b>row</b> (record) is one item, like one customer. A <b>column</b> (field) is one detail, like email."
       ]
      },
      {
       "h": "Keys and links",
       "p": [
        "A <b>primary key</b> is a unique ID for each row. A <b>relational</b> database links tables by IDs, so an order row holds a customer ID instead of repeating the customer's details."
       ]
      },
      {
       "h": "Why use one",
       "p": [
        "Less repeating, fewer errors, many users at once, fast searching with a query language called <b>SQL</b> (say \"sequel\"). A query like <code>SELECT name FROM customers</code> asks the database a question."
       ]
      }
     ],
     "worked": {
      "setup": "In a customers table, what is one customer's whole entry called?",
      "steps": [
       {
        "do": "Rows run across.",
        "why": "Each is one item."
       },
       {
        "do": "An item is one customer.",
        "why": "So a row."
       },
       {
        "do": "Columns are details.",
        "why": "Name, email."
       }
      ],
      "result": "Answer: a row (record)."
     },
     "turn": {
      "q": "What unique ID column points to one row? Type the two words.",
      "a": [
       "primarykey"
      ],
      "hint": "It is unique.",
      "sol": "Primary key."
     },
     "field": {
      "client": "Cleanup",
      "ask": "You move three conflicting sheets into one table with a customer ID. Reports now agree."
     },
     "quiz": [
      {
       "q": "A row in a table is:",
       "o": [
        "One record",
        "One column",
        "One database",
        "One file type"
       ],
       "a": 0,
       "why": "It is one item."
      },
      {
       "q": "A primary key must be:",
       "o": [
        "The same in every row",
        "Unique per row",
        "Blank",
        "Copied"
       ],
       "a": 1,
       "why": "It identifies one record."
      },
      {
       "q": "SQL is:",
       "o": [
        "A virus",
        "A web browser",
        "A language for querying databases",
        "A cable"
       ],
       "a": 2,
       "why": "You ask questions with it."
      },
      {
       "q": "Why link tables with IDs?",
       "o": [
        "Make files bigger",
        "Slow it down",
        "Hide data",
        "Avoid repeating data"
       ],
       "a": 3,
       "why": "One place to fix a change."
      },
      {
       "q": "A column holds:",
       "o": [
        "One kind of detail for all rows",
        "One whole record",
        "A password",
        "A table"
       ],
       "a": 0,
       "why": "Like email for every customer."
      }
     ],
     "img": "media/lesson-cgs1060c-5-1.jpg",
     "imgAlt": "What a database is",
     "best": {
      "t": "Notes: What is a database?",
      "u": "https://cs50.harvard.edu/sql/notes/0/#what-is-a-database",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 6,
      "yt": {
       "id": "OqjJjpjDRLc",
       "t": "What is a Relational Database?",
       "by": "IBM Technology"
      }
     },
     "cards": [
      [
       "database",
       "A database stores organized data."
      ],
      [
       "table",
       "A table is like one sheet."
      ],
      [
       "row",
       "A row (record) is one item, like one customer."
      ],
      [
       "column",
       "A column (field) is one detail, like email."
      ],
      [
       "primary key",
       "A primary key is a unique ID for each row."
      ]
     ],
     "refresh": "cgs1060c.5_1"
    },
    {
     "id": "5-2",
     "t": "Big data and decisions",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "A client says \"we have lots of data, so what?\" Your job is turning it into one decision they can act on.",
     "learn": [
      {
       "h": "What big data is",
       "p": [
        "<b>Big data</b> means data so large, fast or varied that ordinary tools struggle. People describe it by volume (how much), velocity (how fast it arrives) and variety (many types)."
       ]
      },
      {
       "h": "From data to decisions",
       "p": [
        "Collect, clean, analyze, then decide. <b>Analytics</b> finds patterns. A chart or summary makes the pattern readable. Clean data matters: bad data gives confident wrong answers."
       ]
      },
      {
       "h": "Cautions",
       "p": [
        "Correlation is not cause: two things moving together does not mean one causes the other. Data can be biased by who it leaves out. Always ask what decision the data supports."
       ]
      }
     ],
     "worked": {
      "setup": "Ice cream sales and sunburns both rise in summer. Does ice cream cause sunburn?",
      "steps": [
       {
        "do": "Do they rise together?",
        "why": "Yes."
       },
       {
        "do": "Is there a shared cause?",
        "why": "Hot sunny weather."
       },
       {
        "do": "So correlation is not cause.",
        "why": "No."
       }
      ],
      "result": "Answer: no, correlation is not cause."
     },
     "turn": {
      "q": "Which V means how fast data arrives? Type the word.",
      "a": [
       "velocity"
      ],
      "hint": "Speed.",
      "sol": "Velocity."
     },
     "field": {
      "client": "Client dashboard",
      "ask": "You turn 2 million rows into one chart: late deliveries by week, plus the one change to try."
     },
     "quiz": [
      {
       "q": "The three V's of big data include:",
       "o": [
        "Vowel",
        "Volume",
        "Vanilla",
        "Visa"
       ],
       "a": 1,
       "why": "Volume, velocity, variety."
      },
      {
       "q": "Dirty data usually leads to:",
       "o": [
        "Better charts",
        "Free storage",
        "Wrong conclusions",
        "Faster answers"
       ],
       "a": 2,
       "why": "Garbage in, garbage out."
      },
      {
       "q": "Analytics is:",
       "o": [
        "Installing software",
        "Printing",
        "Recharging",
        "Finding patterns in data"
       ],
       "a": 3,
       "why": "It looks for patterns."
      },
      {
       "q": "Correlation:",
       "o": [
        "Does not prove cause",
        "Always proves cause",
        "Is a database",
        "Is illegal"
       ],
       "a": 0,
       "why": "Check for other explanations."
      },
      {
       "q": "Start a data project by asking:",
       "o": [
        "Which font?",
        "What decision will this support?",
        "How big is the file?",
        "What color is the chart?"
       ],
       "a": 1,
       "why": "Purpose first."
      }
     ],
     "img": "media/lesson-cgs1060c-5-2.jpg",
     "imgAlt": "Big data and decisions",
     "cards": [
      [
       "Big data",
       "Big data means data so large, fast or varied that ordinary tools struggle."
      ],
      [
       "Analytics",
       "Analytics finds patterns."
      ]
     ],
     "best": {
      "t": "The analytics process that turns data into insights",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40,
      "yt": {
       "id": "HRfR4dJoKDc",
       "t": "Big Data Explained",
       "by": "IBM Technology"
      }
     },
     "refresh": "cgs1060c.5_2"
    },
    {
     "id": "5-3",
     "t": "Algorithms and the software process",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "Before you write code you have to be clear about the steps. An <b>algorithm</b> is a clear list of steps that solves a problem.",
     "learn": [
      {
       "h": "Algorithms",
       "p": [
        "Good algorithms are clear, finite and ordered. You can write one as plain steps or a <b>flowchart</b> (boxes and arrows). <b>Pseudocode</b> is steps written in plain words close to code."
       ]
      },
      {
       "h": "Programming languages",
       "p": [
        "A <b>programming language</b> turns your steps into instructions a computer can run. Python is readable and popular for data and AI. Each language has rules of grammar called <b>syntax</b>."
       ]
      },
      {
       "h": "Steps of making software",
       "p": [
        "Define the problem, plan, build, test, release, maintain. <b>Testing</b> finds mistakes (bugs) before users do. Software is never really finished; it is updated."
       ]
      }
     ],
     "worked": {
      "setup": "Write the steps to make tea as an algorithm. Which comes first: pour water or boil water?",
      "steps": [
       {
        "do": "What must be true before pouring?",
        "why": "The water is hot."
       },
       {
        "do": "So boil first.",
        "why": "Order matters."
       },
       {
        "do": "That is the point.",
        "why": "An algorithm has an order."
       }
      ],
      "result": "Answer: boil water first."
     },
     "turn": {
      "q": "What is a mistake in a program called? Type one word.",
      "a": [
       "bug"
      ],
      "hint": "Think insects.",
      "sol": "A bug."
     },
     "field": {
      "client": "Scoping",
      "ask": "A client says \"automate the weekly report\". You write the steps in plain words first, get their yes, then code."
     },
     "quiz": [
      {
       "q": "An algorithm is:",
       "o": [
        "A kind of file",
        "A screen",
        "A clear ordered list of steps",
        "A computer virus"
       ],
       "a": 2,
       "why": "Steps that solve a problem."
      },
      {
       "q": "Pseudocode is:",
       "o": [
        "A language only for robots",
        "Encrypted code",
        "A database",
        "Plain-word steps close to code"
       ],
       "a": 3,
       "why": "It sketches the logic."
      },
      {
       "q": "Testing helps by:",
       "o": [
        "Finding bugs early",
        "Making it slower",
        "Adding ads",
        "Removing users"
       ],
       "a": 0,
       "why": "Cheaper to fix early."
      },
      {
       "q": "Syntax means:",
       "o": [
        "The author",
        "The grammar rules of a language",
        "The screen size",
        "The file size"
       ],
       "a": 1,
       "why": "Break them and the program fails."
      },
      {
       "q": "Which comes first in software work?",
       "o": [
        "Maintain",
        "Delete",
        "Define the problem",
        "Release"
       ],
       "a": 2,
       "why": "Know what you are solving."
      }
     ],
     "img": "media/lesson-cgs1060c-5-3.jpg",
     "imgAlt": "Algorithms and the software process",
     "cards": [
      [
       "flowchart",
       "You can write one as plain steps or a flowchart (boxes and arrows)."
      ],
      [
       "Pseudocode",
       "Pseudocode is steps written in plain words close to code."
      ],
      [
       "programming language",
       "A programming language turns your steps into instructions a computer can run."
      ],
      [
       "syntax",
       "Each language has rules of grammar called syntax."
      ],
      [
       "Testing",
       "Testing finds mistakes (bugs) before users do."
      ]
     ],
     "best": {
      "t": "Notes: Pseudocode",
      "u": "https://cs50.harvard.edu/python/notes/0/#pseudocode",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 3
     },
     "refresh": "cgs1060c.5_3"
    },
    {
     "id": "5-4",
     "t": "A first coding activity",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 25,
     "why": "A client wants a tool to add up their weekly sales. You can write it in a few lines. This lesson shows the shape of a first program, in Python.",
     "learn": [
      {
       "h": "Parts of a program",
       "p": [
        "A <b>variable</b> is a named box for a value: <code>total = 0</code>. A <b>loop</b> repeats steps. An <b>if</b> makes a choice. A <b>function</b> is a named set of steps you can reuse."
       ]
      },
      {
       "h": "Example",
       "p": [
        "<code>sales = [120, 80, 95]</code> then <code>total = 0</code>, <code>for s in sales:</code> then <code>total = total + s</code>, then <code>print(total)</code>. The program adds each sale in turn and prints 295."
       ]
      },
      {
       "h": "Habit",
       "p": [
        "Run it, read the error, fix one thing, run again. Errors are information, not failure."
       ]
      }
     ],
     "worked": {
      "setup": "What does this print? total = 0, then for n in [2, 4, 6]: total = total + n, then print(total).",
      "steps": [
       {
        "do": "Start at 0.",
        "why": "total is 0."
       },
       {
        "do": "Add 2, then 4, then 6.",
        "why": "0+2=2, 2+4=6, 6+6=12."
       },
       {
        "do": "Print the final value.",
        "why": "12."
       }
      ],
      "result": "Answer: 12."
     },
     "turn": {
      "q": "Type the Python word that starts a repeat over a list.",
      "a": [
       "for"
      ],
      "hint": "It is a three-letter word.",
      "sol": "for."
     },
     "field": {
      "client": "Quick tool",
      "ask": "You write a ten-line script that totals a CSV column, then show the client the number. It saved them an hour a week."
     },
     "quiz": [
      {
       "q": "A variable is:",
       "o": [
        "A kind of virus",
        "A cable",
        "A screen",
        "A named place holding a value"
       ],
       "a": 3,
       "why": "It stores a value."
      },
      {
       "q": "A loop is used to:",
       "o": [
        "Repeat steps",
        "Print once",
        "Delete files",
        "Save power"
       ],
       "a": 0,
       "why": "It repeats."
      },
      {
       "q": "An if statement lets a program:",
       "o": [
        "Open the cloud",
        "Choose between actions",
        "Add colors",
        "Double storage"
       ],
       "a": 1,
       "why": "It decides."
      },
      {
       "q": "A function is:",
       "o": [
        "A file extension",
        "A password",
        "A reusable named set of steps",
        "A hardware part"
       ],
       "a": 2,
       "why": "Define once, use many times."
      },
      {
       "q": "Reading an error message helps you:",
       "o": [
        "Delete the program",
        "Hide the bug",
        "Change the OS",
        "Find what to fix"
       ],
       "a": 3,
       "why": "It points to the problem."
      }
     ],
     "img": "media/lesson-cgs1060c-5-4.jpg",
     "imgAlt": "A first coding activity",
     "best": {
      "t": "Notes: Variables",
      "u": "https://cs50.harvard.edu/python/notes/0/#variables",
      "by": "Harvard CS50P",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 5
     },
     "cards": [
      [
       "variable",
       "A variable is a named box for a value: total = 0."
      ],
      [
       "loop",
       "A loop repeats steps."
      ],
      [
       "if",
       "An if makes a choice."
      ],
      [
       "function",
       "A function is a named set of steps you can reuse."
      ]
     ],
     "refresh": "cgs1060c.5_4"
    }
   ]
  },
  {
   "id": "office",
   "title": "Office skills",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "Word processing, spreadsheets, charts, presentations.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Word processing, spreadsheets, charts, presentations."
     ]
    }
   ],
   "terms": [
    [
     "styles",
     "Use styles (Heading 1, Normal) instead of making text bigger by hand, so the whole document changes at once and a table of contents builds itself."
    ],
    [
     "template",
     "A template is a ready-made layout to start from."
    ],
    [
     "citation",
     "A citation credits a source."
    ],
    [
     "MLA",
     "MLA and APA are two common formats, each with its own order for author, title and date."
    ],
    [
     "cell",
     "A cell is one box, named by column and row, like B2."
    ],
    [
     "formula",
     "A formula starts with = and calculates, like =B2+B3."
    ],
    [
     "function",
     "A function is a built-in formula, like =SUM(B2:B10)."
    ],
    [
     "range",
     "A range like B2:B10 is a block of cells."
    ]
   ],
   "fde": "Excel, Word and PowerPoint are what clients use every day. A clean sheet and a tight deck close deals.",
   "res": [
    {
     "t": "Official CGS 1060C competency list (starts partway in)",
     "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
     "s": "Miami Dade College",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "Styles help by:",
     "o": [
      "Deleting comments",
      "Changing many parts at once",
      "Making files heavier",
      "Hiding text"
     ],
     "a": 1,
     "why": "One edit updates all."
    },
    {
     "q": "A formula starts with:",
     "o": [
      "@",
      "!",
      "=",
      "#"
     ],
     "a": 2,
     "why": "The equals sign."
    },
    {
     "q": "Best for categories compared side by side:",
     "o": [
      "Pie of 30 slices",
      "Scatter only",
      "No chart",
      "Bar chart"
     ],
     "a": 3,
     "why": "Bars compare."
    },
    {
     "q": "Good slide text is:",
     "o": [
      "Short and large",
      "Dense and tiny",
      "Hidden",
      "All caps"
     ],
     "a": 0,
     "why": "Readable from the back."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "6-1",
     "t": "Word processing and citations",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "A client wants a clean, professional report they can edit. Styles, templates and correct citations make that fast and credible.",
     "learn": [
      {
       "h": "Formatting that scales",
       "p": [
        "Use <b>styles</b> (Heading 1, Normal) instead of making text bigger by hand, so the whole document changes at once and a table of contents builds itself. Use consistent fonts, spacing and margins. A <b>template</b> is a ready-made layout to start from."
       ]
      },
      {
       "h": "Tools",
       "p": [
        "Learn tracked changes and comments for review, headers and footers, page numbers, tables and images with alt text (a text description for screen readers)."
       ]
      },
      {
       "h": "Citations",
       "p": [
        "A <b>citation</b> credits a source. <b>MLA</b> and <b>APA</b> are two common formats, each with its own order for author, title and date. Cite quotes and ideas you take from others. Your class may require a format; follow the instructor's rule."
       ]
      }
     ],
     "worked": {
      "setup": "You must change every heading color in a 40-page report. What feature makes this one change?",
      "steps": [
       {
        "do": "Does hand formatting scale?",
        "why": "No."
       },
       {
        "do": "What do all headings share?",
        "why": "A style."
       },
       {
        "do": "So edit the style.",
        "why": "Change Heading 1 once."
       }
      ],
      "result": "Answer: edit the heading style."
     },
     "turn": {
      "q": "Which two citation formats does this lesson name? Type the one that starts with M.",
      "a": [
       "mla"
      ],
      "hint": "Modern Language Association.",
      "sol": "MLA."
     },
     "field": {
      "client": "Reports",
      "ask": "You build a report template with styles and a title page so each client deliverable looks the same."
     },
     "quiz": [
      {
       "q": "Styles help by:",
       "o": [
        "Deleting comments",
        "Changing many parts at once",
        "Making files heavier",
        "Hiding text"
       ],
       "a": 1,
       "why": "One edit updates all."
      },
      {
       "q": "Alt text is for:",
       "o": [
        "Filing",
        "Spell check",
        "Screen readers and accessibility",
        "Printing"
       ],
       "a": 2,
       "why": "It describes images."
      },
      {
       "q": "A citation:",
       "o": [
        "Replaces writing",
        "Adds color",
        "Counts words",
        "Credits a source"
       ],
       "a": 3,
       "why": "It gives credit."
      },
      {
       "q": "Tracked changes let reviewers:",
       "o": [
        "See what was edited",
        "Hide edits",
        "Lock the file",
        "Print only"
       ],
       "a": 0,
       "why": "Edits are visible."
      },
      {
       "q": "A template is:",
       "o": [
        "A table",
        "A ready-made layout",
        "A virus",
        "A password"
       ],
       "a": 1,
       "why": "You start from it."
      }
     ],
     "img": "media/lesson-cgs1060c-6-1.jpg",
     "imgAlt": "Word processing and citations",
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in."
     },
     "cards": [
      [
       "styles",
       "Use styles (Heading 1, Normal) instead of making text bigger by hand, so the whole document changes at once and a table of contents builds itself."
      ],
      [
       "template",
       "A template is a ready-made layout to start from."
      ],
      [
       "citation",
       "A citation credits a source."
      ],
      [
       "MLA",
       "MLA and APA are two common formats, each with its own order for author, title and date."
      ]
     ],
     "refresh": "cgs1060c.6_1"
    },
    {
     "id": "6-2",
     "t": "Spreadsheet formulas",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 25,
     "why": "A client's budget file has numbers typed in by hand and nobody knows where totals come from. Formulas make it live and checkable.",
     "learn": [
      {
       "h": "Cells and formulas",
       "p": [
        "A <b>cell</b> is one box, named by column and row, like B2. A <b>formula</b> starts with = and calculates, like <code>=B2+B3</code>. A <b>function</b> is a built-in formula, like <code>=SUM(B2:B10)</code>. A <b>range</b> like B2:B10 is a block of cells."
       ]
      },
      {
       "h": "Common functions",
       "p": [
        "<code>SUM</code>, <code>AVERAGE</code>, <code>MIN</code>, <code>MAX</code>, <code>COUNT</code> and <code>IF</code>, which chooses: <code>=IF(B2>100,\"High\",\"Low\")</code>."
       ]
      },
      {
       "h": "References",
       "p": [
        "<b>Relative</b> references (B2) shift when you copy a formula down. <b>Absolute</b> references ($B$2) stay fixed. Check totals with a second method."
       ]
      }
     ],
     "worked": {
      "setup": "Cells B2 to B6 hold 10, 20, 30, 40, 50. What does =AVERAGE(B2:B6) give?",
      "steps": [
       {
        "do": "Add them.",
        "why": "150."
       },
       {
        "do": "Count them.",
        "why": "5."
       },
       {
        "do": "Divide.",
        "why": "30."
       }
      ],
      "result": "Answer: 30."
     },
     "turn": {
      "q": "Type the formula that adds A1 through A5. Use capitals and no spaces.",
      "a": [
       "=sum(a1:a5)"
      ],
      "hint": "Start with equals.",
      "sol": "=SUM(A1:A5)."
     },
     "field": {
      "client": "Budget",
      "ask": "You replace typed totals with formulas and color the cells that change. The client can trace every number."
     },
     "quiz": [
      {
       "q": "A formula starts with:",
       "o": [
        "@",
        "!",
        "=",
        "#"
       ],
       "a": 2,
       "why": "The equals sign."
      },
      {
       "q": "$B$2 is:",
       "o": [
        "A relative reference",
        "A chart",
        "A file",
        "An absolute reference"
       ],
       "a": 3,
       "why": "It does not move when copied."
      },
      {
       "q": "=MAX(A1:A5) returns:",
       "o": [
        "The largest value",
        "The smallest",
        "The average",
        "The count"
       ],
       "a": 0,
       "why": "Maximum."
      },
      {
       "q": "A range is:",
       "o": [
        "A formula",
        "A block of cells",
        "One cell",
        "A chart"
       ],
       "a": 1,
       "why": "Like A1:A5."
      },
      {
       "q": "=IF(A1>5,\"Y\",\"N\") when A1 is 3 gives:",
       "o": [
        "3",
        "Error",
        "N",
        "Y"
       ],
       "a": 2,
       "why": "3 is not greater than 5."
      }
     ],
     "img": "media/lesson-cgs1060c-6-2.jpg",
     "imgAlt": "Spreadsheet formulas",
     "cards": [
      [
       "cell",
       "A cell is one box, named by column and row, like B2."
      ],
      [
       "formula",
       "A formula starts with = and calculates, like =B2+B3."
      ],
      [
       "function",
       "A function is a built-in formula, like =SUM(B2:B10)."
      ],
      [
       "range",
       "A range like B2:B10 is a block of cells."
      ],
      [
       "Relative",
       "Relative references (B2) shift when you copy a formula down."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "ZwiQ0W5lTEg",
       "t": "Excel Formulas and Functions - Tutorial for Beginners",
       "by": "Kevin Stratvert"
      }
     },
     "refresh": "cgs1060c.6_2"
    },
    {
     "id": "6-3",
     "t": "Spreadsheet charts and tables",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "A client will look at the chart and skip the table. The chart must show the point at a glance.",
     "learn": [
      {
       "h": "Choose the chart",
       "p": [
        "<b>Column or bar</b> compares categories. <b>Line</b> shows change over time. <b>Pie</b> shows parts of a whole, only for a few slices. <b>Scatter</b> shows two numbers against each other."
       ]
      },
      {
       "h": "Make it readable",
       "p": [
        "Add a clear title, label axes with units, keep colors few, and remove clutter. Start a bar chart axis at zero so heights are honest."
       ]
      },
      {
       "h": "Tables",
       "p": [
        "A spreadsheet <b>table</b> lets you sort, filter and total columns. Sorting reorders rows; filtering hides rows that do not match. A <b>pivot table</b> summarizes data by group."
       ]
      }
     ],
     "worked": {
      "setup": "You want to show monthly sales over twelve months. Which chart?",
      "steps": [
       {
        "do": "Is it over time?",
        "why": "Yes."
       },
       {
        "do": "Which chart shows change over time?",
        "why": "A line."
       },
       {
        "do": "Pie would not show change.",
        "why": "Use line."
       }
      ],
      "result": "Answer: a line chart."
     },
     "turn": {
      "q": "Which feature shows only rows that match a condition? Type one word.",
      "a": [
       "filter",
       "filtering"
      ],
      "hint": "It hides the rest.",
      "sol": "Filter."
     },
     "field": {
      "client": "Client report",
      "ask": "You pick a line chart for trend and a bar chart for the top five products, each with a title and units."
     },
     "quiz": [
      {
       "q": "Best for categories compared side by side:",
       "o": [
        "Pie of 30 slices",
        "Scatter only",
        "No chart",
        "Bar chart"
       ],
       "a": 3,
       "why": "Bars compare."
      },
      {
       "q": "A good chart has:",
       "o": [
        "A clear title and labeled axes",
        "No labels",
        "Ten colors",
        "A hidden axis"
       ],
       "a": 0,
       "why": "Readers need context."
      },
      {
       "q": "Sorting a table:",
       "o": [
        "Locks rows",
        "Reorders rows",
        "Deletes rows",
        "Adds rows"
       ],
       "a": 1,
       "why": "By a column."
      },
      {
       "q": "A pivot table:",
       "o": [
        "Fixes typos",
        "Makes a password",
        "Summarizes data by group",
        "Prints pages"
       ],
       "a": 2,
       "why": "Totals by category."
      },
      {
       "q": "A bar chart axis should start at:",
       "o": [
        "Any number",
        "The largest value",
        "A random value",
        "Zero"
       ],
       "a": 3,
       "why": "Otherwise heights mislead."
      }
     ],
     "img": "media/lesson-cgs1060c-6-3.jpg",
     "imgAlt": "Spreadsheet charts and tables",
     "cards": [
      [
       "Column or bar",
       "Column or bar compares categories."
      ],
      [
       "Line",
       "Line shows change over time."
      ],
      [
       "Pie",
       "Pie shows parts of a whole, only for a few slices."
      ],
      [
       "Scatter",
       "Scatter shows two numbers against each other."
      ],
      [
       "table",
       "A spreadsheet table lets you sort, filter and total columns."
      ]
     ],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "eHtZrIb0oWY",
       "t": "Excel Charts and Graphs Tutorial",
       "by": "Kevin Stratvert"
      }
     },
     "refresh": "cgs1060c.6_3"
    },
    {
     "id": "6-4",
     "t": "Presentations",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 15,
     "why": "You present results to a client for ten minutes. One clear message per slide beats a wall of text.",
     "learn": [
      {
       "h": "Plan first",
       "p": [
        "Know your audience, your one main point and the action you want. Outline before opening slides. Aim for one idea per slide."
       ]
      },
      {
       "h": "Design",
       "p": [
        "Large, readable text, high contrast, few words, one picture or chart per slide, consistent layout. Do not read slides aloud word for word."
       ]
      },
      {
       "h": "Delivering",
       "p": [
        "Practice out loud and time it. Speak to the audience. Put sources on a last slide. Share a copy afterward. Add alt text and captions for accessibility."
       ]
      }
     ],
     "worked": {
      "setup": "A slide has 120 words in tiny type. What is the fix?",
      "steps": [
       {
        "do": "What is the audience doing?",
        "why": "Reading, not listening."
       },
       {
        "do": "Cut to the key point.",
        "why": "One idea."
       },
       {
        "do": "Move detail to notes.",
        "why": "Speak it."
       }
      ],
      "result": "Answer: cut it to one idea."
     },
     "turn": {
      "q": "How many main ideas per slide is best? Type the number.",
      "a": [
       "1",
       "one"
      ],
      "hint": "Fewer is clearer.",
      "sol": "One."
     },
     "field": {
      "client": "Client demo",
      "ask": "You turn a 20-slide deck into 6 slides and a one-page handout, and the client decides in the meeting."
     },
     "quiz": [
      {
       "q": "Good slide text is:",
       "o": [
        "Short and large",
        "Dense and tiny",
        "Hidden",
        "All caps"
       ],
       "a": 0,
       "why": "Readable from the back."
      },
      {
       "q": "Before building slides you should:",
       "o": [
        "Add 30 pictures",
        "Outline your message",
        "Pick fonts",
        "Add music"
       ],
       "a": 1,
       "why": "Plan first."
      },
      {
       "q": "Reading slides word for word:",
       "o": [
        "Is required",
        "Is rude only online",
        "Loses the audience",
        "Is best"
       ],
       "a": 2,
       "why": "Talk, do not read."
      },
      {
       "q": "Alt text on images helps:",
       "o": [
        "Printers",
        "Files",
        "Colors",
        "People using screen readers"
       ],
       "a": 3,
       "why": "Accessibility."
      },
      {
       "q": "Practicing aloud helps you:",
       "o": [
        "Check timing and flow",
        "Skip the content",
        "Avoid slides",
        "Change the OS"
       ],
       "a": 0,
       "why": "You find problems before the audience."
      }
     ],
     "img": "media/lesson-cgs1060c-6-4.jpg",
     "imgAlt": "Presentations",
     "cards": [],
     "best": {
      "t": "Official CGS 1060C competency list (starts partway in)",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1060C%20Introduction%20to%20Computer%20Technology%20and%20Applications.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "zcITARGg3CQ",
       "t": "PowerPoint Tips & Tricks",
       "by": "Kevin Stratvert"
      }
     },
     "refresh": "cgs1060c.6_4"
    }
   ]
  },
  {
   "id": "ai",
   "title": "AI and ethics",
   "lanes": [
    "S",
    "L"
   ],
   "sum": "AI uses and risks, privacy, IP and accessibility.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "AI uses and risks, privacy, IP and accessibility."
     ]
    }
   ],
   "terms": [
    [
     "Artificial intelligence (AI)",
     "Artificial intelligence (AI) is software that does tasks that normally need human thinking."
    ],
    [
     "wrong while sounding sure",
     "AI can be wrong while sounding sure."
    ],
    [
     "bias",
     "It can reflect bias in its training data, leak private data you paste in, and make people over-trust it."
    ],
    [
     "Intellectual property (IP)",
     "Intellectual property (IP) is the legal right to what someone created."
    ],
    [
     "Copyright",
     "Copyright protects creative work."
    ],
    [
     "Plagiarism",
     "Plagiarism is presenting someone else's work as yours; cite your sources."
    ],
    [
     "Accessibility",
     "Accessibility means people with disabilities can use what you make: alt text, captions, strong contrast, keyboard use."
    ]
   ],
   "fde": "You can name where AI helps, where it fails, and what privacy and IP rules apply to client work.",
   "res": [
    {
     "t": "AI Act: risk-based approach and timeline",
     "u": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
     "s": "European Commission",
     "tag": "Free"
    },
    {
     "t": "Privacy and Security (business guidance)",
     "u": "https://www.ftc.gov/business-guidance/privacy-security",
     "s": "Federal Trade Commission",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "AI output should be:",
     "o": [
      "Hidden",
      "Copied unseen",
      "Checked by a person",
      "Trusted blindly"
     ],
     "a": 2,
     "why": "You are responsible."
    },
    {
     "q": "Copyright protects:",
     "o": [
      "Passwords",
      "Hardware",
      "Cables",
      "Creative work"
     ],
     "a": 3,
     "why": "Original works."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "7-1",
     "t": "AI uses, risks and benefits",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "Clients ask \"can AI do this?\" Your value is giving an honest answer: where it helps, where it fails, and what it costs.",
     "learn": [
      {
       "h": "What AI does well",
       "p": [
        "<b>Artificial intelligence (AI)</b> is software that does tasks that normally need human thinking. Today's chat tools draft, summarize, translate, sort and write code. They are fast at first drafts and pattern-heavy work."
       ]
      },
      {
       "h": "Risks",
       "p": [
        "AI can be <b>wrong while sounding sure</b>. It can reflect <b>bias</b> in its training data, leak private data you paste in, and make people over-trust it. Someone responsible must check the output."
       ]
      },
      {
       "h": "Benefits and balance",
       "p": [
        "Used well, AI saves time on routine work and widens access. Good practice: you stay in charge, check facts, protect private data, and say when AI was used."
       ]
      }
     ],
     "worked": {
      "setup": "A chat tool gives you a statistic with no source. What do you do before using it?",
      "steps": [
       {
        "do": "Is it checked?",
        "why": "No."
       },
       {
        "do": "Where can you check it?",
        "why": "An official source."
       },
       {
        "do": "Only then use it.",
        "why": "Verify."
       }
      ],
      "result": "Answer: verify it from a trusted source first."
     },
     "turn": {
      "q": "A confident wrong AI answer is often called a what? Type one word that starts with h.",
      "a": [
       "hallucination"
      ],
      "hint": "The AI made it up.",
      "sol": "Hallucination."
     },
     "field": {
      "client": "Advising",
      "ask": "A client wants AI to approve loans. You point out bias risk, ask for human review, and propose using AI only to summarize files."
     },
     "quiz": [
      {
       "q": "AI output should be:",
       "o": [
        "Hidden",
        "Copied unseen",
        "Checked by a person",
        "Trusted blindly"
       ],
       "a": 2,
       "why": "You are responsible."
      },
      {
       "q": "Bias in AI often comes from:",
       "o": [
        "Screen size",
        "Battery",
        "Wi-Fi color",
        "Training data"
       ],
       "a": 3,
       "why": "It learns patterns in the data."
      },
      {
       "q": "Pasting private client data into a public AI tool is:",
       "o": [
        "A privacy risk",
        "Always safe",
        "Required",
        "A backup"
       ],
       "a": 0,
       "why": "The data may leave your control."
      },
      {
       "q": "A benefit of AI is:",
       "o": [
        "Zero cost",
        "Faster first drafts",
        "Perfect truth",
        "No need to learn"
       ],
       "a": 1,
       "why": "It saves time."
      },
      {
       "q": "A hallucination is:",
       "o": [
        "A virus",
        "A cable",
        "A confident wrong answer",
        "A chart"
       ],
       "a": 2,
       "why": "It sounds right but is false."
      }
     ],
     "img": "media/lesson-cgs1060c-7-1.jpg",
     "imgAlt": "AI uses, risks and benefits",
     "best": {
      "t": "AI Act: risk-based approach and timeline",
      "u": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
      "by": "European Commission",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15
     },
     "cards": [
      [
       "Artificial intelligence (AI)",
       "Artificial intelligence (AI) is software that does tasks that normally need human thinking."
      ],
      [
       "wrong while sounding sure",
       "AI can be wrong while sounding sure."
      ],
      [
       "bias",
       "It can reflect bias in its training data, leak private data you paste in, and make people over-trust it."
      ]
     ],
     "refresh": "cgs1060c.7_1"
    },
    {
     "id": "7-2",
     "t": "Privacy, IP, plagiarism, accessibility and legal sharing",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "mins": 20,
     "why": "You build for real people and with other people's work. Ethical habits keep you and your client out of trouble.",
     "learn": [
      {
       "h": "Privacy and accuracy",
       "p": [
        "Collect only what you need and protect it. Present accurate information and correct mistakes you find."
       ]
      },
      {
       "h": "Intellectual property and plagiarism",
       "p": [
        "<b>Intellectual property (IP)</b> is the legal right to what someone created. <b>Copyright</b> protects creative work. <b>Plagiarism</b> is presenting someone else's work as yours; cite your sources. Check your class and workplace rules on AI help and disclose it."
       ]
      },
      {
       "h": "Accessibility and legal sharing",
       "p": [
        "<b>Accessibility</b> means people with disabilities can use what you make: alt text, captions, strong contrast, keyboard use. Share files only when you have the right: your own, public domain, a license that allows it, or permission."
       ]
      }
     ],
     "worked": {
      "setup": "You find a great photo online. What must you check before using it in a client brochure?",
      "steps": [
       {
        "do": "Who owns it?",
        "why": "The photographer or site."
       },
       {
        "do": "What is the license?",
        "why": "It may require credit or payment."
       },
       {
        "do": "No clear permission?",
        "why": "Choose another image."
       }
      ],
      "result": "Answer: the license."
     },
     "turn": {
      "q": "Presenting someone else's work as your own is called what? Type one word.",
      "a": [
       "plagiarism"
      ],
      "hint": "Starts with p.",
      "sol": "Plagiarism."
     },
     "field": {
      "client": "Delivery",
      "ask": "You ship a site with alt text and captions, credited images and a note on what AI helped draft."
     },
     "quiz": [
      {
       "q": "Copyright protects:",
       "o": [
        "Passwords",
        "Hardware",
        "Cables",
        "Creative work"
       ],
       "a": 3,
       "why": "Original works."
      },
      {
       "q": "Plagiarism is avoided by:",
       "o": [
        "Citing sources",
        "Copying silently",
        "Changing a few words",
        "Deleting links"
       ],
       "a": 0,
       "why": "Credit the source."
      },
      {
       "q": "Captions on video support:",
       "o": [
        "Encryption",
        "Accessibility",
        "Billing",
        "Storage"
       ],
       "a": 1,
       "why": "Deaf and hard-of-hearing users, and noisy rooms."
      },
      {
       "q": "Legal file sharing means:",
       "o": [
        "Sharing passwords",
        "Sharing hidden files",
        "Sharing with the right or permission",
        "Sharing anything"
       ],
       "a": 2,
       "why": "You need the right."
      },
      {
       "q": "A license tells you:",
       "o": [
        "Its file size",
        "Its password",
        "Its price only",
        "How you may use a work"
       ],
       "a": 3,
       "why": "Terms of use."
      }
     ],
     "img": "media/lesson-cgs1060c-7-2.jpg",
     "imgAlt": "Privacy, IP, plagiarism, accessibility and legal sharing",
     "best": {
      "t": "Privacy and Security (business guidance)",
      "u": "https://www.ftc.gov/business-guidance/privacy-security",
      "by": "Federal Trade Commission",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "cards": [
      [
       "Intellectual property (IP)",
       "Intellectual property (IP) is the legal right to what someone created."
      ],
      [
       "Copyright",
       "Copyright protects creative work."
      ],
      [
       "Plagiarism",
       "Plagiarism is presenting someone else's work as yours; cite your sources."
      ],
      [
       "Accessibility",
       "Accessibility means people with disabilities can use what you make: alt text, captions, strong contrast, keyboard use."
      ]
     ],
     "refresh": "cgs1060c.7_2"
    }
   ]
  },
  {
   "id": "dev",
   "title": "Bachelor's+: developer tools",
   "lanes": [
    "S",
    "A",
    "I"
   ],
   "sum": "Shell, Git, packaging and code quality, how programs run. Goes past the MDC sheet.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Shell, Git, packaging and code quality, how programs run. Goes past the MDC sheet."
     ]
    }
   ],
   "terms": [
    [
     "command line",
     "The command line is a text window where you type commands."
    ],
    [
     "terminal",
     "A terminal is the window; the shell is the program inside it."
    ],
    [
     "current directory",
     "The shell has a current directory, the folder you are in."
    ],
    [
     "Git",
     "Git records snapshots of your project called commits."
    ],
    [
     "repository (repo)",
     "A repository (repo) is the project with its history."
    ],
    [
     "branch",
     "A branch is a separate line of work, so you can try a change without touching the main one."
    ],
    [
     "remote",
     "A remote like GitHub holds a shared copy; git push sends your commits and git pull brings others'."
    ],
    [
     "dependency",
     "A dependency is code your project uses that someone else wrote."
    ]
   ],
   "fde": "The shell, Git and shipping code are the daily tools of an FDE, and they are not on the MDC sheet.",
   "res": [
    {
     "t": "Lecture page: Navigating in the shell",
     "u": "https://missing.csail.mit.edu/2026/course-shell/#navigating-in-the-shell",
     "s": "MIT Missing Semester",
     "tag": "Free"
    },
    {
     "t": "Lecture page: Basics",
     "u": "https://missing.csail.mit.edu/2026/version-control/#basics",
     "s": "MIT Missing Semester",
     "tag": "Free"
    },
    {
     "t": "Lecture page: Shipping code",
     "u": "https://missing.csail.mit.edu/2026/shipping-code/",
     "s": "MIT Missing Semester",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "pwd prints:",
     "o": [
      "Your password",
      "A file",
      "The date",
      "Your current folder"
     ],
     "a": 3,
     "why": "Print working directory."
    },
    {
     "q": "A commit is:",
     "o": [
      "A saved snapshot with a message",
      "A cable",
      "A virus",
      "A password"
     ],
     "a": 0,
     "why": "It is a save point."
    },
    {
     "q": "A dependency is:",
     "o": [
      "A folder",
      "Code your project uses from elsewhere",
      "A password",
      "A cable"
     ],
     "a": 1,
     "why": "Someone else's library."
    },
    {
     "q": "A process is:",
     "o": [
      "A drive",
      "A cable",
      "A running copy of a program",
      "A file extension"
     ],
     "a": 2,
     "why": "Running, in memory."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "8-1",
     "t": "The command line and shell basics",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "mins": 25,
     "why": "On a client's Linux server there is no mouse. You work by typing commands in a <b>shell</b>, a program that takes your commands and runs them.",
     "learn": [
      {
       "h": "What it is",
       "p": [
        "The <b>command line</b> is a text window where you type commands. A <b>terminal</b> is the window; the <b>shell</b> is the program inside it. The shell has a <b>current directory</b>, the folder you are in."
       ]
      },
      {
       "h": "Core commands",
       "p": [
        "<code>pwd</code> shows where you are. <code>ls</code> lists files. <code>cd folder</code> moves into a folder; <code>cd ..</code> goes up. <code>mkdir name</code> makes a folder. <code>cat file</code> shows a file. Pressing Tab completes names; the up arrow brings back earlier commands."
       ]
      },
      {
       "h": "Safety",
       "p": [
        "Commands that delete cannot be undone. Read before you press Enter, and never paste a command you do not understand into a client's server."
       ]
      }
     ],
     "worked": {
      "setup": "You are in /home/sam. You type mkdir reports then cd reports then pwd. What does pwd show?",
      "steps": [
       {
        "do": "Start place.",
        "why": "/home/sam."
       },
       {
        "do": "mkdir makes a folder inside it.",
        "why": "reports."
       },
       {
        "do": "cd goes in.",
        "why": "/home/sam/reports."
       }
      ],
      "result": "Answer: /home/sam/reports."
     },
     "turn": {
      "q": "Which command lists the files in the current folder? Type it.",
      "a": [
       "ls"
      ],
      "hint": "Two letters.",
      "sol": "ls."
     },
     "field": {
      "client": "Server work",
      "ask": "You log into a client's server, list the folder, read a log file with cat and spot the error line."
     },
     "quiz": [
      {
       "q": "pwd prints:",
       "o": [
        "Your password",
        "A file",
        "The date",
        "Your current folder"
       ],
       "a": 3,
       "why": "Print working directory."
      },
      {
       "q": "cd .. does what?",
       "o": [
        "Moves up one folder",
        "Deletes",
        "Lists",
        "Copies"
       ],
       "a": 0,
       "why": "Parent folder."
      },
      {
       "q": "mkdir does:",
       "o": [
        "Lists",
        "Creates a folder",
        "Deletes a folder",
        "Shows a file"
       ],
       "a": 1,
       "why": "Make directory."
      },
      {
       "q": "Tab key helps by:",
       "o": [
        "Saving",
        "Closing",
        "Completing names",
        "Deleting files"
       ],
       "a": 2,
       "why": "Fewer typos."
      },
      {
       "q": "Why be careful with delete commands?",
       "o": [
        "They are slow",
        "They need Wi-Fi",
        "They change the font",
        "They may not be undoable"
       ],
       "a": 3,
       "why": "No recycle bin."
      }
     ],
     "img": "media/lesson-cgs1060c-8-1.jpg",
     "imgAlt": "The command line and shell basics",
     "best": {
      "t": "Lecture page: Navigating in the shell",
      "u": "https://missing.csail.mit.edu/2026/course-shell/#navigating-in-the-shell",
      "by": "MIT Missing Semester",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 5,
      "yt": {
       "id": "MSgoeuMqUmU",
       "start": 426,
       "end": 3530,
       "t": "Lecture 1: Course Overview + Introduction to the Shell",
       "by": "Missing Semester"
      }
     },
     "cards": [
      [
       "command line",
       "The command line is a text window where you type commands."
      ],
      [
       "terminal",
       "A terminal is the window; the shell is the program inside it."
      ],
      [
       "current directory",
       "The shell has a current directory, the folder you are in."
      ]
     ],
     "refresh": "cgs1060c.8_1"
    },
    {
     "id": "8-2",
     "t": "Git workflow and versioning",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "mins": 25,
     "why": "Two people edit the same client script and one overwrites the other's work. <b>Version control</b> prevents that and gives you an undo button for a whole project.",
     "learn": [
      {
       "h": "What Git does",
       "p": [
        "<b>Git</b> records snapshots of your project called <b>commits</b>. Each has a message saying what changed. You can look back, compare, or return to an earlier snapshot. A <b>repository (repo)</b> is the project with its history."
       ]
      },
      {
       "h": "Everyday flow",
       "p": [
        "<code>git status</code> shows what changed. <code>git add file</code> picks changes for the next snapshot. <code>git commit -m \"message\"</code> saves it. <code>git log</code> shows history."
       ]
      },
      {
       "h": "Branches and sharing",
       "p": [
        "A <b>branch</b> is a separate line of work, so you can try a change without touching the main one. A <b>remote</b> like GitHub holds a shared copy; <code>git push</code> sends your commits and <code>git pull</code> brings others'."
       ]
      }
     ],
     "worked": {
      "setup": "You edited two files but want only one in the next snapshot. Which command picks it?",
      "steps": [
       {
        "do": "Is it status?",
        "why": "That only shows."
       },
       {
        "do": "Is it commit?",
        "why": "That saves what is picked."
       },
       {
        "do": "What picks?",
        "why": "git add <file>."
       }
      ],
      "result": "Answer: git add."
     },
     "turn": {
      "q": "Which command saves your staged changes as a snapshot? Type the second word only.",
      "a": [
       "commit"
      ],
      "hint": "Think save point.",
      "sol": "commit."
     },
     "field": {
      "client": "Collaboration",
      "ask": "You work on a branch, open a pull request on GitHub, a colleague reviews it, and it merges. Nobody's work is lost."
     },
     "quiz": [
      {
       "q": "A commit is:",
       "o": [
        "A saved snapshot with a message",
        "A cable",
        "A virus",
        "A password"
       ],
       "a": 0,
       "why": "It is a save point."
      },
      {
       "q": "Why use branches?",
       "o": [
        "Slow down work",
        "Try changes safely",
        "Delete the repo",
        "Hide bugs"
       ],
       "a": 1,
       "why": "The main line stays clean."
      },
      {
       "q": "git push does:",
       "o": [
        "Shows status",
        "Makes a folder",
        "Sends commits to the remote",
        "Deletes a file"
       ],
       "a": 2,
       "why": "Upload commits."
      },
      {
       "q": "A good commit message:",
       "o": [
        "Is blank",
        "Is a joke",
        "Is a password",
        "Says what changed"
       ],
       "a": 3,
       "why": "Future you will read it."
      },
      {
       "q": "Version control lets you:",
       "o": [
        "Return to an earlier version",
        "Skip testing",
        "Avoid backups",
        "Hide files"
       ],
       "a": 0,
       "why": "History is kept."
      }
     ],
     "img": "media/lesson-cgs1060c-8-2.jpg",
     "imgAlt": "Git workflow and versioning",
     "best": {
      "t": "Lecture page: Basics",
      "u": "https://missing.csail.mit.edu/2026/version-control/#basics",
      "by": "MIT Missing Semester",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 5,
      "yt": {
       "id": "9K8lB61dl3Y",
       "start": 2270,
       "end": 3994,
       "t": "Lecture 5: Version Control and Git",
       "by": "Missing Semester"
      }
     },
     "cards": [
      [
       "Git",
       "Git records snapshots of your project called commits."
      ],
      [
       "repository (repo)",
       "A repository (repo) is the project with its history."
      ],
      [
       "branch",
       "A branch is a separate line of work, so you can try a change without touching the main one."
      ],
      [
       "remote",
       "A remote like GitHub holds a shared copy; git push sends your commits and git pull brings others'."
      ]
     ],
     "refresh": "cgs1060c.8_2"
    },
    {
     "id": "8-3",
     "t": "Packaging and shipping code; code quality",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "mins": 20,
     "why": "A script works on your laptop. The client needs it to run on theirs, with the same results. Packaging and quality habits close that gap.",
     "learn": [
      {
       "h": "Packaging",
       "p": [
        "A <b>dependency</b> is code your project uses that someone else wrote. Write down the list and the versions you use so another machine can install the same set. A <b>virtual environment</b> keeps one project's dependencies separate from another's."
       ]
      },
      {
       "h": "Shipping",
       "p": [
        "Put a clear <b>README</b> in the repo: what it does, how to install, how to run. Tag a release so you can say \"this version\" to a client."
       ]
      },
      {
       "h": "Code quality",
       "p": [
        "Use readable names, small functions, comments only where needed, and <b>tests</b> that check the program still works after changes. A <b>linter</b> checks style and common errors automatically."
       ]
      }
     ],
     "worked": {
      "setup": "A teammate says it works on my machine but not yours. What is the most likely missing piece?",
      "steps": [
       {
        "do": "Same code?",
        "why": "Yes."
       },
       {
        "do": "Same dependencies and versions?",
        "why": "Maybe not."
       },
       {
        "do": "So list and pin them.",
        "why": "Record dependencies."
       }
      ],
      "result": "Answer: the dependency list and versions."
     },
     "turn": {
      "q": "Which file explains what a project does and how to run it? Type its name.",
      "a": [
       "readme",
       "readme.md"
      ],
      "hint": "Read me.",
      "sol": "README."
     },
     "field": {
      "client": "Handoff",
      "ask": "You ship a repo with a README, a dependency list and three tests, and the client runs it first try."
     },
     "quiz": [
      {
       "q": "A dependency is:",
       "o": [
        "A folder",
        "Code your project uses from elsewhere",
        "A password",
        "A cable"
       ],
       "a": 1,
       "why": "Someone else's library."
      },
      {
       "q": "Virtual environments:",
       "o": [
        "Speed Wi-Fi",
        "Make backups",
        "Keep project dependencies separate",
        "Delete files"
       ],
       "a": 2,
       "why": "Isolation."
      },
      {
       "q": "A test:",
       "o": [
        "Slows it",
        "Hides bugs",
        "Deletes data",
        "Checks the program still works"
       ],
       "a": 3,
       "why": "It catches breakage."
      },
      {
       "q": "A linter:",
       "o": [
        "Checks style and common errors",
        "Prints",
        "Stores",
        "Encrypts"
       ],
       "a": 0,
       "why": "Automatic review."
      },
      {
       "q": "A README should explain:",
       "o": [
        "Only the date",
        "What it does and how to run it",
        "Your password",
        "Nothing"
       ],
       "a": 1,
       "why": "For the next person."
      }
     ],
     "img": "media/lesson-cgs1060c-8-3.jpg",
     "imgAlt": "Packaging and shipping code; code quality",
     "best": {
      "t": "Lecture page: Shipping code",
      "u": "https://missing.csail.mit.edu/2026/shipping-code/",
      "by": "MIT Missing Semester",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "KBMiB-8P4Ns",
       "start": 775,
       "end": 1853,
       "t": "Lecture 6: Packaging and Shipping Code",
       "by": "Missing Semester"
      }
     },
     "cards": [
      [
       "dependency",
       "A dependency is code your project uses that someone else wrote."
      ],
      [
       "virtual environment",
       "A virtual environment keeps one project's dependencies separate from another's."
      ],
      [
       "README",
       "Put a clear README in the repo: what it does, how to install, how to run."
      ],
      [
       "tests",
       "Use readable names, small functions, comments only where needed, and tests that check the program still works after changes."
      ],
      [
       "linter",
       "A linter checks style and common errors automatically."
      ]
     ],
     "refresh": "cgs1060c.8_3"
    },
    {
     "id": "8-4",
     "t": "How a program becomes a running process",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "mins": 20,
     "why": "Why does a program that uses too much memory crash? You need a simple picture of what happens between double-click and a window on screen.",
     "learn": [
      {
       "h": "From file to process",
       "p": [
        "A program on disk is just stored instructions. When you run it, the OS loads it into RAM and starts a <b>process</b>, a running copy with its own memory. The CPU executes its instructions, many small steps per second."
       ]
      },
      {
       "h": "Memory ideas",
       "p": [
        "Variables live in memory at <b>addresses</b>. The OS keeps each process's memory separate. If a program asks for more than is available it can slow down or be stopped. Data structures like <b>lists</b> and <b>dictionaries</b> organize memory for fast use."
       ]
      },
      {
       "h": "Compiled and interpreted",
       "p": [
        "Some languages are <b>compiled</b> to machine code before running. Others, like Python, are run by an <b>interpreter</b> that reads and runs your code step by step. This lesson is an overview; the Harvard CS50x course goes deep."
       ]
      }
     ],
     "worked": {
      "setup": "You open the same app twice. How many processes run?",
      "steps": [
       {
        "do": "Does each run get its own memory?",
        "why": "Yes."
       },
       {
        "do": "Each running copy is a process.",
        "why": "Two."
       },
       {
        "do": "The file on disk is one.",
        "why": "But running copies are two."
       }
      ],
      "result": "Answer: two processes."
     },
     "turn": {
      "q": "Where does the OS load a program when it runs? Type the 3-letter name.",
      "a": [
       "ram"
      ],
      "hint": "Working memory.",
      "sol": "RAM."
     },
     "field": {
      "client": "Debugging",
      "ask": "A client's job crashes at night. You find it ran out of memory, shrink what it loads at once, and it finishes."
     },
     "quiz": [
      {
       "q": "A process is:",
       "o": [
        "A drive",
        "A cable",
        "A running copy of a program",
        "A file extension"
       ],
       "a": 2,
       "why": "Running, in memory."
      },
      {
       "q": "Programs are loaded into:",
       "o": [
        "The monitor",
        "The keyboard",
        "The printer",
        "RAM"
       ],
       "a": 3,
       "why": "For execution."
      },
      {
       "q": "An interpreter:",
       "o": [
        "Runs code step by step",
        "Prints",
        "Stores",
        "Deletes"
       ],
       "a": 0,
       "why": "Python uses one."
      },
      {
       "q": "A dictionary data structure stores:",
       "o": [
        "Only files",
        "Key and value pairs",
        "Only pictures",
        "Only colors"
       ],
       "a": 1,
       "why": "Look up by key."
      },
      {
       "q": "Too little memory can cause:",
       "o": [
        "More storage",
        "Better Wi-Fi",
        "Slowdown or a crash",
        "Faster speed"
       ],
       "a": 2,
       "why": "The process may be stopped."
      }
     ],
     "img": "media/lesson-cgs1060c-8-4.jpg",
     "imgAlt": "How a program becomes a running process",
     "best": {
      "t": "CS50x course page (starts partway in)",
      "u": "https://cs50.harvard.edu/x/",
      "by": "Harvard CS50x",
      "tag": "Free",
      "s": "Official page, the topic starts partway in.",
      "yt": {
       "id": "FZGugFqdr60",
       "t": "The Central Processing Unit (CPU): Crash Course Computer Science",
       "by": "CrashCourse"
      }
     },
     "cards": [
      [
       "process",
       "When you run it, the OS loads it into RAM and starts a process, a running copy with its own memory."
      ],
      [
       "addresses",
       "Variables live in memory at addresses."
      ],
      [
       "lists",
       "Data structures like lists and dictionaries organize memory for fast use."
      ],
      [
       "compiled",
       "Some languages are compiled to machine code before running."
      ],
      [
       "interpreter",
       "Others, like Python, are run by an interpreter that reads and runs your code step by step."
      ]
     ],
     "refresh": "cgs1060c.8_4"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: FDE dev setup",
   "lanes": [
    "S",
    "A",
    "I"
   ],
   "sum": "Set up the MacBook and a reusable project template.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Set up the MacBook and a reusable project template."
     ]
    }
   ],
   "terms": [
    [
     "brew.sh",
     "2) Install Homebrew from its official page brew.sh; copy the exact install line from there on the day, do not trust a copy from anywhere else."
    ]
   ],
   "fde": "One reusable template makes every future client project start in minutes.",
   "res": [
    {
     "t": "Pro Git: Committing changes",
     "u": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_committing_changes",
     "s": "Pro Git",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Homebrew is:",
     "o": [
      "A package manager for Mac",
      "A browser",
      "A virus",
      "A cable"
     ],
     "a": 0,
     "why": "It installs tools."
    }
   ],
   "teach": "In your own words: what is the one idea from this unit you would explain to a client first?",
   "lessons": [
    {
     "id": "9-1",
     "t": "Capstone: dev setup on the MacBook",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "mins": 45,
     "why": "Every client project starts the same way: a clean machine, tools installed, a repo made, and a first commit pushed. You do it once and reuse it for years.",
     "learn": [
      {
       "h": "The goal",
       "p": [
        "End state: a MacBook with Homebrew (a package manager for Mac), Git, Python and an editor, a GitHub login, and a project template repo you can copy for every new project."
       ]
      },
      {
       "h": "The plan",
       "p": [
        "1) Open a terminal. 2) Install Homebrew from its official page <b>brew.sh</b>; copy the exact install line from there on the day, do not trust a copy from anywhere else. 3) Use brew to install Git and Python. 4) Set your Git name and email. 5) Make a template repo: README, a .gitignore, a folder for code, a folder for tests. 6) Make a first commit and push it. 7) Clone the template to a new folder and make a change on a branch."
       ]
      },
      {
       "h": "Check yourself",
       "p": [
        "Run git version and python version. Run your template's one test. Confirm your repo shows on GitHub. Write down the steps in your README so you can repeat them."
       ]
      }
     ],
     "worked": {
      "setup": "Make the first commit of a new template.",
      "steps": [
       {
        "do": "Stage the files.",
        "why": "git add ."
       },
       {
        "do": "Save the snapshot.",
        "why": "git commit with a message such as first commit."
       },
       {
        "do": "Send it.",
        "why": "git push to the remote."
       }
      ],
      "result": "Result: the template is on GitHub with one commit."
     },
     "turn": {
      "q": "You edited a file in your template. Which two-word command saves a snapshot after staging? Type it.",
      "a": [
       "gitcommit"
      ],
      "hint": "Review lesson 8-2.",
      "sol": "git commit -m \"your message\" after git add."
     },
     "field": {
      "client": "Day one on a client",
      "ask": "You clone your template, rename it, and have a working project, a test and a first commit in ten minutes."
     },
     "quiz": [
      {
       "q": "Homebrew is:",
       "o": [
        "A package manager for Mac",
        "A browser",
        "A virus",
        "A cable"
       ],
       "a": 0,
       "why": "It installs tools."
      },
      {
       "q": "Where should you copy the Homebrew install line from?",
       "o": [
        "A friend's note from last year",
        "Its official page, brew.sh",
        "A random forum",
        "An unknown email"
       ],
       "a": 1,
       "why": "Official source only."
      },
      {
       "q": "A template repo gives you:",
       "o": [
        "More RAM",
        "A loan",
        "A repeatable starting point",
        "A password"
       ],
       "a": 2,
       "why": "Copy it for new projects."
      },
      {
       "q": "The first thing to check after installing Git is:",
       "o": [
        "The wallpaper",
        "The speaker",
        "The webcam",
        "That the version command works"
       ],
       "a": 3,
       "why": "Confirm it installed."
      },
      {
       "q": "Why write setup steps in the README?",
       "o": [
        "So you can repeat them",
        "To fill space",
        "To hide code",
        "To slow down"
       ],
       "a": 0,
       "why": "Repeatable setup."
      }
     ],
     "img": "media/lesson-cgs1060c-9-1.jpg",
     "imgAlt": "Capstone: dev setup on the MacBook",
     "best": {
      "t": "Pro Git: Committing changes",
      "u": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository#_committing_changes",
      "by": "Pro Git",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 5
     },
     "cards": [
      [
       "brew.sh",
       "2) Install Homebrew from its official page brew.sh; copy the exact install line from there on the day, do not trust a copy from anywhere else."
      ]
     ],
     "refresh": "cgs1060c.9_1"
    }
   ]
  }
 ],
 "mission": {
  "title": "Dev Setup Template",
  "why": "Every client job starts the same way. Set it up once, reuse it for years.",
  "steps": [
   "Open a terminal and confirm your shell works (pwd, ls).",
   "Open brew.sh and install Homebrew with the line shown there.",
   "Use brew to install Git and Python.",
   "Set your Git name and email.",
   "Create a template repo: README, .gitignore, code folder, tests folder, one passing test.",
   "Commit and push it to GitHub.",
   "Clone it to a new folder, change a file on a branch, commit and push the branch."
  ],
  "deliver": "A GitHub repo called project-template with a README that lists your setup steps.",
  "stretch": "Add a script that makes a new project from the template in one command."
 },
 "learner": "Juelz",
 "crumb": "Tech"
};
