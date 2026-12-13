/* CTS 1145 · Cloud Essentials · Spring 2027 · built to LESSON_STANDARD.md (12/12/2026).
   38 lessons in 7 units: 26 drafted lessons plus 12 written for topics only the old outline named (CapEx/OpEx and TCO, the 7 Rs, disaster recovery, lock-in and exit plans, SLAs, AI services, power and cooling, DNS and load balancers, high availability and auto-scaling, serverless, DevOps/CI-CD/IaC, explaining cloud to non-technical people).
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cts1145.*). When the syllabus arrives: set syllabus.loaded = true and fill syllabus.info. */
window.CT = {
 "id": "cts1145",
 "name": "Cloud Essentials",
 "code": "CTS 1145",
 "term": "Spring 2027",
 "color": "#9DF7FF",
 "bg": "cts1145",
 "title": [
  "Cloud",
  "Essentials"
 ],
 "lede": "Every AI product an FDE ships runs in the cloud. <b>38 lessons in 7 units</b>: what the cloud is, what it costs, who is responsible for what, how to move and run a client's systems, and a capstone that puts one real app live with its secrets stored safely.",
 "why": [
  {
   "b": "For class",
   "s": "Concepts, business case, vendors, data centers, architecture, migration, service management, workplace skills."
  },
  {
   "b": "For the FDE job",
   "s": "Infrastructure lane: deploy what you build, and explain cost and security to the people paying."
  },
  {
   "b": "Cert to grab",
   "s": "AWS Certified Cloud Practitioner (CLF-C02) after the semester; CompTIA Cloud Essentials is the class's own exam prep."
  }
 ],
 "fde": {
  "big": "An FDE ships to production. That means picking a cloud service, setting up access safely, estimating the monthly bill, and explaining all of it to a non-technical owner.",
  "lanes": {
   "I": "Servers, storage, networking, deployment.",
   "L": "Cost and risk conversations with clients.",
   "A": "Cloud AI services (Bedrock, Foundry models, Vertex AI)."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CTS1145%20Cloud%20Essentials.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Cert prep",
    "CompTIA Cloud Essentials+ · AWS Cloud Practitioner"
   ],
   [
    "Labs",
    "TBA (often AWS Academy)"
   ]
  ]
 },
 "path": [
  {
   "t": "freeCodeCamp · AWS Certified Cloud Practitioner (CLF-C02) full course",
   "u": "https://www.youtube.com/watch?v=7HKot-brXFE",
   "s": "A 13-hour chaptered video course, free on YouTube. The Go deeper links in each lesson open its exact chapters.",
   "tag": "Free video",
   "start": {
    "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=531s",
    "t": "Start at Cloud Concepts ›"
   }
  },
  {
   "t": "AWS · Cloud Practitioner learning path",
   "u": "https://aws.amazon.com/training/learn-about/cloud-practitioner/",
   "s": "AWS's own page for this exam. It links to Skill Builder; check on Skill Builder what is free before relying on it.",
   "tag": "Official"
  },
  {
   "t": "AWS Well-Architected Framework",
   "u": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html",
   "s": "The pillars (cost, reliability, security, sustainability and more) are a checklist for any cloud plan.",
   "tag": "Official"
  },
  {
   "t": "Microsoft Learn · Azure Well-Architected Framework",
   "u": "https://learn.microsoft.com/en-us/azure/well-architected/",
   "s": "The same ideas in Microsoft's words. Reading both makes you vendor-neutral.",
   "tag": "Official"
  },
  {
   "t": "Google Cloud · Cloud Digital Leader",
   "u": "https://cloud.google.com/learn/certification/cloud-digital-leader",
   "s": "Google's business-side cloud certification, a good match for the \"why cloud\" half of this class.",
   "tag": "Official"
  },
  {
   "t": "CompTIA · Cloud Essentials",
   "u": "https://www.comptia.org/certifications/cloud-essentials",
   "s": "The business-focused course and exam MDC says this class prepares for. Check current objectives and price before booking.",
   "tag": "Official"
  }
 ],
 "units": [
  {
   "id": "cloud",
   "title": "Cloud basics",
   "lanes": [
    "I",
    "L"
   ],
   "lessons": [
    {
     "id": "1-1",
     "t": "What \"the cloud\" means",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "A client's owner says, \"Put the app in the cloud.\" Ask three people what that means and you get three answers. The US standards agency NIST wrote one plain definition so everyone can mean the same thing, and you will use it to start every client conversation.",
     "learn": [
      {
       "h": "The definition, in plain words",
       "p": [
        "<b>Cloud computing</b> is renting computing power (servers, storage, networks, software) from a provider over the internet, and getting more or less of it whenever you ask, with very little work from the provider's staff.",
        "NIST describes it as a model with <b>five essential characteristics</b>, <b>three service models</b> and <b>four deployment models</b>. The next four lessons take those one at a time."
       ]
      },
      {
       "h": "What it is not",
       "list": [
        "Not \"someone else's computer, full stop.\" The point is that you can ask for more or less in minutes and pay for what you used.",
        "Not magic storage in the sky. It is real machines in real buildings (lesson 5-1).",
        "Not automatically cheaper or safer. That depends on how you use it (lessons 2-1 and 4-1)."
       ]
      }
     ],
     "worked": {
      "setup": "A gallery owner runs her website on a computer in her back office. Is that cloud computing?",
      "steps": [
       {
        "do": "Check who owns and runs the machine.",
        "why": "She does. Nobody is renting it to her."
       },
       {
        "do": "Check whether she can get ten times the capacity in minutes.",
        "why": "No. She would have to buy and install hardware."
       },
       {
        "do": "Check whether she pays only for what she uses.",
        "why": "No. The computer costs the same if nobody visits."
       }
      ],
      "result": "Not cloud. If she moved the site to a provider that bills by use and scales on request, it would be."
     },
     "turn": {
      "q": "A company rents servers from a provider and can add ten more in five minutes, paying only for hours used. Is that cloud computing? Type yes or no.",
      "a": [
       "yes"
      ],
      "hint": "Look for renting, quick changes in size, and paying for use.",
      "sol": "Yes. Renting, fast scaling and pay for use are exactly what the definition describes."
     },
     "field": {
      "client": "First meeting with a new client",
      "ask": "Before you design anything, you ask what they mean by \"cloud\" and write the NIST-style definition in the notes so everyone is talking about the same thing."
     },
     "explain": "In two sentences, explain cloud computing to someone who has never heard the term, without using the word \"server\".",
     "quiz": [
      {
       "q": "Which is the best short definition of cloud computing?",
       "o": [
        "Renting computing resources over the internet and scaling them on request",
        "Storing files on your own laptop",
        "Any website that uses a database",
        "Software you install once and own forever"
       ],
       "a": 0,
       "why": "The core ideas are renting, over a network, and scaling on request."
      },
      {
       "q": "How many essential characteristics does NIST list?",
       "o": [
        "Five",
        "Three",
        "Four",
        "Seven"
       ],
       "a": 0,
       "why": "NIST lists five essential characteristics, three service models and four deployment models."
      },
      {
       "q": "Who wrote the definition used in this course?",
       "o": [
        "NIST, a US standards agency",
        "A cloud vendor's marketing team",
        "The FTC",
        "The students' union"
       ],
       "a": 0,
       "why": "It is NIST Special Publication 800-145."
      },
      {
       "q": "A server in a closet that only your company uses, bought and run by you, is…",
       "o": [
        "Not cloud by the NIST definition",
        "Always cloud",
        "Cloud only if it has internet",
        "Cloud if it is new"
       ],
       "a": 0,
       "why": "It has no on-demand rental from a provider and no fast scaling."
      },
      {
       "q": "Which statement is a myth?",
       "o": [
        "The cloud is always cheaper and safer",
        "The cloud runs in real data centers",
        "You can usually pay for what you use",
        "You can usually change size quickly"
       ],
       "a": 0,
       "why": "Cost and safety depend on how you set things up."
      }
     ],
     "cards": [
      [
       "Cloud computing",
       "Renting computing resources over a network and scaling them on request."
      ],
      [
       "NIST SP 800-145",
       "The standard definition: 5 characteristics, 3 service models, 4 deployment models."
      ]
     ],
     "best": {
      "t": "What is Cloud Computing? (AWS)",
      "u": "https://www.youtube.com/watch?v=mxT233EdY5c",
      "by": "Amazon Web Services",
      "tag": "Free",
      "s": "Official video. Linked and credited, never copied.",
      "mins": 3,
      "yt": {
       "id": "mxT233EdY5c",
       "t": "What is Cloud Computing? (AWS)",
       "by": "Amazon Web Services",
       "start": 0
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "Expect questions that ask what cloud computing is and what makes it different from running your own servers."
     },
     "img": "media/lesson-cts1145-1-1.jpg",
     "imgAlt": "A single glass sphere holding a faint reflection of a city skyline",
     "refresh": "cts1145.whatiscloud"
    },
    {
     "id": "1-2",
     "t": "Five essential characteristics",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client asks, \"Why not just buy a bigger server?\" Your answer is the five characteristics: they are what separate renting cloud capacity from owning hardware.",
     "learn": [
      {
       "h": "The five, in plain words",
       "list": [
        "<b>On-demand self-service:</b> you create resources yourself, any time, without phoning a person.",
        "<b>Broad network access:</b> you reach them over the network from phones, laptops and other computers.",
        "<b>Resource pooling:</b> the provider shares one big pool of hardware among many customers, and you do not choose the exact machine.",
        "<b>Rapid elasticity:</b> capacity grows and shrinks quickly, sometimes automatically.",
        "<b>Measured service:</b> usage is metered, so you can see it and pay for it."
       ]
      },
      {
       "h": "Why it matters",
       "p": [
        "Rapid elasticity plus measured service is why a small team can handle a sudden rush of visitors and then stop paying for the extra capacity afterward."
       ]
      }
     ],
     "worked": {
      "setup": "A ticket site gets 50 times its normal traffic for one hour when a concert goes on sale. Which characteristics help?",
      "steps": [
       {
        "do": "Rapid elasticity: extra capacity is added during the rush.",
        "why": "No one had to order hardware in advance."
       },
       {
        "do": "Measured service: only that hour of extra capacity is billed.",
        "why": "Usage is metered."
       },
       {
        "do": "Resource pooling: the extra capacity comes from the provider's shared pool.",
        "why": "That is why it can be there so fast."
       }
      ],
      "result": "Three of the five do the heavy lifting here."
     },
     "turn": {
      "q": "Which characteristic means you can create a server yourself, any time, without calling a person? Type its name (two or three words).",
      "a": [
       "on-demandself-service",
       "ondemandselfservice",
       "on-demand",
       "ondemand",
       "self-service",
       "selfservice"
      ],
      "hint": "It starts with \"on-demand\".",
      "sol": "On-demand self-service."
     },
     "field": {
      "client": "Explaining why not to buy hardware",
      "ask": "You use elasticity and measured service to show a client why paying for peak capacity all year is wasteful."
     },
     "explain": "Pick one characteristic and give a real example from an app you have used.",
     "quiz": [
      {
       "q": "Capacity that grows during a sale and shrinks afterward is…",
       "o": [
        "Rapid elasticity",
        "Resource pooling",
        "Broad network access",
        "Measured service"
       ],
       "a": 0,
       "why": "Elasticity is changing capacity quickly up or down."
      },
      {
       "q": "The provider shares one large pool of hardware among many customers. That is…",
       "o": [
        "Resource pooling",
        "Measured service",
        "On-demand self-service",
        "Rapid elasticity"
       ],
       "a": 0,
       "why": "Pooling is the multi-customer shared pool."
      },
      {
       "q": "Usage is metered so you can see and pay for it. That is…",
       "o": [
        "Measured service",
        "Broad network access",
        "Resource pooling",
        "On-demand self-service"
       ],
       "a": 0,
       "why": "Metering supports pay-for-use billing."
      },
      {
       "q": "Reaching your cloud resources from a phone or laptop over the network is…",
       "o": [
        "Broad network access",
        "Rapid elasticity",
        "Resource pooling",
        "Measured service"
       ],
       "a": 0,
       "why": "It describes access over standard network mechanisms."
      },
      {
       "q": "Which is NOT one of the five characteristics?",
       "o": [
        "Free hardware for life",
        "Measured service",
        "Rapid elasticity",
        "Resource pooling"
       ],
       "a": 0,
       "why": "Nothing in the definition promises free hardware."
      }
     ],
     "cards": [
      [
       "Rapid elasticity",
       "Capacity scales up and down quickly."
      ],
      [
       "Measured service",
       "Usage is metered and billed."
      ],
      [
       "Resource pooling",
       "Shared pool of resources across customers."
      ]
     ],
     "best": {
      "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Cloud Concepts",
      "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=530s",
      "by": "freeCodeCamp (ExamPro)",
      "tag": "Free",
      "s": "Chapter of a free full course; opens at the chapter the video itself lists.",
      "mins": 36,
      "yt": {
       "id": "7HKot-brXFE",
       "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Cloud Concepts",
       "by": "freeCodeCamp (ExamPro)",
       "start": 530
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "Match a short scenario to the characteristic it shows."
     },
     "img": "media/lesson-cts1145-1-2.jpg",
     "imgAlt": "Five brass keys on a ring hanging from a hook",
     "refresh": "cts1145.fivechars"
    },
    {
     "id": "1-3",
     "t": "IaaS, PaaS and SaaS",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "A client wants an AI assistant. Do you rent raw servers and build it, use a platform that runs your code, or buy a finished product? Those three choices are the three service models, and each one trades control for effort.",
     "learn": [
      {
       "h": "The three models",
       "list": [
        "<b>IaaS</b> (Infrastructure as a Service): you rent basic building blocks like virtual servers and storage. You manage the operating system and everything above it.",
        "<b>PaaS</b> (Platform as a Service): you bring your code, and the provider runs the servers and operating system for you.",
        "<b>SaaS</b> (Software as a Service): you use finished software through a browser or app. The provider runs everything."
       ]
      },
      {
       "h": "The control trade-off",
       "p": [
        "Moving from IaaS to PaaS to SaaS, you manage less and the provider manages more. You also get less say in how things work.",
        "Rule of thumb: pick the highest level that still does the job, because every layer you manage is work and risk you own."
       ]
      }
     ],
     "worked": {
      "setup": "Classify three things: a rented virtual server you install software on, a service where you upload code and it runs, and an online email account.",
      "steps": [
       {
        "do": "Virtual server you manage: IaaS.",
        "why": "You choose and maintain the operating system."
       },
       {
        "do": "Upload code and it runs: PaaS.",
        "why": "The provider handles the machine and OS."
       },
       {
        "do": "Online email: SaaS.",
        "why": "You only use the finished product."
       }
      ],
      "result": "IaaS, PaaS, SaaS."
     },
     "turn": {
      "q": "A company logs in to a hosted tool for tracking sales and never touches a server. Which model is it? Type IaaS, PaaS or SaaS.",
      "a": [
       "saas"
      ],
      "hint": "They only use finished software.",
      "sol": "SaaS: the provider runs everything and the customer just uses the software."
     },
     "field": {
      "client": "Build or buy an AI assistant",
      "ask": "You compare renting servers, using a platform, and buying a finished product, and show the client how much work each one leaves with them."
     },
     "explain": "Why does a smaller team often do better choosing the highest level (more SaaS) that still meets the need?",
     "quiz": [
      {
       "q": "Which model gives you the most control over the operating system?",
       "o": [
        "IaaS",
        "PaaS",
        "SaaS",
        "They are all equal"
       ],
       "a": 0,
       "why": "With IaaS you manage the OS and above."
      },
      {
       "q": "You upload your code and the provider runs the servers. That is…",
       "o": [
        "PaaS",
        "IaaS",
        "SaaS",
        "None of these"
       ],
       "a": 0,
       "why": "PaaS runs your code on a managed platform."
      },
      {
       "q": "Web email you just log in to is…",
       "o": [
        "SaaS",
        "IaaS",
        "PaaS",
        "Hybrid cloud"
       ],
       "a": 0,
       "why": "Finished software used over the network."
      },
      {
       "q": "Moving from IaaS toward SaaS, the customer usually manages…",
       "o": [
        "Less",
        "More",
        "The same",
        "Only the hardware"
       ],
       "a": 0,
       "why": "The provider takes on more layers."
      },
      {
       "q": "Which question best chooses a model?",
       "o": [
        "How much do we need to control versus how much do we want to manage?",
        "Which logo looks best?",
        "Which has the longest name?",
        "Which one is oldest?"
       ],
       "a": 0,
       "why": "It is a control-versus-effort trade-off."
      }
     ],
     "cards": [
      [
       "IaaS",
       "Rent basic infrastructure; you manage the OS and up."
      ],
      [
       "PaaS",
       "Provider runs the platform; you bring code."
      ],
      [
       "SaaS",
       "Finished software used over a network."
      ]
     ],
     "best": {
      "t": "SaaS Explained: the IaaS, PaaS and SaaS stack on the lightboard",
      "u": "https://www.youtube.com/watch?v=20QUNgFIrK0&t=94s",
      "by": "IBM Technology",
      "tag": "Free",
      "s": "Short explainer video. Linked and credited, never copied.",
      "mins": 4,
      "yt": {
       "id": "20QUNgFIrK0",
       "t": "SaaS Explained: the IaaS, PaaS and SaaS stack on the lightboard",
       "by": "IBM Technology",
       "start": 94
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "Scenario questions ask who manages what at each service model."
     },
     "img": "media/lesson-cts1145-1-3.jpg",
     "imgAlt": "Three nested wooden trays on a cafe table",
     "refresh": "cts1145.iaaspaassaas"
    },
    {
     "id": "1-4",
     "t": "Public, private, hybrid, community",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 15,
     "why": "A hospital client says its patient records cannot go on shared infrastructure, but its public website can. They are describing a hybrid cloud, and you need the four deployment models to talk about it.",
     "learn": [
      {
       "h": "The four deployment models",
       "list": [
        "<b>Public cloud:</b> open to the general public, owned and run by a provider (AWS, Azure, Google Cloud).",
        "<b>Private cloud:</b> used by one organization only. It may be run by that organization or by a third party.",
        "<b>Community cloud:</b> shared by a group of organizations with a common need, such as the same compliance rules.",
        "<b>Hybrid cloud:</b> two or more of the above, joined so data and applications can move between them."
       ]
      },
      {
       "h": "Why choose one",
       "p": [
        "People choose by rules (which data may go where), by cost, by control and by speed of getting started. Public is quickest to start. Private gives the most control."
       ]
      }
     ],
     "worked": {
      "setup": "A school keeps student grades on its own private system but hosts its public events page with a provider. Which model?",
      "steps": [
       {
        "do": "Grades stay on a system for one organization: private.",
        "why": "Only the school uses it."
       },
       {
        "do": "The events page lives with a provider: public.",
        "why": "It is hosted on shared provider infrastructure."
       },
       {
        "do": "Both are used together.",
        "why": "That combination is hybrid."
       }
      ],
      "result": "Hybrid cloud."
     },
     "turn": {
      "q": "A cloud used by one organization only is called a… (type the one word)",
      "a": [
       "private",
       "privatecloud"
      ],
      "hint": "Only one organization uses it.",
      "sol": "Private cloud."
     },
     "field": {
      "client": "Where can the data live?",
      "ask": "You sort a client's systems by sensitivity and recommend which parts can go public, which stay private, and how they connect."
     },
     "explain": "Name one thing a client could safely put in a public cloud and one they might keep private. Say why.",
     "quiz": [
      {
       "q": "Open to the general public and run by a provider is…",
       "o": [
        "Public cloud",
        "Private cloud",
        "Community cloud",
        "Hybrid cloud"
       ],
       "a": 0,
       "why": "That is the NIST description of public cloud."
      },
      {
       "q": "A mix of public and private clouds joined together is…",
       "o": [
        "Hybrid cloud",
        "Public cloud",
        "Community cloud",
        "SaaS"
       ],
       "a": 0,
       "why": "Hybrid combines two or more models."
      },
      {
       "q": "Several organizations with the same compliance needs sharing a cloud is…",
       "o": [
        "Community cloud",
        "Private cloud",
        "Public cloud",
        "Hybrid cloud"
       ],
       "a": 0,
       "why": "Community clouds serve a group with shared concerns."
      },
      {
       "q": "Which model gives one organization the most control?",
       "o": [
        "Private cloud",
        "Public cloud",
        "Community cloud",
        "SaaS"
       ],
       "a": 0,
       "why": "Only one organization uses it."
      },
      {
       "q": "Deployment models describe…",
       "o": [
        "Who the cloud is for and who runs it",
        "Which programming language to use",
        "How big the screen is",
        "Which month to deploy"
       ],
       "a": 0,
       "why": "They are about ownership, access and audience."
      }
     ],
     "cards": [
      [
       "Hybrid cloud",
       "Two or more cloud types joined together."
      ],
      [
       "Community cloud",
       "Shared by organizations with common needs."
      ]
     ],
     "best": {
      "t": "NIST · SP 800-145, The NIST Definition of Cloud Computing",
      "u": "https://csrc.nist.gov/pubs/sp/800/145/final",
      "by": "NIST",
      "tag": "Official",
      "s": "The four deployment models are defined in the document.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 530,
       "end": 2663,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "AWS wording is cloud, on-premises and hybrid. Expect \"which deployment model fits\" scenarios."
     },
     "img": "media/lesson-cts1145-1-4.jpg",
     "imgAlt": "Four glass doors in a row along a waterfront building",
     "refresh": "cts1145.deploymodels"
    },
    {
     "id": "1-5",
     "t": "Virtual machines vs containers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "You finish an AI tool on your laptop and it works. On the client's server it crashes because a library version differs. Virtualization and containers are the two main ways to stop \"works on my machine\" problems.",
     "learn": [
      {
       "h": "Virtual machine (VM)",
       "p": [
        "A <b>virtual machine</b> is a pretend computer running inside a real one. Software called a <b>hypervisor</b> splits one physical machine into several VMs. Each VM has its own full operating system, so it is strongly separated but heavier and slower to start."
       ]
      },
      {
       "h": "Container",
       "p": [
        "A <b>container</b> packages your app with the things it needs to run, but shares the host's operating system kernel with other containers. It is lighter and starts fast. <b>Docker</b> is the best-known tool for building containers."
       ]
      },
      {
       "h": "Which to use",
       "list": [
        "VMs: strong separation, different operating systems on one machine.",
        "Containers: fast start, small size, many copies of the same app.",
        "They are often combined: containers running inside VMs."
       ]
      }
     ],
     "worked": {
      "setup": "You need to run 20 copies of a small web service that all use the same operating system.",
      "steps": [
       {
        "do": "With VMs, each copy carries a whole operating system.",
        "why": "That is 20 operating systems to run and patch."
       },
       {
        "do": "With containers, copies share the host's kernel.",
        "why": "Much less memory, faster start."
       },
       {
        "do": "Choose containers.",
        "why": "Same OS, many identical copies is the container sweet spot."
       }
      ],
      "result": "Containers."
     },
     "turn": {
      "q": "What do we call the software that splits one physical machine into several virtual machines? Type one word.",
      "a": [
       "hypervisor"
      ],
      "hint": "It starts with \"hyper\".",
      "sol": "A hypervisor."
     },
     "field": {
      "client": "Moving a prototype to the client's server",
      "ask": "You package your AI tool as a container so it runs the same on your laptop and the client's cloud."
     },
     "explain": "In your own words, why does a container usually start faster than a virtual machine?",
     "quiz": [
      {
       "q": "A virtual machine includes…",
       "o": [
        "Its own full operating system",
        "Only your app code",
        "No operating system at all",
        "Only the hardware"
       ],
       "a": 0,
       "why": "Each VM runs a complete guest OS."
      },
      {
       "q": "Containers share…",
       "o": [
        "The host's operating system kernel",
        "A separate OS per container",
        "The physical keyboard",
        "Nothing"
       ],
       "a": 0,
       "why": "Sharing the kernel makes them light."
      },
      {
       "q": "The software that creates VMs is the…",
       "o": [
        "Hypervisor",
        "Container",
        "Compiler",
        "Browser"
       ],
       "a": 0,
       "why": "The hypervisor divides physical hardware into VMs."
      },
      {
       "q": "Docker is best known for…",
       "o": [
        "Building and running containers",
        "Making spreadsheets",
        "Editing photos",
        "Selling domain names"
       ],
       "a": 0,
       "why": "Docker is a container tool."
      },
      {
       "q": "Which is usually faster to start?",
       "o": [
        "A container",
        "A virtual machine",
        "They are identical",
        "A physical server"
       ],
       "a": 0,
       "why": "Containers skip booting a full OS."
      }
     ],
     "cards": [
      [
       "Hypervisor",
       "Software that runs virtual machines on one physical host."
      ],
      [
       "Container",
       "App plus its dependencies, sharing the host kernel."
      ]
     ],
     "best": {
      "t": "Containers vs VMs: What's the difference?",
      "u": "https://www.youtube.com/watch?v=cjXI-yxqGTI",
      "by": "IBM Technology",
      "tag": "Free",
      "s": "Short explainer video. Linked and credited, never copied.",
      "mins": 8,
      "yt": {
       "id": "cjXI-yxqGTI",
       "t": "Containers vs VMs: What's the difference?",
       "by": "IBM Technology",
       "start": 0
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know that containers and VMs both package workloads, and that containers are lighter."
     },
     "img": "media/lesson-cts1145-1-5.jpg",
     "imgAlt": "A row of identical shipping containers stacked at a port beside one large building with separate floors",
     "refresh": "cts1145.vmcontainers"
    }
   ],
   "sum": "What cloud computing is (NIST), its five characteristics, IaaS/PaaS/SaaS, public/private/hybrid/community, and virtual machines versus containers.",
   "learn": [
    {
     "h": "Start with one definition",
     "p": [
      "Cloud computing means renting computing resources over a network and scaling them on request. Every later lesson hangs on the five characteristics, the three service models and the four deployment models."
     ]
    }
   ],
   "fde": "Your first client meeting starts by agreeing what \"cloud\" means.",
   "teach": "Explain cloud computing and the three service models to a client in 5 sentences, with no jargon.",
   "terms": [
    [
     "Cloud computing",
     "Renting computing resources over a network and scaling them on request."
    ],
    [
     "NIST SP 800-145",
     "The standard definition: 5 characteristics, 3 service models, 4 deployment models."
    ],
    [
     "Rapid elasticity",
     "Capacity scales up and down quickly."
    ],
    [
     "Measured service",
     "Usage is metered and billed."
    ],
    [
     "IaaS",
     "Rent basic infrastructure; you manage the OS and up."
    ],
    [
     "PaaS",
     "Provider runs the platform; you bring code."
    ],
    [
     "Hybrid cloud",
     "Two or more cloud types joined together."
    ],
    [
     "Community cloud",
     "Shared by organizations with common needs."
    ]
   ],
   "res": [
    {
     "t": "What is Cloud Computing? (AWS)",
     "u": "https://www.youtube.com/watch?v=mxT233EdY5c",
     "s": "Amazon Web Services",
     "tag": "Free"
    },
    {
     "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Cloud Concepts",
     "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=530s",
     "s": "freeCodeCamp (ExamPro)",
     "tag": "Free"
    },
    {
     "t": "SaaS Explained: the IaaS, PaaS and SaaS stack on the lightboard",
     "u": "https://www.youtube.com/watch?v=20QUNgFIrK0&t=94s",
     "s": "IBM Technology",
     "tag": "Free"
    },
    {
     "t": "NIST · SP 800-145, The NIST Definition of Cloud Computing",
     "u": "https://csrc.nist.gov/pubs/sp/800/145/final",
     "s": "NIST",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "Which is the best short definition of cloud computing?",
     "o": [
      "Renting computing resources over the internet and scaling them on request",
      "Storing files on your own laptop",
      "Any website that uses a database",
      "Software you install once and own forever"
     ],
     "a": 0,
     "why": "The core ideas are renting, over a network, and scaling on request."
    },
    {
     "q": "Capacity that grows during a sale and shrinks afterward is…",
     "o": [
      "Rapid elasticity",
      "Resource pooling",
      "Broad network access",
      "Measured service"
     ],
     "a": 0,
     "why": "Elasticity is changing capacity quickly up or down."
    },
    {
     "q": "Which model gives you the most control over the operating system?",
     "o": [
      "IaaS",
      "PaaS",
      "SaaS",
      "They are all equal"
     ],
     "a": 0,
     "why": "With IaaS you manage the OS and above."
    },
    {
     "q": "Open to the general public and run by a provider is…",
     "o": [
      "Public cloud",
      "Private cloud",
      "Community cloud",
      "Hybrid cloud"
     ],
     "a": 0,
     "why": "That is the NIST description of public cloud."
    },
    {
     "q": "A virtual machine includes…",
     "o": [
      "Its own full operating system",
      "Only your app code",
      "No operating system at all",
      "Only the hardware"
     ],
     "a": 0,
     "why": "Each VM runs a complete guest OS."
    }
   ]
  },
  {
   "id": "business",
   "title": "The business case and getting there",
   "lanes": [
    "L",
    "I"
   ],
   "lessons": [
    {
     "id": "2-1",
     "t": "Benefits and costs of the cloud",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "A small business owner asks, \"Will the cloud save me money?\" The honest answer is \"sometimes.\" You need to be able to say where it helps, where it costs more, and what changes about how the money is spent.",
     "learn": [
      {
       "h": "Typical benefits",
       "list": [
        "<b>Pay for use:</b> no big purchase up front. This moves spending from capital spending (CapEx, buying hardware) to operating spending (OpEx, monthly bills).",
        "<b>Speed:</b> new resources in minutes.",
        "<b>Scale:</b> handle a rush, then shrink.",
        "<b>Less upkeep:</b> the provider maintains the buildings and hardware."
       ]
      },
      {
       "h": "Typical costs and risks",
       "list": [
        "Bills can grow without anyone noticing if nobody watches usage.",
        "Moving existing systems takes planning and staff time.",
        "You depend on a provider and an internet connection.",
        "A steady, predictable workload can cost less on owned hardware."
       ]
      },
      {
       "h": "Rule of thumb",
       "p": [
        "The cloud tends to win for spiky or uncertain demand and for teams without hardware staff. It tends to win less for large, steady, predictable workloads. Always compare with real numbers, not hope."
       ]
      }
     ],
     "worked": {
      "setup": "A bakery's web store sells heavily in December and very little in summer. Cloud or buy a server?",
      "steps": [
       {
        "do": "Demand is very uneven.",
        "why": "A server sized for December sits idle most of the year."
       },
       {
        "do": "With the cloud, capacity follows demand.",
        "why": "Billing follows use."
       },
       {
        "do": "Add a budget alert.",
        "why": "So December's growth does not become a surprise bill."
       }
      ],
      "result": "Cloud looks like a good fit, with cost monitoring."
     },
     "turn": {
      "q": "Buying hardware up front is capital spending. What is the monthly bill for cloud usage called? Type OpEx or CapEx.",
      "a": [
       "opex"
      ],
      "hint": "Operating expense.",
      "sol": "OpEx, operating expense."
     },
     "field": {
      "client": "\"Will it save money?\"",
      "ask": "You compare the client's current yearly cost with a realistic cloud estimate and say plainly where it helps and where it does not."
     },
     "explain": "Give one situation where owning hardware might cost less than the cloud, and say why.",
     "quiz": [
      {
       "q": "Cloud moves spending mostly from…",
       "o": [
        "CapEx to OpEx",
        "OpEx to CapEx",
        "Salary to bonus",
        "Rent to mortgage"
       ],
       "a": 0,
       "why": "Up-front purchases become ongoing bills."
      },
      {
       "q": "Which workload usually benefits most from cloud elasticity?",
       "o": [
        "Spiky, uncertain demand",
        "Perfectly flat, never-changing demand",
        "No demand at all",
        "A single tiny task that runs once"
       ],
       "a": 0,
       "why": "Elasticity helps when demand varies."
      },
      {
       "q": "A common cloud cost risk is…",
       "o": [
        "Usage growing unnoticed",
        "The sun",
        "Free hardware",
        "Fewer options"
       ],
       "a": 0,
       "why": "Without monitoring, bills creep up."
      },
      {
       "q": "Which is a benefit of the cloud?",
       "o": [
        "New resources in minutes",
        "Guaranteed lowest price in every case",
        "No need to ever plan",
        "No internet needed"
       ],
       "a": 0,
       "why": "Speed is a real benefit. The others are false."
      },
      {
       "q": "Before deciding, you should compare…",
       "o": [
        "Real cost numbers for both options",
        "Slogans",
        "Logos",
        "Guesses only"
       ],
       "a": 0,
       "why": "Decisions need numbers."
      }
     ],
     "cards": [
      [
       "CapEx",
       "Up-front spending on assets like hardware."
      ],
      [
       "OpEx",
       "Ongoing operating spending, like monthly bills."
      ]
     ],
     "best": {
      "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: The Benefits of Cloud",
      "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=5001s",
      "by": "freeCodeCamp (ExamPro)",
      "tag": "Free",
      "s": "Chapter of a free full course; opens at the chapter the video itself lists.",
      "mins": 4,
      "yt": {
       "id": "7HKot-brXFE",
       "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: The Benefits of Cloud",
       "by": "freeCodeCamp (ExamPro)",
       "start": 5001
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "Know the benefits of cloud economics and when the trade-offs apply."
     },
     "img": "media/lesson-cts1145-2-1.jpg",
     "imgAlt": "An old brass scale with a small stack of coins on one side and a set of keys on the other",
     "refresh": "cts1145.benefitscosts"
    },
    {
     "t": "CapEx, OpEx and total cost of ownership",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "A client's owner says, \"A server costs me $9,000 once. Why would I pay a monthly cloud bill forever?\" To answer fairly you need two money words (CapEx and OpEx) and one habit: counting every cost, not just the price tag.",
     "learn": [
      {
       "h": "Two ways to pay",
       "list": [
        "<b>CapEx (capital expense):</b> you buy something big up front and use it for years. A server you own is CapEx.",
        "<b>OpEx (operating expense):</b> you pay as you go for what you use this month. A cloud bill is OpEx.",
        "Cloud turns a large up-front purchase into smaller recurring payments. That helps cash flow, but it is not automatically cheaper."
       ]
      },
      {
       "h": "Total cost of ownership (TCO)",
       "p": [
        "<b>TCO</b> is the full cost of running something over its life, not just the purchase price."
       ],
       "list": [
        "<b>Owning:</b> hardware, space, power, cooling, network, licenses, staff time to run it, replacing it, and the cost of being down.",
        "<b>Renting (cloud):</b> the monthly bill, plus staff time to set it up and watch it, plus moving costs.",
        "Compare the same period (for example 3 years) and the same workload."
       ]
      },
      {
       "h": "The honest answer",
       "p": [
        "Cloud usually wins when demand is small, uneven or unknown. Owning can win when the load is steady, large and predictable for years. Say both out loud and show the numbers."
       ]
      }
     ],
     "worked": {
      "setup": "Own: a $9,000 server that lasts 3 years, plus $120 a month for power, space and backups, plus 4 hours of staff time a month at $40 an hour. Rent: $350 a month, plus 2 hours of staff time a month. Which costs less over 3 years (36 months)?",
      "steps": [
       {
        "do": "Own: hardware plus 36 months of running costs.",
        "why": "$9,000 + 36 x $120 = $9,000 + $4,320 = $13,320."
       },
       {
        "do": "Own: add staff time.",
        "why": "4 hours x $40 x 36 = $5,760, so the total is $19,080."
       },
       {
        "do": "Rent: 36 months of the bill plus staff time.",
        "why": "36 x $350 = $12,600, and 2 x $40 x 36 = $2,880, so $15,480."
       }
      ],
      "result": "Renting is about $3,600 cheaper in this made-up case. Change the numbers (a busier server, cheaper staff time) and the answer can flip. That is why you show the math."
     },
     "turn": {
      "q": "A company pays $500 a month for a cloud service for 24 months. What is the total, in dollars? Type the number.",
      "a": [
       "12000",
       "$12000",
       "12,000",
       "$12,000"
      ],
      "hint": "500 times 24.",
      "sol": "$12,000. Always add the months up before comparing with a one-time purchase."
     },
     "field": {
      "client": "Owner who dislikes monthly bills",
      "ask": "You build a 3-year TCO table with both options, include the staff time they forget, and let the numbers answer."
     },
     "explain": "Explain CapEx and OpEx to a shop owner using a car you buy versus a car you rent, and say when buying wins.",
     "quiz": [
      {
       "q": "A server you buy once and use for years is usually…",
       "o": [
        "CapEx",
        "OpEx",
        "A subscription",
        "A tax"
       ],
       "a": 0,
       "why": "Large up-front purchases of long-lived assets are capital expenses."
      },
      {
       "q": "A cloud bill that depends on use each month is usually…",
       "o": [
        "OpEx",
        "CapEx",
        "An asset",
        "A one-time fee"
       ],
       "a": 0,
       "why": "You pay as you go, which is an operating expense."
      },
      {
       "q": "TCO means…",
       "o": [
        "The full cost of running something over its life",
        "The purchase price only",
        "The monthly bill only",
        "The profit"
       ],
       "a": 0,
       "why": "Total cost of ownership counts everything, not just the sticker price."
      },
      {
       "q": "Which cost do people most often forget when comparing owning with renting?",
       "o": [
        "Staff time to run and fix things",
        "The color of the server",
        "The logo",
        "The weather"
       ],
       "a": 0,
       "why": "People time is real money and is usually left out."
      },
      {
       "q": "When can owning hardware beat the cloud on cost?",
       "o": [
        "When the load is large, steady and predictable for years",
        "When demand is tiny and unknown",
        "Never",
        "Only on Mondays"
       ],
       "a": 0,
       "why": "Steady, heavy use spreads the purchase price thin. Spiky or unknown demand favors renting."
      }
     ],
     "cards": [
      [
       "CapEx",
       "Big up-front purchase of long-lived equipment."
      ],
      [
       "OpEx",
       "Pay as you go for what you use."
      ],
      [
       "TCO",
       "Total cost of ownership: every cost over the whole life."
      ]
     ],
     "best": {
      "t": "AWS · Cost optimization pillar (Well-Architected)",
      "u": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html#expenditure-and-usage-awareness",
      "by": "AWS",
      "tag": "Official",
      "s": "How a provider tells you to track and judge what you spend.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 41662,
       "end": 42476,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 4 Billing, Pricing and Support (12%)",
      "tip": "Know CapEx versus OpEx and what goes into a total cost of ownership comparison."
     },
     "imgAlt": "A leather ledger open to two columns of figures beside a small brass scale, bay lights behind",
     "id": "2-2",
     "img": "media/lesson-cts1145-2-2.jpg",
     "refresh": "cts1145.capextco"
    },
    {
     "id": "2-3",
     "t": "Pricing models and billing basics",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "The first thing a client asks is \"what will it cost per month?\" You need to know how cloud bills are built, so your estimate is believable and the first invoice has no surprises.",
     "learn": [
      {
       "h": "How most cloud billing works",
       "list": [
        "<b>Pay as you go:</b> you pay for what you use, often by the hour, second, gigabyte or request.",
        "<b>Commitments:</b> promise to use a steady amount for a set time in return for a lower price.",
        "<b>Spare capacity:</b> unused provider capacity sold cheaply, but it can be taken back, so it suits interruptible work.",
        "<b>Free tiers:</b> small limits that cost nothing, or trial credits. Read the exact terms on the provider's page."
       ]
      },
      {
       "h": "What drives a bill",
       "p": [
        "Usually: compute time, storage amount, data moved out of the cloud, and the number of requests. Data leaving the provider is easy to forget.",
        "Estimate by listing each service you will use and multiplying its unit price by your expected use. Providers publish pricing calculators for this."
       ]
      },
      {
       "h": "Stay safe",
       "p": [
        "Set a <b>budget alert</b> before you build anything, so you are warned when spending passes a number you chose."
       ]
      }
     ],
     "worked": {
      "setup": "Estimate the shape of a bill for a small website.",
      "steps": [
       {
        "do": "List the pieces: a small server, some storage, and visitors downloading pages.",
        "why": "Each is a line on the bill."
       },
       {
        "do": "Look up the unit price of each on the provider's pricing page.",
        "why": "Never guess prices."
       },
       {
        "do": "Multiply by expected use and add a margin.",
        "why": "Estimates are ranges, not promises."
       }
      ],
      "result": "A line-by-line estimate and a budget alert at a limit you pick."
     },
     "turn": {
      "q": "Before building anything on a new cloud account, what should you set so you are warned about spending? Type two words.",
      "a": [
       "budgetalert",
       "budget alert",
       "billingalert",
       "budgetalarm"
      ],
      "hint": "It warns you when spending passes a number.",
      "sol": "A budget alert."
     },
     "field": {
      "client": "Monthly cost estimate",
      "ask": "You give the client a line-by-line estimate at two usage levels, using the provider's own price pages, with a budget alert switched on."
     },
     "explain": "Why is it a mistake to give a client one exact monthly number before the app has real users?",
     "quiz": [
      {
       "q": "\"Pay as you go\" means…",
       "o": [
        "You pay for what you use",
        "You pay a flat fee forever",
        "Nothing is ever charged",
        "You pay only once a year"
       ],
       "a": 0,
       "why": "Billing follows usage."
      },
      {
       "q": "A discount for committing to steady use over time is a…",
       "o": [
        "Commitment-based discount",
        "Free tier",
        "Penalty",
        "Rebate on hardware you own"
       ],
       "a": 0,
       "why": "You trade flexibility for a lower price."
      },
      {
       "q": "Which cost is often forgotten?",
       "o": [
        "Data moved out of the cloud",
        "The color of the logo",
        "Office plants",
        "Keyboard shortcuts"
       ],
       "a": 0,
       "why": "Data transfer out is a common surprise."
      },
      {
       "q": "The best way to avoid a surprise bill is…",
       "o": [
        "A budget alert set before you build",
        "Hope",
        "Ignore the dashboard",
        "Add more services"
       ],
       "a": 0,
       "why": "Alerts warn you early."
      },
      {
       "q": "Where should prices come from?",
       "o": [
        "The provider's official pricing pages",
        "A friend's memory",
        "A forum guess",
        "Last year's invoice"
       ],
       "a": 0,
       "why": "Prices change, so check the source."
      }
     ],
     "cards": [
      [
       "Budget alert",
       "A warning when spending passes a limit you set."
      ],
      [
       "Data transfer out",
       "Cost of moving data out of the provider."
      ]
     ],
     "best": {
      "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Billing, Pricing and Support",
      "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=42476s",
      "by": "freeCodeCamp (ExamPro)",
      "tag": "Free",
      "s": "Chapter of a free full course; opens at the chapter the video itself lists.",
      "mins": 55,
      "yt": {
       "id": "7HKot-brXFE",
       "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Billing, Pricing and Support",
       "by": "freeCodeCamp (ExamPro)",
       "start": 42476
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 4 Billing, Pricing and Support (12%)",
      "tip": "Know the main pricing ideas: pay as you go, commitment discounts and free tier."
     },
     "img": "media/lesson-cts1145-2-3.jpg",
     "imgAlt": "A cafe receipt spike and a small brass bell on a counter with a street of lit shop windows out of focus",
     "refresh": "cts1145.pricing"
    },
    {
     "id": "2-4",
     "t": "Migration: why, how, risks",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 25,
     "why": "A client has twelve systems. \"Move everything to the cloud\" is not a plan. Migration plans start by listing what exists, what each system needs, and what could go wrong, and two risks come up constantly: compliance and latency.",
     "learn": [
      {
       "h": "Common approaches",
       "list": [
        "<b>Rehost</b> (\"lift and shift\"): move it as is. Fastest, least change.",
        "<b>Replatform:</b> small changes to take advantage of managed services.",
        "<b>Refactor:</b> redesign the app to use cloud strengths. Most work, most benefit.",
        "<b>Retire or keep:</b> some systems should be turned off or left where they are."
       ]
      },
      {
       "h": "Two risks to always check",
       "list": [
        "<b>Compliance:</b> rules about where data may live and who may see it. Check before moving anything sensitive.",
        "<b>Latency:</b> the delay between a request and its answer. A system that talks to another very often can slow down badly if you move only one of them."
       ]
      },
      {
       "h": "Plan the order",
       "p": [
        "Start with a low-risk system, learn from it, then move the harder ones. Keep a way back (a rollback plan) in case something breaks."
       ]
      }
     ],
     "worked": {
      "setup": "A clinic has a public brochure site and a patient database. Which moves first?",
      "steps": [
       {
        "do": "List both and their sensitivity.",
        "why": "The database holds private health data."
       },
       {
        "do": "Move the brochure site first.",
        "why": "Low risk, quick win, teaches the team the process."
       },
       {
        "do": "Check compliance rules before touching the database.",
        "why": "Wrong placement can break the law or the contract."
       }
      ],
      "result": "Brochure site first; the database waits for a compliance check."
     },
     "turn": {
      "q": "Moving a system to the cloud with almost no changes is often called lift and… (type one word)",
      "a": [
       "shift"
      ],
      "hint": "Lift and ____.",
      "sol": "Shift: \"lift and shift\", also called rehosting."
     },
     "field": {
      "client": "Migration plan for a twelve-system company",
      "ask": "You inventory systems, rank them by risk and value, and give the client a first-move recommendation with a rollback plan."
     },
     "explain": "Why start with the lowest-risk system instead of the most important one?",
     "quiz": [
      {
       "q": "\"Lift and shift\" means…",
       "o": [
        "Moving as is, with few changes",
        "Rewriting everything",
        "Deleting the system",
        "Buying new hardware"
       ],
       "a": 0,
       "why": "It is rehosting."
      },
      {
       "q": "Latency is…",
       "o": [
        "The delay between a request and its response",
        "The monthly price",
        "A type of license",
        "The size of a hard drive"
       ],
       "a": 0,
       "why": "Delay is the core idea."
      },
      {
       "q": "Compliance risk is about…",
       "o": [
        "Rules on where data may live and who sees it",
        "Screen colors",
        "Typing speed",
        "Office furniture"
       ],
       "a": 0,
       "why": "Regulations and contracts limit placement."
      },
      {
       "q": "A good first system to migrate is usually…",
       "o": [
        "A low-risk one",
        "The most sensitive one",
        "One nobody understands",
        "All of them at once"
       ],
       "a": 0,
       "why": "You learn with less to lose."
      },
      {
       "q": "A rollback plan is…",
       "o": [
        "A way to go back if the move fails",
        "A discount code",
        "A kind of cable",
        "A password policy"
       ],
       "a": 0,
       "why": "It limits damage if something goes wrong."
      }
     ],
     "cards": [
      [
       "Rehost",
       "Move as is; \"lift and shift\"."
      ],
      [
       "Latency",
       "Delay between a request and its response."
      ]
     ],
     "best": {
      "t": "What is Cloud Migration?",
      "u": "https://www.youtube.com/watch?v=yWByEVB0VJE",
      "by": "IBM Technology",
      "tag": "Free",
      "s": "Short explainer video. Linked and credited, never copied.",
      "mins": 5,
      "yt": {
       "id": "yWByEVB0VJE",
       "t": "What is Cloud Migration?",
       "by": "IBM Technology",
       "start": 0
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "Know that migration has several strategies and that it needs planning."
     },
     "img": "media/lesson-cts1145-2-4.jpg",
     "imgAlt": "A hand placing a small wooden ship model on a nautical chart beside a compass",
     "refresh": "cts1145.migration"
    },
    {
     "t": "The 7 Rs: ways to move a system to the cloud",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 25,
     "why": "A client has 40 old systems and asks, \"So we just move everything?\" The honest answer is that each system gets its own treatment. The \"7 Rs\" give you seven names so you can sort them in one meeting.",
     "learn": [
      {
       "h": "The seven, from least to most work (AWS wording)",
       "list": [
        "<b>Retain:</b> leave it where it is for now.",
        "<b>Retire:</b> switch it off because nobody needs it.",
        "<b>Rehost (\"lift and shift\"):</b> move it as it is to a cloud server.",
        "<b>Relocate:</b> move a whole virtual setup to the cloud with little change.",
        "<b>Repurchase:</b> drop it and buy a cloud (SaaS) product instead.",
        "<b>Replatform (\"lift, tinker and shift\"):</b> small tweaks, such as moving to a managed database.",
        "<b>Refactor:</b> redesign the app to use cloud features. Most work, most long-term benefit."
       ]
      },
      {
       "h": "How to choose",
       "p": [
        "Ask four questions per system: Is it still needed? Is it expiring or unsupported? How much would a change be worth? How risky is the move? Cheap and safe moves go first; they teach the team before the hard ones."
       ]
      }
     ],
     "worked": {
      "setup": "A clinic has: (A) a 2012 fax server nobody uses, (B) an appointment app that works fine, (C) an old email server, (D) a billing system that cannot grow. Sort them.",
      "steps": [
       {
        "do": "A: nobody needs it.",
        "why": "Retire."
       },
       {
        "do": "B: works fine, nothing is pushing a change.",
        "why": "Retain for now, or Rehost if the data center lease is ending."
       },
       {
        "do": "C: email is a commodity.",
        "why": "Repurchase: move to a hosted email service."
       },
       {
        "do": "D: must scale.",
        "why": "Refactor later, after quicker wins build trust."
       }
      ],
      "result": "Retire A, Retain B, Repurchase C, Refactor D. Four systems, four different Rs."
     },
     "turn": {
      "q": "A client moves their old email server to a hosted email product and drops the server. Which R is that? Type the word.",
      "a": [
       "repurchase"
      ],
      "hint": "They buy a SaaS product instead.",
      "sol": "Repurchase."
     },
     "field": {
      "client": "Company with a long list of old systems",
      "ask": "You sort the list into the 7 Rs in a spreadsheet and start the project with the Retire and Repurchase rows, the cheapest wins."
     },
     "explain": "Pick any two of the 7 Rs and explain, for a non-technical owner, when you would choose one over the other.",
     "quiz": [
      {
       "q": "Moving a system to the cloud unchanged is called…",
       "o": [
        "Rehost (lift and shift)",
        "Refactor",
        "Retire",
        "Repurchase"
       ],
       "a": 0,
       "why": "Rehosting moves it as it is."
      },
      {
       "q": "Switching off a system nobody needs is…",
       "o": [
        "Retire",
        "Retain",
        "Replatform",
        "Relocate"
       ],
       "a": 0,
       "why": "Retire removes it."
      },
      {
       "q": "Redesigning an app to use cloud features is…",
       "o": [
        "Refactor",
        "Rehost",
        "Retain",
        "Retire"
       ],
       "a": 0,
       "why": "Refactoring is the most work and gives the most long-term benefit."
      },
      {
       "q": "Replacing a custom system with a SaaS product is…",
       "o": [
        "Repurchase",
        "Rehost",
        "Refactor",
        "Retire"
       ],
       "a": 0,
       "why": "You buy instead of move."
      },
      {
       "q": "Why do many teams start with Retire and Repurchase?",
       "o": [
        "They are cheap, low risk and build trust",
        "They are the hardest",
        "They need no decision",
        "They cost the most"
       ],
       "a": 0,
       "why": "Quick safe wins teach the team before big moves."
      }
     ],
     "cards": [
      [
       "Rehost",
       "Lift and shift: move it unchanged."
      ],
      [
       "Replatform",
       "Small tweaks while moving."
      ],
      [
       "Refactor",
       "Redesign for the cloud."
      ],
      [
       "Retire / Retain / Repurchase / Relocate",
       "Switch off, leave, replace with SaaS, move whole virtual setups."
      ]
     ],
     "best": {
      "t": "AWS Prescriptive Guidance · About the migration strategies",
      "u": "https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html#rehost",
      "by": "AWS",
      "tag": "Official",
      "s": "AWS's own definitions of the seven strategies. Opens at Rehost; scroll up or down for the others.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 41662,
       "end": 42476,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%) and the migration questions in Domain 3",
      "tip": "Know the names of the migration strategies and match each to a plain-English example."
     },
     "imgAlt": "Seven different wooden crates on a pier, each marked only by a distinct rope knot, bay at dusk",
     "id": "2-5",
     "img": "media/lesson-cts1145-2-5.jpg",
     "refresh": "cts1145.sevenrs"
    },
    {
     "t": "Business continuity and disaster recovery",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Operations",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 25,
     "why": "A Miami client asks, \"What if the building floods during hurricane season? How fast are we back?\" You need two numbers and four patterns to answer, and the client must choose the numbers because they carry a price.",
     "learn": [
      {
       "h": "Two numbers",
       "list": [
        "<b>RTO (recovery time objective):</b> how long you can be down before it really hurts.",
        "<b>RPO (recovery point objective):</b> how much recent data you can afford to lose, measured in time. An RPO of 1 hour means a restore may lose up to the last hour of work.",
        "Smaller numbers cost more. The client decides, you price it."
       ]
      },
      {
       "h": "Four patterns (AWS wording), cheapest to fastest",
       "list": [
        "<b>Backup and restore:</b> copy data elsewhere; rebuild after a disaster. Cheapest, slowest.",
        "<b>Pilot light:</b> a minimal copy of the core stays running; scale it up when needed.",
        "<b>Warm standby:</b> a smaller full copy is always running.",
        "<b>Multi-site active/active:</b> two full copies serve users at once. Fastest, most expensive."
       ]
      },
      {
       "h": "Backup is not the same as recovery",
       "p": [
        "A backup nobody has ever restored is a hope, not a plan. Test restores on a schedule and write down the steps."
       ]
      }
     ],
     "worked": {
      "setup": "A bakery's online ordering can be down for up to 4 hours and can lose at most 1 hour of orders. Which pattern fits, and what are RTO and RPO?",
      "steps": [
       {
        "do": "Read the numbers.",
        "why": "RTO = 4 hours, RPO = 1 hour."
       },
       {
        "do": "Check backup and restore.",
        "why": "Hourly backups meet the 1-hour RPO. Rebuilding in under 4 hours must be tested."
       },
       {
        "do": "Decide.",
        "why": "Backup and restore is the cheapest pattern that meets both numbers, if a rebuild really finishes in 4 hours."
       }
      ],
      "result": "Backup and restore with hourly backups and a tested rebuild. If the test takes 6 hours, move up to pilot light."
     },
     "turn": {
      "q": "Which number is about how much data you can lose: RTO or RPO? Type one.",
      "a": [
       "rpo"
      ],
      "hint": "P stands for point, a point in time you can go back to.",
      "sol": "RPO, the recovery point objective."
     },
     "field": {
      "client": "Owner worried about hurricane season",
      "ask": "You ask for their RTO and RPO in plain words, price two patterns against them, and schedule a restore test twice a year."
     },
     "explain": "Explain RTO and RPO to a client with a pizza shop, and say why a tighter number costs more.",
     "quiz": [
      {
       "q": "RTO is…",
       "o": [
        "How long you can be down",
        "How much data you can lose",
        "The monthly bill",
        "A kind of backup"
       ],
       "a": 0,
       "why": "Recovery time objective = acceptable downtime."
      },
      {
       "q": "RPO is…",
       "o": [
        "How much recent data you can afford to lose",
        "How long you can be down",
        "A region",
        "A password"
       ],
       "a": 0,
       "why": "Recovery point objective = acceptable data loss, as time."
      },
      {
       "q": "Which pattern is cheapest but slowest to recover?",
       "o": [
        "Backup and restore",
        "Multi-site active/active",
        "Warm standby",
        "Pilot light"
       ],
       "a": 0,
       "why": "You rebuild after the disaster."
      },
      {
       "q": "Which pattern runs full copies in two places at once?",
       "o": [
        "Multi-site active/active",
        "Backup and restore",
        "Pilot light",
        "Retire"
       ],
       "a": 0,
       "why": "It is the fastest and the most expensive."
      },
      {
       "q": "Why test your restores?",
       "o": [
        "A backup you have never restored may not work",
        "Backups never fail",
        "It is a legal rule everywhere",
        "It lowers the bill"
       ],
       "a": 0,
       "why": "Only a successful restore proves the plan."
      }
     ],
     "cards": [
      [
       "RTO",
       "Recovery time objective: acceptable downtime."
      ],
      [
       "RPO",
       "Recovery point objective: acceptable data loss."
      ],
      [
       "Pilot light",
       "Minimal always-on copy, scaled up in a disaster."
      ]
     ],
     "best": {
      "t": "AWS · Disaster recovery options in the cloud",
      "u": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html#backup-and-restore",
      "by": "AWS",
      "tag": "Official",
      "s": "The four patterns in AWS's own words. Opens at Backup and restore; the other three follow.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 7930,
       "end": 9332,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know the four DR patterns by name and that multiple AZs or regions are how you protect against failures."
     },
     "imgAlt": "A sandbag wall beside a waterfront shop with a lit window and an emergency kit on a bench",
     "id": "2-6",
     "img": "media/lesson-cts1145-2-6.jpg",
     "refresh": "cts1145.drplan"
    },
    {
     "t": "Vendor lock-in and exit plans",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 20,
     "why": "A client says, \"If we build on this provider and the price doubles, can we leave?\" Total freedom is impossible, but a thoughtful exit plan makes leaving possible and tells you how much lock-in you accept.",
     "learn": [
      {
       "h": "What lock-in is",
       "p": [
        "<b>Vendor lock-in</b> means moving away would cost too much time, money or risk. It usually grows quietly from provider-specific services, data in special formats, and staff who know only one tool."
       ]
      },
      {
       "h": "Not always bad",
       "p": [
        "Using a provider's special service can save months. The sin is not choosing it; the sin is choosing it without knowing the cost of leaving."
       ]
      },
      {
       "h": "Ways to keep the door open",
       "list": [
        "Keep your data in open, exportable formats (CSV, JSON, standard SQL) and export it on a schedule.",
        "Prefer widely used standards (containers, standard databases) where the saving from special services is small.",
        "Put provider-specific parts behind a thin layer of your own code, so only one place changes.",
        "Write an exit plan: what data, what steps, how long, what it costs. Revisit it once a year."
       ]
      }
     ],
     "worked": {
      "setup": "A client's app stores files in one provider's special database service. Rate the lock-in and propose one fix.",
      "steps": [
       {
        "do": "Find the special parts.",
        "why": "The database is provider-only; the rest is standard containers."
       },
       {
        "do": "Ask what leaving costs.",
        "why": "They would rewrite the data layer and convert the data. Weeks of work."
       },
       {
        "do": "Reduce it cheaply.",
        "why": "Export the data nightly in an open format and keep all database calls in one module."
       }
      ],
      "result": "Medium lock-in, accepted on purpose, with a nightly export and one module to rewrite."
     },
     "turn": {
      "q": "Is exporting your data on a schedule in an open format (CSV or JSON) a way to reduce lock-in? Type yes or no.",
      "a": [
       "yes"
      ],
      "hint": "You could take the data elsewhere.",
      "sol": "Yes. Portable data is the biggest piece of an exit plan."
     },
     "field": {
      "client": "Owner afraid of a price jump",
      "ask": "You list the provider-specific parts, estimate the cost of leaving in weeks and dollars, and put the exit plan in the project folder."
     },
     "explain": "In three sentences, explain lock-in and why a client might accept some of it on purpose.",
     "quiz": [
      {
       "q": "Vendor lock-in means…",
       "o": [
        "Leaving would cost too much time, money or risk",
        "You must pay in advance",
        "The provider owns your data by law",
        "You use two vendors"
       ],
       "a": 0,
       "why": "The pain is in the cost of moving."
      },
      {
       "q": "Which choice reduces lock-in?",
       "o": [
        "Storing data in open, exportable formats",
        "Using only special formats",
        "Never making backups",
        "Hiding the data"
       ],
       "a": 0,
       "why": "Portable data is the foundation of an exit plan."
      },
      {
       "q": "Is using a provider's special service always a mistake?",
       "o": [
        "No, it can save a lot if you know the cost of leaving",
        "Yes, always",
        "Only on weekends",
        "Only for banks"
       ],
       "a": 0,
       "why": "It is a trade-off to make on purpose."
      },
      {
       "q": "An exit plan should include…",
       "o": [
        "What data moves, the steps, the time and the cost",
        "Only a logo",
        "A promise to never leave",
        "Nothing in writing"
       ],
       "a": 0,
       "why": "Concrete steps and numbers."
      },
      {
       "q": "How often should an exit plan be reviewed?",
       "o": [
        "Regularly, for example yearly",
        "Never",
        "Only after an outage",
        "Only when leaving"
       ],
       "a": 0,
       "why": "Systems change, so the plan goes stale."
      }
     ],
     "cards": [
      [
       "Lock-in",
       "Leaving costs too much time, money or risk."
      ],
      [
       "Exit plan",
       "Written steps, time and cost to move away."
      ],
      [
       "Portability",
       "Ability to move data and apps between providers."
      ]
     ],
     "best": {
      "t": "Google SRE Book · Embracing risk",
      "u": "https://sre.google/sre-book/embracing-risk/",
      "by": "Google",
      "tag": "Official",
      "s": "Not about lock-in itself, but a clear way of thinking about accepting a risk on purpose and pricing it. Read the opening."
     },
     "exam": {
      "cert": "CompTIA Cloud Essentials style (business and vendor risk)",
      "tip": "Be able to name lock-in as a risk and say two ways to reduce it."
     },
     "imgAlt": "A heavy brass padlock beside an open wooden door on a bayfront pier at dusk",
     "id": "2-7",
     "img": "media/lesson-cts1145-2-7.jpg",
     "refresh": "cts1145.lockin"
    },
    {
     "id": "2-8",
     "t": "Writing a one-page migration proposal",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Communication",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "why": "A decision-maker gives you five minutes. A one-page proposal that opens with the recommendation and the cost is read. A ten-page tour of cloud history is not.",
     "learn": [
      {
       "h": "The one-page shape",
       "list": [
        "<b>Recommendation</b> in one sentence, first.",
        "<b>Why</b>: two or three business reasons in plain words.",
        "<b>Cost</b>: a range, and what it includes.",
        "<b>Risks</b> and how you will handle each.",
        "<b>Timeline</b> and the first step.",
        "<b>Decision needed</b> from the reader, and by when."
       ]
      },
      {
       "h": "Write for the reader",
       "p": [
        "Define any technical word the first time you use it, or leave it out. Use numbers instead of adjectives: \"saves about two staff days a month\" beats \"saves a lot of time\"."
       ]
      }
     ],
     "worked": {
      "setup": "Rewrite \"We should leverage cloud-native synergies\" for an owner.",
      "steps": [
       {
        "do": "Ask what actually changes.",
        "why": "The website moves to a provider and scales automatically."
       },
       {
        "do": "State the benefit with a number from your estimate.",
        "why": "Numbers are checkable."
       },
       {
        "do": "Write: \"Move the website to a provider so it stays up during sales; estimated $X to $Y per month.\"",
        "why": "Short, concrete, decision-ready."
       }
      ],
      "result": "One clear sentence the owner can say yes or no to."
     },
     "turn": {
      "q": "In a one-page proposal, which part comes first: the recommendation or the technical background? Type recommendation or background.",
      "a": [
       "recommendation"
      ],
      "hint": "Busy readers want the answer first.",
      "sol": "The recommendation comes first."
     },
     "field": {
      "client": "The proposal the owner actually reads",
      "ask": "You hand the client one page they can approve or reject, with cost, risks and next step on it."
     },
     "explain": "Write the recommendation sentence for moving a small shop's website to the cloud.",
     "quiz": [
      {
       "q": "A proposal should open with…",
       "o": [
        "The recommendation",
        "The history of computing",
        "A glossary",
        "Your resume"
       ],
       "a": 0,
       "why": "Lead with the answer."
      },
      {
       "q": "Which phrase is better?",
       "o": [
        "Cuts setup time from two days to two hours",
        "Greatly improves efficiency",
        "Best in class",
        "Next-generation"
       ],
       "a": 0,
       "why": "Numbers beat vague adjectives."
      },
      {
       "q": "A cost section should show…",
       "o": [
        "A range and what it includes",
        "One exact number with no basis",
        "Nothing",
        "Only the vendor's logo"
       ],
       "a": 0,
       "why": "Estimates are ranges with stated assumptions."
      },
      {
       "q": "You should define a technical term…",
       "o": [
        "The first time you use it",
        "Never",
        "Only in a footnote nobody reads",
        "At the end"
       ],
       "a": 0,
       "why": "Readers should not have to guess."
      },
      {
       "q": "The last section should ask for…",
       "o": [
        "A decision and a date",
        "Applause",
        "More meetings",
        "Nothing"
       ],
       "a": 0,
       "why": "A proposal exists to get a decision."
      }
     ],
     "cards": [
      [
       "Recommendation first",
       "State the answer in the first line."
      ]
     ],
     "best": {
      "t": "Google for Developers · Technical Writing",
      "u": "https://developers.google.com/tech-writing",
      "by": "Google",
      "tag": "Free",
      "s": "Free official writing courses. Take the first one after this lesson."
     },
     "exam": {
      "cert": "CompTIA Cloud Essentials style · business and communication",
      "tip": "The MDC competencies ask you to propose a migration; practice the one-pager."
     },
     "img": "media/lesson-cts1145-2-8.jpg",
     "imgAlt": "A neat single sheet of paper with a pen and reading glasses on a clean desk by a window facing the skyline",
     "refresh": "cts1145.proposal"
    }
   ],
   "sum": "Benefits and risks, CapEx versus OpEx and TCO, pricing and billing, migration planning, the 7 Rs, disaster recovery, lock-in and exit plans, and a one-page proposal.",
   "learn": [
    {
     "h": "Money first",
     "p": [
      "Clients buy the cloud for a business reason: cost shape, speed, reach or resilience. This unit gives you the language to count the cost honestly, choose a way to move, and put it on one page."
     ]
    }
   ],
   "fde": "You are the person who turns \"put it in the cloud\" into a priced, ordered, defensible plan.",
   "teach": "Explain to an owner how you would decide between rehosting and refactoring one system.",
   "terms": [
    [
     "CapEx",
     "Up-front spending on assets like hardware."
    ],
    [
     "OpEx",
     "Ongoing operating spending, like monthly bills."
    ],
    [
     "CapEx",
     "Big up-front purchase of long-lived equipment."
    ],
    [
     "OpEx",
     "Pay as you go for what you use."
    ],
    [
     "Budget alert",
     "A warning when spending passes a limit you set."
    ],
    [
     "Data transfer out",
     "Cost of moving data out of the provider."
    ],
    [
     "Rehost",
     "Move as is; \"lift and shift\"."
    ],
    [
     "Latency",
     "Delay between a request and its response."
    ]
   ],
   "res": [
    {
     "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: The Benefits of Cloud",
     "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=5001s",
     "s": "freeCodeCamp (ExamPro)",
     "tag": "Free"
    },
    {
     "t": "AWS · Cost optimization pillar (Well-Architected)",
     "u": "https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html#expenditure-and-usage-awareness",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Billing, Pricing and Support",
     "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=42476s",
     "s": "freeCodeCamp (ExamPro)",
     "tag": "Free"
    },
    {
     "t": "What is Cloud Migration?",
     "u": "https://www.youtube.com/watch?v=yWByEVB0VJE",
     "s": "IBM Technology",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Cloud moves spending mostly from…",
     "o": [
      "CapEx to OpEx",
      "OpEx to CapEx",
      "Salary to bonus",
      "Rent to mortgage"
     ],
     "a": 0,
     "why": "Up-front purchases become ongoing bills."
    },
    {
     "q": "A server you buy once and use for years is usually…",
     "o": [
      "CapEx",
      "OpEx",
      "A subscription",
      "A tax"
     ],
     "a": 0,
     "why": "Large up-front purchases of long-lived assets are capital expenses."
    },
    {
     "q": "\"Pay as you go\" means…",
     "o": [
      "You pay for what you use",
      "You pay a flat fee forever",
      "Nothing is ever charged",
      "You pay only once a year"
     ],
     "a": 0,
     "why": "Billing follows usage."
    },
    {
     "q": "\"Lift and shift\" means…",
     "o": [
      "Moving as is, with few changes",
      "Rewriting everything",
      "Deleting the system",
      "Buying new hardware"
     ],
     "a": 0,
     "why": "It is rehosting."
    },
    {
     "q": "Moving a system to the cloud unchanged is called…",
     "o": [
      "Rehost (lift and shift)",
      "Refactor",
      "Retire",
      "Repurchase"
     ],
     "a": 0,
     "why": "Rehosting moves it as it is."
    }
   ]
  },
  {
   "id": "vendors",
   "title": "Vendors, core services, SLAs and AI",
   "lanes": [
    "I",
    "L",
    "A"
   ],
   "lessons": [
    {
     "id": "3-1",
     "t": "Who the big vendors are",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 15,
     "why": "A client says, \"Our IT person likes Azure but my cousin says use Amazon.\" You need to know the main providers, what each is strong at, and the questions that actually decide between them.",
     "learn": [
      {
       "h": "The big three",
       "p": [
        "The three largest general-purpose public cloud providers are <b>Amazon Web Services (AWS)</b>, <b>Microsoft Azure</b> and <b>Google Cloud</b>. Others exist, and many companies use more than one (multi-cloud).",
        "They all offer the same kinds of building blocks (servers, storage, databases, networking, AI services) under different names."
       ]
      },
      {
       "h": "What actually decides",
       "list": [
        "What does the team already know and use?",
        "What does the client already pay for (for example Microsoft products)?",
        "Which services and regions are needed, and what do they cost?",
        "What compliance and support terms are offered?"
       ]
      },
      {
       "h": "Vendor lock-in",
       "p": [
        "<b>Lock-in</b> means it becomes expensive or hard to leave a provider. Using each provider's special services deepens it. Standard tools like containers reduce it."
       ]
      }
     ],
     "worked": {
      "setup": "A client's whole office already runs on Microsoft 365 and Windows. Which provider is worth checking first?",
      "steps": [
       {
        "do": "Notice the existing Microsoft relationship.",
        "why": "Staff skills and billing may already be set up."
       },
       {
        "do": "Check Azure's fit and price first, but still compare.",
        "why": "Familiar is not always best."
       },
       {
        "do": "Write down the deciding questions.",
        "why": "So the choice can be explained later."
       }
      ],
      "result": "Azure is worth checking first, then compared with the others on cost and needs."
     },
     "turn": {
      "q": "Making it costly or hard to leave a provider is called vendor lock-… (type one word)",
      "a": [
       "in"
      ],
      "hint": "Lock-___.",
      "sol": "In: vendor lock-in."
     },
     "field": {
      "client": "\"Which cloud should we use?\"",
      "ask": "You ask four deciding questions and give a short, reasoned recommendation instead of a favorite."
     },
     "explain": "Name one thing that makes switching clouds hard later, and one habit that makes it easier.",
     "quiz": [
      {
       "q": "Which are three major public cloud providers?",
       "o": [
        "AWS, Azure and Google Cloud",
        "Gmail, Word and Excel",
        "Chrome, Safari and Edge",
        "Zoom, Slack and Teams"
       ],
       "a": 0,
       "why": "They are the three largest general-purpose providers."
      },
      {
       "q": "Using more than one provider is called…",
       "o": [
        "Multi-cloud",
        "Single sign-on",
        "Overclocking",
        "Hot swap"
       ],
       "a": 0,
       "why": "Multi-cloud is a mix of providers."
      },
      {
       "q": "Vendor lock-in means…",
       "o": [
        "It is costly or hard to leave a provider",
        "The door is stuck",
        "You get a discount",
        "Your password is saved"
       ],
       "a": 0,
       "why": "Lock-in raises the price of switching."
      },
      {
       "q": "A good deciding factor is…",
       "o": [
        "What the team already knows and uses",
        "Which has the shiniest website",
        "Which was mentioned last",
        "A coin flip"
       ],
       "a": 0,
       "why": "Skills and existing contracts matter."
      },
      {
       "q": "Which reduces lock-in?",
       "o": [
        "Using portable tools like containers",
        "Using every special service",
        "Never writing anything down",
        "Ignoring costs"
       ],
       "a": 0,
       "why": "Portability makes moving easier."
      }
     ],
     "cards": [
      [
       "Multi-cloud",
       "Using more than one cloud provider."
      ],
      [
       "Lock-in",
       "Difficulty of leaving a provider."
      ]
     ],
     "best": {
      "t": "AWS · Cloud Practitioner (training overview)",
      "u": "https://aws.amazon.com/training/learn-about/cloud-practitioner/",
      "by": "AWS",
      "tag": "Free",
      "s": "AWS's own free learning path for this exam. It links to Skill Builder."
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%)",
      "tip": "Exam questions are AWS-focused, but the concepts are the same everywhere."
     },
     "img": "media/lesson-cts1145-3-1.jpg",
     "imgAlt": "Three distinct tall towers of different materials",
     "refresh": "cts1145.vendors"
    },
    {
     "id": "3-2",
     "t": "Compute, storage, networking and databases",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "Every cloud service you will ever use is one of four things in disguise: something that computes, something that stores, something that connects, or something that remembers in an organized way.",
     "learn": [
      {
       "h": "The four building blocks",
       "list": [
        "<b>Compute:</b> the processing. Virtual machines (in AWS, Amazon EC2), containers, and \"serverless\" code that runs only when triggered.",
        "<b>Storage:</b> keeping data. <b>Object storage</b> (in AWS, Amazon S3) holds files like images and backups. Block storage works like a disk attached to a server.",
        "<b>Networking:</b> how things connect and how traffic is controlled. A <b>virtual private cloud</b> is your own isolated network inside a provider.",
        "<b>Databases:</b> organized data you can query, such as relational (tables) or non-relational (flexible documents)."
       ]
      },
      {
       "h": "Serverless",
       "p": [
        "<b>Serverless</b> does not mean no servers. It means you do not manage them: you supply code or data, and the provider runs and scales it, billing per use."
       ]
      }
     ],
     "worked": {
      "setup": "A photo gallery site needs to store 5,000 photos and show them to visitors. Which building blocks?",
      "steps": [
       {
        "do": "Photos are files: object storage.",
        "why": "Cheap, durable, made for files."
       },
       {
        "do": "Something must serve the web pages: compute.",
        "why": "A small server, container or serverless function."
       },
       {
        "do": "Visitor info like comments: a database.",
        "why": "Structured data you can search."
       }
      ],
      "result": "Object storage + compute + a database, with a network around them."
     },
     "turn": {
      "q": "Amazon S3 is what kind of storage: object, block or file? Type one word.",
      "a": [
       "object"
      ],
      "hint": "S3 stores files as \"things\" in buckets.",
      "sol": "Object storage."
     },
     "field": {
      "client": "Reading a cloud architecture diagram",
      "ask": "You label every box in a client's diagram as compute, storage, networking or database so everyone understands it."
     },
     "explain": "Pick any app you use daily and name which of the four building blocks it must be using.",
     "quiz": [
      {
       "q": "Which is the best place for images and backups?",
       "o": [
        "Object storage",
        "A relational database",
        "A network cable",
        "A CPU"
       ],
       "a": 0,
       "why": "Object storage holds files at scale."
      },
      {
       "q": "Serverless means…",
       "o": [
        "You do not manage the servers",
        "There are no servers anywhere",
        "It is free",
        "It is slower"
       ],
       "a": 0,
       "why": "The provider runs the servers."
      },
      {
       "q": "Amazon EC2 provides…",
       "o": [
        "Virtual servers (compute)",
        "Email",
        "Object storage",
        "DNS only"
       ],
       "a": 0,
       "why": "EC2 is compute."
      },
      {
       "q": "A relational database stores data in…",
       "o": [
        "Tables",
        "Photos only",
        "Folders only",
        "Emails only"
       ],
       "a": 0,
       "why": "Rows and columns in tables."
      },
      {
       "q": "A virtual private cloud is…",
       "o": [
        "Your own isolated network in a provider",
        "A password",
        "A type of laptop",
        "A billing report"
       ],
       "a": 0,
       "why": "It isolates your network resources."
      }
     ],
     "cards": [
      [
       "Object storage",
       "Files stored as objects in buckets (e.g. S3)."
      ],
      [
       "Serverless",
       "You supply code; the provider runs it and scales it."
      ]
     ],
     "best": {
      "t": "AWS · What is Amazon EC2?",
      "u": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Official first page for AWS's virtual servers. The Refresh panel also has storage and the chaptered video.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 15629,
       "end": 24619,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Match a need (store files, run code, host a database) to the right kind of service."
     },
     "img": "media/lesson-cts1145-3-2.jpg",
     "imgAlt": "Four wooden crates of different shapes labeled only by their shapes on a waterfront dock at golden hour",
     "refresh": "cts1145.coreservices"
    },
    {
     "id": "3-3",
     "t": "Regions and availability zones",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "A client in Miami asks where their data physically sits and what happens if a building loses power. The answer is regions and availability zones.",
     "learn": [
      {
       "h": "The two layers (AWS wording)",
       "list": [
        "A <b>Region</b> is a geographic area with several separate locations.",
        "An <b>Availability Zone (AZ)</b> is one or more data centers in a region, isolated from the others but connected to them by fast links.",
        "Running across two or more AZs keeps an app up if one location fails."
       ]
      },
      {
       "h": "Edge locations",
       "p": [
        "Provider networks also have many smaller points of presence near users, used to deliver content faster (a content delivery network, or CDN)."
       ]
      },
      {
       "h": "Choosing a region",
       "list": [
        "<b>Distance:</b> closer to users means lower latency.",
        "<b>Rules:</b> some data must stay in certain countries.",
        "<b>Services and price:</b> not every service is in every region, and prices differ."
       ]
      }
     ],
     "worked": {
      "setup": "A Miami shop's customers are mostly in Florida. Pick a region approach.",
      "steps": [
       {
        "do": "Pick a region near the customers.",
        "why": "Lower latency."
       },
       {
        "do": "Check the services you need exist in it.",
        "why": "Not all regions have every service."
       },
       {
        "do": "Spread the app across two AZs.",
        "why": "One building's failure will not take the shop down."
       }
      ],
      "result": "A nearby region, two zones."
     },
     "turn": {
      "q": "What do you call an isolated location inside a region, made of one or more data centers? Type the two-word name or its abbreviation.",
      "a": [
       "availabilityzone",
       "az"
      ],
      "hint": "Abbreviated AZ.",
      "sol": "An Availability Zone (AZ)."
     },
     "field": {
      "client": "\"Where is my data and what if it fails?\"",
      "ask": "You name the region, explain the zones, and say what happens if one location fails."
     },
     "explain": "Why can putting an app in two AZs protect against some failures but not against a mistake in your own code?",
     "quiz": [
      {
       "q": "A Region is…",
       "o": [
        "A geographic area containing multiple zones",
        "One server",
        "A user account",
        "A bill"
       ],
       "a": 0,
       "why": "Regions contain several AZs."
      },
      {
       "q": "An AZ is…",
       "o": [
        "One or more isolated data centers in a region",
        "A country",
        "A type of cable",
        "A discount"
       ],
       "a": 0,
       "why": "AZs are isolated from each other."
      },
      {
       "q": "To survive one location failing you should…",
       "o": [
        "Run across two or more AZs",
        "Run in one AZ",
        "Turn it off",
        "Use one server"
       ],
       "a": 0,
       "why": "Redundancy across zones."
      },
      {
       "q": "Closer regions generally give…",
       "o": [
        "Lower latency",
        "Higher latency",
        "No difference",
        "Free service"
       ],
       "a": 0,
       "why": "Distance adds delay."
      },
      {
       "q": "Why might you choose a region for rules?",
       "o": [
        "Some data must stay in certain places",
        "Regions have different colors",
        "It is random",
        "All regions are identical"
       ],
       "a": 0,
       "why": "Data residency rules."
      }
     ],
     "cards": [
      [
       "Region",
       "Geographic area with multiple AZs."
      ],
      [
       "Availability Zone",
       "Isolated data center location within a region."
      ]
     ],
     "best": {
      "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: AWS Global Infrastructure",
      "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=5214s",
      "by": "freeCodeCamp (ExamPro)",
      "tag": "Free",
      "s": "Chapter of a free full course; opens at the chapter the video itself lists.",
      "mins": 45,
      "yt": {
       "id": "7HKot-brXFE",
       "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: AWS Global Infrastructure",
       "by": "freeCodeCamp (ExamPro)",
       "start": 5214
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know what Regions, AZs and edge locations are and why you use several AZs."
     },
     "img": "media/lesson-cts1145-3-3.jpg",
     "imgAlt": "A map-like aerial of coastal city districts with a few separate buildings lit up",
     "refresh": "cts1145.regionsazs"
    },
    {
     "id": "3-4",
     "t": "Choosing a vendor",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "why": "You are asked to recommend a provider and defend it. A good recommendation shows its work: needs, options, scores, and risks.",
     "learn": [
      {
       "h": "A simple decision table",
       "p": [
        "List the client's needs down the side and the providers across the top. Score each cell with a short note, not just a number."
       ],
       "list": [
        "Must-haves (a required region, a required service, compliance terms).",
        "Nice-to-haves.",
        "Cost estimate for the same workload on each.",
        "Team skills and support.",
        "Exit plan: how hard is leaving?"
       ]
      },
      {
       "h": "Be fair and write it down",
       "p": [
        "Use the same workload in each estimate, use official price pages, and record the date you looked. State what you did not check."
       ]
      }
     ],
     "worked": {
      "setup": "Two options, A and B. A is cheaper by a small amount but lacks a required service. B has it.",
      "steps": [
       {
        "do": "Check must-haves first.",
        "why": "A missing must-have ends the comparison."
       },
       {
        "do": "Record the cost difference.",
        "why": "It may be small."
       },
       {
        "do": "Recommend B and note A's price advantage.",
        "why": "Honest and complete."
       }
      ],
      "result": "B, with a clear reason."
     },
     "turn": {
      "q": "Which should you check first when comparing providers: must-haves or nice-to-haves? Type one.",
      "a": [
       "must-haves",
       "musthaves",
       "must-have",
       "musthave",
       "must"
      ],
      "hint": "A missing one ends the comparison.",
      "sol": "Must-haves first."
     },
     "field": {
      "client": "Vendor recommendation memo",
      "ask": "You deliver a decision table and a short recommendation the client can defend to their boss."
     },
     "explain": "Why should you record the date you looked up each price?",
     "quiz": [
      {
       "q": "A missing must-have means…",
       "o": [
        "That option is out",
        "Ignore it",
        "Add a discount",
        "It is still fine"
       ],
       "a": 0,
       "why": "Must-haves are non-negotiable."
      },
      {
       "q": "For a fair cost comparison, use…",
       "o": [
        "The same workload for every provider",
        "Different workloads",
        "Guesses",
        "Only the cheapest quote"
       ],
       "a": 0,
       "why": "Apples to apples."
      },
      {
       "q": "Prices should come from…",
       "o": [
        "Official provider pages",
        "Rumors",
        "Old screenshots",
        "Personal opinion"
       ],
       "a": 0,
       "why": "Source matters."
      },
      {
       "q": "An exit plan answers…",
       "o": [
        "How hard is it to leave later",
        "Where the fire exit is",
        "How to log in",
        "What color to use"
       ],
       "a": 0,
       "why": "It addresses lock-in."
      },
      {
       "q": "A good recommendation includes…",
       "o": [
        "Reasons and what you did not check",
        "Only a conclusion",
        "A logo",
        "A joke"
       ],
       "a": 0,
       "why": "Show your work and limits."
      }
     ],
     "cards": [
      [
       "Decision table",
       "Needs vs options, scored with notes."
      ]
     ],
     "best": {
      "t": "Microsoft Learn · Shared responsibility in the cloud (Azure)",
      "u": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility",
      "by": "Microsoft",
      "tag": "Official",
      "s": "See how a second provider describes who does what; compare it with AWS's version."
     },
     "exam": {
      "cert": "CompTIA Cloud Essentials style · business",
      "tip": "Practice recommending a vendor in a short written paragraph."
     },
     "img": "media/lesson-cts1145-3-4.jpg",
     "imgAlt": "A person at a table comparing three sample swatches of different fabrics with a lamp and window skyline view",
     "refresh": "cts1145.choosevendor"
    },
    {
     "id": "3-5",
     "t": "Support plans and billing tools",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 15,
     "why": "At 2 a.m. a client's site is down. How fast does the provider respond? And at the end of the month, how do you find out which service made the bill jump? Support plans and billing tools answer those two questions.",
     "learn": [
      {
       "h": "Support plans",
       "p": [
        "Providers sell support in levels. Higher levels generally mean faster response and more help, and cost more. Read the provider's current plan comparison page for details, because plans and prices change."
       ]
      },
      {
       "h": "Billing and cost tools (AWS examples)",
       "list": [
        "<b>Cost Explorer:</b> charts that show your spending over time and by service.",
        "<b>Budgets:</b> alerts when spending or usage passes a limit.",
        "<b>Pricing calculator:</b> estimate costs before you build.",
        "<b>Tags:</b> labels on resources (for example \"project=gallery\") so you can split the bill by project or client."
       ]
      }
     ],
     "worked": {
      "setup": "The bill doubled. Find out why.",
      "steps": [
       {
        "do": "Open the cost chart and group by service.",
        "why": "Shows which service grew."
       },
       {
        "do": "Group by tag or project.",
        "why": "Shows which project caused it."
       },
       {
        "do": "Fix it and add a budget alert.",
        "why": "Prevents a repeat."
       }
      ],
      "result": "A named cause and a guard for next time."
     },
     "turn": {
      "q": "What do you attach to resources, such as project=gallery, so you can split a bill by project? Type one word.",
      "a": [
       "tags",
       "tag"
      ],
      "hint": "Short labels on resources.",
      "sol": "Tags."
     },
     "field": {
      "client": "\"Why is the bill so high?\"",
      "ask": "You trace the bill by service and tag, explain the cause in plain words, and set an alert."
     },
     "explain": "Why is tagging resources from day one easier than doing it after the bill grows?",
     "quiz": [
      {
       "q": "A tool that charts spending by service is…",
       "o": [
        "A cost explorer",
        "A keyboard",
        "A hypervisor",
        "A firewall"
       ],
       "a": 0,
       "why": "It breaks down where money goes."
      },
      {
       "q": "Labels on resources used to split billing are…",
       "o": [
        "Tags",
        "Passwords",
        "Regions",
        "Containers"
       ],
       "a": 0,
       "why": "Tags group costs."
      },
      {
       "q": "Higher support plans generally mean…",
       "o": [
        "Faster response and more help, at higher cost",
        "Less help",
        "Free service",
        "No response"
       ],
       "a": 0,
       "why": "You pay more for more support."
      },
      {
       "q": "A budget alert warns you…",
       "o": [
        "When spending passes your limit",
        "When it is raining",
        "When a file is saved",
        "Never"
       ],
       "a": 0,
       "why": "It is an early warning."
      },
      {
       "q": "Where do you get current plan details?",
       "o": [
        "The provider's official support page",
        "Old forums",
        "Memory",
        "A rumor"
       ],
       "a": 0,
       "why": "Plans change over time."
      }
     ],
     "cards": [
      [
       "Tags",
       "Labels on resources for cost tracking."
      ],
      [
       "Cost Explorer",
       "Charts of spending by service and time."
      ]
     ],
     "best": {
      "t": "AWS · Compare AWS Support plans",
      "u": "https://aws.amazon.com/premiumsupport/plans/",
      "by": "AWS",
      "tag": "Official",
      "s": "The current plan comparison. Open it rather than trusting a summary.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 42476,
       "end": 45785,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 4 Billing, Pricing and Support (12%)",
      "tip": "Know what each tool does (Cost Explorer, Budgets, calculator, tags) and that support plans differ in response and features."
     },
     "img": "media/lesson-cts1145-3-5.jpg",
     "imgAlt": "A pair of headphones resting on a service counter bell beside a small potted plant",
     "refresh": "cts1145.supportbilling"
    },
    {
     "t": "SLAs: what an uptime promise really means",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Discovery and scoping",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "A provider's page says \"99.9% uptime\". The client hears \"never down\". Your job is to turn that percentage into minutes and to read what the promise actually pays you if it is broken.",
     "learn": [
      {
       "h": "Percent to minutes",
       "p": [
        "A month has about 43,800 minutes (730 hours). Downtime allowed = (100% minus the promise) of that."
       ],
       "list": [
        "99% allows about 7 hours 18 minutes a month.",
        "99.9% allows about 44 minutes a month.",
        "99.99% allows about 4 minutes a month."
       ]
      },
      {
       "h": "What an SLA is",
       "p": [
        "A <b>service level agreement (SLA)</b> is the provider's written promise for one service, plus what they give you if they miss it. The remedy is usually a <b>service credit</b> on your bill, not money for your lost sales."
       ]
      },
      {
       "h": "Read the fine print",
       "list": [
        "Each service has its own SLA, and it can depend on how you set the service up (for example, running in more than one zone).",
        "There are exclusions, such as maintenance windows and your own mistakes.",
        "You usually have to claim a credit within a set time.",
        "Two services in a row multiply: two at 99.9% give about 99.8% together."
       ]
      }
     ],
     "worked": {
      "setup": "A service promises 99.9%. How many minutes of downtime per 30-day month does that allow?",
      "steps": [
       {
        "do": "Minutes in 30 days.",
        "why": "30 x 24 x 60 = 43,200."
       },
       {
        "do": "Allowed fraction down.",
        "why": "100% - 99.9% = 0.1%, so 0.001."
       },
       {
        "do": "Multiply.",
        "why": "43,200 x 0.001 = 43.2 minutes."
       }
      ],
      "result": "About 43 minutes. If the shop loses $200 a minute at peak, even a promised outage is expensive, so the design must not rely on the SLA alone."
     },
     "turn": {
      "q": "How many minutes of downtime does 99% allow in a 30-day month (43,200 minutes)? Type the number.",
      "a": [
       "432"
      ],
      "hint": "1% of 43,200.",
      "sol": "432 minutes, about 7 hours 12 minutes."
     },
     "field": {
      "client": "Owner reading a provider's \"five nines\" brochure",
      "ask": "You convert the percentage to minutes, read the exclusions, and show what the credit really covers (a bill discount, not lost sales)."
     },
     "explain": "Explain to a client why \"99.9% uptime\" is not the same as \"never down\", and what the provider gives if they miss it.",
     "quiz": [
      {
       "q": "About how much downtime per month does 99.9% allow?",
       "o": [
        "About 43 to 44 minutes",
        "About 7 hours",
        "Zero",
        "About 4 days"
       ],
       "a": 0,
       "why": "0.1% of a month is roughly 43 minutes."
      },
      {
       "q": "If a provider misses its SLA, you usually get…",
       "o": [
        "A service credit on your bill",
        "All your lost profit back",
        "A new company",
        "Nothing, by law"
       ],
       "a": 0,
       "why": "Credits are the typical remedy; lost sales are not covered."
      },
      {
       "q": "Two services in a row, each 99.9%, give about…",
       "o": [
        "99.8% together",
        "99.9%",
        "100%",
        "99.99%"
       ],
       "a": 0,
       "why": "The failure chances add up, so the combined number is lower."
      },
      {
       "q": "Why read the exclusions?",
       "o": [
        "They list what is not covered, such as planned maintenance",
        "They are decorations",
        "They raise the uptime",
        "They change the price"
       ],
       "a": 0,
       "why": "The promise only counts for covered cases."
      },
      {
       "q": "Who designs for resilience beyond the SLA?",
       "o": [
        "You do, for example by using more than one zone",
        "The SLA does it for you",
        "The auditor",
        "Nobody"
       ],
       "a": 0,
       "why": "The SLA is a promise, not a backup plan."
      }
     ],
     "cards": [
      [
       "SLA",
       "Provider's written uptime promise and the remedy if missed."
      ],
      [
       "Service credit",
       "Bill discount given when an SLA is missed."
      ],
      [
       "99.9%",
       "About 44 minutes of downtime a month."
      ]
     ],
     "best": {
      "t": "AWS · Amazon Compute Service Level Agreement",
      "u": "https://aws.amazon.com/compute/sla/",
      "by": "AWS",
      "tag": "Official",
      "s": "A real SLA. Read how the promise, the exclusions and the credit claim are written.",
      "yt": {
       "id": "3QIVbgnNrR0",
       "t": "Purpose of Service Level Agreements",
       "by": "John Savill's Technical Training"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 4 Billing, Pricing and Support (12%)",
      "tip": "Know what an SLA is and that higher availability often needs more than one zone."
     },
     "imgAlt": "A framed certificate-style document on a desk beside an analog stopwatch and brass pen",
     "id": "3-6",
     "img": "media/lesson-cts1145-3-6.jpg",
     "refresh": "cts1145.slas"
    },
    {
     "t": "AI services in the cloud",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 25,
     "why": "An FDE's client says, \"We want Claude, or a model like it, answering our customers.\" The model may live behind a cloud provider's service. You need to know the three ways to get AI from a cloud and the questions that decide which one.",
     "learn": [
      {
       "h": "Three ways to get a model",
       "list": [
        "<b>Managed model service:</b> you call a hosted model through an API and pay per use. Examples: Amazon Bedrock, Microsoft's Foundry models, Google's Vertex AI.",
        "<b>Build and train your own:</b> a machine learning platform (for example Amazon SageMaker) where you prepare data, train and host models. More control, more work.",
        "<b>Ready-made AI features:</b> a SaaS product with AI built in. Least work, least control."
       ]
      },
      {
       "h": "Questions to ask before choosing",
       "list": [
        "<b>Data:</b> is the client's data stored or used to train anything? Where does it travel?",
        "<b>Cost:</b> how is it billed (often by amount of text processed)? What is the monthly estimate at 100 and at 10,000 users?",
        "<b>Region and rules:</b> is the model available in the region the client needs?",
        "<b>Safety:</b> who reviews outputs, and how do you log and limit them?"
       ]
      },
      {
       "h": "Same lessons as any cloud service",
       "p": [
        "Shared responsibility still applies: the provider runs the model, you secure the access keys, the prompts and the data you send. Keys never go in code (lesson 4-3)."
       ]
      }
     ],
     "worked": {
      "setup": "A bakery wants a chat helper that answers menu questions from its own price list. Pick an approach.",
      "steps": [
       {
        "do": "Is training needed?",
        "why": "No. The model just needs the menu text in the prompt."
       },
       {
        "do": "Pick the lightest option.",
        "why": "A managed model service called through an API."
       },
       {
        "do": "Check data and cost.",
        "why": "The menu is public, so low risk. Estimate cost from the number of daily chats."
       }
      ],
      "result": "Managed model service, menu in the prompt, a budget alert on the account, and a human check on answers about allergies."
     },
     "turn": {
      "q": "A client wants a model to answer customer questions using the client's own menu text, with no custom training. Is a managed model service enough? Type yes or no.",
      "a": [
       "yes"
      ],
      "hint": "The menu can be put in the prompt.",
      "sol": "Yes. Start with a managed service and put the menu text in the prompt."
     },
     "field": {
      "client": "Owner who wants an AI helper on their site",
      "ask": "You choose the lightest managed service, ask what customer data it will see, set a budget alert, and name who reviews the answers."
     },
     "explain": "Explain to a non-technical owner the difference between calling a hosted AI model and training your own, and which to try first.",
     "quiz": [
      {
       "q": "A managed model service lets you…",
       "o": [
        "Call a hosted model through an API and pay per use",
        "Own the data center",
        "Avoid all security work",
        "Train for free forever"
       ],
       "a": 0,
       "why": "You use the model without running it."
      },
      {
       "q": "Which option gives the most control and the most work?",
       "o": [
        "Training and hosting your own model",
        "A SaaS product with AI built in",
        "Doing nothing",
        "A spreadsheet"
       ],
       "a": 0,
       "why": "Own models mean own data pipelines and hosting."
      },
      {
       "q": "Before sending client data to a model, ask…",
       "o": [
        "Where it goes and whether it is stored or used for training",
        "What color the logo is",
        "Nothing",
        "How loud the fans are"
       ],
       "a": 0,
       "why": "Data handling is the first question."
      },
      {
       "q": "Who protects the API keys for the AI service?",
       "o": [
        "You do, under shared responsibility",
        "The provider alone",
        "The model",
        "Nobody"
       ],
       "a": 0,
       "why": "Customers secure their own access and data."
      },
      {
       "q": "Billing for AI services is often based on…",
       "o": [
        "How much text or data you process",
        "The day of the week",
        "Your height",
        "The model's name"
       ],
       "a": 0,
       "why": "Usage-based pricing is common; read the provider's current price page."
      }
     ],
     "cards": [
      [
       "Managed model service",
       "Hosted models you call through an API."
      ],
      [
       "ML platform",
       "Tools to train and host your own models."
      ],
      [
       "Foundation model",
       "A large general model that many tasks can use."
      ]
     ],
     "best": {
      "t": "AWS · What is Amazon Bedrock?",
      "u": "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html",
      "by": "AWS",
      "tag": "Official",
      "s": "An official example of a managed model service. Compare it with Microsoft's and Google's equivalents in the Refresh panel.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 37870,
       "end": 40360,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know that managed AI and machine learning services exist and are billed by use."
     },
     "imgAlt": "A brass compass resting on a stack of blueprints beside a window over the bay at dusk",
     "id": "3-7",
     "img": "media/lesson-cts1145-3-7.jpg",
     "refresh": "cts1145.aiservices"
    }
   ],
   "sum": "The big three vendors, the four building blocks, regions and zones, choosing a vendor, support and billing tools, SLAs, and AI services in the cloud.",
   "learn": [
    {
     "h": "Same ideas, different names",
     "p": [
      "Every major provider offers the same building blocks under different names. Learn the ideas once, then translate."
     ]
    }
   ],
   "fde": "You pick a provider, a region and a service for a client and explain the reason.",
   "teach": "Explain regions, zones and an SLA to a client in 5 sentences.",
   "terms": [
    [
     "Multi-cloud",
     "Using more than one cloud provider."
    ],
    [
     "Lock-in",
     "Difficulty of leaving a provider."
    ],
    [
     "Object storage",
     "Files stored as objects in buckets (e.g. S3)."
    ],
    [
     "Serverless",
     "You supply code; the provider runs it and scales it."
    ],
    [
     "Region",
     "Geographic area with multiple AZs."
    ],
    [
     "Availability Zone",
     "Isolated data center location within a region."
    ],
    [
     "Decision table",
     "Needs vs options, scored with notes."
    ],
    [
     "Tags",
     "Labels on resources for cost tracking."
    ]
   ],
   "res": [
    {
     "t": "AWS · Cloud Practitioner (training overview)",
     "u": "https://aws.amazon.com/training/learn-about/cloud-practitioner/",
     "s": "AWS",
     "tag": "Free"
    },
    {
     "t": "AWS · What is Amazon EC2?",
     "u": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: AWS Global Infrastructure",
     "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=5214s",
     "s": "freeCodeCamp (ExamPro)",
     "tag": "Free"
    },
    {
     "t": "Microsoft Learn · Shared responsibility in the cloud (Azure)",
     "u": "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility",
     "s": "Microsoft",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "Which are three major public cloud providers?",
     "o": [
      "AWS, Azure and Google Cloud",
      "Gmail, Word and Excel",
      "Chrome, Safari and Edge",
      "Zoom, Slack and Teams"
     ],
     "a": 0,
     "why": "They are the three largest general-purpose providers."
    },
    {
     "q": "Which is the best place for images and backups?",
     "o": [
      "Object storage",
      "A relational database",
      "A network cable",
      "A CPU"
     ],
     "a": 0,
     "why": "Object storage holds files at scale."
    },
    {
     "q": "A Region is…",
     "o": [
      "A geographic area containing multiple zones",
      "One server",
      "A user account",
      "A bill"
     ],
     "a": 0,
     "why": "Regions contain several AZs."
    },
    {
     "q": "A missing must-have means…",
     "o": [
      "That option is out",
      "Ignore it",
      "Add a discount",
      "It is still fine"
     ],
     "a": 0,
     "why": "Must-haves are non-negotiable."
    },
    {
     "q": "A tool that charts spending by service is…",
     "o": [
      "A cost explorer",
      "A keyboard",
      "A hypervisor",
      "A firewall"
     ],
     "a": 0,
     "why": "It breaks down where money goes."
    }
   ]
  },
  {
   "id": "security",
   "title": "Security and shared responsibility",
   "lanes": [
    "I",
    "L"
   ],
   "lessons": [
    {
     "id": "4-1",
     "t": "The shared responsibility model",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Security",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "A client's storage bucket is public and customer files leak. The client says, \"Isn't the cloud company supposed to keep it secure?\" The answer is that security is split, and knowing the split is one of the most useful things an FDE can explain.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "In the <b>shared responsibility model</b>, the provider secures the cloud itself (buildings, hardware, the core network and the software that runs the service). The customer secures what they put in the cloud and how they set it up (their data, accounts, access and settings).",
        "Short version: <b>security OF the cloud</b> is the provider's job. <b>Security IN the cloud</b> is yours."
       ]
      },
      {
       "h": "The line moves",
       "p": [
        "With IaaS you manage more (the operating system, patches, firewall settings). With SaaS you manage less, but you still manage who has accounts and what data goes in. Your data and your access settings are always yours."
       ]
      }
     ],
     "worked": {
      "setup": "Who is responsible when a customer leaves a storage bucket open to the world?",
      "steps": [
       {
        "do": "Ask: was it the provider's hardware or the customer's setting?",
        "why": "It was a setting."
       },
       {
        "do": "Settings are \"in the cloud\".",
        "why": "That is the customer's side."
       },
       {
        "do": "The customer fixes the setting and reviews who can reach what.",
        "why": "Prevention is on their side."
       }
      ],
      "result": "The customer. Provider security did not fail."
     },
     "turn": {
      "q": "Who is responsible for the physical security of the data center: provider or customer? Type one word.",
      "a": [
       "provider",
       "theprovider"
      ],
      "hint": "Security OF the cloud.",
      "sol": "The provider."
     },
     "field": {
      "client": "\"Isn't the cloud company handling security?\"",
      "ask": "You draw the line between provider and customer responsibilities on one page and list the customer items to check."
     },
     "explain": "Give one example from each side of the line (provider and customer).",
     "quiz": [
      {
       "q": "Security OF the cloud (hardware, buildings) belongs to…",
       "o": [
        "The provider",
        "The customer",
        "Nobody",
        "The internet"
       ],
       "a": 0,
       "why": "The provider secures the underlying infrastructure."
      },
      {
       "q": "Security IN the cloud (data, access, settings) belongs mainly to…",
       "o": [
        "The customer",
        "The provider alone",
        "Nobody",
        "The government"
       ],
       "a": 0,
       "why": "Your configuration and data are your responsibility."
      },
      {
       "q": "A publicly exposed storage bucket caused by a setting is usually…",
       "o": [
        "The customer's responsibility",
        "The provider's hardware failure",
        "Weather",
        "A virus in the building"
       ],
       "a": 0,
       "why": "It was a configuration."
      },
      {
       "q": "With SaaS, the customer still manages…",
       "o": [
        "Users and their data",
        "The data center",
        "The hypervisor",
        "The power lines"
       ],
       "a": 0,
       "why": "Even SaaS needs good account and data practices."
      },
      {
       "q": "The responsibility line…",
       "o": [
        "Moves depending on the service model",
        "Never moves",
        "Is the same for every service",
        "Is decided by luck"
       ],
       "a": 0,
       "why": "IaaS, PaaS and SaaS differ."
      }
     ],
     "cards": [
      [
       "Security OF the cloud",
       "Provider: hardware, facilities, core services."
      ],
      [
       "Security IN the cloud",
       "Customer: data, access, configuration."
      ]
     ],
     "best": {
      "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Shared Responsibility Model",
      "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=14492s",
      "by": "freeCodeCamp (ExamPro)",
      "tag": "Free",
      "s": "Chapter of a free full course; opens at the chapter the video itself lists.",
      "mins": 19,
      "yt": {
       "id": "7HKot-brXFE",
       "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Shared Responsibility Model",
       "by": "freeCodeCamp (ExamPro)",
       "start": 14492
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 2 Security and Compliance (30%)",
      "tip": "Very common topic: decide whether a task belongs to AWS or the customer."
     },
     "img": "media/lesson-cts1145-4-1.jpg",
     "imgAlt": "A house with two front doors",
     "refresh": "cts1145.sharedresp"
    },
    {
     "id": "4-2",
     "t": "Identity and least privilege",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Security",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "An intern's laptop is stolen. Their cloud login had permission to delete everything. Least privilege is the habit that makes that story end with \"nothing happened.\"",
     "learn": [
      {
       "h": "Key ideas",
       "list": [
        "<b>Identity and access management (IAM):</b> the system that decides who can do what. In AWS it is called IAM.",
        "<b>Least privilege:</b> give each person or program only the permissions needed for its job, and nothing more.",
        "<b>Multi-factor authentication (MFA):</b> a second proof of who you are, like a code from a phone, beyond the password.",
        "<b>Roles:</b> temporary permissions that a person or service can take on, instead of long-lived keys that can leak."
       ]
      },
      {
       "h": "The root account",
       "p": [
        "The account created when you sign up has unlimited power (in AWS it is the <b>root user</b>). Protect it with MFA, do not use it for daily work, and create limited users or roles instead."
       ]
      }
     ],
     "worked": {
      "setup": "A website needs to read photos from a storage bucket. How should it be allowed?",
      "steps": [
       {
        "do": "Create a role for the website.",
        "why": "Roles avoid long-lived keys."
       },
       {
        "do": "Allow only reading from that one bucket.",
        "why": "Least privilege."
       },
       {
        "do": "Do not allow delete, other buckets or admin actions.",
        "why": "If it is hacked, damage is small."
       }
      ],
      "result": "A read-only role for one bucket."
     },
     "turn": {
      "q": "Giving only the permissions a job needs is the principle of least… (one word)",
      "a": [
       "privilege"
      ],
      "hint": "Least ______.",
      "sol": "Privilege."
     },
     "field": {
      "client": "\"Everyone has admin access\"",
      "ask": "You list who really needs what, remove the extra, turn on MFA and stop daily use of the root account."
     },
     "explain": "Why is it safer to give a program a role than to put a permanent access key inside it?",
     "quiz": [
      {
       "q": "Least privilege means…",
       "o": [
        "Only the permissions needed for the job",
        "Everyone is admin",
        "No permissions at all",
        "Permissions for friends"
       ],
       "a": 0,
       "why": "Minimum needed, nothing more."
      },
      {
       "q": "MFA adds…",
       "o": [
        "A second proof of identity",
        "A faster computer",
        "More storage",
        "A bigger bill"
       ],
       "a": 0,
       "why": "Something beyond the password."
      },
      {
       "q": "The root account should be…",
       "o": [
        "Protected with MFA and not used daily",
        "Shared with the team",
        "Used for everything",
        "Left with no password"
       ],
       "a": 0,
       "why": "It has unlimited power."
      },
      {
       "q": "A role gives…",
       "o": [
        "Temporary permissions",
        "Permanent keys",
        "Hardware",
        "A discount"
       ],
       "a": 0,
       "why": "Temporary credentials reduce leak risk."
      },
      {
       "q": "IAM stands for…",
       "o": [
        "Identity and Access Management",
        "Internet and Mail",
        "Internal Audit Memo",
        "Instant App Maker"
       ],
       "a": 0,
       "why": "IAM controls who can do what."
      }
     ],
     "cards": [
      [
       "Least privilege",
       "Only the access needed, nothing more."
      ],
      [
       "MFA",
       "A second factor, beyond the password."
      ]
     ],
     "best": {
      "t": "AWS · IAM security best practices: grant least privilege",
      "u": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#grant-least-privilege",
      "by": "AWS",
      "tag": "Official",
      "s": "Opens at the least privilege item. Read the first few items after this lesson.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 28860,
       "end": 31562,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 2 Security and Compliance (30%)",
      "tip": "Know least privilege, MFA, root user protection and roles."
     },
     "img": "media/lesson-cts1145-4-2.jpg",
     "imgAlt": "A ring of different small brass keys on a hook",
     "refresh": "cts1145.iam"
    },
    {
     "id": "4-3",
     "t": "Secrets and keys: never in code",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Security",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 25,
     "why": "You push your AI project to GitHub with your API key inside the file. Bots scan public repositories constantly, and someone uses your key to run up a bill within hours. This lesson is how you never do that to yourself or a client.",
     "learn": [
      {
       "h": "What a secret is",
       "p": [
        "A <b>secret</b> is anything that proves who you are or unlocks something: passwords, API keys, access tokens, database connection strings, private keys."
       ]
      },
      {
       "h": "The rules",
       "list": [
        "<b>Never put secrets in your code or in Git.</b> Even a deleted commit stays in history.",
        "Keep them in <b>environment variables</b> or, better, a <b>secrets manager</b> (in AWS, Secrets Manager).",
        "Add files like <code>.env</code> to <code>.gitignore</code> so they are never committed.",
        "Use a separate key per project and give each only the permissions it needs.",
        "If a secret leaks, <b>rotate</b> it (create a new one and disable the old one) right away."
       ]
      },
      {
       "h": "A tiny example",
       "p": [
        "Instead of writing a key in your code, read it when the program starts:"
       ],
       "ex": "import os\nkey = os.environ[\"API_KEY\"]   # set outside the code"
      }
     ],
     "worked": {
      "setup": "A script has the line  api_key = \"abc123\"  and is in a public repository. Fix it.",
      "steps": [
       {
        "do": "Treat the key as leaked and rotate it first.",
        "why": "Removing it from the file does not undo the exposure."
       },
       {
        "do": "Change the code to read it from an environment variable.",
        "why": "The code no longer contains the secret."
       },
       {
        "do": "Add the .env file to .gitignore.",
        "why": "So it is never committed again."
       }
      ],
      "result": "New key, code reads from the environment, nothing sensitive in Git."
     },
     "turn": {
      "q": "If a secret has leaked, what do you do first: rotate it, or just delete the file? Type rotate or delete.",
      "a": [
       "rotate"
      ],
      "hint": "Deleting the file does not undo the exposure.",
      "sol": "Rotate it: create a new secret and disable the old one."
     },
     "field": {
      "client": "API key found in a repository",
      "ask": "You rotate the key, move it into environment variables or a secrets manager, add the ignore rule and explain why to the client."
     },
     "explain": "Why does deleting a secret from the latest version of a file not make it safe?",
     "quiz": [
      {
       "q": "Where should an API key live?",
       "o": [
        "In an environment variable or secrets manager",
        "In the source code",
        "In a public repo",
        "In a screenshot"
       ],
       "a": 0,
       "why": "Keep it out of code and Git."
      },
      {
       "q": "A leaked key should be…",
       "o": [
        "Rotated right away",
        "Ignored",
        "Posted again",
        "Kept"
       ],
       "a": 0,
       "why": "Create a new one and disable the old one."
      },
      {
       "q": "Why isn't deleting a committed secret enough?",
       "o": [
        "It stays in Git history",
        "Git is slow",
        "Files cannot be deleted",
        "It is already safe"
       ],
       "a": 0,
       "why": "History keeps old versions."
      },
      {
       "q": "A .env file should be…",
       "o": [
        "Listed in .gitignore",
        "Committed to the repo",
        "Emailed around",
        "Printed"
       ],
       "a": 0,
       "why": "So it is never committed."
      },
      {
       "q": "Which is a secret?",
       "o": [
        "A database password",
        "A public web page title",
        "A font name",
        "A button label"
       ],
       "a": 0,
       "why": "Anything that unlocks access is a secret."
      }
     ],
     "cards": [
      [
       "Secret",
       "Anything that unlocks access: password, key, token."
      ],
      [
       "Rotate",
       "Replace a secret with a new one and disable the old one."
      ]
     ],
     "best": {
      "t": "AWS · What is AWS Secrets Manager?",
      "u": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Official overview of storing and rotating secrets.",
      "yt": {
       "id": "BqekRTA6VCs",
       "t": "Secrets Management: Secure Credentials and Avoid Data Breaches",
       "by": "IBM Technology"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 2 Security and Compliance (30%)",
      "tip": "Know that a secrets service exists to store and rotate credentials."
     },
     "img": "media/lesson-cts1145-4-3.jpg",
     "imgAlt": "A small combination padlock and a handwritten blank paper tag on a stone wall",
     "refresh": "cts1145.secretsmgmt"
    },
    {
     "id": "4-4",
     "t": "Compliance and data protection basics",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Security",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "A client asks, \"Are we allowed to put customer data here?\" You are not their lawyer, but you need to know the questions to ask and the basic protections to put in place.",
     "learn": [
      {
       "h": "Compliance in plain words",
       "p": [
        "<b>Compliance</b> means following rules that apply to your data or industry: laws, regulations, contracts and standards. Which rules apply depends on what data you hold and where your customers live. Ask the client's legal or compliance person which apply, and write the answer down."
       ]
      },
      {
       "h": "Basic protections",
       "list": [
        "<b>Encryption at rest:</b> data is scrambled while stored.",
        "<b>Encryption in transit:</b> data is scrambled while moving over a network.",
        "<b>Backups and recovery:</b> copies you have actually tested restoring.",
        "<b>Logging:</b> records of who did what, so problems can be investigated.",
        "<b>Data minimization:</b> do not collect or keep what you do not need."
       ]
      },
      {
       "h": "Provider evidence",
       "p": [
        "Providers publish audit reports and certifications showing how they meet various standards. These cover the provider's side only; your own settings still need to be right."
       ]
      }
     ],
     "worked": {
      "setup": "A client wants to store customer emails in the cloud.",
      "steps": [
       {
        "do": "Ask which rules apply and where customers live.",
        "why": "Requirements depend on this."
       },
       {
        "do": "Turn on encryption at rest and in transit.",
        "why": "Standard baseline."
       },
       {
        "do": "Limit access and turn on logs.",
        "why": "Least privilege and a record of activity."
       }
      ],
      "result": "Rules identified, encryption on, access limited, logging on."
     },
     "turn": {
      "q": "Scrambling data while it moves over a network is called encryption in… (one word)",
      "a": [
       "transit"
      ],
      "hint": "Data in motion.",
      "sol": "Transit."
     },
     "field": {
      "client": "\"Can we store customer data here?\"",
      "ask": "You ask which rules apply, list the baseline protections, and flag anything for their legal contact."
     },
     "explain": "Why is a provider's compliance report not enough to make your own system compliant?",
     "quiz": [
      {
       "q": "Encryption at rest protects data…",
       "o": [
        "While it is stored",
        "Only while moving",
        "Only on paper",
        "Never"
       ],
       "a": 0,
       "why": "Stored data is scrambled."
      },
      {
       "q": "Encryption in transit protects data…",
       "o": [
        "While it moves over a network",
        "While it is stored only",
        "On paper",
        "Never"
       ],
       "a": 0,
       "why": "Moving data is scrambled."
      },
      {
       "q": "Data minimization means…",
       "o": [
        "Collect and keep only what you need",
        "Collect everything",
        "Delete the logs",
        "Use smaller fonts"
       ],
       "a": 0,
       "why": "Less data means less risk."
      },
      {
       "q": "Who decides which rules apply to the client?",
       "o": [
        "Their legal or compliance contact, using the facts of the case",
        "A random website",
        "The intern",
        "Whoever is loudest"
       ],
       "a": 0,
       "why": "You ask and record; you do not guess."
      },
      {
       "q": "A tested restore matters because…",
       "o": [
        "A backup you cannot restore is not a backup",
        "Backups are free",
        "Restores are decorative",
        "Nobody needs them"
       ],
       "a": 0,
       "why": "Test recovery before you need it."
      }
     ],
     "cards": [
      [
       "Compliance",
       "Following the laws, standards and contracts that apply."
      ],
      [
       "Encryption at rest/in transit",
       "Scrambled when stored / when moving."
      ]
     ],
     "best": {
      "t": "FTC · Data Security (business guidance)",
      "u": "https://www.ftc.gov/business-guidance/privacy-security/data-security",
      "by": "US Federal Trade Commission",
      "tag": "Official",
      "s": "Plain-language guidance for businesses that hold customer data.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 45785,
       "end": 48687,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 2 Security and Compliance (30%)",
      "tip": "Know that providers publish compliance evidence and that customers still configure their own side."
     },
     "img": "media/lesson-cts1145-4-4.jpg",
     "imgAlt": "A sealed envelope with a plain wax seal on a dark desk",
     "refresh": "cts1145.compliance"
    }
   ],
   "sum": "Shared responsibility, identity and least privilege, secrets and keys, and compliance and data protection basics.",
   "learn": [
    {
     "h": "You always own part of security",
     "p": [
      "The provider secures the cloud itself. You secure how you use it: accounts, settings, keys and data. Most real incidents are on the customer's side of the line."
     ]
    }
   ],
   "fde": "You never ship a key in code, and you can explain who is responsible for what.",
   "teach": "Explain shared responsibility and why keys never go in code, in 5 sentences.",
   "terms": [
    [
     "Security OF the cloud",
     "Provider: hardware, facilities, core services."
    ],
    [
     "Security IN the cloud",
     "Customer: data, access, configuration."
    ],
    [
     "Least privilege",
     "Only the access needed, nothing more."
    ],
    [
     "MFA",
     "A second factor, beyond the password."
    ],
    [
     "Secret",
     "Anything that unlocks access: password, key, token."
    ],
    [
     "Rotate",
     "Replace a secret with a new one and disable the old one."
    ],
    [
     "Compliance",
     "Following the laws, standards and contracts that apply."
    ],
    [
     "Encryption at rest/in transit",
     "Scrambled when stored / when moving."
    ]
   ],
   "res": [
    {
     "t": "AWS Cloud Practitioner (CLF-C02) course, chapter: Shared Responsibility Model",
     "u": "https://www.youtube.com/watch?v=7HKot-brXFE&t=14492s",
     "s": "freeCodeCamp (ExamPro)",
     "tag": "Free"
    },
    {
     "t": "AWS · IAM security best practices: grant least privilege",
     "u": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#grant-least-privilege",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "AWS · What is AWS Secrets Manager?",
     "u": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "FTC · Data Security (business guidance)",
     "u": "https://www.ftc.gov/business-guidance/privacy-security/data-security",
     "s": "US Federal Trade Commission",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "Security OF the cloud (hardware, buildings) belongs to…",
     "o": [
      "The provider",
      "The customer",
      "Nobody",
      "The internet"
     ],
     "a": 0,
     "why": "The provider secures the underlying infrastructure."
    },
    {
     "q": "Least privilege means…",
     "o": [
      "Only the permissions needed for the job",
      "Everyone is admin",
      "No permissions at all",
      "Permissions for friends"
     ],
     "a": 0,
     "why": "Minimum needed, nothing more."
    },
    {
     "q": "Where should an API key live?",
     "o": [
      "In an environment variable or secrets manager",
      "In the source code",
      "In a public repo",
      "In a screenshot"
     ],
     "a": 0,
     "why": "Keep it out of code and Git."
    },
    {
     "q": "Encryption at rest protects data…",
     "o": [
      "While it is stored",
      "Only while moving",
      "Only on paper",
      "Never"
     ],
     "a": 0,
     "why": "Stored data is scrambled."
    }
   ]
  },
  {
   "id": "ops",
   "title": "Data centers, networks and operations",
   "lanes": [
    "I",
    "S"
   ],
   "lessons": [
    {
     "id": "5-1",
     "t": "Data center parts and design",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "\"The cloud\" is a building with a roof, a fence, backup power and a lot of cables. When an interviewer or client asks what is inside, you want a real answer.",
     "learn": [
      {
       "h": "What is inside",
       "list": [
        "<b>Servers</b> in racks (tall metal frames), plus storage and network equipment.",
        "<b>Power:</b> two feeds when possible, battery backup (UPS) and generators.",
        "<b>Cooling:</b> computers make heat, and removing it uses a lot of energy.",
        "<b>Network connections:</b> several links to the internet, from different routes.",
        "<b>Physical security:</b> fences, badges, cameras, guards."
       ]
      },
      {
       "h": "Types and operation",
       "p": [
        "Companies run their own data centers, rent space in someone else's (colocation), or use a cloud provider's. <b>DCIM</b> (data center infrastructure management) software tracks power, cooling and equipment."
       ]
      },
      {
       "h": "Design thinking",
       "p": [
        "Design for the failure of any single part. <b>Redundancy</b> means having a spare so one failure does not stop service."
       ]
      }
     ],
     "worked": {
      "setup": "Design thinking for a small server room: what are the single points of failure?",
      "steps": [
       {
        "do": "List parts that would stop everything if they failed: one power feed, one cooling unit, one internet link.",
        "why": "Those are single points of failure."
       },
       {
        "do": "Add a spare for each.",
        "why": "Redundancy."
       },
       {
        "do": "Decide how much redundancy the business can pay for.",
        "why": "Every spare costs money."
       }
      ],
      "result": "A list of single points of failure and a prioritized fix list."
     },
     "turn": {
      "q": "Having a spare so one failure does not stop service is called… (one word)",
      "a": [
       "redundancy"
      ],
      "hint": "Starts with \"redund\".",
      "sol": "Redundancy."
     },
     "field": {
      "client": "Own server room or cloud?",
      "ask": "You walk through power, cooling, links and security a server room needs and compare that with renting."
     },
     "explain": "Choose one data center part and say what could go wrong without a backup for it.",
     "quiz": [
      {
       "q": "A UPS provides…",
       "o": [
        "Battery backup power",
        "Faster internet",
        "Cooling",
        "Security guards"
       ],
       "a": 0,
       "why": "It bridges short power losses."
      },
      {
       "q": "Colocation means…",
       "o": [
        "Renting space in someone else's data center",
        "Owning no equipment",
        "Moving offices",
        "Buying a cloud"
       ],
       "a": 0,
       "why": "You bring your own equipment."
      },
      {
       "q": "Redundancy is…",
       "o": [
        "Having spares so one failure does not stop service",
        "Wasting money for fun",
        "A type of cable",
        "A report"
       ],
       "a": 0,
       "why": "It removes single points of failure."
      },
      {
       "q": "Cooling matters because…",
       "o": [
        "Computers produce heat",
        "Servers like snow",
        "Cables melt in water",
        "Walls are cold"
       ],
       "a": 0,
       "why": "Heat must be removed."
      },
      {
       "q": "DCIM software tracks…",
       "o": [
        "Power, cooling and equipment",
        "Student grades",
        "Recipes",
        "Emails"
       ],
       "a": 0,
       "why": "Infrastructure management."
      }
     ],
     "cards": [
      [
       "Redundancy",
       "Spares so one failure does not stop service."
      ],
      [
       "Colocation",
       "Renting space in another's data center."
      ]
     ],
     "best": {
      "t": "What is a Data Center? (opens at 'What Exactly is a Data Center?')",
      "u": "https://www.youtube.com/watch?v=Amow8BJm5Go&t=38s",
      "by": "Google Cloud Tech",
      "tag": "Free",
      "s": "Official video from Google Cloud, opens at the data center segment.",
      "mins": 2,
      "yt": {
       "id": "Amow8BJm5Go",
       "t": "What is a Data Center?",
       "by": "Google Cloud Tech",
       "start": 38
      }
     },
     "exam": {
      "cert": "CompTIA Cloud Essentials style · technical",
      "tip": "The MDC competencies ask you to describe data center parts and design one."
     },
     "img": "media/lesson-cts1145-5-1.jpg",
     "imgAlt": "The inside of a modern equipment hall with tall metal racks in rows and soft ceiling lights",
     "refresh": "cts1145.datacenter"
    },
    {
     "t": "Power, cooling and the energy cost of AI",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "A client asks why their cloud AI feature costs more than their old website, or whether it is \"green\". Both answers come down to electricity. Every computer turns nearly all its power into heat, and a data center is mostly a machine for moving that heat away.",
     "learn": [
      {
       "h": "Where the electricity goes",
       "list": [
        "<b>Computing:</b> servers, storage and network gear.",
        "<b>Cooling:</b> moving heat out with air or liquid. Often the largest extra cost.",
        "<b>Power systems:</b> grid connections, batteries and generators for outages."
       ]
      },
      {
       "h": "One number: PUE",
       "p": [
        "<b>Power usage effectiveness (PUE)</b> = total facility energy divided by the energy used by the computing equipment. A PUE of 1.5 means that for every 1 unit used to compute, 0.5 more goes to cooling and overhead. Closer to 1.0 is better."
       ]
      },
      {
       "h": "Why AI changes the picture",
       "p": [
        "AI chips run hot and are often packed tightly, so they need more power and stronger cooling per rack. Energy agencies now track data center electricity demand as a growing share of grids. Providers publish sustainability data and carbon-free energy goals; ask for them in a client review, and do not assume."
       ]
      }
     ],
     "worked": {
      "setup": "Facility A uses 1,500 kWh in total for every 1,000 kWh its computers use. Facility B uses 1,200 kWh for the same 1,000 kWh. Which is more efficient, and what are their PUEs?",
      "steps": [
       {
        "do": "PUE of A.",
        "why": "1,500 / 1,000 = 1.5."
       },
       {
        "do": "PUE of B.",
        "why": "1,200 / 1,000 = 1.2."
       },
       {
        "do": "Compare.",
        "why": "Lower is better, so B wastes less on overhead."
       }
      ],
      "result": "B is more efficient (1.2 versus 1.5)."
     },
     "turn": {
      "q": "A facility uses 1,300 kWh in total while its computers use 1,000 kWh. What is its PUE? Type the number.",
      "a": [
       "1.3"
      ],
      "hint": "Total divided by computing energy.",
      "sol": "1.3."
     },
     "field": {
      "client": "Client asking if their AI feature is sustainable",
      "ask": "You pull the provider's published sustainability and region data, compare regions, and report honestly what is known and what is not."
     },
     "explain": "Explain PUE to a client and why running AI tends to raise the facility's power and cooling needs.",
     "quiz": [
      {
       "q": "PUE compares…",
       "o": [
        "Total facility energy with computing equipment energy",
        "Price with profit",
        "Speed with distance",
        "Users with servers"
       ],
       "a": 0,
       "why": "It measures overhead such as cooling."
      },
      {
       "q": "A PUE closer to 1.0 means…",
       "o": [
        "Less energy wasted on overhead",
        "More waste",
        "More servers",
        "A higher bill always"
       ],
       "a": 0,
       "why": "1.0 would be zero overhead."
      },
      {
       "q": "Why is cooling needed?",
       "o": [
        "Computers turn nearly all their power into heat",
        "For decoration",
        "To make them louder",
        "Because of the law of tax"
       ],
       "a": 0,
       "why": "Heat must be moved away to keep hardware safe."
      },
      {
       "q": "Why can AI workloads need more cooling?",
       "o": [
        "AI chips use a lot of power in a small space",
        "They use no power",
        "They are cold",
        "They run on batteries"
       ],
       "a": 0,
       "why": "Dense, hot hardware."
      },
      {
       "q": "Where should you find a provider's energy claims?",
       "o": [
        "In its published sustainability data, then check them",
        "Only in ads",
        "Nowhere",
        "In a rumor"
       ],
       "a": 0,
       "why": "Use official data and ask questions."
      }
     ],
     "cards": [
      [
       "PUE",
       "Total facility energy divided by computing energy; lower is better."
      ],
      [
       "Cooling",
       "Moving heat out of the building."
      ],
      [
       "Carbon-free energy",
       "Power from sources that do not emit carbon when generating."
      ]
     ],
     "best": {
      "t": "IEA · Energy and AI",
      "u": "https://www.iea.org/reports/energy-and-ai",
      "by": "International Energy Agency",
      "tag": "Official report",
      "s": "The energy agency's report on data center electricity demand. Read the summary page."
     },
     "exam": {
      "cert": "CLF-C02 · Domain 1 Cloud Concepts (24%): sustainability is part of the Well-Architected Framework",
      "tip": "Know that sustainability is one of the framework pillars."
     },
     "imgAlt": "Rows of large industrial fans and copper pipes inside a quiet, softly lit cooling hall",
     "id": "5-2",
     "img": "media/lesson-cts1145-5-2.jpg",
     "refresh": "cts1145.powercooling"
    },
    {
     "id": "5-3",
     "t": "Virtual networking and storage",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "A database accidentally reachable from the entire internet is one of the most common cloud mistakes. Virtual networking is how you stop that, and storage choices decide speed, cost and safety.",
     "learn": [
      {
       "h": "Virtual networking (AWS names)",
       "list": [
        "<b>VPC</b> (virtual private cloud): your own isolated network.",
        "<b>Subnet:</b> a slice of the network. <b>Public</b> subnets can reach the internet; <b>private</b> ones are shielded.",
        "<b>Security groups / firewall rules:</b> allow-lists saying which traffic may reach a resource.",
        "Put databases in private subnets and let only your app talk to them."
       ]
      },
      {
       "h": "Storage types",
       "list": [
        "<b>Object:</b> files and backups, very large scale (S3).",
        "<b>Block:</b> a disk attached to a server, for operating systems and databases.",
        "<b>File:</b> shared folders many servers can use."
       ]
      }
     ],
     "worked": {
      "setup": "Place a web app, its database and its image files.",
      "steps": [
       {
        "do": "Web app in a public subnet behind rules allowing web traffic only.",
        "why": "Visitors must reach it."
       },
       {
        "do": "Database in a private subnet allowing only the app.",
        "why": "It never needs the public internet."
       },
       {
        "do": "Images in object storage.",
        "why": "Files at scale."
       }
      ],
      "result": "Public front door, private back room, object storage for files."
     },
     "turn": {
      "q": "Should a database normally be in a public subnet or a private subnet? Type public or private.",
      "a": [
       "private"
      ],
      "hint": "It should not be reachable from the open internet.",
      "sol": "Private."
     },
     "field": {
      "client": "\"Is our database exposed?\"",
      "ask": "You check subnets and firewall rules, move the database private, and show the client the before and after."
     },
     "explain": "Explain a private subnet in one sentence to someone who owns a shop.",
     "quiz": [
      {
       "q": "A VPC is…",
       "o": [
        "Your own isolated network in the provider",
        "A password manager",
        "A cable",
        "A discount"
       ],
       "a": 0,
       "why": "Virtual private cloud."
      },
      {
       "q": "A database should usually be…",
       "o": [
        "In a private subnet",
        "Open to the world",
        "Without firewall rules",
        "On a laptop"
       ],
       "a": 0,
       "why": "Reduce exposure."
      },
      {
       "q": "Security group rules are…",
       "o": [
        "Allow-lists for traffic",
        "Passwords",
        "Bills",
        "Backups"
       ],
       "a": 0,
       "why": "They say what traffic is permitted."
      },
      {
       "q": "Object storage suits…",
       "o": [
        "Files and backups",
        "Operating system disks",
        "CPUs",
        "Monitors"
       ],
       "a": 0,
       "why": "S3-style storage."
      },
      {
       "q": "Block storage works like…",
       "o": [
        "A disk attached to a server",
        "A photo album",
        "A phone",
        "A web page"
       ],
       "a": 0,
       "why": "Used for OS and databases."
      }
     ],
     "cards": [
      [
       "VPC",
       "Your own isolated virtual network."
      ],
      [
       "Subnet",
       "A slice of a network; public or private."
      ]
     ],
     "best": {
      "t": "AWS · What is Amazon VPC?",
      "u": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Official intro to virtual networks on AWS.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 23311,
       "end": 24619,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know VPC, subnets, security groups and the main storage types."
     },
     "img": "media/lesson-cts1145-5-3.jpg",
     "imgAlt": "A tidy bundle of thin cables fanning out of a wall panel into three separate colored conduit tubes",
     "refresh": "cts1145.vnet"
    },
    {
     "t": "DNS and load balancers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "A client types the address of their new site and nothing loads. Or the site works but slows to a crawl on sale day. The first is often DNS, the second is often about spreading load. Both are small ideas that explain a lot.",
     "learn": [
      {
       "h": "DNS: the phone book",
       "p": [
        "Computers find each other by numbers (IP addresses). <b>DNS (the Domain Name System)</b> turns a name like <code>gallery.example</code> into the right number. Cloud providers offer DNS services (AWS calls its service Route 53)."
       ],
       "list": [
        "<b>A record:</b> name to an IPv4 address.",
        "<b>CNAME:</b> one name pointing to another name.",
        "<b>TTL (time to live):</b> how long others may remember the answer. A long TTL means a change spreads slowly."
       ]
      },
      {
       "h": "Load balancer: the host at the door",
       "p": [
        "A <b>load balancer</b> sits in front of several servers and sends each request to a healthy one. It runs <b>health checks</b> and stops sending traffic to a server that fails."
       ],
       "list": [
        "Spreads work so no server is overwhelmed.",
        "Removes a failed server from rotation.",
        "Lets you add or remove servers without changing the public address."
       ]
      },
      {
       "h": "Together",
       "p": [
        "DNS sends people to the load balancer's name; the load balancer spreads them across servers, ideally in two zones."
       ]
      }
     ],
     "worked": {
      "setup": "A client moves their site to a new server and changes the DNS record. Some visitors still see the old site for hours. Why, and what should have been done first?",
      "steps": [
       {
        "do": "Look at the old record's TTL.",
        "why": "It was 24 hours, so other networks remembered the old answer for up to a day."
       },
       {
        "do": "What to do before a move.",
        "why": "Lower the TTL (say to 5 minutes) a day ahead."
       },
       {
        "do": "After the move.",
        "why": "Change the record, wait out the short TTL, then raise it again."
       }
      ],
      "result": "A long TTL caused the lag. Lower it before moving."
     },
     "turn": {
      "q": "A server fails its health check. Does the load balancer keep it in rotation or remove it? Type keep or remove.",
      "a": [
       "remove",
       "removeit"
      ],
      "hint": "It should not send customers to a broken server.",
      "sol": "It removes the server from rotation until it passes again."
     },
     "field": {
      "client": "Site moving to the cloud before a holiday sale",
      "ask": "You lower the DNS TTL the day before, put two servers behind a load balancer across two zones, and test by switching one off."
     },
     "explain": "Explain DNS and a load balancer using a phone book and a restaurant host.",
     "quiz": [
      {
       "q": "DNS turns…",
       "o": [
        "Names into IP addresses",
        "Videos into text",
        "Prices into names",
        "Users into servers"
       ],
       "a": 0,
       "why": "It is the internet's phone book."
      },
      {
       "q": "A load balancer does what?",
       "o": [
        "Spreads requests across healthy servers",
        "Stores passwords",
        "Writes code",
        "Cools the room"
       ],
       "a": 0,
       "why": "That keeps any one server from being overwhelmed."
      },
      {
       "q": "TTL in DNS is…",
       "o": [
        "How long an answer may be remembered",
        "A type of server",
        "A bill",
        "A user"
       ],
       "a": 0,
       "why": "A long TTL slows the spread of changes."
      },
      {
       "q": "What do health checks let a load balancer do?",
       "o": [
        "Stop sending traffic to a failed server",
        "Raise the price",
        "Rename servers",
        "Delete data"
       ],
       "a": 0,
       "why": "Unhealthy servers are taken out of rotation."
      },
      {
       "q": "Before moving a site, you should…",
       "o": [
        "Lower the DNS TTL ahead of time",
        "Raise it to a week",
        "Delete the domain",
        "Do nothing"
       ],
       "a": 0,
       "why": "A short TTL makes the switch faster."
      }
     ],
     "cards": [
      [
       "DNS",
       "Translates names into IP addresses."
      ],
      [
       "TTL",
       "How long a DNS answer may be cached."
      ],
      [
       "Load balancer",
       "Spreads requests across healthy servers."
      ]
     ],
     "best": {
      "t": "IBM Technology · What is a Load Balancer?",
      "u": "https://www.youtube.com/watch?v=sCR3SAVdyCc",
      "by": "IBM Technology",
      "tag": "Free",
      "s": "An 8-minute video with clear diagrams.",
      "mins": 8,
      "yt": {
       "id": "sCR3SAVdyCc",
       "t": "What is a Load Balancer?",
       "by": "IBM Technology",
       "start": 0
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know the names of AWS's DNS service (Route 53) and load balancing service (Elastic Load Balancing)."
     },
     "imgAlt": "A friendly host at the entrance of a busy waterfront restaurant directing guests to different tables",
     "id": "5-4",
     "img": "media/lesson-cts1145-5-4.jpg",
     "refresh": "cts1145.dnslb"
    },
    {
     "t": "High availability and auto-scaling",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "A shop's site must survive a server failing at 7 p.m. on a Friday and a burst of ten times the usual visitors during a sale. High availability handles the first, auto-scaling the second, and they share the same building blocks.",
     "learn": [
      {
       "h": "High availability (HA)",
       "p": [
        "<b>High availability</b> means designing so that one failure does not take the service down."
       ],
       "list": [
        "No single point of failure: at least two of everything that matters.",
        "Spread across two or more Availability Zones.",
        "Health checks and automatic replacement of failed servers.",
        "Keep state (data, sessions) in a shared service, not on one server's disk."
       ]
      },
      {
       "h": "Scaling",
       "list": [
        "<b>Scale up (vertical):</b> a bigger server. Simple, but it has a ceiling and usually a restart.",
        "<b>Scale out (horizontal):</b> more servers. Needs a load balancer, and goes much further.",
        "<b>Auto-scaling:</b> rules add servers when load rises (for example CPU above 60%) and remove them when it falls, so you stop paying for idle capacity."
       ]
      },
      {
       "h": "Limits",
       "p": [
        "Set a minimum (for resilience) and a maximum (so a bug or an attack cannot run up the bill). Test the rules before the sale, not during it."
       ]
      }
     ],
     "worked": {
      "setup": "A shop normally needs 2 servers, and 10 on sale day. Each server costs $0.10 an hour. Compare running 10 all day with auto-scaling that uses 10 for 4 hours and 2 for the other 20.",
      "steps": [
       {
        "do": "Always 10 servers for 24 hours.",
        "why": "10 x 24 x $0.10 = $24."
       },
       {
        "do": "Auto-scaling.",
        "why": "10 x 4 x 0.10 = $4, plus 2 x 20 x 0.10 = $4, so $8."
       },
       {
        "do": "Add the safety point.",
        "why": "A maximum of 12 servers means a runaway rule cannot cost more than $28.80 a day."
       }
      ],
      "result": "$8 versus $24 for the same peak performance."
     },
     "turn": {
      "q": "Adding more servers behind a load balancer is called scaling what: up or out? Type one word.",
      "a": [
       "out"
      ],
      "hint": "Horizontal scaling.",
      "sol": "Out (horizontal scaling)."
     },
     "field": {
      "client": "Shop planning a big sale",
      "ask": "You spread servers across two zones, define auto-scaling rules with a minimum and a maximum, and run a load test the week before."
     },
     "explain": "Explain the difference between high availability and auto-scaling to a shop owner, with one example of each.",
     "quiz": [
      {
       "q": "High availability means…",
       "o": [
        "One failure does not take the service down",
        "The bill is zero",
        "Only one server exists",
        "Nobody can log in"
       ],
       "a": 0,
       "why": "It removes single points of failure."
      },
      {
       "q": "Scaling out means…",
       "o": [
        "Adding more servers",
        "Buying a bigger one",
        "Turning servers off forever",
        "Deleting data"
       ],
       "a": 0,
       "why": "Horizontal scaling."
      },
      {
       "q": "Auto-scaling helps you…",
       "o": [
        "Match capacity to demand and avoid paying for idle servers",
        "Skip testing",
        "Remove the load balancer",
        "Ignore costs"
       ],
       "a": 0,
       "why": "It adds and removes capacity by rule."
      },
      {
       "q": "Why set a maximum on auto-scaling?",
       "o": [
        "So a bug or attack cannot run up the bill",
        "To make the site slower on purpose",
        "It is required by law",
        "To hide servers"
       ],
       "a": 0,
       "why": "Caps protect your budget."
      },
      {
       "q": "Where should shared data live in a scaled-out app?",
       "o": [
        "In a shared service, not on one server's disk",
        "On each server separately",
        "On paper",
        "Nowhere"
       ],
       "a": 0,
       "why": "Servers must be replaceable."
      }
     ],
     "cards": [
      [
       "High availability",
       "Design with no single point of failure."
      ],
      [
       "Scale out",
       "Add more servers (horizontal)."
      ],
      [
       "Auto-scaling",
       "Rules that add and remove servers with demand."
      ]
     ],
     "best": {
      "t": "AWS · What is Amazon EC2 Auto Scaling?",
      "u": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Official overview of groups, minimum and maximum sizes, and scaling.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 7930,
       "end": 9332,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know elasticity, Auto Scaling, load balancing and multi-AZ designs by name."
     },
     "imgAlt": "Identical wooden boats being added one by one along a long pier as evening crowds arrive",
     "id": "5-5",
     "img": "media/lesson-cts1145-5-5.jpg",
     "refresh": "cts1145.haautoscale"
    },
    {
     "t": "Serverless",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 25,
     "why": "A client's tiny web form gets forty submissions a day. A server running 24 hours just to wait for them is silly. \"Serverless\" runs your code only when a request arrives and bills for that time only.",
     "learn": [
      {
       "h": "What serverless means",
       "p": [
        "There are still servers, but the provider runs them. You hand over a small piece of code (a <b>function</b>) and say what should trigger it. The provider starts it, runs it, and stops it. Example: AWS Lambda; Azure Functions is the Microsoft equivalent."
       ]
      },
      {
       "h": "Good fit",
       "list": [
        "Small jobs triggered by events: a form submission, a new file, a schedule.",
        "Traffic that is unpredictable or often zero.",
        "Pay only for run time, so idle costs almost nothing."
       ]
      },
      {
       "h": "Trade-offs",
       "list": [
        "Each run has a time limit (check the current limit in the provider's docs).",
        "A first run after a pause can be slower (a \"cold start\").",
        "Harder to debug locally, and you are tied to the provider's event system.",
        "Not for long-running, steady heavy work, where a normal server can cost less."
       ]
      },
      {
       "h": "Serverless in an AI app",
       "p": [
        "A common pattern: a function receives a request, calls a model service, and returns the answer. The API key lives in a secrets service, never in the function's code."
       ]
      }
     ],
     "worked": {
      "setup": "A function runs 100,000 times a month, 200 ms each. A provider charges a small fee per million requests plus a fee per second of run time. Is a 24/7 server probably cheaper or dearer than this?",
      "steps": [
       {
        "do": "Total run time.",
        "why": "100,000 x 0.2 s = 20,000 seconds, about 5.6 hours of compute a month."
       },
       {
        "do": "Compare with a server.",
        "why": "A server runs 730 hours a month whether busy or not."
       },
       {
        "do": "Conclude.",
        "why": "For light, bursty work you pay for 5.6 hours instead of 730."
       }
      ],
      "result": "Serverless is probably much cheaper here. Check the provider's price page for the real numbers."
     },
     "turn": {
      "q": "In serverless computing, do you manage the servers yourself? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "The provider runs them.",
      "sol": "No. The provider manages the servers; you supply the code."
     },
     "field": {
      "client": "Owner with a small contact form and an AI reply",
      "ask": "You build it as a function with a secrets-managed key and a budget alert, and explain the cold-start trade-off."
     },
     "explain": "Explain serverless to someone with a food truck: when would it save money, and when would a normal server be better?",
     "quiz": [
      {
       "q": "Serverless means…",
       "o": [
        "The provider runs the servers and you supply small pieces of code",
        "There are no computers",
        "You own the servers",
        "It is free"
       ],
       "a": 0,
       "why": "Servers exist, but you do not manage them."
      },
      {
       "q": "A good fit for serverless is…",
       "o": [
        "A small job triggered by an event, with uneven traffic",
        "A heavy 24/7 job",
        "A job that never ends",
        "Long video rendering all day"
       ],
       "a": 0,
       "why": "Pay for run time only."
      },
      {
       "q": "What is a cold start?",
       "o": [
        "A slower first run after the function was idle",
        "A power outage",
        "A discount",
        "A password"
       ],
       "a": 0,
       "why": "The provider must prepare the environment."
      },
      {
       "q": "Where should the function's API key live?",
       "o": [
        "In a secrets service, not in the code",
        "In the function's code",
        "In an email",
        "On a sticky note"
       ],
       "a": 0,
       "why": "Secrets never go in code."
      },
      {
       "q": "Which AWS service is the example in this lesson?",
       "o": [
        "AWS Lambda",
        "Route 53",
        "CloudWatch",
        "IAM"
       ],
       "a": 0,
       "why": "Lambda runs functions on demand."
      }
     ],
     "cards": [
      [
       "Serverless",
       "Provider runs the servers; you supply code that runs on demand."
      ],
      [
       "Function",
       "A small piece of code triggered by an event."
      ],
      [
       "Cold start",
       "Slower first run after idle."
      ]
     ],
     "best": {
      "t": "IBM Technology · What is Serverless?",
      "u": "https://www.youtube.com/watch?v=vxJobGtqKVM",
      "by": "IBM Technology",
      "tag": "Free",
      "s": "A 7-minute video explaining it in plain terms.",
      "mins": 7,
      "yt": {
       "id": "vxJobGtqKVM",
       "t": "What is Serverless?",
       "by": "IBM Technology",
       "start": 0
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know that AWS Lambda is serverless compute and that you pay for the compute time used."
     },
     "imgAlt": "A food truck window lit only when a customer arrives, a quiet empty street behind it at dusk",
     "id": "5-6",
     "img": "media/lesson-cts1145-5-6.jpg",
     "refresh": "cts1145.serverless"
    },
    {
     "id": "5-7",
     "t": "Monitoring, scripting, ITIL and troubleshooting",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Operations",
     "lanes": [
      "I"
     ],
     "mins": 30,
     "why": "Systems break at bad times. Teams that measure, automate and follow a clear process fix things in minutes. Teams that do not spend a night guessing.",
     "learn": [
      {
       "h": "Monitoring",
       "p": [
        "<b>Monitoring</b> collects numbers (metrics) and records (logs) from your systems and raises an <b>alarm</b> when something looks wrong. In AWS, CloudWatch does this."
       ]
      },
      {
       "h": "Scripting and configuration",
       "p": [
        "Do repeat tasks with scripts or <b>infrastructure as code</b> (a file describing what to build) instead of clicking, so the work is repeatable, reviewable and fast. The AWS CLI is a command-line tool for this."
       ]
      },
      {
       "h": "ITIL and service management",
       "p": [
        "<b>ITIL</b> is a widely used framework for IT service management, a set of practices for running IT as a service. Three terms to know: an <b>incident</b> is an unplanned interruption, a <b>problem</b> is the underlying cause of one or more incidents, and a <b>change</b> is a planned modification. Changes follow an approval process so they do not cause new incidents."
       ]
      },
      {
       "h": "A troubleshooting routine",
       "list": [
        "What changed recently?",
        "What does the monitoring and the log say?",
        "Reproduce it, change one thing at a time, write down what you tried.",
        "Fix, confirm, and record the cause."
       ]
      }
     ],
     "worked": {
      "setup": "The website is slow since this morning.",
      "steps": [
       {
        "do": "Ask what changed.",
        "why": "A deploy at 8 a.m. is a likely suspect."
       },
       {
        "do": "Check the metrics and logs for that time.",
        "why": "Facts instead of guesses."
       },
       {
        "do": "Roll back or fix one thing, then recheck.",
        "why": "One change at a time."
       }
      ],
      "result": "Cause found, fix confirmed, notes recorded."
     },
     "turn": {
      "q": "In ITIL language, is an unplanned interruption a problem, an incident or a change? Type one.",
      "a": [
       "incident"
      ],
      "hint": "Unplanned interruption.",
      "sol": "Incident. A problem is the underlying cause, and a change is planned."
     },
     "field": {
      "client": "Slow site at 2 a.m.",
      "ask": "You use alarms and logs to find the change that broke it, roll back, and write a short incident record."
     },
     "explain": "Why do we change only one thing at a time while troubleshooting?",
     "quiz": [
      {
       "q": "An incident is…",
       "o": [
        "An unplanned interruption",
        "A planned upgrade",
        "A type of server",
        "A bill"
       ],
       "a": 0,
       "why": "ITIL term."
      },
      {
       "q": "A problem is…",
       "o": [
        "The underlying cause of incidents",
        "A planned change",
        "A password",
        "A region"
       ],
       "a": 0,
       "why": "Root cause."
      },
      {
       "q": "A change is…",
       "o": [
        "A planned modification",
        "An outage",
        "A bug report",
        "A password reset only"
       ],
       "a": 0,
       "why": "Changes are planned and approved."
      },
      {
       "q": "Monitoring raises an alarm when…",
       "o": [
        "A metric crosses a threshold you set",
        "It feels like it",
        "Never",
        "On weekends only"
       ],
       "a": 0,
       "why": "Alarms are rule-based."
      },
      {
       "q": "Infrastructure as code gives you…",
       "o": [
        "Repeatable, reviewable builds",
        "Random servers",
        "Slower work",
        "No history"
       ],
       "a": 0,
       "why": "Code can be versioned and reviewed."
      }
     ],
     "cards": [
      [
       "Incident",
       "Unplanned interruption."
      ],
      [
       "Problem",
       "Root cause of incidents."
      ],
      [
       "Change",
       "Planned modification."
      ]
     ],
     "best": {
      "t": "AWS · What is Amazon CloudWatch?",
      "u": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Official overview of metrics, logs and alarms on AWS.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 37037,
       "end": 37870,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know that CloudWatch monitors and that scripts or infrastructure as code make work repeatable."
     },
     "img": "media/lesson-cts1145-5-7.jpg",
     "imgAlt": "A mechanic's hands pointing a small flashlight into an open panel",
     "refresh": "cts1145.monitoring"
    },
    {
     "t": "DevOps, CI/CD and infrastructure as code",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Operations",
     "lanes": [
      "I",
      "S"
     ],
     "mins": 30,
     "why": "A client's last update took a weekend, three people and a lot of crossed fingers. The fix is not working harder. It is making releases boring: tested automatically, repeatable, and described in files.",
     "learn": [
      {
       "h": "DevOps in one sentence",
       "p": [
        "<b>DevOps</b> is the habit of building, testing, releasing and running software as one team with shared automation, instead of passing it between people in a chain."
       ]
      },
      {
       "h": "CI/CD",
       "list": [
        "<b>Continuous integration (CI):</b> every change is merged often and tested automatically.",
        "<b>Continuous delivery or deployment (CD):</b> passing changes are released through the same steps every time, sometimes with a human approval.",
        "A <b>pipeline</b> is the automated list of steps: build, test, scan, deploy."
       ]
      },
      {
       "h": "Infrastructure as code (IaC)",
       "p": [
        "Instead of clicking through a console, you describe servers, networks and permissions in text files and let a tool create them. Examples: AWS CloudFormation, Azure Bicep, Terraform."
       ],
       "list": [
        "Repeatable: the same file builds the same setup again.",
        "Reviewable: changes are visible in Git.",
        "Recoverable: rebuild after a disaster from the files.",
        "Never put secrets in the files."
       ]
      }
     ],
     "worked": {
      "setup": "A client rebuilt a test server by hand and got it slightly different each time. Describe the IaC fix.",
      "steps": [
       {
        "do": "Write the setup in a file.",
        "why": "Server size, network and permissions are listed once."
       },
       {
        "do": "Store it in Git.",
        "why": "Every change is a visible, reviewable commit."
       },
       {
        "do": "Run it through a pipeline.",
        "why": "The same steps create the server each time, and a failed test stops the release."
       }
      ],
      "result": "Same file, same result, with history. Differences between environments disappear."
     },
     "turn": {
      "q": "Describing servers and networks in text files so a tool can create them is called infrastructure as what? Type one word.",
      "a": [
       "code"
      ],
      "hint": "IaC.",
      "sol": "Code. Infrastructure as code."
     },
     "field": {
      "client": "Team whose releases take a weekend",
      "ask": "You put the setup in IaC files and the release steps in a pipeline, so a release becomes one reviewed change and one button."
     },
     "explain": "Explain CI/CD and IaC to a non-technical manager using the idea of a recipe and an assembly line.",
     "quiz": [
      {
       "q": "CI means…",
       "o": [
        "Merging and testing changes often and automatically",
        "Closing invoices",
        "Cloud insurance",
        "Copying images"
       ],
       "a": 0,
       "why": "Continuous integration."
      },
      {
       "q": "A pipeline is…",
       "o": [
        "An automated list of steps from change to release",
        "A water pipe",
        "A kind of server",
        "A bill"
       ],
       "a": 0,
       "why": "Build, test, scan, deploy."
      },
      {
       "q": "Infrastructure as code lets you…",
       "o": [
        "Build the same setup again from a file",
        "Skip testing",
        "Avoid Git",
        "Hide costs"
       ],
       "a": 0,
       "why": "Files make setups repeatable."
      },
      {
       "q": "Which is an IaC tool?",
       "o": [
        "AWS CloudFormation",
        "Route 53 hosted zone",
        "A spreadsheet",
        "A load balancer"
       ],
       "a": 0,
       "why": "CloudFormation describes AWS resources in templates."
      },
      {
       "q": "What must never be put into IaC files?",
       "o": [
        "Secrets such as passwords and keys",
        "Server sizes",
        "Network layout",
        "Tags"
       ],
       "a": 0,
       "why": "Use a secrets service."
      }
     ],
     "cards": [
      [
       "DevOps",
       "Building and running software as one team with shared automation."
      ],
      [
       "CI/CD",
       "Test and release changes automatically through a pipeline."
      ],
      [
       "IaC",
       "Describing infrastructure in files that a tool applies."
      ]
     ],
     "best": {
      "t": "IBM Technology · What is Infrastructure as Code?",
      "u": "https://www.youtube.com/watch?v=zWw2wuiKd5o",
      "by": "IBM Technology",
      "tag": "Free",
      "s": "A 9-minute video on writing infrastructure as files.",
      "mins": 9,
      "yt": {
       "id": "zWw2wuiKd5o",
       "t": "What is Infrastructure as Code?",
       "by": "IBM Technology",
       "start": 0
      }
     },
     "exam": {
      "cert": "CLF-C02 · Domain 3 Cloud Technology and Services (34%)",
      "tip": "Know that CloudFormation provisions resources from templates and that automation reduces errors."
     },
     "imgAlt": "A tidy assembly line of identical brass keys passing under a lamp, one inspector's hand at the end",
     "id": "5-8",
     "img": "media/lesson-cts1145-5-8.jpg",
     "refresh": "cts1145.devopsiac"
    }
   ],
   "sum": "Inside a data center, power and cooling, virtual networking and storage, DNS and load balancers, high availability and auto-scaling, serverless, monitoring and troubleshooting, and DevOps with infrastructure as code.",
   "learn": [
    {
     "h": "Keeping it running",
     "p": [
      "Cloud still runs in buildings with power and cooling. This unit covers the pieces underneath, and the habits (monitoring, automation, repeatable releases) that keep a service up."
     ]
    }
   ],
   "fde": "You design for failure, watch the system, and make releases boring.",
   "teach": "Explain high availability and auto-scaling to a shop owner in 5 sentences.",
   "terms": [
    [
     "Redundancy",
     "Spares so one failure does not stop service."
    ],
    [
     "Colocation",
     "Renting space in another's data center."
    ],
    [
     "PUE",
     "Total facility energy divided by computing energy; lower is better."
    ],
    [
     "Cooling",
     "Moving heat out of the building."
    ],
    [
     "VPC",
     "Your own isolated virtual network."
    ],
    [
     "Subnet",
     "A slice of a network; public or private."
    ],
    [
     "DNS",
     "Translates names into IP addresses."
    ],
    [
     "TTL",
     "How long a DNS answer may be cached."
    ]
   ],
   "res": [
    {
     "t": "What is a Data Center? (opens at 'What Exactly is a Data Center?')",
     "u": "https://www.youtube.com/watch?v=Amow8BJm5Go&t=38s",
     "s": "Google Cloud Tech",
     "tag": "Free"
    },
    {
     "t": "IEA · Energy and AI",
     "u": "https://www.iea.org/reports/energy-and-ai",
     "s": "International Energy Agency",
     "tag": "Official report"
    },
    {
     "t": "AWS · What is Amazon VPC?",
     "u": "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "IBM Technology · What is a Load Balancer?",
     "u": "https://www.youtube.com/watch?v=sCR3SAVdyCc",
     "s": "IBM Technology",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A UPS provides…",
     "o": [
      "Battery backup power",
      "Faster internet",
      "Cooling",
      "Security guards"
     ],
     "a": 0,
     "why": "It bridges short power losses."
    },
    {
     "q": "PUE compares…",
     "o": [
      "Total facility energy with computing equipment energy",
      "Price with profit",
      "Speed with distance",
      "Users with servers"
     ],
     "a": 0,
     "why": "It measures overhead such as cooling."
    },
    {
     "q": "A VPC is…",
     "o": [
      "Your own isolated network in the provider",
      "A password manager",
      "A cable",
      "A discount"
     ],
     "a": 0,
     "why": "Virtual private cloud."
    },
    {
     "q": "DNS turns…",
     "o": [
      "Names into IP addresses",
      "Videos into text",
      "Prices into names",
      "Users into servers"
     ],
     "a": 0,
     "why": "It is the internet's phone book."
    },
    {
     "q": "High availability means…",
     "o": [
      "One failure does not take the service down",
      "The bill is zero",
      "Only one server exists",
      "Nobody can log in"
     ],
     "a": 0,
     "why": "It removes single points of failure."
    }
   ]
  },
  {
   "id": "pro",
   "title": "Professional skills",
   "lanes": [
    "L"
   ],
   "lessons": [
    {
     "id": "6-1",
     "t": "Incident logging and documentation",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Communication",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "Three weeks after an outage, nobody remembers what happened. A good incident record lets the next person fix it faster and lets the client see you handled it professionally.",
     "learn": [
      {
       "h": "What to record in an incident log",
       "list": [
        "<b>When</b> it started, when it was noticed, when it ended.",
        "<b>What</b> the users saw, in their words.",
        "<b>Impact:</b> who and how many were affected.",
        "<b>Actions taken</b>, in order, with times.",
        "<b>Cause</b> (or \"unknown so far\") and the <b>follow-up</b> to prevent a repeat."
       ]
      },
      {
       "h": "Writing tips",
       "list": [
        "Facts first, opinions labeled as opinions.",
        "No blame. Describe what happened and what to change.",
        "Write it while it is fresh."
       ]
      }
     ],
     "worked": {
      "setup": "Turn this into a record: \"the site was broken, I restarted something, it came back.\"",
      "steps": [
       {
        "do": "Add times and who saw it.",
        "why": "Specifics make it useful."
       },
       {
        "do": "List exactly what you restarted.",
        "why": "The next person can repeat or avoid it."
       },
       {
        "do": "Add a follow-up: add an alarm so it is caught sooner.",
        "why": "Prevention."
       }
      ],
      "result": "A record someone else could act on."
     },
     "turn": {
      "q": "Should an incident record assign blame or describe what happened and what to change? Type blame or describe.",
      "a": [
       "describe"
      ],
      "hint": "Good teams stay blameless.",
      "sol": "Describe what happened and what to change."
     },
     "field": {
      "client": "Post-incident note",
      "ask": "You send a one-page incident record within a day: timeline, impact, cause, fix, follow-up."
     },
     "explain": "Why is writing the record while events are fresh better than writing it a week later?",
     "quiz": [
      {
       "q": "An incident record should list actions…",
       "o": [
        "In order with times",
        "Randomly",
        "Only the final one",
        "Never"
       ],
       "a": 0,
       "why": "A timeline is the core."
      },
      {
       "q": "Impact means…",
       "o": [
        "Who and how many were affected",
        "The color of the alert",
        "The server brand",
        "Your mood"
       ],
       "a": 0,
       "why": "It shows the size of the problem."
      },
      {
       "q": "Good incident writing is…",
       "o": [
        "Factual and blameless",
        "Angry",
        "Vague",
        "Secret"
       ],
       "a": 0,
       "why": "Focus on fixes, not fault."
      },
      {
       "q": "A follow-up item should aim to…",
       "o": [
        "Prevent a repeat or catch it sooner",
        "Hide the incident",
        "Change nothing",
        "Assign punishment"
       ],
       "a": 0,
       "why": "Learning is the goal."
      },
      {
       "q": "When should you write the record?",
       "o": [
        "While events are fresh",
        "After a month",
        "Never",
        "Only if asked twice"
       ],
       "a": 0,
       "why": "Memory fades."
      }
     ],
     "cards": [
      [
       "Timeline",
       "Ordered list of what happened and when."
      ]
     ],
     "best": {
      "t": "Postmortem culture: learning from failure",
      "u": "https://sre.google/sre-book/postmortem-culture/",
      "by": "Google SRE Book",
      "tag": "Official",
      "s": "Official page. Open it after this lesson.",
      "mins": 15
     },
     "exam": {
      "cert": "CompTIA Cloud Essentials style · workplace skills",
      "tip": "MDC competency 8 covers incident logging, communication and documentation."
     },
     "img": "media/lesson-cts1145-6-1.jpg",
     "imgAlt": "An open leather notebook with a pen lying across a blank ruled page on a desk",
     "refresh": "cts1145.incidentlog"
    },
    {
     "id": "6-2",
     "t": "Licensing, IP and codes of conduct",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Communication",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "Using the wrong software license, or copying code you do not have rights to, can create legal trouble for a client. And how you treat client data and colleagues decides whether you are trusted with more.",
     "learn": [
      {
       "h": "Licensing",
       "p": [
        "A <b>license</b> is the permission to use software or content, and its terms. Commercial software may count per user, per machine or per use. Open-source licenses differ: some let you do almost anything, others require you to share changes. Always read the license before you reuse code."
       ]
      },
      {
       "h": "Intellectual property (IP)",
       "p": [
        "IP is creations that someone owns: code, designs, writing, images. Do not copy what you do not have the right to use. Know who owns the work you produce for a client, and put it in the contract."
       ]
      },
      {
       "h": "Professional conduct",
       "list": [
        "Keep client information confidential.",
        "Be honest about what you did and did not check.",
        "Give credit to sources and teammates.",
        "Follow the employer's and the client's written rules."
       ]
      }
     ],
     "worked": {
      "setup": "You find useful code on the internet with no license stated.",
      "steps": [
       {
        "do": "Look for a license file or statement.",
        "why": "No license usually means you do not have permission to reuse it."
       },
       {
        "do": "Ask the author or find an alternative with a clear license.",
        "why": "Safe options."
       },
       {
        "do": "Record where your code came from.",
        "why": "Traceable sources."
       }
      ],
      "result": "Don't use it until the license is clear."
     },
     "turn": {
      "q": "If code has no license stated, do you usually have permission to reuse it? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Permission has to be given.",
      "sol": "No. Without a license you usually do not have permission."
     },
     "field": {
      "client": "Whose code is this?",
      "ask": "You document sources and licenses of every library in the project and state who owns the delivered work."
     },
     "explain": "Why should you check a license before copying code into a client's project?",
     "quiz": [
      {
       "q": "A software license is…",
       "o": [
        "Permission to use it under certain terms",
        "A password",
        "A bill",
        "A cable"
       ],
       "a": 0,
       "why": "Terms define what you may do."
      },
      {
       "q": "Code with no stated license generally means…",
       "o": [
        "You lack clear permission to reuse it",
        "Free for everything",
        "Public domain automatically",
        "Safe to sell"
       ],
       "a": 0,
       "why": "Check or ask."
      },
      {
       "q": "Client information should be…",
       "o": [
        "Kept confidential",
        "Posted online",
        "Shared with friends",
        "Printed and left out"
       ],
       "a": 0,
       "why": "Trust depends on it."
      },
      {
       "q": "IP refers to…",
       "o": [
        "Creations someone owns",
        "Internet providers",
        "Interest payments",
        "Input ports"
       ],
       "a": 0,
       "why": "Intellectual property."
      },
      {
       "q": "Where should ownership of delivered work be stated?",
       "o": [
        "In the contract",
        "Nowhere",
        "In a rumor",
        "On a sticky note"
       ],
       "a": 0,
       "why": "Put it in writing."
      }
     ],
     "cards": [
      [
       "License",
       "Permission and terms for using software or content."
      ],
      [
       "IP",
       "Creations someone owns."
      ]
     ],
     "exam": {
      "cert": "CompTIA Cloud Essentials style · workplace skills",
      "tip": "Know licensing types in general terms and the importance of confidentiality."
     },
     "img": "media/lesson-cts1145-6-2.jpg",
     "imgAlt": "A stack of printed pages with a paper clip and a pen on a clean wooden desk",
     "refresh": "cts1145.licensing",
     "best": {
      "t": "Choose an open source license",
      "u": "https://choosealicense.com/",
      "by": "GitHub (Choose a License)",
      "tag": "Official",
      "s": "Official page. Open it after this lesson.",
      "mins": 10
     }
    },
    {
     "t": "Explaining cloud to non-technical people",
     "tags": [
      "FDE"
     ],
     "skill": "Communication",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "why": "The owner approves the budget and has never heard of an availability zone. If you cannot explain a cloud decision in plain words in two minutes, it will not get approved, however good it is.",
     "learn": [
      {
       "h": "A four-part answer",
       "list": [
        "<b>The answer first:</b> \"I recommend X.\"",
        "<b>Why, in their terms:</b> money saved, risk reduced, time gained.",
        "<b>What it costs and what could go wrong:</b> one number, one risk, and what you will do about it.",
        "<b>What you need from them:</b> one decision or one piece of access."
       ]
      },
      {
       "h": "Pictures that work",
       "list": [
        "Cloud = renting a car versus owning one: you pay for use, someone else maintains it.",
        "Regions and zones = branch offices in different buildings so one fire does not close everything.",
        "Shared responsibility = a landlord secures the building, you lock your own door.",
        "Auto-scaling = hiring more cashiers as the line grows, and sending them home when it shrinks."
       ]
      },
      {
       "h": "What to leave out",
       "p": [
        "Product names, acronyms and settings, unless they ask. Keep a short list of terms in the back pocket for the follow-up question."
       ]
      }
     ],
     "worked": {
      "setup": "Explain to a gallery owner why her site should run in two zones.",
      "steps": [
       {
        "do": "Answer.",
        "why": "\"I recommend running your site in two separate buildings.\""
       },
       {
        "do": "Why.",
        "why": "\"If one building has a problem, your customers still see the site.\""
       },
       {
        "do": "Cost and risk.",
        "why": "\"About $15 more a month. The risk is a small delay if both buildings fail, which is very rare.\""
       },
       {
        "do": "Ask.",
        "why": "\"May I add it to the plan?\""
       }
      ],
      "result": "Four sentences, no jargon, one clear decision."
     },
     "turn": {
      "q": "In the four-part answer, what comes first: the answer, or the technical detail? Type answer or detail.",
      "a": [
       "answer",
       "theanswer"
      ],
      "hint": "Lead with the recommendation.",
      "sol": "The answer. Start with what you recommend."
     },
     "field": {
      "client": "Owner or board member with no technical background",
      "ask": "You open with the recommendation, give the cost and one risk, and end with the single decision you need."
     },
     "explain": "Write your own 4-sentence explanation of why a client should store backups in a second region, with no technical words.",
     "quiz": [
      {
       "q": "A good explanation to an owner starts with…",
       "o": [
        "The recommendation",
        "The history of servers",
        "A list of settings",
        "An apology"
       ],
       "a": 0,
       "why": "Answer first."
      },
      {
       "q": "Which picture explains shared responsibility?",
       "o": [
        "A landlord secures the building and you lock your own door",
        "A car with no wheels",
        "A sunny day",
        "A race"
       ],
       "a": 0,
       "why": "Each side secures its own part."
      },
      {
       "q": "What should you leave out unless asked?",
       "o": [
        "Product names and acronyms",
        "The cost",
        "The risk",
        "The recommendation"
       ],
       "a": 0,
       "why": "Plain words persuade more."
      },
      {
       "q": "The last part of the answer should be…",
       "o": [
        "The one decision or access you need",
        "A pile of options",
        "A joke",
        "Nothing"
       ],
       "a": 0,
       "why": "End with a clear ask."
      },
      {
       "q": "How many numbers and risks should you usually give?",
       "o": [
        "One number and one main risk, with your plan for it",
        "Twenty",
        "None",
        "Only risks"
       ],
       "a": 0,
       "why": "Short and specific is easier to approve."
      }
     ],
     "cards": [
      [
       "Four-part answer",
       "Answer, why, cost and risk, ask."
      ],
      [
       "Analogy",
       "A familiar picture for an unfamiliar idea."
      ],
      [
       "Plain words",
       "No jargon unless the listener asks."
      ]
     ],
     "best": {
      "t": "Google for Developers · Technical Writing",
      "u": "https://developers.google.com/tech-writing",
      "by": "Google",
      "tag": "Free",
      "s": "Free official writing courses. The first one is the quickest way to write clearly."
     },
     "exam": {
      "cert": "CompTIA Cloud Essentials style (communicating the business case)",
      "tip": "Be able to state a benefit, a cost and a risk in one sentence each."
     },
     "imgAlt": "Two people at a waterfront cafe table, one sketching a simple diagram on a napkin, the other nodding",
     "id": "6-3",
     "img": "media/lesson-cts1145-6-3.jpg",
     "refresh": "cts1145.explainplain"
    }
   ],
   "sum": "Incident logging and documentation, licensing, intellectual property and codes of conduct, and explaining cloud to non-technical people.",
   "learn": [
    {
     "h": "The soft skills that win clients",
     "p": [
      "Clear records, respect for licenses and plain-spoken explanations are what make technical work trusted."
     ]
    }
   ],
   "fde": "Notes, licenses and plain words are part of delivery.",
   "teach": "Explain how you would write up an outage for a client who was not there.",
   "terms": [
    [
     "Timeline",
     "Ordered list of what happened and when."
    ],
    [
     "License",
     "Permission and terms for using software or content."
    ],
    [
     "IP",
     "Creations someone owns."
    ],
    [
     "Four-part answer",
     "Answer, why, cost and risk, ask."
    ],
    [
     "Analogy",
     "A familiar picture for an unfamiliar idea."
    ]
   ],
   "res": [
    {
     "t": "Postmortem culture: learning from failure",
     "u": "https://sre.google/sre-book/postmortem-culture/",
     "s": "Google SRE Book",
     "tag": "Official"
    },
    {
     "t": "Choose an open source license",
     "u": "https://choosealicense.com/",
     "s": "GitHub (Choose a License)",
     "tag": "Official"
    },
    {
     "t": "Google for Developers · Technical Writing",
     "u": "https://developers.google.com/tech-writing",
     "s": "Google",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "An incident record should list actions…",
     "o": [
      "In order with times",
      "Randomly",
      "Only the final one",
      "Never"
     ],
     "a": 0,
     "why": "A timeline is the core."
    },
    {
     "q": "A software license is…",
     "o": [
      "Permission to use it under certain terms",
      "A password",
      "A bill",
      "A cable"
     ],
     "a": 0,
     "why": "Terms define what you may do."
    },
    {
     "q": "A good explanation to an owner starts with…",
     "o": [
      "The recommendation",
      "The history of servers",
      "A list of settings",
      "An apology"
     ],
     "a": 0,
     "why": "Answer first."
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: deploy one real app, safely",
   "lanes": [
    "I",
    "L"
   ],
   "lessons": [
    {
     "id": "7-1",
     "t": "Plan the deploy",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "Delivery",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 40,
     "why": "Capstone part 1. Before you touch the cloud, you write a plan the client could approve: what you will deploy, where, what it will cost, how secrets are stored, and how you will undo it.",
     "learn": [
      {
       "h": "What the plan covers",
       "list": [
        "<b>The app:</b> one real app you already have (for example the David gallery site). Say what it does and who uses it.",
        "<b>The service choice:</b> static hosting, a container service, or a small virtual server, and why (lessons 1-3 and 3-2).",
        "<b>Region:</b> and why (lesson 3-3).",
        "<b>Access:</b> an account with MFA, a limited user or role (lesson 4-2).",
        "<b>Secrets:</b> where each one is stored (lesson 4-3).",
        "<b>Cost:</b> estimate, and a budget alert (lesson 2-3).",
        "<b>Rollback:</b> how to take it down or go back."
       ]
      },
      {
       "h": "Check the free tier first",
       "p": [
        "Read the provider's current free-tier terms before you create anything. Tell Jewlz the exact limits you found and the date, and get a go-ahead before any step that could cost money."
       ]
      }
     ],
     "worked": {
      "setup": "Plan the deployment of a static art gallery site (HTML, CSS, images).",
      "steps": [
       {
        "do": "Choose static hosting from object storage or a static hosting service.",
        "why": "No server to patch."
       },
       {
        "do": "No secrets needed for a static site; note that explicitly.",
        "why": "Checked, not forgotten."
       },
       {
        "do": "Budget alert and a note on how to delete everything.",
        "why": "Cost and rollback."
       }
      ],
      "result": "A one-page plan with the service, region, cost range and teardown steps."
     },
     "turn": {
      "q": "What must you set up BEFORE creating any billable resource: a budget alert or a logo? Type budget alert or logo.",
      "a": [
       "budgetalert",
       "budget alert"
      ],
      "hint": "Lesson 2-3.",
      "sol": "A budget alert."
     },
     "field": {
      "client": "Deployment plan sign-off",
      "ask": "You get the client's yes on a one-page plan before spending any money."
     },
     "explain": "Write the first three lines of your plan: the app, the service, and the monthly cost range.",
     "quiz": [
      {
       "q": "A deployment plan is written…",
       "o": [
        "Before creating resources",
        "After the bill arrives",
        "Never",
        "Only when something breaks"
       ],
       "a": 0,
       "why": "Plan first."
      },
      {
       "q": "Before spending money you should…",
       "o": [
        "Get the owner's go-ahead",
        "Assume yes",
        "Hide it",
        "Skip the estimate"
       ],
       "a": 0,
       "why": "Money decisions are theirs."
      },
      {
       "q": "A rollback plan describes…",
       "o": [
        "How to undo or tear down",
        "How to buy more",
        "A logo",
        "A password"
       ],
       "a": 0,
       "why": "A safe exit."
      },
      {
       "q": "A static site usually needs…",
       "o": [
        "No server-side secrets",
        "Ten databases",
        "A supercomputer",
        "A private network"
       ],
       "a": 0,
       "why": "Fewer parts, fewer risks."
      },
      {
       "q": "Free-tier terms should be read…",
       "o": [
        "From the provider's current page, with the date noted",
        "From memory",
        "From a forum",
        "Never"
       ],
       "a": 0,
       "why": "Terms change."
      }
     ],
     "cards": [
      [
       "Deployment plan",
       "One page: app, service, region, access, secrets, cost, rollback."
      ]
     ],
     "best": {
      "t": "AWS · Well-Architected Framework",
      "u": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Use its pillars as a review checklist for your plan.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 40360,
       "end": 41662,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "FDE capstone · planning",
      "tip": "This is the proposal skill from lesson 2-8 applied to a real build."
     },
     "img": "media/lesson-cts1145-7-1.jpg",
     "imgAlt": "A drafting table with an unrolled blank blueprint and a compass",
     "refresh": "cts1145.deployplan"
    },
    {
     "id": "7-2",
     "t": "Deploy one real app with secrets stored safely",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "Delivery",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 60,
     "why": "Capstone part 2. Put a real app on the internet, with no secret in the code, a budget alert on, and notes anyone could follow.",
     "learn": [
      {
       "h": "Order of work",
       "list": [
        "Create the account with MFA. Do not use the root account for daily work.",
        "Set the budget alert first.",
        "Create a limited user or role for the deploy.",
        "Install the provider's command-line tool and sign in with the limited identity.",
        "Deploy the app.",
        "Store any secret in a secrets manager or environment settings, never in the code or Git.",
        "Test the live link on a phone and a computer.",
        "Write the teardown steps and test them."
       ]
      },
      {
       "h": "Proof to keep",
       "list": [
        "The live link.",
        "A screenshot of the budget alert and of MFA turned on (hide account numbers).",
        "A diagram of the pieces.",
        "A short README: what it is, how it was deployed, where secrets live (not the secrets themselves), how to tear it down."
       ]
      },
      {
       "h": "Stop and ask",
       "p": [
        "Creating an account, entering a payment method and accepting terms are your own decisions. Do those steps yourself, and tell no one your passwords or card numbers."
       ]
      }
     ],
     "worked": {
      "setup": "Deploy a small app that calls an AI API with a key.",
      "steps": [
       {
        "do": "Store the API key in the secrets manager or as an environment setting.",
        "why": "Never in code."
       },
       {
        "do": "The app reads the key at startup.",
        "why": "os.environ or the provider's secrets call."
       },
       {
        "do": "Confirm with a search of the repo that the key text is not present.",
        "why": "Verification, not hope."
       }
      ],
      "result": "A running app and a repo with no secrets."
     },
     "turn": {
      "q": "Which belongs in the repository: the API key itself, or the name of the environment variable that holds it? Type key or name.",
      "a": [
       "name"
      ],
      "hint": "Never the secret itself.",
      "sol": "Only the name of the variable. The key itself stays outside the repo."
     },
     "field": {
      "client": "Go-live day",
      "ask": "You hand over a working link, a diagram, a README, and a teardown checklist, with no secrets in the code."
     },
     "explain": "List the five things a client should receive when you hand over a deployment.",
     "quiz": [
      {
       "q": "Set before deploying anything:",
       "o": [
        "A budget alert",
        "A new logo",
        "A long password list in a file",
        "A public bucket"
       ],
       "a": 0,
       "why": "Cost control first."
      },
      {
       "q": "Where should an API key be stored?",
       "o": [
        "In a secrets manager or environment setting",
        "In the README",
        "In the code",
        "In a screenshot"
       ],
       "a": 0,
       "why": "Outside code and Git."
      },
      {
       "q": "A good deploy handover includes…",
       "o": [
        "Link, diagram, README and teardown steps",
        "Only a link",
        "Nothing",
        "A bill"
       ],
       "a": 0,
       "why": "Others must be able to run and remove it."
      },
      {
       "q": "The root account should be…",
       "o": [
        "Protected with MFA and not used for deploying",
        "Used for everything",
        "Shared",
        "Left open"
       ],
       "a": 0,
       "why": "Use a limited identity."
      },
      {
       "q": "After deploying you should…",
       "o": [
        "Test on a phone and a computer",
        "Assume it works",
        "Delete the logs",
        "Never look"
       ],
       "a": 0,
       "why": "Real devices catch real issues."
      }
     ],
     "cards": [
      [
       "Teardown",
       "Written steps that remove everything you created."
      ]
     ],
     "best": {
      "t": "AWS · Installing or updating to the latest version of the AWS CLI",
      "u": "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html",
      "by": "AWS",
      "tag": "Official",
      "s": "Official install steps for the command-line tool."
     },
     "exam": {
      "cert": "FDE capstone · delivery",
      "tip": "A deployment you cannot tear down, explain or hand over is not finished."
     },
     "img": "media/lesson-cts1145-7-2.jpg",
     "imgAlt": "A small boat leaving a dock into calm bay water at golden hour",
     "refresh": "cts1145.deployapp"
    },
    {
     "id": "7-3",
     "t": "CLF-C02 practice by domain",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Delivery",
     "lanes": [
      "I"
     ],
     "mins": 40,
     "why": "The AWS Certified Cloud Practitioner exam is a good, inexpensive proof that you know the vocabulary. These practice questions are written in our own words, one set per exam domain, and not taken from any real exam.",
     "learn": [
      {
       "h": "The exam at a glance (from AWS's exam guide)",
       "list": [
        "Domains and weights: Cloud Concepts 24%, Security and Compliance 30%, Cloud Technology and Services 34%, Billing, Pricing and Support 12%.",
        "50 scored questions plus 15 unscored ones; passing score is 700 out of 1000.",
        "Check the exam guide for the current details before you book."
       ]
      },
      {
       "h": "How to use this lesson",
       "list": [
        "Take the quiz, then look at which lessons the misses come from.",
        "Redo those lessons and their quizzes until you score 5 of 5.",
        "Use AWS's own free practice material from the Cloud Practitioner page, not unofficial \"exam dump\" sites. Dumps are often copied from real exams, which breaks exam rules, and they teach memorizing instead of understanding."
       ]
      }
     ],
     "worked": {
      "setup": "You miss two billing questions and zero on the rest.",
      "steps": [
       {
        "do": "Map them to lessons 2-3 and 3-5.",
        "why": "Billing is covered there."
       },
       {
        "do": "Redo those quizzes.",
        "why": "Missed questions come back."
       },
       {
        "do": "Retake the practice set.",
        "why": "Measure the improvement."
       }
      ],
      "result": "Targeted review instead of rereading everything."
     },
     "turn": {
      "q": "Which exam domain has the biggest weight: Security and Compliance, or Cloud Technology and Services? Type security or technology.",
      "a": [
       "technology",
       "cloudtechnologyandservices",
       "cloudtechnology"
      ],
      "hint": "Check the percentages: 30% versus 34%.",
      "sol": "Cloud Technology and Services at 34%."
     },
     "field": {
      "client": "Credibility with clients",
      "ask": "A certification is one line on a proposal that tells a client you know the shared vocabulary."
     },
     "explain": "Write your study plan for the exam in four sentences: dates, lessons, practice, and when you will book.",
     "quiz": [
      {
       "q": "Which service model do you manage the least of?",
       "o": [
        "SaaS",
        "IaaS",
        "PaaS",
        "They are equal"
       ],
       "a": 0,
       "why": "Domain 1."
      },
      {
       "q": "Who secures the physical data center under shared responsibility?",
       "o": [
        "The provider",
        "The customer",
        "Nobody",
        "A random user"
       ],
       "a": 0,
       "why": "Domain 2."
      },
      {
       "q": "Which gives you your own isolated network on AWS?",
       "o": [
        "A VPC",
        "A bucket",
        "A tag",
        "A budget"
       ],
       "a": 0,
       "why": "Domain 3."
      },
      {
       "q": "Which AWS tool charts spending by service?",
       "o": [
        "Cost Explorer",
        "CloudWatch",
        "VPC",
        "Secrets Manager"
       ],
       "a": 0,
       "why": "Domain 4."
      },
      {
       "q": "What is the safest way to store an API key?",
       "o": [
        "A secrets manager or environment setting",
        "In the code",
        "In a public repo",
        "In an email"
       ],
       "a": 0,
       "why": "Domain 2."
      }
     ],
     "cards": [
      [
       "CLF-C02",
       "AWS Certified Cloud Practitioner exam code."
      ],
      [
       "Exam dump",
       "Copied real exam questions. Do not use."
      ]
     ],
     "best": {
      "t": "AWS · AWS Certified Cloud Practitioner (CLF-C02) exam guide",
      "u": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
      "by": "AWS",
      "tag": "Official",
      "s": "The official domains and weights. Check it for updates before booking.",
      "yt": {
       "id": "7HKot-brXFE",
       "start": 48687,
       "end": 49587,
       "t": "AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)",
       "by": "freeCodeCamp.org"
      }
     },
     "exam": {
      "cert": "CLF-C02 · all domains",
      "tip": "Read each question's last line first, then eliminate two options."
     },
     "img": "media/lesson-cts1145-7-3.jpg",
     "imgAlt": "A framed blank certificate on a wall beside a plant",
     "refresh": "cts1145.examprep"
    }
   ],
   "sum": "Plan the deploy, deploy one real app with secrets stored safely, and practice CLF-C02 questions by domain.",
   "learn": [
    {
     "h": "Prove it",
     "p": [
      "The capstone puts one real app live in the cloud with safe access, safe secrets, a budget alert and a one-page cost sheet."
     ]
    }
   ],
   "fde": "Live, safe and priced is what every client job ends with.",
   "teach": "Explain your deployment plan to a client in 5 sentences.",
   "terms": [
    [
     "Deployment plan",
     "One page: app, service, region, access, secrets, cost, rollback."
    ],
    [
     "Teardown",
     "Written steps that remove everything you created."
    ],
    [
     "CLF-C02",
     "AWS Certified Cloud Practitioner exam code."
    ],
    [
     "Exam dump",
     "Copied real exam questions. Do not use."
    ]
   ],
   "res": [
    {
     "t": "AWS · Well-Architected Framework",
     "u": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "AWS · Installing or updating to the latest version of the AWS CLI",
     "u": "https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html",
     "s": "AWS",
     "tag": "Official"
    },
    {
     "t": "AWS · AWS Certified Cloud Practitioner (CLF-C02) exam guide",
     "u": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
     "s": "AWS",
     "tag": "Official"
    }
   ],
   "quiz": [
    {
     "q": "A deployment plan is written…",
     "o": [
      "Before creating resources",
      "After the bill arrives",
      "Never",
      "Only when something breaks"
     ],
     "a": 0,
     "why": "Plan first."
    },
    {
     "q": "Set before deploying anything:",
     "o": [
      "A budget alert",
      "A new logo",
      "A long password list in a file",
      "A public bucket"
     ],
     "a": 0,
     "why": "Cost control first."
    },
    {
     "q": "Which service model do you manage the least of?",
     "o": [
      "SaaS",
      "IaaS",
      "PaaS",
      "They are equal"
     ],
     "a": 0,
     "why": "Domain 1."
    }
   ]
  }
 ],
 "mission": {
  "title": "Deploy One Real App, Safely",
  "why": "Every client job ends with \"it is live, it is safe, and I know what it costs.\" This proves all three with an app you already have (the David gallery site or a Pulse prototype).",
  "steps": [
   "Read the provider's current free-tier terms and note the date. Jewlz creates the account and turns on MFA; no one else enters passwords or card details.",
   "Write the one-page plan (lesson 7-1): app, service, region, access, secrets, cost range, rollback.",
   "Set a budget alert before creating anything that can cost money.",
   "Create a limited user or role for the deployment and install the AWS CLI.",
   "Deploy the simplest thing that works (static hosting for a static site).",
   "Store every secret in a secrets manager or environment settings, then search the repository to confirm none are in the code or its history.",
   "Test the live link on a phone and a computer.",
   "Price it: estimate the monthly bill at two usage levels using the provider's own price pages.",
   "Tear down what you do not need, following your teardown steps."
  ],
  "deliver": "Live link + architecture diagram (compute, storage, network, database) + one-page cost sheet a non-technical owner can read + README (what it is, how it was deployed, where secrets live by name only, how to tear it down) + screenshots of the budget alert and MFA with account numbers hidden + an incident-style log of anything that went wrong.",
  "stretch": "Deploy it as a container, then book and pass AWS Certified Cloud Practitioner (Summer 2027) after checking the exam guide."
 },
 "learner": "Juelz",
 "crumb": "Cloud",
 "cert": {
  "name": "AWS Certified Cloud Practitioner (CLF-C02) + CompTIA Cloud Essentials",
  "why": "Cloud Practitioner is the most recognized entry cloud certification and pairs with your AI Practitioner track. CompTIA Cloud Essentials matches this class's business side.",
  "domains": [
   [
    "Cloud concepts",
    "24%",
    "Units 1 and 2"
   ],
   [
    "Security and compliance",
    "30%",
    "Unit 4"
   ],
   [
    "Cloud technology and services",
    "34%",
    "Units 3 and 5"
   ],
   [
    "Billing, pricing and support",
    "12%",
    "Lessons 2-2, 2-3, 3-5 and 3-6"
   ]
  ],
  "plan": "Take Cloud Practitioner after the semester, then AI Practitioner. Domain weights come from the exam guide as read on 2026-12-12; check the current guide and price before booking.",
  "u": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
  "date": "Dec 2026"
 }
};
