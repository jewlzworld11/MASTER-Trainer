/* CTS 1145 · Cloud Essentials · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "cts1145",
 "name": "Cloud Essentials",
 "code": "CTS 1145",
 "term": "Spring 2027",
 "color": "#9DF7FF",
 "bg": "fde",
 "title": [
  "Cloud",
  "Essentials"
 ],
 "lede": "Every AI product an FDE ships runs in the cloud. <b>38 lessons in 7 units</b>: what the cloud is, what it costs, who's responsible for what, and how to move a client's systems into it.",
 "why": [
  {
   "b": "For class",
   "s": "Concepts, business case, vendors, data centers, architecture, migration, ITSM, workplace skills."
  },
  {
   "b": "For the FDE job",
   "s": "Infrastructure lane: deploy what you build and explain cost and security to the people paying."
  },
  {
   "b": "Cert to grab",
   "s": "AWS Cloud Practitioner while this is fresh (Summer 2027)."
  }
 ],
 "fde": {
  "big": "An FDE ships to production. That means picking a cloud service, setting up access safely, estimating the monthly bill, and explaining all of it to a non-technical owner.",
  "lanes": {
   "I": "Servers, storage, networking, deployment.",
   "L": "Cost and risk conversations with clients.",
   "A": "Cloud AI services (Bedrock, Azure OpenAI, Vertex AI)."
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
   "t": "AWS Skill Builder · Cloud Practitioner Essentials",
   "u": "https://skillbuilder.aws/",
   "s": "AWS's own free course for the Cloud Practitioner exam.",
   "tag": "Free"
  },
  {
   "t": "freeCodeCamp · AWS Cloud Practitioner full course (Andrew Brown)",
   "u": "https://www.freecodecamp.org/news/",
   "s": "A complete video course with hands-on demos, free on YouTube.",
   "tag": "Free video"
  },
  {
   "t": "Google Cloud Skills Boost · Cloud Digital Leader path",
   "u": "https://www.cloudskillsboost.google/",
   "s": "Google's business-focused cloud path, great for the \"why cloud\" side of this class.",
   "tag": "Free"
  },
  {
   "t": "AWS Cloud Practitioner Essentials",
   "u": "https://aws.amazon.com/training/course-descriptions/cloud-practitioner-essentials/",
   "s": "AWS's own free course. The core prep for the Cloud Practitioner exam.",
   "tag": "Free"
  },
  {
   "t": "AWS Builder Center for students",
   "u": "https://builder.aws.com/learn/students",
   "s": "Verified students get 1 year of full Skill Builder access free: labs and practice exams. Sign up with your MDC email.",
   "tag": "Free for students"
  },
  {
   "t": "Microsoft Learn · Azure Fundamentals (AZ-900)",
   "u": "https://learn.microsoft.com/en-us/training/courses/az-900t00",
   "s": "Same concepts from Azure's side. Great for comparing vendors.",
   "tag": "Free"
  },
  {
   "t": "CompTIA Cloud Essentials+",
   "u": "https://www.comptia.org/certifications/cloud-essentials",
   "s": "The exam objectives your class is built around. Use them as a checklist.",
   "tag": "Exam is paid"
  },
  {
   "t": "AWS Certified Cloud Practitioner",
   "u": "https://aws.amazon.com/certification/certified-cloud-practitioner/",
   "s": "Exam guide and sample questions. Book it after the course.",
   "tag": "Exam is paid"
  }
 ],
 "units": [
  {
   "id": "concepts",
   "title": "Cloud Fundamentals",
   "lanes": [
    "I"
   ],
   "sum": "What the cloud is, service and deployment models, virtualization vs. containers.",
   "learn": [
    {
     "h": "The cloud in one line",
     "p": [
      "The cloud is <b>renting someone else's computers over the internet</b>, paying only for what you use, and scaling up or down in minutes."
     ]
    },
    {
     "h": "Service models",
     "list": [
      "<b>IaaS</b> (Infrastructure as a Service): rent raw servers and storage (AWS EC2).",
      "<b>PaaS</b> (Platform as a Service): they run the servers, you deploy code (Heroku, Vercel).",
      "<b>SaaS</b> (Software as a Service): finished software you log into (Gmail, Claude)."
     ],
     "ex": "Pizza analogy: IaaS = you get a kitchen, PaaS = they cook the dough, SaaS = pizza delivered."
    },
    {
     "h": "Deployment models",
     "list": [
      "<b>Public</b>: shared provider (AWS).",
      "<b>Private</b>: one company only.",
      "<b>Hybrid</b>: mix of both."
     ]
    },
    {
     "h": "VMs vs. containers",
     "p": [
      "A <b>virtual machine (VM)</b> fakes a whole computer with its own operating system. A <b>container</b> (Docker) packages just your app and its parts. Containers are lighter and start faster."
     ]
    }
   ],
   "terms": [
    [
     "IaaS",
     "Rent raw computing: servers, storage, networks."
    ],
    [
     "PaaS",
     "A platform to deploy code without managing servers."
    ],
    [
     "SaaS",
     "Finished software over the internet."
    ],
    [
     "Virtual machine",
     "A software computer running on real hardware."
    ],
    [
     "Container",
     "A lightweight package of an app and its dependencies."
    ]
   ],
   "fde": "Client asks \"where will this live?\" You answer with a model: \"SaaS for the chatbot UI, PaaS for our API, the model through a cloud AI service.\"",
   "res": [
    {
     "t": "AWS Cloud Practitioner Essentials · Module 1",
     "u": "https://aws.amazon.com/training/course-descriptions/cloud-practitioner-essentials/",
     "s": "Intro to cloud computing.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Gmail is an example of…",
     "o": [
      "SaaS",
      "IaaS",
      "PaaS",
      "A private cloud"
     ],
     "a": 0,
     "why": "Finished software you log into = SaaS."
    },
    {
     "q": "Renting a raw server on AWS EC2 is…",
     "o": [
      "IaaS",
      "SaaS",
      "PaaS",
      "On-premises"
     ],
     "a": 0,
     "why": "Raw infrastructure = IaaS."
    },
    {
     "q": "Compared to a VM, a container is…",
     "o": [
      "Lighter and faster to start",
      "A whole separate computer",
      "Always more secure",
      "Only for databases"
     ],
     "a": 0,
     "why": "Containers package just the app, not a full OS."
    }
   ],
   "teach": "Explain IaaS vs PaaS vs SaaS to a client using their own business as the example.",
   "lessons": [
    {
     "id": "1-1",
     "t": "What the cloud really is",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "On-demand, elastic, pay-as-you-go",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "IaaS, PaaS and SaaS",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Public, private, hybrid and multicloud",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Virtualization and containers",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Regions, availability zones and the edge",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  },
  {
   "id": "business",
   "title": "The Business Case",
   "lanes": [
    "L"
   ],
   "sum": "Benefits, risks, CapEx vs. OpEx, and planning a cloud move.",
   "learn": [
    {
     "h": "Why companies move",
     "list": [
      "<b>OpEx over CapEx</b>: pay monthly (operating expense) instead of buying servers up front (capital expense).",
      "<b>Elasticity</b>: scale up for busy times, down after.",
      "<b>Speed</b>: new servers in minutes, not weeks."
     ]
    },
    {
     "h": "The risks",
     "list": [
      "Surprise bills if nobody watches usage.",
      "<b>Vendor lock-in</b>: hard to leave once you use one provider's special services.",
      "Compliance: some data (health, finance) has rules about where it can live."
     ]
    }
   ],
   "terms": [
    [
     "CapEx",
     "Big up-front purchase, like buying servers."
    ],
    [
     "OpEx",
     "Ongoing pay-as-you-go spending."
    ],
    [
     "Elasticity",
     "Scaling resources up and down automatically."
    ],
    [
     "Vendor lock-in",
     "Being stuck with one provider."
    ],
    [
     "TCO",
     "Total cost of ownership over time."
    ]
   ],
   "fde": "Every proposal you write needs a monthly cost estimate. Use each provider's pricing calculator and add a 20% buffer.",
   "res": [
    {
     "t": "AWS Pricing Calculator",
     "u": "https://calculator.aws/",
     "s": "Estimate the monthly bill for any setup.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Paying monthly for cloud instead of buying servers moves spending from…",
     "o": [
      "CapEx to OpEx",
      "OpEx to CapEx",
      "SaaS to IaaS",
      "Public to private"
     ],
     "a": 0,
     "why": "Up-front purchases become ongoing expenses."
    },
    {
     "q": "Being stuck with one provider because of its special services is…",
     "o": [
      "Vendor lock-in",
      "Elasticity",
      "Virtualization",
      "Redundancy"
     ],
     "a": 0,
     "why": "That's lock-in."
    },
    {
     "q": "Scaling servers up on Black Friday, then down, shows…",
     "o": [
      "Elasticity",
      "Lock-in",
      "CapEx",
      "Latency"
     ],
     "a": 0,
     "why": "Automatic up/down scaling = elasticity."
    }
   ],
   "teach": "A client is scared of a surprise cloud bill. In 4 sentences, how do you calm them and keep costs safe?",
   "lessons": [
    {
     "id": "2-1",
     "t": "CapEx vs. OpEx",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Total cost of ownership",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Cloud pricing models and keeping bills under control",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Business continuity and disaster recovery",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Cloud readiness assessment",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Vendor lock-in",
     "skill": "Client communication",
     "soon": true
    }
   ]
  },
  {
   "id": "vendors",
   "title": "Vendors & Shared Responsibility",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "AWS, Azure, Google Cloud, core services, and who secures what.",
   "learn": [
    {
     "h": "The big three",
     "list": [
      "<b>AWS</b>: biggest, most services. Bedrock for AI models.",
      "<b>Microsoft Azure</b>: strong with companies on Microsoft 365. Azure OpenAI.",
      "<b>Google Cloud</b>: strong in data and AI. Vertex AI, BigQuery."
     ]
    },
    {
     "h": "Core services everywhere",
     "list": [
      "Compute: virtual servers and serverless functions.",
      "Storage: object storage (S3) for files.",
      "Databases: managed SQL (RDS, Cloud SQL).",
      "Identity: who can do what (IAM)."
     ]
    },
    {
     "h": "Shared responsibility",
     "p": [
      "The provider secures the <b>cloud itself</b> (buildings, hardware). You secure <b>what you put in it</b>: your data, passwords, access settings."
     ],
     "ex": "If you leave a storage bucket public and client files leak, that's on you, not AWS."
    }
   ],
   "terms": [
    [
     "Shared responsibility",
     "Provider secures the cloud; you secure what's in it."
    ],
    [
     "IAM",
     "Identity and access management: who can do what."
    ],
    [
     "Object storage",
     "Cheap storage for files (S3, Blob, GCS)."
    ],
    [
     "Serverless",
     "Run code without managing servers (Lambda)."
    ],
    [
     "Region",
     "A geographic area where a provider has data centers."
    ]
   ],
   "fde": "Pick the cloud the client already uses. If they live in Microsoft 365, Azure usually wins the security review.",
   "res": [
    {
     "t": "AWS · Shared Responsibility Model",
     "u": "https://aws.amazon.com/compliance/shared-responsibility-model/",
     "s": "The official diagram of who secures what.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Under shared responsibility, who secures your app's passwords and access settings?",
     "o": [
      "You, the customer",
      "The cloud provider",
      "Nobody",
      "The internet service provider"
     ],
     "a": 0,
     "why": "You secure what you put in the cloud."
    },
    {
     "q": "AWS S3 is an example of…",
     "o": [
      "Object storage",
      "A relational database",
      "A container",
      "An IAM role"
     ],
     "a": 0,
     "why": "S3 stores files as objects."
    },
    {
     "q": "A client runs everything on Microsoft 365. Which cloud usually fits best?",
     "o": [
      "Azure",
      "None, stay on-prem",
      "Any random one",
      "A private data center"
     ],
     "a": 0,
     "why": "Azure plugs into their existing Microsoft identity and security."
    }
   ],
   "teach": "Explain the shared responsibility model with the example of a leaked storage bucket.",
   "lessons": [
    {
     "id": "3-1",
     "t": "AWS, Azure and Google Cloud compared",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "The shared responsibility model",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Identity and access management",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Compliance and data sovereignty",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "SLAs: what uptime promises mean",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Security basics: encryption, MFA and zero trust",
     "skill": "Compliance",
     "soon": true
    }
   ]
  },
  {
   "id": "datacenter",
   "title": "Data Center Fundamentals",
   "lanes": [
    "I"
   ],
   "sum": "Data center types, components, operations, and traditional vs. cloud.",
   "learn": [
    {
     "h": "What's inside",
     "list": [
      "Racks of servers, storage arrays, network switches.",
      "Power with backup generators and UPS batteries.",
      "Cooling, fire suppression, physical security."
     ]
    },
    {
     "h": "Traditional vs. cloud",
     "p": [
      "A company-owned data center means you buy, power, cool and fix everything. Cloud data centers are run by the provider and shared across thousands of customers.",
      "<b>Availability zones</b> are separate data centers in one region, so if one floods, your app keeps running in another."
     ]
    }
   ],
   "terms": [
    [
     "Rack",
     "A frame that holds servers."
    ],
    [
     "UPS",
     "Battery backup that bridges power outages."
    ],
    [
     "Availability zone",
     "An isolated data center within a region."
    ],
    [
     "DCIM",
     "Software for monitoring a data center's power, cooling and space."
    ],
    [
     "Redundancy",
     "Having backups so one failure doesn't stop service."
    ]
   ],
   "fde": "For a client app that can't go down, deploy across two availability zones. Say it in the proposal: it's cheap insurance.",
   "res": [
    {
     "t": "AWS · Global infrastructure",
     "u": "https://aws.amazon.com/about-aws/global-infrastructure/",
     "s": "Regions and availability zones explained.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Running an app in two availability zones protects against…",
     "o": [
      "One data center failing",
      "Bad code",
      "Expensive bills",
      "Weak passwords"
     ],
     "a": 0,
     "why": "Separate zones = one can fail and the app survives."
    },
    {
     "q": "A UPS provides…",
     "o": [
      "Battery backup power",
      "Faster CPUs",
      "Cloud storage",
      "Encryption"
     ],
     "a": 0,
     "why": "Uninterruptible power supply."
    },
    {
     "q": "Having spare parts and backup systems ready is called…",
     "o": [
      "Redundancy",
      "Elasticity",
      "Lock-in",
      "Latency"
     ],
     "a": 0,
     "why": "Redundancy avoids single points of failure."
    }
   ],
   "teach": "Explain availability zones to a business owner who asks \"what if the cloud goes down?\"",
   "lessons": [
    {
     "id": "4-1",
     "t": "Inside a data center",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Compute, storage and networking",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Block, file and object storage",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Networking basics: IP, DNS and load balancers",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Power, cooling and the energy cost of AI",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  },
  {
   "id": "arch",
   "title": "Cloud Architecture & Migration",
   "lanes": [
    "I",
    "S"
   ],
   "sum": "Architecture, migration strategies, virtual networks, storage, SDK setup, creating servers.",
   "learn": [
    {
     "h": "A simple AI app architecture",
     "list": [
      "Users → website (static hosting or PaaS)",
      "→ API (serverless function or container)",
      "→ AI model (cloud AI service)",
      "→ database + file storage",
      "All inside a <b>virtual network</b> with IAM controlling access."
     ]
    },
    {
     "h": "Migration strategies",
     "list": [
      "<b>Rehost</b> (\"lift and shift\"): move as-is to cloud VMs.",
      "<b>Replatform</b>: small tweaks, like a managed database.",
      "<b>Refactor</b>: rebuild to be cloud-native.",
      "<b>Retire / retain</b>: shut it off or leave it."
     ]
    },
    {
     "h": "Hands-on",
     "p": [
      "In labs you'll launch a virtual server and set up an <b>SDK</b> (software development kit, a code library for talking to the cloud). In Python that's boto3 for AWS."
     ]
    }
   ],
   "terms": [
    [
     "Lift and shift",
     "Move an app to the cloud without changing it."
    ],
    [
     "Refactor",
     "Rebuild an app to use cloud-native services."
    ],
    [
     "Virtual network (VPC)",
     "Your private network inside the cloud."
    ],
    [
     "SDK",
     "A code library for using a service."
    ],
    [
     "Pilot",
     "A small first migration to test the plan."
    ]
   ],
   "fde": "Always start with a pilot: one small workload migrated first. It builds client trust and shows the hidden problems.",
   "res": [
    {
     "t": "AWS Skill Builder · free labs",
     "u": "https://skillbuilder.aws/",
     "s": "Free hands-on labs: launch your first server.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Moving a server to cloud VMs with no changes is…",
     "o": [
      "Rehost / lift and shift",
      "Refactor",
      "Retire",
      "Serverless"
     ],
     "a": 0,
     "why": "As-is move = rehost."
    },
    {
     "q": "boto3 is the Python ___ for AWS.",
     "o": [
      "SDK",
      "Database",
      "Region",
      "Firewall"
     ],
     "a": 0,
     "why": "An SDK lets code talk to the cloud."
    },
    {
     "q": "Best first step in a migration?",
     "o": [
      "A small pilot workload",
      "Move everything at once",
      "Delete the old system",
      "Skip testing"
     ],
     "a": 0,
     "why": "Pilots reduce risk."
    }
   ],
   "teach": "Sketch (in words) the cloud architecture for a client chatbot: where each piece lives and why.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Cloud architecture basics",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "High availability and auto-scaling",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Serverless",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Migration strategies: the 7 Rs",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Deploy a small app on AWS (hands-on)",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "AI in the cloud: Bedrock, SageMaker and Vertex AI",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "itsm",
   "title": "IT Service Management & Ops",
   "lanes": [
    "I",
    "S"
   ],
   "sum": "ITIL, scripting, configuration management, monitoring and troubleshooting.",
   "learn": [
    {
     "h": "Keeping it running",
     "p": [
      "<b>ITIL</b> is a playbook for running IT services: handling incidents, changes and problems in a repeatable way.",
      "<b>Monitoring</b> (CloudWatch, Azure Monitor) watches health and cost and alerts you before users notice."
     ]
    },
    {
     "h": "Automate it",
     "p": [
      "<b>Scripting</b> (Python, Bash) and <b>configuration management</b> / infrastructure as code (Terraform, CloudFormation) let you rebuild a whole setup from a file instead of clicking."
     ],
     "ex": "One Terraform file can recreate a client's entire cloud setup in minutes, which beats a 40-step click guide."
    }
   ],
   "terms": [
    [
     "ITIL",
     "A best-practice framework for IT services."
    ],
    [
     "Incident",
     "Something broke and users are affected."
    ],
    [
     "Infrastructure as code",
     "Defining cloud setup in files you can rerun."
    ],
    [
     "Monitoring",
     "Watching health, logs and cost."
    ],
    [
     "Runbook",
     "Step-by-step instructions for a known task or fix."
    ]
   ],
   "fde": "When you leave a client, leave a runbook and alerts. That's what makes your work last and gets you referrals.",
   "res": [
    {
     "t": "Terraform · Get started on AWS",
     "u": "https://developer.hashicorp.com/terraform/tutorials/aws-get-started",
     "s": "Infrastructure as code, step by step.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Defining your cloud setup in a file you can rerun is…",
     "o": [
      "Infrastructure as code",
      "Lift and shift",
      "SaaS",
      "A data mart"
     ],
     "a": 0,
     "why": "IaC = setup as code."
    },
    {
     "q": "A written step-by-step fix for a known problem is a…",
     "o": [
      "Runbook",
      "Region",
      "Container",
      "Bucket"
     ],
     "a": 0,
     "why": "Runbooks capture repeatable fixes."
    },
    {
     "q": "ITIL is mainly about…",
     "o": [
      "Running IT services in a repeatable way",
      "Training neural networks",
      "Designing logos",
      "Writing SQL"
     ],
     "a": 0,
     "why": "It's a service-management playbook."
    }
   ],
   "teach": "Explain why you'd leave a client a runbook and monitoring alerts when the project ends.",
   "lessons": [
    {
     "id": "6-1",
     "t": "IT service management and ITIL",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Monitoring and logging",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Change management",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "DevOps and CI/CD",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Infrastructure as code",
     "skill": "Cloud and deployment",
     "soon": true
    }
   ]
  },
  {
   "id": "workplace",
   "title": "Workplace Skills",
   "lanes": [
    "L"
   ],
   "sum": "The cloud tech role, incident logs, communication, licensing and user interviews.",
   "learn": [
    {
     "h": "How pros work",
     "list": [
      "<b>Log every incident</b>: what happened, impact, fix, how to prevent it.",
      "<b>Interview users</b> before changing their tools.",
      "Respect <b>licensing and IP</b>: software licenses and client data aren't yours to reuse."
     ]
    },
    {
     "h": "Talking to non-tech people",
     "p": [
      "Lead with impact, not tech: \"Your site will stay up if one data center fails\" beats \"multi-AZ deployment.\""
     ]
    }
   ],
   "terms": [
    [
     "Incident log",
     "A record of what broke and how it was fixed."
    ],
    [
     "Postmortem",
     "A blameless write-up of what went wrong and what changes."
    ],
    [
     "License",
     "Legal permission to use software."
    ],
    [
     "Stakeholder",
     "Anyone affected by the project."
    ]
   ],
   "fde": "This unit is literally the Liaison lane. Your Writing Room and AI Business skills plug in here.",
   "res": [
    {
     "t": "Google SRE Book · Postmortem Culture",
     "u": "https://sre.google/sre-book/postmortem-culture/",
     "s": "How top teams write blameless postmortems.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Best way to explain multi-zone deployment to a client?",
     "o": [
      "\"Your site stays up even if one data center fails.\"",
      "\"We use multi-AZ HA with failover.\"",
      "Don't explain it",
      "Send them the AWS docs"
     ],
     "a": 0,
     "why": "Lead with business impact in plain English."
    },
    {
     "q": "A blameless write-up after an outage is a…",
     "o": [
      "Postmortem",
      "License",
      "Region",
      "SDK"
     ],
     "a": 0,
     "why": "Postmortems focus on fixes, not blame."
    },
    {
     "q": "Before changing a team's tools you should…",
     "o": [
      "Interview the users",
      "Just deploy it",
      "Delete the old tool first",
      "Raise prices"
     ],
     "a": 0,
     "why": "Understand users first."
    }
   ],
   "teach": "Write a 4-sentence incident note for a client: their chatbot was down for 1 hour. Plain English.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Explaining cloud to non-technical people",
     "skill": "Client communication",
     "soon": true
    },
    {
     "id": "7-2",
     "t": "Writing a cloud proposal",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "7-3",
     "t": "Teamwork and documentation",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "7-4",
     "t": "Cloud careers and certifications",
     "skill": "Communication",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Deploy & Price a Client App",
  "why": "Put something real in the cloud and price it like a pro. Use one of your existing HTML builds (David's gallery or a Pulse prototype).",
  "steps": [
   "Create a free-tier AWS (or Azure) account with MFA turned on.",
   "Host a static site in object storage or a free PaaS.",
   "Set a $5 budget alert so you never get a surprise bill.",
   "Draw the architecture (site → API → AI model → database).",
   "Use the pricing calculator to estimate the monthly cost at 100 and 10,000 users."
  ],
  "deliver": "Live link + architecture diagram + a one-page cost sheet the client can understand.",
  "stretch": "Pass AWS Certified Cloud Practitioner in Summer 2027."
 },
 "learner": "Juelz",
 "cert": {
  "name": "AWS Certified Cloud Practitioner (CLF-C02) + CompTIA Cloud Essentials+",
  "why": "Cloud Practitioner is the most recognized entry cloud certification, and it pairs with your AI Practitioner track. CompTIA Cloud Essentials+ matches this class's business side.",
  "domains": [
   [
    "Cloud concepts",
    "",
    "Units 1–2"
   ],
   [
    "Security and compliance",
    "",
    "Unit 3"
   ],
   [
    "Cloud technology and services",
    "",
    "Units 4–5"
   ],
   [
    "Billing, pricing and support",
    "",
    "Unit 2"
   ]
  ],
  "plan": "Take Cloud Practitioner after the semester, then AI Practitioner. AWS Skill Builder has free prep. Check current exam versions and prices before booking.",
  "u": "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  "date": "Dec 2026"
 }
};
