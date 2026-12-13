/* CGS 1540C · Database Concepts & Design · Spring 2027 · built to LESSON_STANDARD.md (12/12/2026).
   38 lessons in 7 units: 30 drafted lessons plus 8 written for topics only the old outline named (spreadsheet vs database and client-server, business rules and data dictionary, conceptual/logical/physical, denormalization, security and SQL injection, NoSQL and vector databases, ETL and dashboards, cloud and DBA roles).
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cgs1540c.*). When the syllabus arrives: set syllabus.loaded = true and fill syllabus.info. */
window.CT = {
 "id": "cgs1540c",
 "name": "Database Concepts & Design",
 "code": "CGS 1540C",
 "term": "Spring 2027",
 "color": "#4F7BFF",
 "bg": "cgs1540c",
 "title": [
  "Data",
  "Vault"
 ],
 "lede": "Every AI system sits on data, and most business data lives in databases. <b>38 lessons in 7 units</b>: cover every MDC competency (design, SQL, joins, indexes, warehouses), add a Bachelor's+ unit on how a database engine works, and finish by building Mr. Wood's database and letting Claude query it safely.",
 "why": [
  {
   "b": "For class",
   "s": "Design (ER diagrams, normalization), SQL, joins, indexes, and data warehouses."
  },
  {
   "b": "For the FDE job",
   "s": "Software + Infrastructure: query a client's data on day one without help."
  },
  {
   "b": "How to play",
   "s": "Learn → Practice → Teach it back. Then write real SQL in SQLBolt or CS50 SQL."
  }
 ],
 "fde": {
  "big": "An FDE who can read a client's database, write the query, and explain the result in one meeting is worth more than one who needs a data team. SQL is the single most-used skill on the job.",
  "lanes": {
   "S": "Writing SQL queries, joins and subqueries.",
   "I": "Designing tables, keys and indexes that hold up.",
   "L": "Turning business requirements into a data model."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CGS1540C%20Database%20Concepts%20Design.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Software",
    "TBA (often MySQL, SQL Server or Access)"
   ],
   [
    "Recommended prep",
    "Basic computer skills (CGS 1060C)"
   ]
  ]
 },
 "path": [
  {
   "t": "CS50's Introduction to Databases with SQL (Harvard)",
   "u": "https://cs50.harvard.edu/sql/",
   "s": "Full Harvard course: querying, relating, designing, writing, viewing, optimizing, scaling. The Go deeper links in each lesson open its exact chapters.",
   "tag": "Free",
   "start": {
    "u": "https://cs50.harvard.edu/sql/weeks/0/",
    "t": "Start Lecture 0 ›"
   }
  },
  {
   "t": "SQLBolt",
   "u": "https://sqlbolt.com/",
   "s": "Short interactive SQL lessons right in the browser. The fastest way to get fluent with SELECT, joins and aggregates.",
   "tag": "Free"
  },
  {
   "t": "Kaggle Learn · Intro to SQL and Advanced SQL",
   "u": "https://www.kaggle.com/learn/intro-to-sql",
   "s": "Real SQL on real datasets, with free certificates for your portfolio.",
   "tag": "Free · certificate"
  },
  {
   "t": "Stanford Databases (Jennifer Widom)",
   "u": "https://www.edx.org/learn/databases",
   "s": "The classic university course on relational design, normalization and SQL, split into short self-paced modules.",
   "tag": "Free to audit"
  },
  {
   "t": "Microsoft Learn · Azure Data Fundamentals path",
   "u": "https://learn.microsoft.com/training/",
   "s": "The official free path for the DP-900 certification.",
   "tag": "Free"
  },
  {
   "t": "Lucidchart · ER diagram guide",
   "u": "https://www.lucidchart.com/pages/er-diagrams",
   "s": "How to draw entity-relationship diagrams, with symbols explained.",
   "tag": "Free"
  },
  {
   "t": "PostgreSQL Tutorial",
   "u": "https://www.postgresqltutorial.com/",
   "s": "Reference for every SQL command, with examples. Postgres is what most AI startups use.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "data",
   "title": "Data basics",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "Data versus information, spreadsheet or database, how apps reach a database, the main database models, and transactions in plain words.",
   "learn": [
    {
     "h": "Why a database",
     "p": [
      "A database keeps facts in a structured, shared and safe place. Spreadsheets are fine for one person. When many people, many linked tables or strict rules show up, you need a database, and apps reach it as clients of a server."
     ]
    }
   ],
   "terms": [
    [
     "Data",
     "A raw fact with no context."
    ],
    [
     "Information",
     "Data with meaning."
    ],
    [
     "Spreadsheet",
     "One grid edited by hand. Great for one person and small data."
    ],
    [
     "Database server",
     "A program that stores linked tables and answers queries."
    ],
    [
     "Relational",
     "Data in linked tables."
    ],
    [
     "Document",
     "Flexible JSON-like records."
    ],
    [
     "Transaction",
     "Changes that all happen or none do."
    ],
    [
     "COMMIT",
     "Keep the changes."
    ]
   ],
   "fde": "Your first question to a new client is \"where does the data live today?\"",
   "res": [
    {
     "t": "Lecture 0 Querying: Databases",
     "u": "https://www.youtube.com/watch?v=vHYeChEf2lA&t=266s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 0 Querying: Spreadsheets",
     "u": "https://www.youtube.com/watch?v=vHYeChEf2lA&t=217s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Non-relational data offerings",
     "u": "https://learn.microsoft.com/en-us/training/modules/explore-non-relational-data-offerings-azure/",
     "s": "Microsoft Learn",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "\"Miami\" by itself is...",
     "o": [
      "Data",
      "Information",
      "A DBMS",
      "A transaction"
     ],
     "a": 0,
     "why": "A lone value has no context, so it is data."
    },
    {
     "q": "Which job suits a spreadsheet best?",
     "o": [
      "One person doing quick math on 200 rows",
      "Ten staff taking orders at once",
      "Linked customer, job and payment tables",
      "Rules that must never be broken"
     ],
     "a": 0,
     "why": "A spreadsheet shines for one person and small, flat data."
    },
    {
     "q": "Tables linked by keys describe the...",
     "o": [
      "Key-value model",
      "Document model",
      "Graph model",
      "Relational model"
     ],
     "a": 3,
     "why": "Tables, rows and keys are the relational model."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Data vs information, and why databases",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "A client, Mr. Wood, builds furniture. His customers live in his phone texts, a paper notebook and one messy spreadsheet. You ask, \"Who owes you money right now?\" and he cannot answer without an hour of digging. That is the problem databases solve.",
     "learn": [
      {
       "h": "Data and information",
       "p": [
        "<b>Data</b> is a raw fact with no context, like the number 120 or the word Miami. <b>Information</b> is data with meaning around it, like \"Ana owes $120 for the oak shelf.\"",
        "A database turns scattered data into information you can ask questions of."
       ]
      },
      {
       "h": "What a database gives you",
       "p": [
        "A <b>database</b> is an organized store of data that many people and programs can share safely. The software that runs it is the <b>DBMS</b> (database management system), for example SQLite, PostgreSQL or MySQL.",
        "Compared with loose files, a DBMS gives you three things: one agreed copy of each fact, rules that block bad entries, and fast answers to questions."
       ]
      },
      {
       "h": "Where it goes wrong without one",
       "p": [
        "Duplicate copies drift apart (two phone numbers for one person). Typos slip in (\"Miamy\"). Two people edit one file and one loses work. Each problem has a database fix you will learn in this class."
       ]
      }
     ],
     "worked": {
      "setup": "A notebook says: Ana, 305-555-0100, oak shelf, 450, paid no.",
      "steps": [
       {
        "do": "Spot the data.",
        "why": "Ana, 450, and \"no\" are single facts."
       },
       {
        "do": "Add the meaning.",
        "why": "Because the columns are labeled (customer, price, paid?), the facts now answer a question."
       },
       {
        "do": "Ask the question.",
        "why": "\"Which customers have paid = no?\" is only easy once the facts are structured."
       }
      ],
      "result": "Information is data plus context, and structure is what lets you query it."
     },
     "turn": {
      "q": "You see only the number 120 in a cell with no label. Is it data or information? Type one word.",
      "a": [
       "data"
      ],
      "hint": "Information needs meaning around the fact, such as a label.",
      "sol": "Data. With no label, 120 could be dollars, days or a house number."
     },
     "field": {
      "client": "First week at a new client",
      "ask": "Before writing anything, you ask where each fact lives today and who is allowed to change it."
     },
     "explain": "In your own words: why is a labeled table more useful than the same facts in a text message?",
     "quiz": [
      {
       "q": "\"Miami\" by itself is...",
       "o": [
        "Data",
        "Information",
        "A DBMS",
        "A transaction"
       ],
       "a": 0,
       "why": "A lone value has no context, so it is data."
      },
      {
       "q": "Which is the DBMS?",
       "o": [
        "A query result",
        "A customer table",
        "PostgreSQL",
        "A row"
       ],
       "a": 2,
       "why": "The DBMS is the software that runs the database. PostgreSQL is one."
      },
      {
       "q": "A big reason to use a database over a pile of files:",
       "o": [
        "It needs no design",
        "It removes all typos automatically",
        "It looks nicer",
        "One shared, rule-checked copy of each fact"
       ],
       "a": 3,
       "why": "One agreed copy plus rules is the core benefit. Rules block many typos but not every one."
      },
      {
       "q": "\"Ana owes $120\" is...",
       "o": [
        "Raw data only",
        "A key",
        "A schema",
        "Information"
       ],
       "a": 3,
       "why": "It carries meaning (who, what, how much), so it is information."
      },
      {
       "q": "Two phone numbers for one customer in two files is called...",
       "o": [
        "Normalization",
        "A transaction",
        "Redundant data that drifted",
        "An index"
       ],
       "a": 2,
       "why": "Duplicate copies that disagree are the classic redundancy problem."
      }
     ],
     "cards": [
      [
       "Data",
       "A raw fact with no context."
      ],
      [
       "Information",
       "Data with meaning."
      ],
      [
       "DBMS",
       "Software that stores and manages a database."
      ]
     ],
     "best": {
      "t": "Lecture 0 Querying: Databases",
      "u": "https://www.youtube.com/watch?v=vHYeChEf2lA&t=266s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 4:26. Linked and credited, never copied.",
      "mins": 8,
      "yt": {
       "id": "vHYeChEf2lA",
       "t": "Lecture 0 Querying: Databases",
       "by": "Harvard CS50 SQL",
       "start": 266
      }
     },
     "img": "media/lesson-cgs1540c-1-1.jpg",
     "imgAlt": "A leather ledger with handwritten entries beside a loose pile of receipts on a walnut desk",
     "refresh": "cgs1540c.datainfo"
    },
    {
     "t": "Spreadsheet or database? And how apps talk to one",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "imgAlt": "A brass ledger book beside a steel filing cabinet with a tall brass-trimmed server cabinet behind them, dark walnut study desk",
     "why": "A client runs the whole shop from one spreadsheet named FINAL_v7. Two people edited it at once and one of them lost a day of orders. Before you build anything you have to say, in plain words, when the spreadsheet is fine and when it is time for a database.",
     "learn": [
      {
       "h": "What a spreadsheet does well",
       "p": [
        "A <b>spreadsheet</b> is one grid that a person edits by hand. It is perfect for one person, a few hundred rows, and quick math. You can see everything at once, and no setup is needed."
       ]
      },
      {
       "h": "Where it breaks",
       "p": [
        "Problems start when many people edit at once, when the same fact is typed in many places, when you need rules (a price can never be negative), or when the data has several linked tables. Nothing stops a typo like \"Mimai\" in one cell."
       ]
      },
      {
       "h": "What a database adds",
       "p": [
        "A <b>database</b> stores data in linked tables, enforces rules, lets many users work at the same time, and answers questions with one short query. It also keeps the data safe when something crashes mid-save."
       ]
      },
      {
       "h": "Client-server: how apps reach the data",
       "p": [
        "In a <b>client-server</b> setup the database runs as a <b>server</b>, a program waiting for requests. Your app, a website or a dashboard is the <b>client</b>. The client sends a request (a SQL query) over the network and the server sends back rows. The client never touches the data files directly.",
        "SQLite is the exception you will use in this class: it is a library inside your app, with no separate server. That makes it perfect for learning and small apps."
       ],
       "ex": "app (client)  --SELECT ...-->  database server  --rows-->  app"
      }
     ],
     "worked": {
      "setup": "A bakery tracks orders in one sheet. Three staff edit it, and the owner wants \"total unpaid per customer\" each Friday. Spreadsheet or database?",
      "steps": [
       {
        "do": "Count the editors.",
        "why": "Three people at once is already a sign of trouble."
       },
       {
        "do": "Look for repeated facts.",
        "why": "Customer phone typed on every order row means one change needs many edits."
       },
       {
        "do": "Look at the question.",
        "why": "\"Total unpaid per customer\" is a grouped query, which a database does in one line."
       }
      ],
      "result": "Move to a database. Keep the spreadsheet as the way to export a report."
     },
     "turn": {
      "q": "In client-server, which side sends the SQL query: the client or the server? Type one word.",
      "a": [
       "client",
       "theclient"
      ],
      "hint": "The app asks. The database answers.",
      "sol": "The client sends the query. The server runs it and sends rows back."
     },
     "field": {
      "client": "A small business on spreadsheets",
      "ask": "You do not say \"you need a database.\" You ask what happened the last time two people edited the file, then show the one fact that is stored in three places."
     },
     "explain": "In your own words: give a client two signs that their spreadsheet has outgrown itself.",
     "quiz": [
      {
       "q": "Which job suits a spreadsheet best?",
       "o": [
        "One person doing quick math on 200 rows",
        "Ten staff taking orders at once",
        "Linked customer, job and payment tables",
        "Rules that must never be broken"
       ],
       "a": 0,
       "why": "A spreadsheet shines for one person and small, flat data."
      },
      {
       "q": "A database can stop a price from being negative using...",
       "o": [
        "A bigger font",
        "A colored cell",
        "A constraint",
        "A nicer chart"
       ],
       "a": 2,
       "why": "Rules live in the database as constraints."
      },
      {
       "q": "In client-server, the database runs as...",
       "o": [
        "A paper file",
        "A server waiting for requests",
        "A browser tab",
        "A spreadsheet macro"
       ],
       "a": 1,
       "why": "The server listens and answers."
      },
      {
       "q": "SQLite is different because it is...",
       "o": [
        "A cloud-only service",
        "A spreadsheet",
        "A web browser",
        "A library inside your app with no separate server"
       ],
       "a": 3,
       "why": "That is why it is easy to learn on."
      },
      {
       "q": "The same phone number typed on every order row is a sign of...",
       "o": [
        "Repeated data that will drift apart",
        "A fast design",
        "A secure design",
        "A normalized design"
       ],
       "a": 0,
       "why": "Repeats turn into mismatches. You will fix this with normalization."
      }
     ],
     "cards": [
      [
       "Spreadsheet",
       "One grid edited by hand. Great for one person and small data."
      ],
      [
       "Database server",
       "A program that stores linked tables and answers queries."
      ],
      [
       "Client-server",
       "The app (client) sends a query; the server sends back rows."
      ]
     ],
     "id": "1-2",
     "img": "media/lesson-cgs1540c-1-2.jpg",
     "best": {
      "t": "Lecture 0 Querying: Spreadsheets",
      "u": "https://www.youtube.com/watch?v=vHYeChEf2lA&t=217s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 3:37. Linked and credited, never copied.",
      "mins": 3,
      "yt": {
       "id": "vHYeChEf2lA",
       "t": "Lecture 0 Querying: Spreadsheets",
       "by": "Harvard CS50 SQL",
       "start": 217
      }
     },
     "refresh": "cgs1540c.spreadsheet"
    },
    {
     "id": "1-3",
     "t": "Database models compared",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "Mr. Wood asks if he should use \"that MongoDB thing his nephew mentioned.\" You need to answer in plain words, and you need to know when the answer is no.",
     "learn": [
      {
       "h": "Four common models",
       "p": [
        "<b>Relational</b>: data in tables (rows and columns) linked by keys. Best when facts connect in clear ways, like customers and jobs. This class mostly uses it.",
        "<b>Document</b>: each record is a flexible JSON-like blob. Good when records differ in shape.",
        "<b>Key-value</b>: look up one value by one key, very fast, like a coat check. Good for caches and sessions.",
        "<b>Graph</b>: nodes and links, built for questions like \"who is connected to whom.\""
       ]
      },
      {
       "h": "Costs and benefits",
       "p": [
        "Relational: strong rules and flexible queries, but you design the tables up front. Document: easy to start, but the rules move into your code. Key-value: simple and fast, but you can only ask by key. Graph: great at connections, narrow elsewhere."
       ]
      },
      {
       "h": "Rule of thumb",
       "p": [
        "Start relational unless you can name a specific reason not to. Most business data (customers, orders, jobs, payments) is relational by nature."
       ]
      }
     ],
     "worked": {
      "setup": "Match the model to the need: \"look up a login session by its token, as fast as possible.\"",
      "steps": [
       {
        "do": "Check the access pattern.",
        "why": "One key in, one value out."
       },
       {
        "do": "Compare models.",
        "why": "Key-value does exactly that and nothing more."
       },
       {
        "do": "Pick.",
        "why": "Key-value."
       }
      ],
      "result": "When you only ever fetch by one key, key-value fits."
     },
     "turn": {
      "q": "Which model fits \"who is friends with friends of Ana?\" Type one word.",
      "a": [
       "graph"
      ],
      "hint": "The question is about links between things.",
      "sol": "Graph. Following connections is what graph databases are built for."
     },
     "field": {
      "client": "Picking a store for a client",
      "ask": "You explain the choice in business terms: what questions they need answered, and who must trust the numbers."
     },
     "explain": "In your own words: when would you refuse to use a document database for Mr. Wood?",
     "quiz": [
      {
       "q": "Tables linked by keys describe the...",
       "o": [
        "Key-value model",
        "Document model",
        "Graph model",
        "Relational model"
       ],
       "a": 3,
       "why": "Tables, rows and keys are the relational model."
      },
      {
       "q": "A session cache looked up by token fits best in...",
       "o": [
        "Graph",
        "Relational with 10 joins",
        "None of these",
        "Key-value"
       ],
       "a": 3,
       "why": "One key in, one value out is the key-value sweet spot."
      },
      {
       "q": "A cost of the document model:",
       "o": [
        "Cannot store text",
        "Rules move into your application code",
        "Needs a table per field",
        "Slow for every query"
       ],
       "a": 1,
       "why": "Flexible records mean the database enforces less, so your code must."
      },
      {
       "q": "Default choice for ordinary business data:",
       "o": [
        "Flat text file",
        "Graph",
        "Key-value",
        "Relational"
       ],
       "a": 3,
       "why": "Customers, jobs and payments are naturally related tables."
      },
      {
       "q": "A graph database is strongest at...",
       "o": [
        "Sorting a single column",
        "Replacing backups",
        "Following connections between things",
        "Storing one big number"
       ],
       "a": 2,
       "why": "Relationship traversal is its specialty."
      }
     ],
     "cards": [
      [
       "Relational",
       "Data in linked tables."
      ],
      [
       "Document",
       "Flexible JSON-like records."
      ],
      [
       "Key-value",
       "Fetch a value by its key."
      ]
     ],
     "best": {
      "t": "Non-relational data offerings",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-non-relational-data-offerings-azure/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40,
      "yt": {
       "id": "E9AgJnsEvG4",
       "t": "Relational vs. Non-Relational Databases",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cgs1540c-1-3.jpg",
     "imgAlt": "Four different brass containers on a shelf: a filing drawer, a stack of index cards, a coat-check ticket rack and a ball of linked string",
     "refresh": "cgs1540c.models"
    },
    {
     "id": "1-4",
     "t": "Transactions in plain words",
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
     "why": "Mr. Wood takes a deposit: the system must mark the job as paid and add the money to the cash total. If it crashes between the two steps, the books are wrong and nobody notices until tax time.",
     "learn": [
      {
       "h": "What a transaction is",
       "p": [
        "A <b>transaction</b> is a group of changes that must all happen or none of them happen. The classic example is moving $100 from account A to account B: subtract from A and add to B."
       ]
      },
      {
       "h": "The two ending words",
       "p": [
        "<b>COMMIT</b> means keep all the changes. <b>ROLLBACK</b> means undo them all, as if nothing happened. If the power dies mid-way, the database rolls back for you."
       ]
      },
      {
       "h": "Why it matters",
       "p": [
        "Without transactions you get half-done work: money that left one place and never arrived. Anything that touches two or more rows for one business event belongs in a transaction."
       ]
      }
     ],
     "worked": {
      "setup": "Move $100 from A to B.",
      "steps": [
       {
        "do": "Start the transaction.",
        "why": "BEGIN marks the start."
       },
       {
        "do": "Do both changes.",
        "why": "Subtract 100 from A, add 100 to B."
       },
       {
        "do": "Finish.",
        "why": "COMMIT keeps both. If anything failed, ROLLBACK undoes both."
       }
      ],
      "result": "Both or neither, never one."
     },
     "turn": {
      "q": "Moving $100 is two steps. If the system crashes after step 1, how many steps should remain applied? Type a number.",
      "a": [
       "0",
       "zero"
      ],
      "hint": "Think all-or-nothing.",
      "sol": "Zero. The transaction rolls back, so neither step counts."
     },
     "field": {
      "client": "Marking a job paid and updating the cash total",
      "ask": "You wrap both writes in one transaction so the books cannot half-update."
     },
     "explain": "In your own words: give one business event at a client that needs a transaction.",
     "quiz": [
      {
       "q": "A transaction is...",
       "o": [
        "A group of changes that all succeed or all fail",
        "A kind of index",
        "A backup file",
        "A single SELECT"
       ],
       "a": 0,
       "why": "All-or-nothing is the definition."
      },
      {
       "q": "Which keyword undoes the whole group?",
       "o": [
        "COMMIT",
        "ROLLBACK",
        "SELECT",
        "JOIN"
       ],
       "a": 1,
       "why": "ROLLBACK cancels everything since BEGIN."
      },
      {
       "q": "Crash after step 1 of 2 inside a transaction. Result:",
       "o": [
        "The table is deleted",
        "Step 1 stays",
        "Both steps are undone",
        "Step 2 runs later automatically"
       ],
       "a": 2,
       "why": "Unfinished transactions roll back."
      },
      {
       "q": "Which needs a transaction?",
       "o": [
        "Sorting a list",
        "Printing a report",
        "Reading one customer's name",
        "Paying an invoice and updating the balance"
       ],
       "a": 3,
       "why": "Two writes for one event must stay together."
      },
      {
       "q": "COMMIT means...",
       "o": [
        "Keep the changes",
        "Start over",
        "Lock the table forever",
        "Undo"
       ],
       "a": 0,
       "why": "COMMIT makes the changes permanent."
      }
     ],
     "cards": [
      [
       "Transaction",
       "Changes that all happen or none do."
      ],
      [
       "COMMIT",
       "Keep the changes."
      ],
      [
       "ROLLBACK",
       "Undo the changes."
      ]
     ],
     "best": {
      "t": "SQLite: Transaction (BEGIN, COMMIT, ROLLBACK)",
      "u": "https://www.sqlite.org/lang_transaction.html",
      "by": "SQLite docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 6
     },
     "img": "media/lesson-cgs1540c-1-4.jpg",
     "imgAlt": "Two brass scales exchanging coins through a small hinged gate, caught mid-motion",
     "refresh": "cgs1540c.transactions1"
    }
   ]
  },
  {
   "id": "design",
   "title": "Design: from the client to the diagram",
   "lanes": [
    "L",
    "I"
   ],
   "sum": "Use cases, business rules and the data dictionary, entities, ER diagrams, the three design levels, keys, redundancy, normalization to 3NF, when to denormalize, and tricky attributes.",
   "learn": [
    {
     "h": "Design before SQL",
     "p": [
      "Start with what the client does: use cases and rules. Draw the things and links, then put each fact in exactly one place with keys and normalization. Copy a fact on purpose only after you have measured a real problem."
     ]
    }
   ],
   "terms": [
    [
     "Use case",
     "A short story of one user goal."
    ],
    [
     "Functional",
     "What it must do."
    ],
    [
     "Business rule",
     "A plain statement of how the client works."
    ],
    [
     "Data dictionary",
     "A table describing every column in plain words."
    ],
    [
     "Entity",
     "A kind of thing you store facts about."
    ],
    [
     "Attribute",
     "One fact about an entity."
    ],
    [
     "ER diagram",
     "Boxes and lines showing entities and relationships."
    ],
    [
     "Cardinality",
     "How many on each side of a relationship."
    ]
   ],
   "fde": "A good schema is the cheapest part of a project to get right and the most expensive to fix later.",
   "res": [
    {
     "t": "Lecture 2 Designing: MBTA (starting from requirements)",
     "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=408s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 2 Designing: MBTA (turning the story into a schema)",
     "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=408s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 1 Relating: Relating",
     "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=17s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A use case is...",
     "o": [
      "A bug",
      "A table",
      "One thing a user needs to do",
      "An index"
     ],
     "a": 2,
     "why": "It is a short story of a user goal."
    },
    {
     "q": "A business rule is...",
     "o": [
      "A type of index",
      "A plain statement of how the client works",
      "A SQL command",
      "A server setting"
     ],
     "a": 1,
     "why": "It comes from the client in plain language."
    },
    {
     "q": "Entities usually become...",
     "o": [
      "Tables",
      "Indexes",
      "Queries",
      "Columns"
     ],
     "a": 0,
     "why": "Each entity becomes a table."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Use cases and requirements",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Client",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "Mr. Wood says, \"I just want something to keep track of jobs.\" That sentence is not a design. Your first job is to turn it into things you can build and test.",
     "learn": [
      {
       "h": "Use cases",
       "p": [
        "A <b>use case</b> is one thing a person needs to do with the system, written as a short story: \"Mr. Wood records a new job for an existing customer.\" List them before drawing a single table."
       ]
      },
      {
       "h": "Functional requirements",
       "p": [
        "<b>Functional</b> requirements say what the system must do: store customers, record jobs, show unpaid jobs."
       ]
      },
      {
       "h": "Non-functional requirements",
       "p": [
        "<b>Non-functional</b> requirements say how well: it must answer in under 2 seconds, keep data safe, work on his phone. They are easy to forget and expensive to add later."
       ]
      }
     ],
     "worked": {
      "setup": "Mr. Wood: \"Show me unpaid jobs.\"",
      "steps": [
       {
        "do": "Write the use case.",
        "why": "Mr. Wood views all jobs where paid is no."
       },
       {
        "do": "Pull out facts needed.",
        "why": "Jobs need a paid flag and a customer link."
       },
       {
        "do": "Add a quality rule.",
        "why": "The list loads in under 2 seconds."
       }
      ],
      "result": "One sentence became a use case, two data needs and one non-functional rule."
     },
     "turn": {
      "q": "\"The page must load in under 2 seconds\" is functional or non-functional? Type one phrase.",
      "a": [
       "non-functional",
       "nonfunctional"
      ],
      "hint": "It describes how well, not what.",
      "sol": "Non-functional: it is a quality of the system, not a feature."
     },
     "field": {
      "client": "Discovery call with a small business",
      "ask": "You ask for three real examples of a bad week, then turn them into use cases."
     },
     "explain": "In your own words: write one use case and one non-functional rule for Mr. Wood.",
     "quiz": [
      {
       "q": "A use case is...",
       "o": [
        "A bug",
        "A table",
        "One thing a user needs to do",
        "An index"
       ],
       "a": 2,
       "why": "It is a short story of a user goal."
      },
      {
       "q": "\"Store each customer's phone number\" is...",
       "o": [
        "A key",
        "A view",
        "Functional",
        "Non-functional"
       ],
       "a": 2,
       "why": "It states what the system must do."
      },
      {
       "q": "\"Data must survive a power cut\" is...",
       "o": [
        "Non-functional",
        "A use case",
        "An entity",
        "Functional"
       ],
       "a": 0,
       "why": "It describes a quality, so non-functional."
      },
      {
       "q": "Why list use cases before designing tables?",
       "o": [
        "Tables are optional",
        "They tell you which facts you must store",
        "SQL requires it",
        "It is faster to type"
       ],
       "a": 1,
       "why": "The facts you need come from what users do."
      },
      {
       "q": "Easiest requirement type to forget:",
       "o": [
        "Neither",
        "Non-functional",
        "Functional",
        "Both equal"
       ],
       "a": 1,
       "why": "Quality rules rarely get said out loud."
      }
     ],
     "cards": [
      [
       "Use case",
       "A short story of one user goal."
      ],
      [
       "Functional",
       "What it must do."
      ],
      [
       "Non-functional",
       "How well it must do it."
      ]
     ],
     "best": {
      "t": "Lecture 2 Designing: MBTA (starting from requirements)",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=408s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 6:48. Linked and credited, never copied.",
      "mins": 7,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: MBTA (starting from requirements)",
       "by": "Harvard CS50 SQL",
       "start": 408
      }
     },
     "img": "media/lesson-cgs1540c-2-1.jpg",
     "imgAlt": "A hand-written list of customer requests clipped to a wooden clipboard beside a pencil",
     "refresh": "cgs1540c.usecases"
    },
    {
     "t": "Business rules and the data dictionary",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Client",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 20,
     "imgAlt": "A leather-bound rulebook open on a walnut desk with a brass stamp and index cards, dark study",
     "why": "Mr. Wood says, \"A job always belongs to one customer, and I never give a discount over 20%.\" Those two sentences are business rules, and each one becomes a line in your database. Missing one means bad data later and an angry client.",
     "learn": [
      {
       "h": "Business rules",
       "p": [
        "A <b>business rule</b> is a plain statement of how the client runs things: \"Every job has exactly one customer.\" \"A payment cannot be more than the job price.\" Collect them in the client conversation, in the client's own words, before you design tables."
       ]
      },
      {
       "h": "Rules become design",
       "p": [
        "Each rule turns into something concrete. \"One customer per job\" becomes a foreign key. \"Discount at most 20%\" becomes a CHECK constraint. \"Phone is required\" becomes NOT NULL. A rule that you cannot place anywhere is a rule your database will not enforce."
       ]
      },
      {
       "h": "The data dictionary",
       "p": [
        "A <b>data dictionary</b> is a table that describes every column: its name, meaning, type, whether it is required, its allowed values and an example. It is the one page a new teammate or a client can read to understand the data."
       ],
       "ex": "jobs.discount_pct | whole number 0-20 | required | default 0 | example: 10"
      }
     ],
     "worked": {
      "setup": "Rule: \"A job price is never negative and a customer must have a name.\" Turn it into design.",
      "steps": [
       {
        "do": "Price never negative.",
        "why": "CHECK (price >= 0) on jobs.price."
       },
       {
        "do": "Customer must have a name.",
        "why": "name TEXT NOT NULL on customers."
       },
       {
        "do": "Write the dictionary row.",
        "why": "jobs.price | number | required | at least 0 | example 450."
       }
      ],
      "result": "Two plain sentences became two enforced rules and one dictionary entry."
     },
     "turn": {
      "q": "Which SQL constraint enforces \"discount at most 20\"? Type the keyword.",
      "a": [
       "check"
      ],
      "hint": "It checks that a condition is true for every row.",
      "sol": "CHECK, for example CHECK (discount_pct <= 20)."
     },
     "field": {
      "client": "Discovery with a business owner",
      "ask": "You read each rule back in their words and ask \"is there ever an exception?\" Exceptions found now cost minutes. Found after launch they cost trust."
     },
     "explain": "In your own words: write one business rule for a shop and say which SQL feature would enforce it.",
     "quiz": [
      {
       "q": "A business rule is...",
       "o": [
        "A type of index",
        "A plain statement of how the client works",
        "A SQL command",
        "A server setting"
       ],
       "a": 1,
       "why": "It comes from the client in plain language."
      },
      {
       "q": "\"Every job has exactly one customer\" is enforced with...",
       "o": [
        "A foreign key",
        "A bigger table",
        "A view",
        "A comment"
       ],
       "a": 0,
       "why": "The job row points to one customer row."
      },
      {
       "q": "A data dictionary lists...",
       "o": [
        "Only the table names",
        "Passwords",
        "Each column with its meaning, type and rules",
        "Query speeds"
       ],
       "a": 2,
       "why": "It describes every field in plain words."
      },
      {
       "q": "\"A phone number is required\" maps to...",
       "o": [
        "UNIQUE",
        "LIMIT",
        "GROUP BY",
        "NOT NULL"
       ],
       "a": 3,
       "why": "NOT NULL refuses an empty value."
      },
      {
       "q": "Best time to ask \"any exceptions?\"",
       "o": [
        "During requirements, before building",
        "After launch",
        "Never",
        "Only when it breaks"
       ],
       "a": 0,
       "why": "Early exceptions are cheap."
      }
     ],
     "cards": [
      [
       "Business rule",
       "A plain statement of how the client works."
      ],
      [
       "Data dictionary",
       "A table describing every column in plain words."
      ],
      [
       "CHECK",
       "A constraint that tests a rule on every row."
      ]
     ],
     "id": "2-2",
     "img": "media/lesson-cgs1540c-2-2.jpg",
     "best": {
      "t": "Lecture 2 Designing: MBTA (turning the story into a schema)",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=408s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 6:48. Linked and credited, never copied.",
      "mins": 7,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: MBTA (turning the story into a schema)",
       "by": "Harvard CS50 SQL",
       "start": 408
      }
     },
     "refresh": "cgs1540c.bizrules"
    },
    {
     "id": "2-3",
     "t": "Entities, attributes and relationships",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "Reading Mr. Wood's notes, you underline nouns: customer, job, material, invoice. Those nouns are about to become your tables.",
     "learn": [
      {
       "h": "Entity",
       "p": [
        "An <b>entity</b> is a kind of thing you keep facts about: Customer, Job, Material. Each will usually become a table."
       ]
      },
      {
       "h": "Attribute",
       "p": [
        "An <b>attribute</b> is one fact about an entity: a customer's name, a job's price. Attributes become columns."
       ]
      },
      {
       "h": "Relationship",
       "p": [
        "A <b>relationship</b> connects entities, and its name is usually a verb: a customer <i>books</i> jobs, a job <i>uses</i> materials."
       ]
      }
     ],
     "worked": {
      "setup": "Notes: \"Ana booked a desk for $900 due June 3.\"",
      "steps": [
       {
        "do": "Find the entities.",
        "why": "Customer (Ana) and Job (desk)."
       },
       {
        "do": "Find attributes.",
        "why": "Job: title, price, due date. Customer: name."
       },
       {
        "do": "Find the relationship.",
        "why": "Customer books Job."
       }
      ],
      "result": "Two entities, four attributes, one relationship."
     },
     "turn": {
      "q": "In \"A customer books many jobs\", which word is the relationship? Type it.",
      "a": [
       "books",
       "book"
      ],
      "hint": "Look for the verb.",
      "sol": "Books. It links Customer to Job."
     },
     "field": {
      "client": "Turning interview notes into a model",
      "ask": "You circle nouns and verbs in the client's own words before opening any tool."
     },
     "explain": "In your own words: name two entities and one relationship for a bakery.",
     "quiz": [
      {
       "q": "Entities usually become...",
       "o": [
        "Tables",
        "Indexes",
        "Queries",
        "Columns"
       ],
       "a": 0,
       "why": "Each entity becomes a table."
      },
      {
       "q": "An attribute is...",
       "o": [
        "A fact about an entity",
        "A link between tables",
        "A SQL keyword",
        "A backup"
       ],
       "a": 0,
       "why": "Attributes describe an entity."
      },
      {
       "q": "In \"a job uses materials\", the relationship is...",
       "o": [
        "a",
        "job",
        "materials",
        "uses"
       ],
       "a": 3,
       "why": "The verb names the relationship."
      },
      {
       "q": "Which is an attribute of Customer?",
       "o": [
        "Job",
        "Many",
        "Books",
        "Phone number"
       ],
       "a": 3,
       "why": "Phone number is a fact about a customer."
      },
      {
       "q": "Relationships are usually named with...",
       "o": [
        "Verbs",
        "Colors",
        "Keys only",
        "Numbers"
       ],
       "a": 0,
       "why": "Verbs like books or uses read naturally."
      }
     ],
     "cards": [
      [
       "Entity",
       "A kind of thing you store facts about."
      ],
      [
       "Attribute",
       "One fact about an entity."
      ],
      [
       "Relationship",
       "A link between entities."
      ]
     ],
     "best": {
      "t": "Lecture 1 Relating: Relating",
      "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=17s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 0:17. Linked and credited, never copied.",
      "mins": 8,
      "yt": {
       "id": "_2t18Hy9Z0Y",
       "t": "Lecture 1 Relating: Relating",
       "by": "Harvard CS50 SQL",
       "start": 17
      }
     },
     "img": "media/lesson-cgs1540c-2-3.jpg",
     "imgAlt": "Labeled wooden boxes and small paper tags arranged on a workshop bench",
     "refresh": "cgs1540c.entities"
    },
    {
     "id": "2-4",
     "t": "ER diagrams",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "Mr. Wood cannot read SQL, but he can check a picture. An ER diagram lets him say, \"Yes, a customer can have lots of jobs, but a job has only one customer.\"",
     "learn": [
      {
       "h": "What an ER diagram shows",
       "p": [
        "An <b>entity-relationship (ER) diagram</b> draws entities as boxes, attributes inside, and relationships as lines between boxes."
       ]
      },
      {
       "h": "Reading the line ends",
       "p": [
        "The line ends show <b>cardinality</b>, how many on each side. A single bar means one. A forked \"crow's foot\" means many. So a bar at Customer and a crow's foot at Job reads: one customer, many jobs."
       ]
      },
      {
       "h": "Text version you can write anywhere",
       "p": [
        "CUSTOMER 1 ---- N JOB. You can sketch this in a chat message to confirm the design with the client before drawing anything fancy."
       ]
      }
     ],
     "worked": {
      "setup": "One customer has many jobs; each job belongs to one customer.",
      "steps": [
       {
        "do": "Draw two boxes.",
        "why": "CUSTOMER and JOB."
       },
       {
        "do": "Add the line.",
        "why": "CUSTOMER 1 ---- N JOB."
       },
       {
        "do": "Check both directions.",
        "why": "Read it out loud both ways to catch mistakes."
       }
      ],
      "result": "The crow's foot sits on the JOB side."
     },
     "turn": {
      "q": "A customer has many jobs and each job has one customer. Which side gets the crow's foot: customer or job? Type one word.",
      "a": [
       "job",
       "jobs"
      ],
      "hint": "The \"many\" side gets the fork.",
      "sol": "Job. One customer to many jobs puts the fork at Job."
     },
     "field": {
      "client": "Design review with a non-technical client",
      "ask": "You show a one-page diagram and let the client correct it before any table exists."
     },
     "explain": "In your own words: explain the diagram line CUSTOMER 1 ---- N JOB to a friend.",
     "quiz": [
      {
       "q": "A crow's foot means...",
       "o": [
        "One",
        "Many",
        "Zero",
        "Optional only"
       ],
       "a": 1,
       "why": "The fork stands for many."
      },
      {
       "q": "ER stands for...",
       "o": [
        "Entry row",
        "Entity-relationship",
        "Error report",
        "Easy record"
       ],
       "a": 1,
       "why": "Entity-relationship."
      },
      {
       "q": "Cardinality describes...",
       "o": [
        "Index speed",
        "File size",
        "Column types",
        "How many on each side"
       ],
       "a": 3,
       "why": "It counts how many of one entity relate to the other."
      },
      {
       "q": "CUSTOMER 1 ---- N JOB means a job has...",
       "o": [
        "One customer",
        "No customer",
        "Two customers exactly",
        "Many customers"
       ],
       "a": 0,
       "why": "One customer per job."
      },
      {
       "q": "Why show clients a diagram first?",
       "o": [
        "It is required by SQL",
        "Mistakes are cheaper to fix before building",
        "Diagrams run faster",
        "Clients like colors"
       ],
       "a": 1,
       "why": "Fixing a picture costs minutes; fixing a built database costs days."
      }
     ],
     "cards": [
      [
       "ER diagram",
       "Boxes and lines showing entities and relationships."
      ],
      [
       "Cardinality",
       "How many on each side of a relationship."
      ],
      [
       "Crow's foot",
       "The fork that means many."
      ]
     ],
     "img": "media/lesson-cgs1540c-2-4.jpg",
     "imgAlt": "A sketched diagram of boxes and connecting lines on tracing paper beside a brass compass",
     "best": {
      "t": "Lecture 1 Relating: Entity Relationship Diagrams",
      "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=503s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 8:23. Linked and credited, never copied.",
      "mins": 5,
      "yt": {
       "id": "_2t18Hy9Z0Y",
       "t": "Lecture 1 Relating: Entity Relationship Diagrams",
       "by": "Harvard CS50 SQL",
       "start": 503
      }
     },
     "refresh": "cgs1540c.er"
    },
    {
     "t": "Conceptual, logical and physical design",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Data",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 20,
     "imgAlt": "Three stacked brass drafting plates, a sketch, a blueprint and a metal model, on a dark walnut desk",
     "why": "Mr. Wood and his bookkeeper both look at your design, but they need different pictures. He needs boxes and plain labels. The database needs exact types and keys. Good designers move through three levels instead of jumping to SQL.",
     "learn": [
      {
       "h": "Conceptual: what exists",
       "p": [
        "The <b>conceptual</b> model lists the things the business cares about and how they relate: Customer, Job, Payment. No keys, no types. It is the picture you can show a client."
       ]
      },
      {
       "h": "Logical: how it is organized",
       "p": [
        "The <b>logical</b> model adds attributes, primary keys, foreign keys and normalization, but still does not name a specific database product. Many-to-many links become junction tables here."
       ]
      },
      {
       "h": "Physical: how it is built",
       "p": [
        "The <b>physical</b> model is the real thing: CREATE TABLE statements with exact data types, indexes and constraints for one product such as SQLite or PostgreSQL."
       ],
       "ex": "Customer -(places)-> Job   =>   jobs(id, customer_id, title, price)   =>   CREATE TABLE jobs (...)"
      }
     ],
     "worked": {
      "setup": "Move \"customers place jobs\" through the three levels.",
      "steps": [
       {
        "do": "Conceptual.",
        "why": "Two boxes, Customer and Job, joined by \"places\"."
       },
       {
        "do": "Logical.",
        "why": "customers(id, name), jobs(id, customer_id, title, price), with customer_id as a foreign key."
       },
       {
        "do": "Physical.",
        "why": "CREATE TABLE jobs with INTEGER PRIMARY KEY, TEXT NOT NULL, REAL CHECK (price >= 0)."
       }
      ],
      "result": "Same idea, three levels of detail, each for a different reader."
     },
     "turn": {
      "q": "Which level is the first one to name exact data types like INTEGER and TEXT? Type one word.",
      "a": [
       "physical"
      ],
      "hint": "It is the level that is actually built.",
      "sol": "Physical. Conceptual and logical stay product-neutral."
     },
     "field": {
      "client": "Design review with a client",
      "ask": "You show the conceptual picture to the owner and the physical SQL to the engineer, and both are describing the same design."
     },
     "explain": "In your own words: who is each of the three levels for?",
     "quiz": [
      {
       "q": "The conceptual model shows...",
       "o": [
        "The things and how they relate, in plain labels",
        "Exact column types",
        "Index choices",
        "Server settings"
       ],
       "a": 0,
       "why": "It is for the client conversation."
      },
      {
       "q": "Primary and foreign keys first appear in the...",
       "o": [
        "Conceptual model",
        "Logical model",
        "Chat",
        "Spreadsheet"
       ],
       "a": 1,
       "why": "The logical level organizes the data."
      },
      {
       "q": "CREATE TABLE belongs to the...",
       "o": [
        "Conceptual model",
        "Logical model",
        "Physical model",
        "Requirements"
       ],
       "a": 2,
       "why": "It is built for one real product."
      },
      {
       "q": "A many-to-many link becomes a junction table in the...",
       "o": [
        "Physical model only",
        "Nowhere",
        "Conceptual model only",
        "Logical model"
       ],
       "a": 3,
       "why": "The logical step resolves it."
      },
      {
       "q": "Why use three levels?",
       "o": [
        "Each reader needs a different amount of detail",
        "SQL requires it",
        "It makes tables faster",
        "It avoids keys"
       ],
       "a": 0,
       "why": "Clients and engineers need different pictures."
      }
     ],
     "cards": [
      [
       "Conceptual model",
       "Things and relationships in plain labels."
      ],
      [
       "Logical model",
       "Attributes, keys and normalization, no product named."
      ],
      [
       "Physical model",
       "Real tables, types and indexes for one database."
      ]
     ],
     "id": "2-5",
     "img": "media/lesson-cgs1540c-2-5.jpg",
     "best": {
      "t": "Lecture 2 Designing: Designing",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=17s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 0:17. Linked and credited, never copied.",
      "mins": 7,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: Designing",
       "by": "Harvard CS50 SQL",
       "start": 17
      }
     },
     "refresh": "cgs1540c.levels"
    },
    {
     "id": "2-6",
     "t": "Keys and referential integrity",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Two customers are both named Ana Ruiz. Which one owns the oak shelf job? Without a unique identity per row, the database cannot tell, and neither can you.",
     "learn": [
      {
       "h": "Primary key",
       "p": [
        "A <b>primary key</b> is a column (or set of columns) whose value is unique for every row and never empty. Most tables use an id number."
       ]
      },
      {
       "h": "Foreign key",
       "p": [
        "A <b>foreign key</b> is a column holding another table's primary key. In jobs, customer_id points to a row in customers. That pointer is how tables link."
       ]
      },
      {
       "h": "Referential integrity",
       "p": [
        "<b>Referential integrity</b> means every foreign key points to a row that exists. The database refuses a job for customer 99 if customer 99 does not exist. In SQLite you must switch this on with PRAGMA foreign_keys = ON."
       ]
      }
     ],
     "worked": {
      "setup": "Table job(job_id, customer_id, title).",
      "steps": [
       {
        "do": "Find the key that identifies the row.",
        "why": "job_id is unique per job: primary key."
       },
       {
        "do": "Find the pointer.",
        "why": "customer_id points at the customer table: foreign key."
       },
       {
        "do": "Apply the rule.",
        "why": "A job with customer_id 99 is refused if no customer 99 exists."
       }
      ],
      "result": "One primary key, one foreign key, one rule that keeps them honest."
     },
     "turn": {
      "q": "In job(job_id, customer_id, title), which column is the foreign key? Type its name.",
      "a": [
       "customer_id",
       "customerid"
      ],
      "hint": "Which column points at another table?",
      "sol": "customer_id. It stores the customer's primary key."
     },
     "field": {
      "client": "Orphan rows in a client's old system",
      "ask": "You find jobs pointing at deleted customers and fix them by adding a foreign key rule."
     },
     "explain": "In your own words: what bad thing happens without referential integrity?",
     "quiz": [
      {
       "q": "A primary key must be...",
       "o": [
        "Optional",
        "Repeated",
        "Unique and never empty",
        "Text only"
       ],
       "a": 2,
       "why": "It identifies one row for sure."
      },
      {
       "q": "A foreign key stores...",
       "o": [
        "Another table's primary key value",
        "A copy of the table",
        "A random number",
        "A password"
       ],
       "a": 0,
       "why": "It points to a row elsewhere."
      },
      {
       "q": "Referential integrity blocks...",
       "o": [
        "All deletes",
        "Pointers to rows that do not exist",
        "Sorting",
        "Indexes"
       ],
       "a": 1,
       "why": "No dangling pointers."
      },
      {
       "q": "Two customers share the name Ana Ruiz. What tells them apart?",
       "o": [
        "Luck",
        "Their city",
        "Their primary key",
        "Row order"
       ],
       "a": 2,
       "why": "A unique id per row."
      },
      {
       "q": "In SQLite, foreign key checks are...",
       "o": [
        "Impossible",
        "Only for text",
        "Always on by default",
        "Off until you enable them"
       ],
       "a": 3,
       "why": "SQLite requires PRAGMA foreign_keys = ON per connection."
      }
     ],
     "cards": [
      [
       "Primary key",
       "Unique, non-empty row identity."
      ],
      [
       "Foreign key",
       "A column that points to another table's key."
      ],
      [
       "Referential integrity",
       "Pointers must hit real rows."
      ]
     ],
     "best": {
      "t": "Lecture 1 Relating: Keys",
      "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=815s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 13:35. Linked and credited, never copied.",
      "mins": 13,
      "yt": {
       "id": "_2t18Hy9Z0Y",
       "t": "Lecture 1 Relating: Keys",
       "by": "Harvard CS50 SQL",
       "start": 815
      }
     },
     "img": "media/lesson-cgs1540c-2-6.jpg",
     "imgAlt": "A brass key hanging from a labeled tag next to a matching brass lock plate on dark wood",
     "refresh": "cgs1540c.keys"
    },
    {
     "id": "2-7",
     "t": "Redundancy and why it bites",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Mr. Wood's spreadsheet repeats Ana's phone number on 40 job rows. She changes numbers. Three rows get updated, 37 do not. Now which number is right?",
     "learn": [
      {
       "h": "Redundancy",
       "p": [
        "<b>Redundancy</b> means storing the same fact in more than one place. A little can be deliberate. Uncontrolled copies are the main enemy of trustworthy data."
       ]
      },
      {
       "h": "Three anomalies",
       "p": [
        "<b>Update anomaly</b>: change one copy, miss the others. <b>Insert anomaly</b>: cannot record a customer until they book a job. <b>Delete anomaly</b>: deleting their last job also deletes the only record of the customer."
       ]
      },
      {
       "h": "The cure",
       "p": [
        "Store each fact once, in the table about that thing, and link with keys. That cure has a formal name, normalization, in the next lessons."
       ]
      }
     ],
     "worked": {
      "setup": "A jobs sheet repeats customer_phone on every row.",
      "steps": [
       {
        "do": "Count the copies.",
        "why": "Ana has 40 job rows, so 40 copies."
       },
       {
        "do": "Change the phone.",
        "why": "You must update 40 rows."
       },
       {
        "do": "Redesign.",
        "why": "Put phone in customers once and link jobs by customer_id: one place to change."
       }
      ],
      "result": "Redundancy turns one change into 40 chances to be wrong."
     },
     "turn": {
      "q": "In the redesigned database, how many places hold Ana's phone number? Type a number.",
      "a": [
       "1",
       "one"
      ],
      "hint": "Store each fact once.",
      "sol": "One: the customers table."
     },
     "field": {
      "client": "Cleaning up a messy spreadsheet",
      "ask": "Your first fix is usually moving repeated customer details into their own table."
     },
     "explain": "In your own words: describe an insert anomaly with an example from a school or a shop.",
     "quiz": [
      {
       "q": "Redundancy is...",
       "o": [
        "Using an index",
        "A kind of key",
        "Speeding up reads",
        "Storing a fact in several places"
       ],
       "a": 3,
       "why": "Repeated copies of one fact."
      },
      {
       "q": "Missing some copies when updating is a(n)...",
       "o": [
        "Insert anomaly",
        "Update anomaly",
        "Delete anomaly",
        "Join"
       ],
       "a": 1,
       "why": "Update anomaly."
      },
      {
       "q": "Cannot add a customer until they book a job:",
       "o": [
        "Good design",
        "Update anomaly",
        "Insert anomaly",
        "Delete anomaly"
       ],
       "a": 2,
       "why": "Insert anomaly."
      },
      {
       "q": "Deleting a customer's only job also erases the customer:",
       "o": [
        "Update anomaly",
        "Backup",
        "Delete anomaly",
        "Insert anomaly"
       ],
       "a": 2,
       "why": "Delete anomaly."
      },
      {
       "q": "The basic cure is to...",
       "o": [
        "Store each fact once and link with keys",
        "Drop the table",
        "Use bigger disks",
        "Copy more"
       ],
       "a": 0,
       "why": "One place per fact."
      }
     ],
     "cards": [
      [
       "Redundancy",
       "Same fact stored in many places."
      ],
      [
       "Update anomaly",
       "Some copies change, others do not."
      ],
      [
       "Insert/Delete anomaly",
       "Design forces side effects when adding or removing."
      ]
     ],
     "img": "media/lesson-cgs1540c-2-7.jpg",
     "imgAlt": "Several identical index cards with slightly different handwriting stacked untidily on a leather desk",
     "best": {
      "t": "Lecture 2 Designing: Normalization",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=844s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 14:04. Linked and credited, never copied.",
      "mins": 6,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: Normalization",
       "by": "Harvard CS50 SQL",
       "start": 844
      }
     },
     "refresh": "cgs1540c.redundancy"
    },
    {
     "id": "2-8",
     "t": "Normalization to 3NF",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "why": "Mr. Wood's orders sheet has order_id, customer_id and customer_city. Customer 3 appears on five rows, and one row says Miami while another says Mimai. Normalization is the checklist that removes this class of mess.",
     "learn": [
      {
       "h": "1NF: one value per cell",
       "p": [
        "First normal form: every cell holds a single value, no lists inside a cell, and each row is unique. \"tools: saw, drill\" in one cell breaks it."
       ]
      },
      {
       "h": "2NF: depend on the whole key",
       "p": [
        "Second normal form: when the key has several columns, every other column must depend on all of them, not just part. (If a key is a single column, you pass 2NF automatically.)"
       ]
      },
      {
       "h": "3NF: depend on nothing but the key",
       "p": [
        "Third normal form: non-key columns must depend on the key, not on each other. In order(order_id, customer_id, customer_city), customer_city depends on customer_id, not on order_id. Move it to a customers table.",
        "Memory line: each fact depends on the key, the whole key, and nothing but the key."
       ]
      }
     ],
     "worked": {
      "setup": "order(order_id, customer_id, customer_city).",
      "steps": [
       {
        "do": "Ask what determines customer_city.",
        "why": "The customer, not the order."
       },
       {
        "do": "Spot the chain.",
        "why": "order_id determines customer_id, which determines customer_city. That is a transitive dependency."
       },
       {
        "do": "Split.",
        "why": "order(order_id, customer_id) and customer(customer_id, customer_city)."
       }
      ],
      "result": "Now each city is stored once per customer."
     },
     "turn": {
      "q": "order(order_id, customer_id, customer_city) breaks which normal form? Type 1, 2 or 3.",
      "a": [
       "3",
       "3nf",
       "third",
       "thirdnormalform"
      ],
      "hint": "city depends on customer_id, a non-key column.",
      "sol": "Third normal form: customer_city depends on a non-key column (customer_id)."
     },
     "field": {
      "client": "Fixing a reporting database that disagrees with itself",
      "ask": "You trace each column to the thing it describes and move it to that table."
     },
     "explain": "In your own words: explain \"the key, the whole key and nothing but the key.\"",
     "quiz": [
      {
       "q": "1NF requires...",
       "o": [
        "One value per cell",
        "Three tables",
        "An index per column",
        "No keys"
       ],
       "a": 0,
       "why": "Atomic cells."
      },
      {
       "q": "A list \"saw, drill\" in one cell breaks...",
       "o": [
        "Referential integrity only",
        "1NF",
        "3NF only",
        "No form"
       ],
       "a": 1,
       "why": "Not atomic."
      },
      {
       "q": "3NF removes dependencies between...",
       "o": [
        "Keys and indexes",
        "Rows",
        "Tables",
        "Non-key columns"
       ],
       "a": 3,
       "why": "Non-key columns must not determine each other."
      },
      {
       "q": "customer_city belongs in...",
       "o": [
        "The customers table",
        "Both always",
        "No table",
        "The orders table"
       ],
       "a": 0,
       "why": "It describes the customer."
      },
      {
       "q": "Normalizing mainly reduces...",
       "o": [
        "Redundancy and anomalies",
        "Disk color",
        "Query names",
        "Keys"
       ],
       "a": 0,
       "why": "Fewer duplicate facts, fewer anomalies."
      }
     ],
     "cards": [
      [
       "1NF",
       "Single values per cell, unique rows."
      ],
      [
       "2NF",
       "Depend on the whole key."
      ],
      [
       "3NF",
       "Depend on nothing but the key."
      ]
     ],
     "img": "media/lesson-cgs1540c-2-8.jpg",
     "imgAlt": "A tall cabinet with neatly labeled drawers, one drawer pulled open to reveal sorted cards",
     "best": {
      "t": "Lecture 2 Designing: Normalization",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=844s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 14:04. Linked and credited, never copied.",
      "mins": 6,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: Normalization",
       "by": "Harvard CS50 SQL",
       "start": 844
      }
     },
     "refresh": "cgs1540c.normal"
    },
    {
     "t": "When to denormalize on purpose",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 20,
     "imgAlt": "A brass pocket scale weighing a tall ledger stack against a small flat summary card, dark walnut desk",
     "why": "A client dashboard joins five tables every time it opens and takes 9 seconds. You normalized correctly, and it is still too slow. Sometimes the fix is to copy a number on purpose, and knowing when is a mark of a senior engineer.",
     "learn": [
      {
       "h": "Denormalization",
       "p": [
        "<b>Denormalization</b> means storing a fact in more than one place on purpose, to make reads faster or simpler. It is the opposite of what normalization does, and it is a trade, not a mistake."
       ]
      },
      {
       "h": "What you pay",
       "p": [
        "Copies can drift apart. If a customer changes their name, every copy must change too. You now need a plan (a trigger, a nightly job, or a rebuild) to keep copies in step."
       ]
      },
      {
       "h": "When it is worth it",
       "p": [
        "Do it for read-heavy reports and dashboards, for AI pipelines that read big flat tables, and for numbers that are expensive to recompute. Do not do it for data that people edit often. Always normalize first, measure, then denormalize one spot."
       ],
       "ex": "jobs.customer_name copied from customers.name so the report needs no join"
      }
     ],
     "worked": {
      "setup": "A report lists 10,000 jobs with the customer name and joins two tables each time. It is slow.",
      "steps": [
       {
        "do": "Measure first.",
        "why": "Use EXPLAIN QUERY PLAN and time it. Maybe an index fixes it with no copy at all."
       },
       {
        "do": "If still slow, copy one column.",
        "why": "Add customer_name to a report table."
       },
       {
        "do": "Plan the upkeep.",
        "why": "Rebuild the report table every night, so copies never drift for more than a day."
       }
      ],
      "result": "A fast read path, with a written rule for keeping the copy honest."
     },
     "turn": {
      "q": "Denormalizing stores a fact in how many places: one or more than one? Type one or many.",
      "a": [
       "many",
       "more",
       "morethanone",
       "morethan1"
      ],
      "hint": "The word \"denormalize\" undoes the no-repeats rule.",
      "sol": "More than one. You repeat it on purpose, and then you must keep the copies in step."
     },
     "field": {
      "client": "A slow client dashboard",
      "ask": "You show the query time before and after, say what the copy costs in upkeep, and let the client choose."
     },
     "explain": "In your own words: why should you normalize first and denormalize only after measuring?",
     "quiz": [
      {
       "q": "Denormalization is...",
       "o": [
        "Deleting data",
        "Copying data on purpose for speed",
        "A kind of key",
        "A backup"
       ],
       "a": 1,
       "why": "It trades extra copies for faster reads."
      },
      {
       "q": "The main risk is...",
       "o": [
        "Copies drifting apart",
        "Missing tables",
        "Syntax errors",
        "Slower writes to disk only"
       ],
       "a": 0,
       "why": "When one copy changes and the other does not."
      },
      {
       "q": "Good place to denormalize:",
       "o": [
        "A read-heavy report table",
        "A table people edit all day",
        "A primary key",
        "A password column"
       ],
       "a": 0,
       "why": "Rarely changed, often read."
      },
      {
       "q": "What comes before denormalizing?",
       "o": [
        "Nothing",
        "Guess",
        "Normalize, then measure",
        "Delete indexes"
       ],
       "a": 2,
       "why": "You need proof it is slow."
      },
      {
       "q": "Why do AI pipelines often use flat tables?",
       "o": [
        "SQL forbids joins",
        "It saves disk always",
        "Keys are illegal",
        "Models read one wide table easily"
       ],
       "a": 3,
       "why": "A single wide table is simple to feed to a model."
      }
     ],
     "cards": [
      [
       "Denormalization",
       "Storing a fact in more than one place on purpose."
      ],
      [
       "Drift",
       "Copies of one fact that stop matching."
      ],
      [
       "Read-heavy",
       "Read far more often than written, so copies are cheap."
      ]
     ],
     "id": "2-9",
     "img": "media/lesson-cgs1540c-2-9.jpg",
     "best": {
      "t": "Lecture 4 Viewing: Aggregating (a summary view)",
      "u": "https://www.youtube.com/watch?v=jZwGVuA8PMI&t=1275s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 21:15. Linked and credited, never copied.",
      "mins": 12,
      "yt": {
       "id": "jZwGVuA8PMI",
       "t": "Lecture 4 Viewing: Aggregating (a summary view)",
       "by": "Harvard CS50 SQL",
       "start": 1275
      }
     },
     "refresh": "cgs1540c.denorm"
    },
    {
     "id": "2-10",
     "t": "Tricky attributes and cardinality",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Mr. Wood says a job can use many materials, and a material can be used on many jobs. A foreign key alone cannot model that. You need a new kind of table.",
     "learn": [
      {
       "h": "Multi-valued and composite",
       "p": [
        "<b>Multi-valued</b>: one entity has several values for one attribute, such as a customer with three phone numbers. Give them their own table. <b>Composite</b>: an attribute made of parts, such as a full address. Store the parts separately (street, city, zip) so you can search them."
       ]
      },
      {
       "h": "Derived",
       "p": [
        "<b>Derived</b>: can be calculated from other data, like a job's total from its line items. Usually compute it in a query instead of storing a copy that can go stale."
       ]
      },
      {
       "h": "Many-to-many and the associative entity",
       "p": [
        "<b>Cardinality</b> can be one-to-one, one-to-many or many-to-many. For many-to-many, add an <b>associative entity</b> (also called a junction or bridge table) that holds one row per pairing, with a foreign key to each side. Example: job_materials(job_id, material_id, quantity)."
       ]
      }
     ],
     "worked": {
      "setup": "Jobs and materials are many-to-many.",
      "steps": [
       {
        "do": "Spot the cardinality.",
        "why": "A job has many materials and a material appears on many jobs."
       },
       {
        "do": "Add the middle table.",
        "why": "job_materials(job_id, material_id, quantity)."
       },
       {
        "do": "Check keys.",
        "why": "Its primary key can be the pair (job_id, material_id)."
       }
      ],
      "result": "The new table turns one many-to-many into two one-to-many links."
     },
     "turn": {
      "q": "Students take many classes and classes have many students. What kind of table links them? Type one word.",
      "a": [
       "associative",
       "junction",
       "bridge",
       "link",
       "linking",
       "join"
      ],
      "hint": "A table that sits between two entities.",
      "sol": "An associative (junction) table, with one row per student-class pairing."
     },
     "field": {
      "client": "Modeling a client's products and orders",
      "ask": "You add an order_items table because orders and products are many-to-many."
     },
     "explain": "In your own words: why not store a job's total as a column?",
     "quiz": [
      {
       "q": "A customer with three phone numbers has a...",
       "o": [
        "Composite key only",
        "Foreign key",
        "Multi-valued attribute",
        "Derived attribute"
       ],
       "a": 2,
       "why": "Several values for one attribute."
      },
      {
       "q": "Total = sum of line items is...",
       "o": [
        "Derived",
        "Composite",
        "A key",
        "Multi-valued"
       ],
       "a": 0,
       "why": "It can be calculated."
      },
      {
       "q": "Many-to-many is modeled with...",
       "o": [
        "An associative table",
        "A bigger column",
        "A view only",
        "Nothing"
       ],
       "a": 0,
       "why": "A junction table with two foreign keys."
      },
      {
       "q": "An address split into street, city, zip is...",
       "o": [
        "A transaction",
        "Composite broken into parts",
        "Derived",
        "Redundant"
       ],
       "a": 1,
       "why": "Composite attribute stored as parts."
      },
      {
       "q": "job_materials(job_id, material_id, quantity): quantity depends on...",
       "o": [
        "Only material_id",
        "Nothing",
        "The pair",
        "Only job_id"
       ],
       "a": 2,
       "why": "How much of a material a job used depends on both."
      }
     ],
     "cards": [
      [
       "Multi-valued",
       "Several values for one attribute."
      ],
      [
       "Derived",
       "Calculable from other data."
      ],
      [
       "Associative entity",
       "Table that links two many-to-many sides."
      ]
     ],
     "img": "media/lesson-cgs1540c-2-10.jpg",
     "imgAlt": "A brass bridge connecting two wooden shelves with small wooden blocks crossing it",
     "best": {
      "t": "Lecture 1 Relating: Entity Relationship Diagrams",
      "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=503s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 8:23. Linked and credited, never copied.",
      "mins": 5,
      "yt": {
       "id": "_2t18Hy9Z0Y",
       "t": "Lecture 1 Relating: Entity Relationship Diagrams",
       "by": "Harvard CS50 SQL",
       "start": 503
      }
     },
     "refresh": "cgs1540c.cardinality"
    }
   ]
  },
  {
   "id": "sql",
   "title": "SQL from zero",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "CREATE TABLE and types, constraints, INSERT, UPDATE and DELETE, SELECT and WHERE, sorting and aggregates, joins, subqueries, and views.",
   "learn": [
    {
     "h": "Ask and change data",
     "p": [
      "SQL has a small set of verbs. CREATE builds tables, INSERT/UPDATE/DELETE change rows, SELECT asks questions, and joins and subqueries connect tables. Always write WHERE before you run a change."
     ]
    }
   ],
   "terms": [
    [
     "CREATE TABLE",
     "Defines a table."
    ],
    [
     "Data type",
     "Kind of value a column holds."
    ],
    [
     "NOT NULL",
     "A value is required."
    ],
    [
     "UNIQUE",
     "No duplicates."
    ],
    [
     "INSERT",
     "Add rows."
    ],
    [
     "UPDATE",
     "Change rows."
    ],
    [
     "SELECT",
     "Choose columns."
    ],
    [
     "WHERE",
     "Filter rows."
    ]
   ],
   "fde": "On day one at a client you read their database and answer a question without waiting for a data team.",
   "res": [
    {
     "t": "Lecture 2 Designing: CREATE TABLE",
     "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=1224s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 2 Designing: Table and column constraints",
     "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=2727s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 3 Writing: Inserting",
     "u": "https://www.youtube.com/watch?v=BD08USRd2M8&t=373s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "CREATE TABLE does what?",
     "o": [
      "Deletes data",
      "Makes an index",
      "Adds a row",
      "Defines a table and its columns"
     ],
     "a": 3,
     "why": "It defines structure."
    },
    {
     "q": "NOT NULL means...",
     "o": [
      "Zero only",
      "Text only",
      "Unique",
      "A value is required"
     ],
     "a": 3,
     "why": "The column cannot be empty."
    },
    {
     "q": "INSERT...",
     "o": [
      "Adds rows",
      "Removes rows",
      "Changes a type",
      "Drops tables"
     ],
     "a": 0,
     "why": "INSERT adds."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "CREATE TABLE and data types",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 20,
     "why": "Time to build. Mr. Wood's design says customers and jobs. CREATE TABLE is the statement that turns your ER diagram into something real.",
     "learn": [
      {
       "h": "The statement",
       "p": [
        "<b>CREATE TABLE</b> names a table and lists its columns, each with a name and a type.",
        "Every column gets a <b>data type</b> that says what kind of value it holds."
       ],
       "ex": "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);"
      },
      {
       "h": "Common types",
       "p": [
        "INTEGER for whole numbers, TEXT for words, REAL or NUMERIC for decimals, and dates usually stored as TEXT in a fixed format like 2027-03-14. SQLite is flexible about types (it uses <b>type affinity</b>, a preference rather than a strict rule); PostgreSQL and MySQL are stricter."
       ]
      },
      {
       "h": "Money warning",
       "p": [
        "Decimals stored as floating-point can drift by a fraction of a cent. For real money, many teams store whole cents as an INTEGER."
       ]
      }
     ],
     "worked": {
      "setup": "Create a jobs table with an id, a title and a price.",
      "steps": [
       {
        "do": "Name the table.",
        "why": "CREATE TABLE jobs (...)"
       },
       {
        "do": "List columns with types.",
        "why": "id INTEGER PRIMARY KEY, title TEXT, price REAL"
       },
       {
        "do": "End with a semicolon.",
        "why": "It marks the end of the statement."
       }
      ],
      "result": "CREATE TABLE jobs (id INTEGER PRIMARY KEY, title TEXT, price REAL);"
     },
     "turn": {
      "q": "Write the column definition for a text column named city (just the column part, like name type).",
      "a": [
       "citytext",
       "city text"
      ],
      "hint": "Name first, then the type.",
      "sol": "city TEXT"
     },
     "field": {
      "client": "Building a client's first schema",
      "ask": "You write the CREATE TABLE statements, save them in a file, and run them on a fresh database so anyone can rebuild it."
     },
     "explain": "In your own words: why store money as integer cents?",
     "quiz": [
      {
       "q": "CREATE TABLE does what?",
       "o": [
        "Deletes data",
        "Makes an index",
        "Adds a row",
        "Defines a table and its columns"
       ],
       "a": 3,
       "why": "It defines structure."
      },
      {
       "q": "Best type for a whole-number id:",
       "o": [
        "INTEGER",
        "BLOB",
        "DATE only",
        "TEXT"
       ],
       "a": 0,
       "why": "Whole numbers use INTEGER."
      },
      {
       "q": "Each column needs...",
       "o": [
        "A name and a type",
        "Only a name",
        "A color",
        "A joke"
       ],
       "a": 0,
       "why": "Name plus type."
      },
      {
       "q": "Why can floating decimals be risky for money?",
       "o": [
        "They need keys",
        "They are too big",
        "They can drift by tiny fractions",
        "They are text"
       ],
       "a": 2,
       "why": "Binary floating point cannot represent every decimal exactly."
      },
      {
       "q": "SQLite type affinity means...",
       "o": [
        "Types are random",
        "Only TEXT works",
        "Types are a preference, not strictly enforced",
        "No types exist"
       ],
       "a": 2,
       "why": "SQLite is flexible about declared types."
      }
     ],
     "cards": [
      [
       "CREATE TABLE",
       "Defines a table."
      ],
      [
       "Data type",
       "Kind of value a column holds."
      ],
      [
       "Type affinity",
       "SQLite's flexible type preference."
      ]
     ],
     "best": {
      "t": "Lecture 2 Designing: CREATE TABLE",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=1224s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 20:24. Linked and credited, never copied.",
      "mins": 7,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: CREATE TABLE",
       "by": "Harvard CS50 SQL",
       "start": 1224
      }
     },
     "img": "media/lesson-cgs1540c-3-1.jpg",
     "imgAlt": "An empty ruled ledger page with column headings drawn in ink and a fountain pen resting on it",
     "refresh": "cgs1540c.create"
    },
    {
     "id": "3-2",
     "t": "Constraints",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 20,
     "why": "A job with no title, a negative price, or a customer who does not exist: constraints are the rules that make the database refuse nonsense, even if the app has a bug.",
     "learn": [
      {
       "h": "Common constraints",
       "p": [
        "<b>PRIMARY KEY</b>: unique and non-empty row id. <b>NOT NULL</b>: a value is required. <b>UNIQUE</b>: no duplicates in this column. <b>DEFAULT</b>: a value used when none is given. <b>CHECK</b>: a rule such as price >= 0. <b>FOREIGN KEY</b>: must point at a real row elsewhere."
       ],
       "ex": "price REAL CHECK (price >= 0), status TEXT DEFAULT 'quoted'"
      },
      {
       "h": "What NULL means",
       "p": [
        "<b>NULL</b> means \"no value / unknown\". It is not zero and not an empty string. NOT NULL forbids it."
       ]
      },
      {
       "h": "Why in the database, not just the app",
       "p": [
        "Apps change and get bugs. A constraint is enforced for every program that touches the data, forever."
       ]
      }
     ],
     "worked": {
      "setup": "Stop two customers sharing an email.",
      "steps": [
       {
        "do": "Pick the constraint.",
        "why": "UNIQUE."
       },
       {
        "do": "Add it to the column.",
        "why": "email TEXT UNIQUE"
       },
       {
        "do": "Test it.",
        "why": "A second insert of the same email fails."
       }
      ],
      "result": "email TEXT UNIQUE"
     },
     "turn": {
      "q": "Which constraint stops two customers from sharing one email? Type one word.",
      "a": [
       "unique"
      ],
      "hint": "No duplicates allowed.",
      "sol": "UNIQUE."
     },
     "field": {
      "client": "Data quality at a client",
      "ask": "You add NOT NULL and CHECK rules so bad rows from an old import get rejected instead of spreading."
     },
     "explain": "In your own words: why is NULL not the same as 0?",
     "quiz": [
      {
       "q": "NOT NULL means...",
       "o": [
        "Zero only",
        "Text only",
        "Unique",
        "A value is required"
       ],
       "a": 3,
       "why": "The column cannot be empty."
      },
      {
       "q": "CHECK (price >= 0) prevents...",
       "o": [
        "Negative prices",
        "Long titles",
        "Joins",
        "Sorting"
       ],
       "a": 0,
       "why": "It enforces a rule on values."
      },
      {
       "q": "DEFAULT supplies...",
       "o": [
        "A view",
        "A value when none is given",
        "A key",
        "An index"
       ],
       "a": 1,
       "why": "Fallback value."
      },
      {
       "q": "NULL is...",
       "o": [
        "Unknown or missing",
        "A key",
        "Zero",
        "An empty string"
       ],
       "a": 0,
       "why": "It means no value."
      },
      {
       "q": "Why enforce rules in the database?",
       "o": [
        "It looks neat",
        "SQL demands it",
        "Apps never have bugs",
        "Every program using the data is covered"
       ],
       "a": 3,
       "why": "One enforcement point for all callers."
      }
     ],
     "cards": [
      [
       "NOT NULL",
       "A value is required."
      ],
      [
       "UNIQUE",
       "No duplicates."
      ],
      [
       "CHECK",
       "A custom rule on values."
      ]
     ],
     "best": {
      "t": "Lecture 2 Designing: Table and column constraints",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=2727s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 45:27. Linked and credited, never copied.",
      "mins": 15,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: Table and column constraints",
       "by": "Harvard CS50 SQL",
       "start": 2727
      }
     },
     "img": "media/lesson-cgs1540c-3-2.jpg",
     "imgAlt": "A brass gate with a latch that only opens for a matching tag, on a leather-topped counter",
     "refresh": "cgs1540c.constraints"
    },
    {
     "id": "3-3",
     "t": "INSERT, UPDATE and DELETE",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Mr. Wood marks a job as done, and the SQL is one line. Forget one small word and every job gets marked done. This lesson is about writing changes safely.",
     "learn": [
      {
       "h": "INSERT",
       "p": [
        "Adds a row: INSERT INTO jobs (title, price) VALUES ('Shelf', 450);"
       ],
       "ex": "INSERT INTO jobs (customer_id, title, price) VALUES (1, 'Oak shelf', 450);"
      },
      {
       "h": "UPDATE",
       "p": [
        "Changes existing rows: UPDATE jobs SET status = 'done' WHERE id = 3; The <b>WHERE</b> picks which rows. Without it, every row changes."
       ]
      },
      {
       "h": "DELETE",
       "p": [
        "Removes rows: DELETE FROM jobs WHERE id = 3; Same danger: no WHERE deletes everything."
       ]
      },
      {
       "h": "Safe habit",
       "p": [
        "Write the SELECT with the same WHERE first and check the rows it returns. Then change SELECT * to UPDATE or DELETE. Wrap risky changes in a transaction so you can ROLLBACK."
       ]
      }
     ],
     "worked": {
      "setup": "Mark job 3 done.",
      "steps": [
       {
        "do": "First check.",
        "why": "SELECT * FROM jobs WHERE id = 3; returns the right row."
       },
       {
        "do": "Then change.",
        "why": "UPDATE jobs SET status = 'done' WHERE id = 3;"
       },
       {
        "do": "Verify.",
        "why": "Run the SELECT again."
       }
      ],
      "result": "UPDATE jobs SET status = 'done' WHERE id = 3;"
     },
     "turn": {
      "q": "Write a statement that sets status to 'done' for the job with id 5.",
      "a": [
       "updatejobssetstatus='done'whereid=5;",
       "updatejobssetstatus='done'whereid=5",
       "updatejobssetstatus=\"done\"whereid=5;",
       "updatejobssetstatus=\"done\"whereid=5"
      ],
      "hint": "UPDATE table SET column = value WHERE condition.",
      "sol": "UPDATE jobs SET status = 'done' WHERE id = 5;"
     },
     "field": {
      "client": "A client's script deleted every row",
      "ask": "You trace it to a DELETE with no WHERE and add a rule: SELECT first, then change, inside a transaction."
     },
     "explain": "In your own words: describe your three-step habit for any UPDATE or DELETE.",
     "quiz": [
      {
       "q": "INSERT...",
       "o": [
        "Adds rows",
        "Removes rows",
        "Changes a type",
        "Drops tables"
       ],
       "a": 0,
       "why": "INSERT adds."
      },
      {
       "q": "An UPDATE without WHERE...",
       "o": [
        "Adds a row",
        "Changes every row",
        "Changes none",
        "Errors always"
       ],
       "a": 1,
       "why": "No filter means all rows."
      },
      {
       "q": "Before a risky DELETE you should...",
       "o": [
        "Delete twice",
        "Skip checks",
        "Run the matching SELECT",
        "Hope"
       ],
       "a": 2,
       "why": "Preview the rows first."
      },
      {
       "q": "Which undoes a mistaken change inside a transaction?",
       "o": [
        "COMMIT",
        "SELECT",
        "INDEX",
        "ROLLBACK"
       ],
       "a": 3,
       "why": "ROLLBACK cancels."
      },
      {
       "q": "DELETE FROM jobs WHERE id = 3 removes...",
       "o": [
        "Job 3",
        "All jobs",
        "The table",
        "Customer 3"
       ],
       "a": 0,
       "why": "Only the row matching WHERE."
      }
     ],
     "cards": [
      [
       "INSERT",
       "Add rows."
      ],
      [
       "UPDATE",
       "Change rows."
      ],
      [
       "DELETE",
       "Remove rows."
      ]
     ],
     "best": {
      "t": "Lecture 3 Writing: Inserting",
      "u": "https://www.youtube.com/watch?v=BD08USRd2M8&t=373s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 6:13. Linked and credited, never copied.",
      "mins": 15,
      "yt": {
       "id": "BD08USRd2M8",
       "t": "Lecture 3 Writing: Inserting",
       "by": "Harvard CS50 SQL",
       "start": 373
      }
     },
     "img": "media/lesson-cgs1540c-3-3.jpg",
     "imgAlt": "A brass stamp, an eraser and a pencil laid side by side on a dark wood desk",
     "refresh": "cgs1540c.dml"
    },
    {
     "id": "3-4",
     "t": "SELECT and WHERE",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Mr. Wood: \"Which jobs are over $500?\" This is the question you will answer most often in your career, and it is one SELECT.",
     "learn": [
      {
       "h": "The basic shape",
       "p": [
        "<b>SELECT</b> chooses columns, <b>FROM</b> names the table, <b>WHERE</b> keeps only rows that match."
       ],
       "ex": "SELECT title, price FROM jobs WHERE price > 500;"
      },
      {
       "h": "Conditions",
       "p": [
        "Compare with =, <>, <, >, <=, >=. Combine with AND and OR. Match text with LIKE ('Mi%' starts with Mi). Test missing values with IS NULL (never = NULL)."
       ]
      },
      {
       "h": "Formatted output",
       "p": [
        "Rename a column with AS: SELECT price * 1.07 AS price_with_tax. Limit rows with LIMIT."
       ]
      },
      {
       "h": "Practice data for this lesson",
       "p": [
        "Practice data used in this unit: customers(id, name, city) = Ana Ruiz/Miami, Ben Cole/Hialeah, Cara Diaz/Miami, Dev Shah/Doral. jobs(id, customer_id, title, price, status) = 1 Ana Oak shelf 450 done; 2 Ana Desk 900 active; 3 Ben Door frame 300 done; 4 Cara Cabinet 1200 quoted; 5 Cara Bench 600 done; 6 Cara Table 750 active."
       ]
      }
     ],
     "worked": {
      "setup": "Which jobs cost more than 500? (jobs prices: 450, 900, 300, 1200, 600, 750)",
      "steps": [
       {
        "do": "Write the filter.",
        "why": "WHERE price > 500."
       },
       {
        "do": "Keep rows.",
        "why": "900, 1200, 600 and 750 pass; 450 and 300 do not."
       },
       {
        "do": "Count them.",
        "why": "Four rows."
       }
      ],
      "result": "4 rows."
     },
     "turn": {
      "q": "How many rows does SELECT * FROM jobs WHERE price > 500; return? Type a number.",
      "a": [
       "4",
       "four"
      ],
      "hint": "Prices over 500 are 900, 1200, 600 and 750.",
      "sol": "4."
     },
     "field": {
      "client": "Answering a client's first question",
      "ask": "You write the SELECT live in the meeting and read the rows back to them."
     },
     "explain": "In your own words: why is IS NULL used instead of = NULL?",
     "quiz": [
      {
       "q": "WHERE does what?",
       "o": [
        "Creates keys",
        "Filters rows",
        "Names the table",
        "Sorts"
       ],
       "a": 1,
       "why": "It keeps matching rows."
      },
      {
       "q": "SELECT title FROM jobs returns...",
       "o": [
        "A count",
        "Nothing",
        "Only the title column",
        "All columns"
       ],
       "a": 2,
       "why": "Chosen columns only."
      },
      {
       "q": "Match names starting with Mi:",
       "o": [
        "name = Mi",
        "name IS Mi",
        "name MATCHES Mi",
        "name LIKE 'Mi%'"
       ],
       "a": 3,
       "why": "% is the wildcard."
      },
      {
       "q": "Test for missing value:",
       "o": [
        "col = NULL",
        "col IS NULL",
        "col == 0",
        "col LIKE NULL"
       ],
       "a": 1,
       "why": "NULL needs IS NULL."
      },
      {
       "q": "AS in SELECT price AS cost renames...",
       "o": [
        "The key",
        "The output column",
        "The table",
        "The database"
       ],
       "a": 1,
       "why": "It only labels the output."
      }
     ],
     "cards": [
      [
       "SELECT",
       "Choose columns."
      ],
      [
       "WHERE",
       "Filter rows."
      ],
      [
       "LIKE",
       "Pattern match on text."
      ]
     ],
     "best": {
      "t": "Lecture 0 Querying: SELECT, LIMIT and WHERE",
      "u": "https://www.youtube.com/watch?v=vHYeChEf2lA&t=836s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 13:56. Linked and credited, never copied.",
      "mins": 18,
      "yt": {
       "id": "vHYeChEf2lA",
       "t": "Lecture 0 Querying: SELECT, LIMIT and WHERE",
       "by": "Harvard CS50 SQL",
       "start": 836
      }
     },
     "img": "media/lesson-cgs1540c-3-4.jpg",
     "imgAlt": "A brass magnifying glass over one highlighted line of a printed ledger",
     "refresh": "cgs1540c.select"
    },
    {
     "id": "3-5",
     "t": "Sorting, grouping and aggregates",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 20,
     "why": "\"How much have I earned from finished jobs?\" is not about one row, it is about all of them. Aggregates answer that.",
     "learn": [
      {
       "h": "ORDER BY and LIMIT",
       "p": [
        "ORDER BY price DESC puts the biggest first. LIMIT 2 keeps the first two rows. Without ORDER BY, row order is not guaranteed."
       ]
      },
      {
       "h": "Aggregates",
       "p": [
        "<b>COUNT</b>, <b>SUM</b>, <b>AVG</b>, <b>MIN</b>, <b>MAX</b> each squash many rows into one value: SELECT SUM(price) FROM jobs WHERE status = 'done';"
       ]
      },
      {
       "h": "GROUP BY and HAVING",
       "p": [
        "GROUP BY makes one result row per group: SELECT status, COUNT(*) FROM jobs GROUP BY status; HAVING filters groups after counting (WHERE filters rows before)."
       ]
      },
      {
       "h": "Practice data for this lesson",
       "p": [
        "Practice data used in this unit: customers(id, name, city) = Ana Ruiz/Miami, Ben Cole/Hialeah, Cara Diaz/Miami, Dev Shah/Doral. jobs(id, customer_id, title, price, status) = 1 Ana Oak shelf 450 done; 2 Ana Desk 900 active; 3 Ben Door frame 300 done; 4 Cara Cabinet 1200 quoted; 5 Cara Bench 600 done; 6 Cara Table 750 active."
       ]
      }
     ],
     "worked": {
      "setup": "How many jobs are done? Statuses: done, active, done, quoted, done, active.",
      "steps": [
       {
        "do": "Filter.",
        "why": "WHERE status = 'done' keeps jobs 1, 3 and 5."
       },
       {
        "do": "Aggregate.",
        "why": "COUNT(*) counts the rows."
       },
       {
        "do": "Result.",
        "why": "3."
       }
      ],
      "result": "SELECT COUNT(*) FROM jobs WHERE status = 'done'; returns 3."
     },
     "turn": {
      "q": "How many jobs have status 'done'? Type the number the query COUNT(*) returns.",
      "a": [
       "3",
       "three"
      ],
      "hint": "Jobs 1, 3 and 5 are done.",
      "sol": "3."
     },
     "field": {
      "client": "Weekly revenue report",
      "ask": "You write one grouped query and the client sees revenue per status in a single table."
     },
     "explain": "In your own words: when do you use HAVING instead of WHERE?",
     "quiz": [
      {
       "q": "SUM(price) returns...",
       "o": [
        "Nothing",
        "A list of names",
        "One total",
        "One row per job"
       ],
       "a": 2,
       "why": "It aggregates to one value."
      },
      {
       "q": "GROUP BY status gives...",
       "o": [
        "One row per job",
        "Only one row",
        "No rows",
        "One row per distinct status"
       ],
       "a": 3,
       "why": "One per group."
      },
      {
       "q": "HAVING filters...",
       "o": [
        "Groups after aggregation",
        "Columns",
        "Tables",
        "Keys"
       ],
       "a": 0,
       "why": "WHERE filters rows, HAVING filters groups."
      },
      {
       "q": "ORDER BY price DESC starts with the...",
       "o": [
        "Newest id",
        "Highest price",
        "Lowest price",
        "Shortest title"
       ],
       "a": 1,
       "why": "DESC is largest first."
      },
      {
       "q": "COUNT(*) counts...",
       "o": [
        "Tables",
        "Databases",
        "Rows",
        "Columns"
       ],
       "a": 2,
       "why": "Rows in the group or result."
      }
     ],
     "cards": [
      [
       "Aggregate",
       "A function that summarizes many rows."
      ],
      [
       "GROUP BY",
       "One result row per group."
      ],
      [
       "HAVING",
       "Filter on groups."
      ]
     ],
     "best": {
      "t": "Lecture 0 Querying: ORDER BY and aggregate functions",
      "u": "https://www.youtube.com/watch?v=vHYeChEf2lA&t=3190s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 53:10. Linked and credited, never copied.",
      "mins": 24,
      "yt": {
       "id": "vHYeChEf2lA",
       "t": "Lecture 0 Querying: ORDER BY and aggregate functions",
       "by": "Harvard CS50 SQL",
       "start": 3190
      }
     },
     "img": "media/lesson-cgs1540c-3-5.jpg",
     "imgAlt": "Small piles of brass coins sorted into groups beside a mechanical adding machine, no numbers visible",
     "refresh": "cgs1540c.aggregates"
    },
    {
     "id": "3-6",
     "t": "Joins",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 20,
     "why": "Job rows hold customer_id, not names. To print \"Cara Diaz: Cabinet $1200\" you stitch two tables together.",
     "learn": [
      {
       "h": "INNER JOIN",
       "p": [
        "<b>INNER JOIN</b> matches rows from two tables on a condition and keeps only matches."
       ],
       "ex": "SELECT c.name, j.title FROM customers c JOIN jobs j ON j.customer_id = c.id;"
      },
      {
       "h": "LEFT JOIN",
       "p": [
        "<b>LEFT JOIN</b> keeps every row from the left table even with no match; missing right-side values show as NULL. Use it to find customers with no jobs: add WHERE j.id IS NULL."
       ]
      },
      {
       "h": "Aliases and the ON line",
       "p": [
        "c and j are short aliases. The ON clause says how the tables link, usually foreign key = primary key. Forget it and you get a cartesian product: every row paired with every row."
       ]
      },
      {
       "h": "Practice data for this lesson",
       "p": [
        "Practice data used in this unit: customers(id, name, city) = Ana Ruiz/Miami, Ben Cole/Hialeah, Cara Diaz/Miami, Dev Shah/Doral. jobs(id, customer_id, title, price, status) = 1 Ana Oak shelf 450 done; 2 Ana Desk 900 active; 3 Ben Door frame 300 done; 4 Cara Cabinet 1200 quoted; 5 Cara Bench 600 done; 6 Cara Table 750 active."
       ]
      }
     ],
     "worked": {
      "setup": "How many jobs belong to customers in Miami? (Miami customers: Ana with 2 jobs, Cara with 3)",
      "steps": [
       {
        "do": "Join.",
        "why": "jobs JOIN customers ON jobs.customer_id = customers.id."
       },
       {
        "do": "Filter.",
        "why": "WHERE city = 'Miami'."
       },
       {
        "do": "Count.",
        "why": "2 + 3 = 5."
       }
      ],
      "result": "5."
     },
     "turn": {
      "q": "Using the data above, how many job rows belong to customers living in Miami? Type a number.",
      "a": [
       "5",
       "five"
      ],
      "hint": "Ana (Miami) has 2 jobs, Cara (Miami) has 3.",
      "sol": "5."
     },
     "field": {
      "client": "Combining a client's tables",
      "ask": "You join orders to customers and products to answer \"who bought what\" in one query."
     },
     "explain": "In your own words: why does a missing ON clause explode the row count?",
     "quiz": [
      {
       "q": "INNER JOIN keeps...",
       "o": [
        "All left rows",
        "All rows of both",
        "No rows",
        "Only matching rows"
       ],
       "a": 3,
       "why": "Matches only."
      },
      {
       "q": "To find customers with no jobs use...",
       "o": [
        "LEFT JOIN with j.id IS NULL",
        "INNER JOIN",
        "ORDER BY",
        "COUNT"
       ],
       "a": 0,
       "why": "Unmatched left rows show NULL on the right."
      },
      {
       "q": "The ON clause usually links...",
       "o": [
        "Rows to files",
        "Foreign key to primary key",
        "Two titles",
        "Two prices"
       ],
       "a": 1,
       "why": "That is how tables relate."
      },
      {
       "q": "A join with no condition returns...",
       "o": [
        "Nothing",
        "An error always",
        "Every pairing (cartesian product)",
        "One row"
       ],
       "a": 2,
       "why": "Rows multiply."
      },
      {
       "q": "In FROM jobs j, j is a...",
       "o": [
        "Key",
        "Type",
        "Index",
        "Table alias"
       ],
       "a": 3,
       "why": "A short nickname."
      }
     ],
     "cards": [
      [
       "INNER JOIN",
       "Only matching rows."
      ],
      [
       "LEFT JOIN",
       "All left rows plus matches."
      ],
      [
       "Cartesian product",
       "Every row paired with every row."
      ]
     ],
     "best": {
      "t": "Lecture 1 Relating: Joins",
      "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=3347s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 55:47. Linked and credited, never copied.",
      "mins": 21,
      "yt": {
       "id": "_2t18Hy9Z0Y",
       "t": "Lecture 1 Relating: Joins",
       "by": "Harvard CS50 SQL",
       "start": 3347
      }
     },
     "img": "media/lesson-cgs1540c-3-6.jpg",
     "imgAlt": "Two leather ledgers connected by a ribbon sewn between matching entries",
     "refresh": "cgs1540c.joins"
    },
    {
     "id": "3-7",
     "t": "Subqueries",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "\"Which jobs are priced above average?\" You need the average first, then compare. A subquery is a query inside a query.",
     "learn": [
      {
       "h": "Subquery in WHERE",
       "p": [
        "Put a SELECT in parentheses where a value or list goes: SELECT title FROM jobs WHERE price > (SELECT AVG(price) FROM jobs);"
       ]
      },
      {
       "h": "IN and EXISTS",
       "p": [
        "<b>IN (subquery)</b> tests membership in a list. <b>EXISTS</b> asks whether the subquery returns any row at all."
       ],
       "ex": "SELECT name FROM customers WHERE id IN (SELECT customer_id FROM jobs WHERE status = 'done');"
      },
      {
       "h": "Subquery or join?",
       "p": [
        "Many subqueries can be written as joins. Choose the one a teammate can read in ten seconds. Query planners often treat them similarly."
       ]
      },
      {
       "h": "Practice data for this lesson",
       "p": [
        "Practice data used in this unit: customers(id, name, city) = Ana Ruiz/Miami, Ben Cole/Hialeah, Cara Diaz/Miami, Dev Shah/Doral. jobs(id, customer_id, title, price, status) = 1 Ana Oak shelf 450 done; 2 Ana Desk 900 active; 3 Ben Door frame 300 done; 4 Cara Cabinet 1200 quoted; 5 Cara Bench 600 done; 6 Cara Table 750 active."
       ]
      }
     ],
     "worked": {
      "setup": "Average price is 700. Which jobs are above it? (450, 900, 300, 1200, 600, 750)",
      "steps": [
       {
        "do": "Inner query.",
        "why": "AVG(price) = 700."
       },
       {
        "do": "Outer filter.",
        "why": "price > 700."
       },
       {
        "do": "Result.",
        "why": "900, 1200, 750: three jobs."
       }
      ],
      "result": "Desk, Cabinet, Table."
     },
     "turn": {
      "q": "How many jobs are priced above the average price? Type a number.",
      "a": [
       "3",
       "three"
      ],
      "hint": "The average is 700; count prices over 700.",
      "sol": "3 (900, 1200, 750)."
     },
     "field": {
      "client": "A client asks for outliers",
      "ask": "You compare each row to an average or a peer group, using a subquery or a join."
     },
     "explain": "In your own words: when would you pick a join over a subquery?",
     "quiz": [
      {
       "q": "A subquery is...",
       "o": [
        "A query inside a query",
        "A kind of index",
        "A table",
        "A key"
       ],
       "a": 0,
       "why": "Nested SELECT."
      },
      {
       "q": "IN (subquery) tests...",
       "o": [
        "Type",
        "Membership",
        "Order",
        "Sum"
       ],
       "a": 1,
       "why": "Is the value in the returned list?"
      },
      {
       "q": "EXISTS returns true when...",
       "o": [
        "The table is empty",
        "A key repeats",
        "The subquery returns any row",
        "The subquery returns zero"
       ],
       "a": 2,
       "why": "Any row at all."
      },
      {
       "q": "The inner query runs...",
       "o": [
        "After the database closes",
        "Only once per year",
        "Never",
        "To produce a value/list for the outer query"
       ],
       "a": 3,
       "why": "It feeds the outer condition."
      },
      {
       "q": "Readability rule:",
       "o": [
        "Choose what teammates read fastest",
        "Always nest deeply",
        "Never join",
        "Use no aliases"
       ],
       "a": 0,
       "why": "Clarity wins when results are equal."
      }
     ],
     "cards": [
      [
       "Subquery",
       "A SELECT inside another statement."
      ],
      [
       "IN",
       "Value is in the returned list."
      ],
      [
       "EXISTS",
       "Subquery returns at least one row."
      ]
     ],
     "best": {
      "t": "Lecture 1 Relating: Subqueries",
      "u": "https://www.youtube.com/watch?v=_2t18Hy9Z0Y&t=1595s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 26:35. Linked and credited, never copied.",
      "mins": 29,
      "yt": {
       "id": "_2t18Hy9Z0Y",
       "t": "Lecture 1 Relating: Subqueries",
       "by": "Harvard CS50 SQL",
       "start": 1595
      }
     },
     "img": "media/lesson-cgs1540c-3-7.jpg",
     "imgAlt": "A small wooden box nested inside a larger wooden box, the lid of the inner one open",
     "refresh": "cgs1540c.subqueries"
    },
    {
     "id": "3-8",
     "t": "Views, ALTER and safe changes",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 20,
     "why": "Mr. Wood wants a new \"notes\" field, and his accountant wants a simple report table she cannot break. Views and ALTER handle both, but changing a live database needs care.",
     "learn": [
      {
       "h": "Views",
       "p": [
        "A <b>view</b> is a saved SELECT you query like a table. It stores no data of its own, so it is always current. Great for giving people a safe, simple window."
       ],
       "ex": "CREATE VIEW open_jobs AS SELECT * FROM jobs WHERE status <> 'done';"
      },
      {
       "h": "ALTER TABLE",
       "p": [
        "<b>ALTER TABLE</b> changes a table's shape: add a column, rename a column or table. SQLite supports a limited set; PostgreSQL supports more."
       ],
       "ex": "ALTER TABLE jobs ADD COLUMN notes TEXT;"
      },
      {
       "h": "Safe change checklist",
       "p": [
        "1 Back up first. 2 Try the change on a copy. 3 Make additive changes (new nullable column) before destructive ones (drop). 4 Run inside a transaction when the database supports it. 5 Write the change in a file you keep, so it is repeatable."
       ]
      }
     ],
     "worked": {
      "setup": "Add a notes column to jobs.",
      "steps": [
       {
        "do": "Back up.",
        "why": "Copy the database file or export it."
       },
       {
        "do": "Run the additive change.",
        "why": "ALTER TABLE jobs ADD COLUMN notes TEXT;"
       },
       {
        "do": "Check.",
        "why": "SELECT notes FROM jobs; returns NULL for old rows."
       }
      ],
      "result": "Old rows get NULL; nothing is lost."
     },
     "turn": {
      "q": "Write the statement that adds a text column named notes to the jobs table.",
      "a": [
       "altertablejobsaddcolumnnotestext;",
       "altertablejobsaddcolumnnotestext",
       "altertablejobsaddnotestext;",
       "altertablejobsaddnotestext"
      ],
      "hint": "ALTER TABLE name ADD COLUMN ...",
      "sol": "ALTER TABLE jobs ADD COLUMN notes TEXT;"
     },
     "field": {
      "client": "Changing a production database",
      "ask": "You add before you remove, keep every change in a numbered file, and test on a copy first."
     },
     "explain": "In your own words: why is adding a nullable column safer than dropping one?",
     "quiz": [
      {
       "q": "A view stores...",
       "o": [
        "A password",
        "A saved query, no data copy",
        "A full copy of the data",
        "An index"
       ],
       "a": 1,
       "why": "It is a saved SELECT."
      },
      {
       "q": "ALTER TABLE ... ADD COLUMN is...",
       "o": [
        "A backup",
        "A join",
        "Additive and low risk",
        "Destructive"
       ],
       "a": 2,
       "why": "Existing data stays."
      },
      {
       "q": "Before changing a live database you should...",
       "o": [
        "Skip tests",
        "Delete old data",
        "Guess",
        "Back up"
       ],
       "a": 3,
       "why": "Always have a way back."
      },
      {
       "q": "Why give an accountant a view instead of the raw table?",
       "o": [
        "It limits what she can break or see",
        "Views are faster to type only",
        "Tables do not exist",
        "It deletes data"
       ],
       "a": 0,
       "why": "A view is a controlled window."
      },
      {
       "q": "Keeping each schema change in a file makes it...",
       "o": [
        "Random",
        "Repeatable",
        "Slower",
        "Invisible"
       ],
       "a": 1,
       "why": "Anyone can replay it."
      }
     ],
     "cards": [
      [
       "View",
       "A saved query used like a table."
      ],
      [
       "ALTER TABLE",
       "Change a table's shape."
      ],
      [
       "Additive change",
       "Adds without removing existing data."
      ]
     ],
     "best": {
      "t": "Lecture 4 Viewing: Views and simplifying",
      "u": "https://www.youtube.com/watch?v=jZwGVuA8PMI&t=17s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 0:17. Linked and credited, never copied.",
      "mins": 21,
      "yt": {
       "id": "jZwGVuA8PMI",
       "t": "Lecture 4 Viewing: Views and simplifying",
       "by": "Harvard CS50 SQL",
       "start": 17
      }
     },
     "img": "media/lesson-cgs1540c-3-8.jpg",
     "imgAlt": "A carpenter's workbench with a hinged panel being fitted onto a cabinet, brass hinges and a plane",
     "refresh": "cgs1540c.views"
    }
   ]
  },
  {
   "id": "speed",
   "title": "Speed, trust and security",
   "lanes": [
    "I",
    "S"
   ],
   "sum": "Indexes, reading a query plan, transactions and ACID, concurrency and locks, and permissions and SQL injection.",
   "learn": [
    {
     "h": "Fast, safe, correct",
     "p": [
      "Indexes make reads fast, query plans show whether they work, transactions keep changes all-or-nothing, locks and MVCC handle many users, and parameters plus least privilege keep attackers out."
     ]
    }
   ],
   "terms": [
    [
     "Index",
     "Sorted lookup structure."
    ],
    [
     "B-tree",
     "Balanced sorted tree index."
    ],
    [
     "Query plan",
     "The database's steps to run a query."
    ],
    [
     "SCAN",
     "Reads every row."
    ],
    [
     "ACID",
     "Atomicity, Consistency, Isolation, Durability."
    ],
    [
     "Isolation",
     "Concurrent transactions do not interfere."
    ],
    [
     "Lost update",
     "One write overwrites another."
    ],
    [
     "Deadlock",
     "Mutual waiting forever."
    ]
   ],
   "fde": "Clients notice slow pages and leaked data. You fix the first with an index and prevent the second with parameters.",
   "res": [
    {
     "t": "Lecture 5 Optimizing: Indexes",
     "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=720s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 5 Optimizing: Query plans",
     "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=1019s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "Lecture 5 Optimizing: Transactions",
     "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=3589s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "An index is like...",
     "o": [
      "A new table copy",
      "A password",
      "A trigger",
      "A book's back-of-book index"
     ],
     "a": 3,
     "why": "A sorted lookup to jump to answers."
    },
    {
     "q": "A query plan shows...",
     "o": [
      "The database's strategy",
      "The data",
      "A backup",
      "The users"
     ],
     "a": 0,
     "why": "Strategy for running the query."
    },
    {
     "q": "A in ACID is...",
     "o": [
      "Array",
      "Atomicity",
      "Access",
      "Alias"
     ],
     "a": 1,
     "why": "All-or-nothing."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Indexes: the B-tree and bitmap ideas",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "S"
     ],
     "mins": 20,
     "why": "A client's job list takes 40 seconds to load because the database reads every row to find one customer. One index can make it near-instant.",
     "learn": [
      {
       "h": "What an index is",
       "p": [
        "An <b>index</b> is a separate, sorted lookup structure on one or more columns, like the index at the back of a book. The database jumps to the answer instead of reading every page."
       ],
       "ex": "CREATE INDEX idx_jobs_customer ON jobs(customer_id);"
      },
      {
       "h": "B-tree",
       "p": [
        "The standard index is a <b>B-tree</b>: a balanced, sorted tree. It finds one value quickly and also handles ranges (price between 100 and 200) and sorting."
       ]
      },
      {
       "h": "Bitmap",
       "p": [
        "A <b>bitmap index</b> keeps a string of 0s and 1s per distinct value (one bit per row). It suits columns with few distinct values, like status, mostly in analytics systems. SQLite has no bitmap indexes; some other databases do."
       ]
      },
      {
       "h": "The cost",
       "p": [
        "Every index speeds reads but slows writes and takes space, because it must be updated on every change. Index the columns you filter, join and sort on, not everything."
       ]
      }
     ],
     "worked": {
      "setup": "Index the foreign key column of jobs.",
      "steps": [
       {
        "do": "Pick the column.",
        "why": "customer_id is used in every join."
       },
       {
        "do": "Create it.",
        "why": "CREATE INDEX idx_jobs_customer ON jobs(customer_id);"
       },
       {
        "do": "Weigh the cost.",
        "why": "Slightly slower inserts, much faster joins."
       }
      ],
      "result": "One statement, big read speedup."
     },
     "turn": {
      "q": "Write a statement that creates an index named idx_jobs_customer on jobs(customer_id).",
      "a": [
       "createindexidx_jobs_customeronjobs(customer_id);",
       "createindexidx_jobs_customeronjobs(customer_id)"
      ],
      "hint": "CREATE INDEX name ON table(column);",
      "sol": "CREATE INDEX idx_jobs_customer ON jobs(customer_id);"
     },
     "field": {
      "client": "A slow dashboard",
      "ask": "You find the filtered column, add an index, and prove the speedup with a query plan."
     },
     "explain": "In your own words: why not index every column?",
     "quiz": [
      {
       "q": "An index is like...",
       "o": [
        "A new table copy",
        "A password",
        "A trigger",
        "A book's back-of-book index"
       ],
       "a": 3,
       "why": "A sorted lookup to jump to answers."
      },
      {
       "q": "B-tree indexes support...",
       "o": [
        "Exact matches and ranges",
        "Only exact matches",
        "Only text",
        "Nothing"
       ],
       "a": 0,
       "why": "Sorted structure handles both."
      },
      {
       "q": "A bitmap index suits columns with...",
       "o": [
        "Only text",
        "Few distinct values",
        "Millions of distinct values",
        "No values"
       ],
       "a": 1,
       "why": "Few values, one bit per row."
      },
      {
       "q": "Main cost of extra indexes:",
       "o": [
        "Lost data",
        "Nothing",
        "Slower writes and more space",
        "Wrong answers"
       ],
       "a": 2,
       "why": "They must be updated on each write."
      },
      {
       "q": "Best columns to index:",
       "o": [
        "All of them",
        "None",
        "Only the first",
        "Ones you filter, join and sort on"
       ],
       "a": 3,
       "why": "Match real queries."
      }
     ],
     "cards": [
      [
       "Index",
       "Sorted lookup structure."
      ],
      [
       "B-tree",
       "Balanced sorted tree index."
      ],
      [
       "Bitmap index",
       "Bit-per-row index for few-valued columns."
      ]
     ],
     "best": {
      "t": "Lecture 5 Optimizing: Indexes",
      "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=720s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 12:00. Linked and credited, never copied.",
      "mins": 5,
      "yt": {
       "id": "qa5-mKVSQHQ",
       "t": "Lecture 5 Optimizing: Indexes",
       "by": "Harvard CS50 SQL",
       "start": 720
      }
     },
     "img": "media/lesson-cgs1540c-4-1.jpg",
     "imgAlt": "The tabbed alphabet index at the edge of a thick leather book, a finger resting on a tab",
     "refresh": "cgs1540c.indexes"
    },
    {
     "id": "4-2",
     "t": "Reading a query plan",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Tools",
     "lanes": [
      "S",
      "I"
     ],
     "mins": 20,
     "why": "Your fix did not help, or did it? A query plan tells you whether the database used your index or read every row.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "A <b>query plan</b> is the database's step-by-step strategy for a query. You ask for it without running the query."
       ],
       "ex": "EXPLAIN QUERY PLAN SELECT * FROM jobs WHERE customer_id = 3;"
      },
      {
       "h": "What to look for",
       "p": [
        "In SQLite, a line saying SCAN means it reads the whole table. A line saying SEARCH ... USING INDEX means it used an index. PostgreSQL's EXPLAIN shows nodes such as Seq Scan and Index Scan, plus cost estimates."
       ]
      },
      {
       "h": "Workflow",
       "p": [
        "1 Run EXPLAIN before the change. 2 Add the index. 3 Run EXPLAIN again. 4 Time the query with real-size data. Small test tables can hide a problem."
       ]
      }
     ],
     "worked": {
      "setup": "Check if the customer filter uses an index.",
      "steps": [
       {
        "do": "Run the plan.",
        "why": "EXPLAIN QUERY PLAN SELECT * FROM jobs WHERE customer_id = 3;"
       },
       {
        "do": "Read it.",
        "why": "SCAN jobs means full table read."
       },
       {
        "do": "After indexing, run again.",
        "why": "SEARCH jobs USING INDEX idx_jobs_customer."
       }
      ],
      "result": "SCAN before, SEARCH after."
     },
     "turn": {
      "q": "What three words go before a SELECT to see SQLite's plan? Type them.",
      "a": [
       "explainqueryplan"
      ],
      "hint": "EXPLAIN ... PLAN.",
      "sol": "EXPLAIN QUERY PLAN."
     },
     "field": {
      "client": "Tuning a client query",
      "ask": "You show the plan before and after so the client sees proof, not a guess."
     },
     "explain": "In your own words: what is the difference between SCAN and SEARCH in a SQLite plan?",
     "quiz": [
      {
       "q": "A query plan shows...",
       "o": [
        "The database's strategy",
        "The data",
        "A backup",
        "The users"
       ],
       "a": 0,
       "why": "Strategy for running the query."
      },
      {
       "q": "SCAN in SQLite usually means...",
       "o": [
        "A join type",
        "Reading the whole table",
        "Using an index",
        "An error"
       ],
       "a": 1,
       "why": "Full table read."
      },
      {
       "q": "After adding a good index you hope to see...",
       "o": [
        "SCAN again",
        "ROLLBACK",
        "SEARCH ... USING INDEX",
        "Nothing"
       ],
       "a": 2,
       "why": "Index use."
      },
      {
       "q": "Small test tables can...",
       "o": [
        "Prove speed",
        "Replace plans",
        "Cause joins",
        "Hide performance problems"
       ],
       "a": 3,
       "why": "Everything is fast at small size."
      },
      {
       "q": "PostgreSQL's equivalent command:",
       "o": [
        "EXPLAIN",
        "SHOWPLAN only",
        "LOOKUP",
        "INSPECT"
       ],
       "a": 0,
       "why": "EXPLAIN (and EXPLAIN ANALYZE)."
      }
     ],
     "cards": [
      [
       "Query plan",
       "The database's steps to run a query."
      ],
      [
       "SCAN",
       "Reads every row."
      ],
      [
       "SEARCH",
       "Uses an index to jump to rows."
      ]
     ],
     "best": {
      "t": "Lecture 5 Optimizing: Query plans",
      "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=1019s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 16:59. Linked and credited, never copied.",
      "mins": 11,
      "yt": {
       "id": "qa5-mKVSQHQ",
       "t": "Lecture 5 Optimizing: Query plans",
       "by": "Harvard CS50 SQL",
       "start": 1019
      }
     },
     "img": "media/lesson-cgs1540c-4-2.jpg",
     "imgAlt": "An architect's drawn blueprint of a route through a workshop with a brass pointer on it",
     "refresh": "cgs1540c.plans"
    },
    {
     "id": "4-3",
     "t": "Transactions and ACID",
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
     "why": "A power cut hits mid-payment. Customers care about one thing: is my money gone or not? ACID is the four-promise answer databases give.",
     "learn": [
      {
       "h": "The four promises",
       "p": [
        "<b>Atomicity</b>: all or nothing. <b>Consistency</b>: the data always obeys your rules (constraints, keys). <b>Isolation</b>: concurrent transactions do not see each other's half-done work. <b>Durability</b>: once committed, the change survives a crash or power loss."
       ]
      },
      {
       "h": "How durability works at a glance",
       "p": [
        "The database writes changes to a log on disk before it calls a transaction committed, so it can recover after a crash. You will see this again in the logging lesson."
       ]
      },
      {
       "h": "Isolation levels",
       "p": [
        "Isolation has settings. Stronger settings give safer answers but allow less parallel work. PostgreSQL documents several levels; SQLite uses simple locking in its default mode."
       ]
      }
     ],
     "worked": {
      "setup": "A deposit transaction survives a crash.",
      "steps": [
       {
        "do": "Begin and change.",
        "why": "The balance update is written to the log."
       },
       {
        "do": "Commit.",
        "why": "The log confirms the commit."
       },
       {
        "do": "Crash and restart.",
        "why": "The database replays the log; the deposit is still there."
       }
      ],
      "result": "That is durability."
     },
     "turn": {
      "q": "Which letter of ACID means a committed change survives a power cut? Type the word or letter.",
      "a": [
       "d",
       "durability",
       "durable"
      ],
      "hint": "The D.",
      "sol": "Durability."
     },
     "field": {
      "client": "Payment systems and orders",
      "ask": "You choose transactions with the right isolation so two clerks cannot sell the last item twice."
     },
     "explain": "In your own words: explain atomicity using a bank transfer.",
     "quiz": [
      {
       "q": "A in ACID is...",
       "o": [
        "Array",
        "Atomicity",
        "Access",
        "Alias"
       ],
       "a": 1,
       "why": "All-or-nothing."
      },
      {
       "q": "Consistency means data obeys...",
       "o": [
        "Only types",
        "Nothing",
        "Your rules and constraints",
        "Random rules"
       ],
       "a": 2,
       "why": "Valid state to valid state."
      },
      {
       "q": "Isolation protects against...",
       "o": [
        "Typing errors",
        "Slow disks",
        "Backups",
        "Seeing another transaction's unfinished work"
       ],
       "a": 3,
       "why": "Concurrent work stays separate."
      },
      {
       "q": "Durability is helped by...",
       "o": [
        "Writing a log before committing",
        "Deleting data",
        "Disabling disks",
        "Skipping COMMIT"
       ],
       "a": 0,
       "why": "Write-ahead log."
      },
      {
       "q": "Stronger isolation usually means...",
       "o": [
        "No transactions",
        "Safer answers, less parallelism",
        "More speed always",
        "No locks"
       ],
       "a": 1,
       "why": "A trade-off."
      }
     ],
     "cards": [
      [
       "ACID",
       "Atomicity, Consistency, Isolation, Durability."
      ],
      [
       "Isolation",
       "Concurrent transactions do not interfere."
      ],
      [
       "Durability",
       "Committed work survives crashes."
      ]
     ],
     "best": {
      "t": "Lecture 5 Optimizing: Transactions",
      "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=3589s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 59:49. Linked and credited, never copied.",
      "mins": 16,
      "yt": {
       "id": "qa5-mKVSQHQ",
       "t": "Lecture 5 Optimizing: Transactions",
       "by": "Harvard CS50 SQL",
       "start": 3589
      }
     },
     "img": "media/lesson-cgs1540c-4-3.jpg",
     "imgAlt": "A brass safe with a carved wax seal on its door beside a lit candle-less brass lamp",
     "refresh": "cgs1540c.acid"
    },
    {
     "id": "4-4",
     "t": "Concurrency, locks and MVCC",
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
     "why": "Two staff members edit the same job at the same moment. Without control, the second save quietly erases the first. Databases have two main answers: locks and versions.",
     "learn": [
      {
       "h": "The problem",
       "p": [
        "The classic bug is the <b>lost update</b>: A reads a value, B reads it, both change it, and the last write wins, destroying the other change."
       ]
      },
      {
       "h": "Locks",
       "p": [
        "A <b>lock</b> reserves a row or table so others must wait. Safe, but waiting adds delays, and two waiters can block each other forever (a <b>deadlock</b>; the database detects it and cancels one)."
       ]
      },
      {
       "h": "MVCC",
       "p": [
        "<b>MVCC</b> (multiversion concurrency control) keeps several versions of a row. Readers see a consistent snapshot, so reading does not block writing and writing does not block reading. PostgreSQL uses it."
       ]
      }
     ],
     "worked": {
      "setup": "Two clerks update the same stock count.",
      "steps": [
       {
        "do": "Both read 10.",
        "why": "Neither knows about the other."
       },
       {
        "do": "Both write.",
        "why": "A writes 9, B writes 9. One sale vanishes."
       },
       {
        "do": "With control.",
        "why": "A lock or a version check makes B retry, ending at 8."
       }
      ],
      "result": "Concurrency control prevents the lost update."
     },
     "turn": {
      "q": "Fill the blank: the bug where one update overwrites another is the lost ___. Type one word.",
      "a": [
       "update"
      ],
      "hint": "What gets lost?",
      "sol": "Update."
     },
     "field": {
      "client": "Inventory and booking systems",
      "ask": "You pick optimistic checks or locks so two clients cannot book one slot."
     },
     "explain": "In your own words: how do versions let readers avoid waiting for writers?",
     "quiz": [
      {
       "q": "A lost update happens when...",
       "o": [
        "An index is added",
        "A view is made",
        "Two writes overwrite each other",
        "A disk fails"
       ],
       "a": 2,
       "why": "Last write wins and the first is lost."
      },
      {
       "q": "A lock makes others...",
       "o": [
        "Skip",
        "Delete",
        "Copy",
        "Wait"
       ],
       "a": 3,
       "why": "They wait for release."
      },
      {
       "q": "A deadlock is...",
       "o": [
        "Transactions waiting on each other forever",
        "A fast query",
        "A backup",
        "A key"
       ],
       "a": 0,
       "why": "Circular waiting."
      },
      {
       "q": "MVCC keeps...",
       "o": [
        "Only indexes",
        "Multiple row versions",
        "One row only",
        "No rows"
       ],
       "a": 1,
       "why": "Versions give snapshots."
      },
      {
       "q": "Main MVCC benefit:",
       "o": [
        "No transactions",
        "No SQL",
        "Readers and writers rarely block each other",
        "No storage use"
       ],
       "a": 2,
       "why": "Less waiting."
      }
     ],
     "cards": [
      [
       "Lost update",
       "One write overwrites another."
      ],
      [
       "Deadlock",
       "Mutual waiting forever."
      ],
      [
       "MVCC",
       "Several versions of a row at once."
      ]
     ],
     "best": {
      "t": "Lecture 5 Optimizing: Race conditions and locks",
      "u": "https://www.youtube.com/watch?v=qa5-mKVSQHQ&t=4567s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 1:16:07. Linked and credited, never copied.",
      "mins": 13,
      "yt": {
       "id": "qa5-mKVSQHQ",
       "t": "Lecture 5 Optimizing: Race conditions and locks",
       "by": "Harvard CS50 SQL",
       "start": 4567
      }
     },
     "img": "media/lesson-cgs1540c-4-4.jpg",
     "imgAlt": "Two hands reaching for one brass lever at the same time on a worktable, a moment before contact",
     "refresh": "cgs1540c.concurrency"
    },
    {
     "t": "Security: permissions and SQL injection",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "S"
     ],
     "mins": 25,
     "imgAlt": "A brass padlock and key beside a steel vault door ajar, dark walnut study desk",
     "why": "A client site has a search box. Someone types a little SQL into it and the site hands over every customer. That attack is called SQL injection, and it is one of the oldest and most common ways data leaks. Your job is to make it impossible by design.",
     "learn": [
      {
       "h": "Users and permissions",
       "p": [
        "A database has accounts. Give each one only what it needs, called <b>least privilege</b>. A reporting tool needs to read, not delete. In most databases you use GRANT to give a permission and REVOKE to take it back."
       ],
       "ex": "GRANT SELECT ON jobs TO reports;"
      },
      {
       "h": "What SQL injection is",
       "p": [
        "<b>SQL injection</b> happens when your code glues user text straight into a query string. If the user types SQL, the database runs it as part of your query."
       ],
       "ex": "\"SELECT * FROM users WHERE name = '\" + typed + \"'\"   with typed = ' OR '1'='1"
      },
      {
       "h": "The fix: parameters",
       "p": [
        "Use a <b>parameterized query</b> (also called a prepared statement). You send the query shape with placeholders and send the values separately. The database treats values as data only, never as commands."
       ],
       "ex": "SELECT * FROM users WHERE name = ?   (value sent separately)"
      },
      {
       "h": "Layers",
       "p": [
        "Parameters first. Then least privilege so a bug cannot do much damage, then logging, then never put real secrets or customer data in a practice setup."
       ]
      }
     ],
     "worked": {
      "setup": "A search box builds: \"SELECT * FROM jobs WHERE title = '\" + text + \"'\". A user types ' OR '1'='1. What happens, and what is the fix?",
      "steps": [
       {
        "do": "See the final query.",
        "why": "It becomes WHERE title = '' OR '1'='1', which is true for every row."
       },
       {
        "do": "Name the cause.",
        "why": "User text was glued into the SQL string."
       },
       {
        "do": "Fix it.",
        "why": "Use WHERE title = ? and pass the text as a parameter."
       }
      ],
      "result": "All rows leak with the bad code. With a parameter, the text is just a title that matches nothing."
     },
     "turn": {
      "q": "What is the safe way to put user input into a query? Type two words.",
      "a": [
       "parameterizedquery",
       "preparedstatement",
       "parameterizedqueries",
       "preparedstatements",
       "parameterized",
       "parameters"
      ],
      "hint": "Placeholders, with values sent separately.",
      "sol": "A parameterized query (prepared statement): placeholders in the SQL, values passed apart."
     },
     "field": {
      "client": "Any client site with a form",
      "ask": "You read the code for any place a query is built by joining strings, and fix those first. You also check that the app's database login cannot drop tables."
     },
     "explain": "In your own words: explain SQL injection to a shop owner in three sentences.",
     "quiz": [
      {
       "q": "SQL injection happens when...",
       "o": [
        "User text is glued into a query string",
        "The disk is full",
        "An index is missing",
        "A table has no key"
       ],
       "a": 0,
       "why": "The database cannot tell data from commands."
      },
      {
       "q": "The best first defense is...",
       "o": [
        "Longer passwords only",
        "Hiding the form",
        "Parameterized queries",
        "Bigger tables"
       ],
       "a": 2,
       "why": "Values travel apart from the SQL."
      },
      {
       "q": "Least privilege means...",
       "o": [
        "Everyone is admin",
        "Each account gets only what it needs",
        "No accounts at all",
        "One shared password"
       ],
       "a": 1,
       "why": "It limits the damage of a bug or a stolen login."
      },
      {
       "q": "A reporting tool that only reads should get...",
       "o": [
        "SELECT only",
        "DROP on everything",
        "All permissions",
        "No login"
       ],
       "a": 0,
       "why": "Read-only access is enough."
      },
      {
       "q": "Which command takes a permission away?",
       "o": [
        "GRANT",
        "SELECT",
        "INSERT",
        "REVOKE"
       ],
       "a": 3,
       "why": "GRANT gives, REVOKE removes."
      }
     ],
     "cards": [
      [
       "SQL injection",
       "User text run as SQL because it was glued into a query."
      ],
      [
       "Parameterized query",
       "Placeholders in the SQL, values sent separately."
      ],
      [
       "Least privilege",
       "Give each account only the access it needs."
      ]
     ],
     "id": "4-5",
     "img": "media/lesson-cgs1540c-4-5.jpg",
     "best": {
      "t": "Lecture 6 Scaling: SQL injection attacks and prepared statements",
      "u": "https://www.youtube.com/watch?v=jXbXGkgT2Xg&t=6867s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 1:54:27. Linked and credited, never copied.",
      "mins": 15,
      "yt": {
       "id": "jXbXGkgT2Xg",
       "t": "Lecture 6 Scaling: SQL injection attacks and prepared statements",
       "by": "Harvard CS50 SQL",
       "start": 6867
      }
     },
     "refresh": "cgs1540c.security"
    }
   ]
  },
  {
   "id": "engine",
   "title": "Bachelor's+: inside the engine",
   "lanes": [
    "I",
    "A"
   ],
   "sum": "How a database stores pages, caches them, indexes them, runs joins and sorts, and recovers from a crash. From CMU 15-445.",
   "learn": [
    {
     "h": "What is under the hood",
     "p": [
      "Rows live in pages, pages are cached in a buffer pool, indexes find them, and the optimizer picks join and sort methods. A write-ahead log lets the database recover after a crash."
     ]
    }
   ],
   "terms": [
    [
     "Page",
     "Fixed-size storage block."
    ],
    [
     "Buffer pool",
     "Memory cache of pages."
    ],
    [
     "Hash table",
     "Fast exact-key lookup."
    ],
    [
     "B-tree",
     "Sorted tree for exact and range."
    ],
    [
     "Nested loop join",
     "Compare every pair, optionally with an index."
    ],
    [
     "Hash join",
     "Build and probe a hash table."
    ],
    [
     "WAL",
     "Log changes before applying them."
    ],
    [
     "Replication",
     "Copies on several machines."
    ]
   ],
   "fde": "You will not write a database engine, but knowing how one works makes you the person who can explain why a query is slow.",
   "res": [
    {
     "t": "Lecture 3: Database storage I",
     "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/03-storage1.pdf",
     "s": "CMU 15-445 (Spring 2026)",
     "tag": "Free"
    },
    {
     "t": "Lecture 7: Hash tables",
     "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/07-hashtables.pdf",
     "s": "CMU 15-445 (Spring 2026)",
     "tag": "Free"
    },
    {
     "t": "Lecture 11: Sorting and aggregation",
     "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/11-queryI.pdf",
     "s": "CMU 15-445 (Spring 2026)",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A page is...",
     "o": [
      "Fixed-size block of storage",
      "One column",
      "One query",
      "A user"
     ],
     "a": 0,
     "why": "The unit of I/O."
    },
    {
     "q": "Hash tables excel at...",
     "o": [
      "Joins only",
      "Exact key lookups",
      "Ranges",
      "Sorting"
     ],
     "a": 1,
     "why": "One key in, one slot out."
    },
    {
     "q": "Nested loop join compares...",
     "o": [
      "Nothing",
      "Only indexes",
      "Each outer row with inner rows",
      "Only sorted keys"
     ],
     "a": 2,
     "why": "Row by row."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Storage, pages and the buffer pool",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "You ask why a client's query is fast the second time and slow the first. The answer is where data physically lives.",
     "learn": [
      {
       "h": "Pages",
       "p": [
        "Databases store rows in fixed-size blocks called <b>pages</b> (often 4 to 16 KB). The page is the unit of reading and writing, not the single row."
       ]
      },
      {
       "h": "Buffer pool",
       "p": [
        "Disk is slow and memory is fast. The <b>buffer pool</b> is a region of memory that caches pages. If a page is already there (a <b>hit</b>), no disk read is needed. When it fills, the system picks a page to evict."
       ]
      },
      {
       "h": "Why it matters",
       "p": [
        "This is why the second run is faster, why memory size matters for databases, and why reading rows in order beats jumping around."
       ]
      },
      {
       "h": "Going further",
       "p": [
        "Carnegie Mellon's undergraduate course covers storage, buffer management and compression in its schedule. It is above the MDC class, hence Bachelor's level."
       ]
      }
     ],
     "worked": {
      "setup": "A page is 4096 bytes and each row takes 128 bytes (ignore overhead).",
      "steps": [
       {
        "do": "Divide.",
        "why": "4096 / 128."
       },
       {
        "do": "Compute.",
        "why": "32."
       },
       {
        "do": "Meaning.",
        "why": "One disk read brings in 32 rows."
       }
      ],
      "result": "32 rows per page."
     },
     "turn": {
      "q": "How many 128-byte rows fit in a 4096-byte page, ignoring overhead? Type a number.",
      "a": [
       "32"
      ],
      "hint": "Divide 4096 by 128.",
      "sol": "32."
     },
     "field": {
      "client": "Explaining slow first loads",
      "ask": "You show the client that cold reads hit disk, warm reads hit memory."
     },
     "explain": "In your own words: what is a buffer pool hit?",
     "quiz": [
      {
       "q": "A page is...",
       "o": [
        "Fixed-size block of storage",
        "One column",
        "One query",
        "A user"
       ],
       "a": 0,
       "why": "The unit of I/O."
      },
      {
       "q": "The buffer pool caches...",
       "o": [
        "Backups",
        "Pages in memory",
        "Passwords",
        "Queries only"
       ],
       "a": 1,
       "why": "Memory copies of disk pages."
      },
      {
       "q": "A pool hit means...",
       "o": [
        "The index broke",
        "A rollback",
        "The page was already in memory",
        "The disk failed"
       ],
       "a": 2,
       "why": "No disk read needed."
      },
      {
       "q": "Why is the second run often faster?",
       "o": [
        "The data changed",
        "SQL is smarter",
        "Indexes vanish",
        "Pages are cached"
       ],
       "a": 3,
       "why": "Warm cache."
      },
      {
       "q": "When the pool is full the system must...",
       "o": [
        "Evict a page",
        "Stop",
        "Delete rows",
        "Close"
       ],
       "a": 0,
       "why": "It chooses a page to remove."
      }
     ],
     "cards": [
      [
       "Page",
       "Fixed-size storage block."
      ],
      [
       "Buffer pool",
       "Memory cache of pages."
      ],
      [
       "Eviction",
       "Removing a cached page to make room."
      ]
     ],
     "best": {
      "t": "Lecture 3: Database storage I",
      "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/03-storage1.pdf",
      "by": "CMU 15-445 (Spring 2026)",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cgs1540c-5-1.jpg",
     "imgAlt": "Rows of identical leather-bound pages being slid into a wooden rack, a small brass lamp beside it",
     "refresh": "cgs1540c.storage"
    },
    {
     "id": "5-2",
     "t": "Hash tables and index structures",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "B-tree or hash? Knowing the trade-off lets you explain why a database picked what it picked.",
     "learn": [
      {
       "h": "Hash tables",
       "p": [
        "A <b>hash table</b> runs a key through a function that points to a slot. Looking up one exact key is very fast. But the slots have no sensible order, so range questions (price between 100 and 200) do not work."
       ]
      },
      {
       "h": "B-trees again",
       "p": [
        "A B-tree keeps keys sorted, so it handles exact lookups, ranges and sorting in one structure. That is why it is the default index."
       ]
      },
      {
       "h": "Filters",
       "p": [
        "A <b>Bloom filter</b> is a tiny structure that says either \"definitely not here\" or \"maybe here\", letting the system skip useless disk reads."
       ]
      }
     ],
     "worked": {
      "setup": "Which index for WHERE price BETWEEN 100 AND 200?",
      "steps": [
       {
        "do": "Is it a range?",
        "why": "Yes."
       },
       {
        "do": "Does hash support ranges?",
        "why": "No."
       },
       {
        "do": "Pick.",
        "why": "B-tree."
       }
      ],
      "result": "B-tree."
     },
     "turn": {
      "q": "Which index type supports range queries: hash or B-tree? Type one.",
      "a": [
       "b-tree",
       "btree",
       "btree index"
      ],
      "hint": "Ranges need sorted keys.",
      "sol": "B-tree."
     },
     "field": {
      "client": "Choosing storage for a feature",
      "ask": "You pick exact-match (hash or key-value) for lookups, sorted (B-tree) when ranges matter."
     },
     "explain": "In your own words: why can a hash table not answer range questions?",
     "quiz": [
      {
       "q": "Hash tables excel at...",
       "o": [
        "Joins only",
        "Exact key lookups",
        "Ranges",
        "Sorting"
       ],
       "a": 1,
       "why": "One key in, one slot out."
      },
      {
       "q": "Ranges need...",
       "o": [
        "No keys",
        "Bitmaps only",
        "Sorted keys",
        "Random keys"
       ],
       "a": 2,
       "why": "Order matters."
      },
      {
       "q": "B-trees are the default because...",
       "o": [
        "They use no memory",
        "They are unique",
        "They are random",
        "They handle many query shapes"
       ],
       "a": 3,
       "why": "Exact, range and sort."
      },
      {
       "q": "A Bloom filter answers...",
       "o": [
        "Definitely not or maybe",
        "Always yes",
        "Always no",
        "Exact counts"
       ],
       "a": 0,
       "why": "Rules out many lookups cheaply."
      },
      {
       "q": "Hash slot order is...",
       "o": [
        "By size",
        "Not meaningful",
        "Alphabetical",
        "By date"
       ],
       "a": 1,
       "why": "No natural order."
      }
     ],
     "cards": [
      [
       "Hash table",
       "Fast exact-key lookup."
      ],
      [
       "B-tree",
       "Sorted tree for exact and range."
      ],
      [
       "Bloom filter",
       "Cheap maybe/definitely-not test."
      ]
     ],
     "best": {
      "t": "Lecture 7: Hash tables",
      "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/07-hashtables.pdf",
      "by": "CMU 15-445 (Spring 2026)",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cgs1540c-5-2.jpg",
     "imgAlt": "A wooden pigeonhole cabinet with brass number plates and a few cards sitting in the slots",
     "refresh": "cgs1540c.hashindex"
    },
    {
     "id": "5-3",
     "t": "How joins and sorts really run",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "A"
     ],
     "mins": 20,
     "why": "Same SQL, 2 seconds on one machine and 2 minutes on another. The difference is often the algorithm the engine picked.",
     "learn": [
      {
       "h": "Nested loop join",
       "p": [
        "For each row of table A, scan table B for matches. With 1000 rows and 50 rows that is 1000 x 50 = 50,000 comparisons. Fine for small tables, slow for big ones, great when an index on B turns the inner scan into a quick lookup."
       ]
      },
      {
       "h": "Hash join",
       "p": [
        "Build a hash table from the smaller table, then probe it with each row of the bigger one. Roughly one pass over each table."
       ]
      },
      {
       "h": "Sort and merge",
       "p": [
        "<b>Merge join</b>: sort both sides on the join key, then walk them together. Sorting itself uses <b>external merge sort</b> when data is bigger than memory: sort chunks, write them out, merge them."
       ]
      },
      {
       "h": "Takeaway",
       "p": [
        "The optimizer chooses the plan from size estimates and available indexes. You influence it with indexes and fresh statistics."
       ]
      }
     ],
     "worked": {
      "setup": "Nested loop with 1000 outer rows and 50 inner rows, no index.",
      "steps": [
       {
        "do": "Pairs.",
        "why": "1000 x 50."
       },
       {
        "do": "Compute.",
        "why": "50,000 comparisons."
       },
       {
        "do": "Compare.",
        "why": "A hash join does about 1050 row touches."
       }
      ],
      "result": "50,000 vs about 1,050."
     },
     "turn": {
      "q": "A naive nested loop joins 1000 rows to 50 rows. How many comparisons? Type a number.",
      "a": [
       "50000",
       "50,000"
      ],
      "hint": "Multiply the sizes.",
      "sol": "50,000."
     },
     "field": {
      "client": "A report that suddenly slowed down",
      "ask": "You compare plans and find a join flipped from index lookups to a full nested loop."
     },
     "explain": "In your own words: when does a hash join beat a nested loop?",
     "quiz": [
      {
       "q": "Nested loop join compares...",
       "o": [
        "Nothing",
        "Only indexes",
        "Each outer row with inner rows",
        "Only sorted keys"
       ],
       "a": 2,
       "why": "Row by row."
      },
      {
       "q": "A hash join builds a hash table from...",
       "o": [
        "Both",
        "Neither",
        "The result",
        "The smaller table"
       ],
       "a": 3,
       "why": "Then probes with the other."
      },
      {
       "q": "Merge join needs...",
       "o": [
        "Sorted inputs",
        "No inputs",
        "Hash tables",
        "Bitmaps"
       ],
       "a": 0,
       "why": "It walks sorted lists together."
      },
      {
       "q": "External merge sort is used when data...",
       "o": [
        "Has no keys",
        "Does not fit in memory",
        "Is empty",
        "Is small"
       ],
       "a": 1,
       "why": "Sort chunks, merge them."
      },
      {
       "q": "The optimizer picks a plan using...",
       "o": [
        "User mood",
        "Table names",
        "Estimates and available indexes",
        "Coin flip"
       ],
       "a": 2,
       "why": "Cost estimates."
      }
     ],
     "cards": [
      [
       "Nested loop join",
       "Compare every pair, optionally with an index."
      ],
      [
       "Hash join",
       "Build and probe a hash table."
      ],
      [
       "Merge join",
       "Merge two sorted inputs."
      ]
     ],
     "best": {
      "t": "Lecture 11: Sorting and aggregation",
      "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/11-queryI.pdf",
      "by": "CMU 15-445 (Spring 2026)",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cgs1540c-5-3.jpg",
     "imgAlt": "Two sorted stacks of index cards being interleaved by hand on a leather desk",
     "refresh": "cgs1540c.joinsort"
    },
    {
     "id": "5-4",
     "t": "Logging, recovery and distributed databases",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "The server dies at 2 a.m. A good database wakes up with every committed order and none of the half-finished ones. A distributed one has to do that across machines.",
     "learn": [
      {
       "h": "Write-ahead logging",
       "p": [
        "<b>Write-ahead logging (WAL)</b> means the change is recorded in a log on disk <i>before</i> the data pages are changed. After a crash, the database replays the log to redo committed work and undo unfinished work."
       ]
      },
      {
       "h": "Checkpoints",
       "p": [
        "Replaying a very long log is slow, so the system periodically writes a <b>checkpoint</b>, marking that everything before it is safely on disk."
       ]
      },
      {
       "h": "Distributed databases (overview)",
       "p": [
        "A <b>distributed database</b> spreads data over several machines for size and uptime. New problems appear: copies must agree (<b>replication</b>), data is split (<b>sharding</b>), and a network can break between machines, forcing trade-offs between always answering and always being exactly right."
       ]
      }
     ],
     "worked": {
      "setup": "Order committed, then crash.",
      "steps": [
       {
        "do": "Log first.",
        "why": "The commit record reaches the log on disk."
       },
       {
        "do": "Crash.",
        "why": "Data pages were not yet written."
       },
       {
        "do": "Recover.",
        "why": "The log replays; the order exists."
       }
      ],
      "result": "Log first makes committed work safe."
     },
     "turn": {
      "q": "In write-ahead logging, is the log written before or after the data page changes? Type one word.",
      "a": [
       "before"
      ],
      "hint": "The name says it.",
      "sol": "Before."
     },
     "field": {
      "client": "Reliability questions from a client",
      "ask": "You explain recovery in one sentence and ask what their uptime target is before suggesting replicas."
     },
     "explain": "In your own words: define replication and sharding in one sentence each.",
     "quiz": [
      {
       "q": "WAL writes the log...",
       "o": [
        "After the crash",
        "Never",
        "Only on Sundays",
        "Before data pages change"
       ],
       "a": 3,
       "why": "Write-ahead."
      },
      {
       "q": "Recovery replays the log to...",
       "o": [
        "Redo committed and undo unfinished work",
        "Delete all data",
        "Rename tables",
        "Add indexes"
       ],
       "a": 0,
       "why": "Restore a correct state."
      },
      {
       "q": "A checkpoint...",
       "o": [
        "Encrypts data",
        "Limits how much log must be replayed",
        "Deletes tables",
        "Starts a join"
       ],
       "a": 1,
       "why": "Shortens recovery."
      },
      {
       "q": "Replication means...",
       "o": [
        "Sorting",
        "Dropping tables",
        "Keeping copies on several machines",
        "Splitting one row"
       ],
       "a": 2,
       "why": "Copies for uptime."
      },
      {
       "q": "Sharding means...",
       "o": [
        "Copying all data everywhere",
        "Joining tables",
        "Indexing",
        "Splitting data across machines"
       ],
       "a": 3,
       "why": "Partitioning the data."
      }
     ],
     "cards": [
      [
       "WAL",
       "Log changes before applying them."
      ],
      [
       "Replication",
       "Copies on several machines."
      ],
      [
       "Sharding",
       "Data split across machines."
      ]
     ],
     "best": {
      "t": "Lecture 22: Database logging",
      "u": "https://15445.courses.cs.cmu.edu/spring2026/notes/22-logging.pdf",
      "by": "CMU 15-445 (Spring 2026)",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cgs1540c-5-4.jpg",
     "imgAlt": "A brass-bound logbook with ribbon markers and a wall of leather volumes behind it",
     "refresh": "cgs1540c.logging"
    }
   ]
  },
  {
   "id": "analytics",
   "title": "Analytics, AI data and the cloud",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "OLAP, warehouses and data marts, data mining, ETL and dashboards, NoSQL and vector databases for AI, and cloud databases and the people who run them.",
   "learn": [
    {
     "h": "From records to decisions",
     "p": [
      "Daily systems (OLTP) record. Warehouses (OLAP) answer big questions over history. Pipelines clean data on the way in. AI apps add vector search, and cloud services run the whole thing for you."
     ]
    }
   ],
   "terms": [
    [
     "OLAP",
     "Analytical processing over history."
    ],
    [
     "Fact table",
     "Measurements."
    ],
    [
     "Clustering",
     "Group similar items without labels."
    ],
    [
     "Classification",
     "Predict a label."
    ],
    [
     "ETL",
     "Extract, transform, then load into the warehouse."
    ],
    [
     "ELT",
     "Load raw first, transform inside the warehouse."
    ],
    [
     "NoSQL",
     "Databases that are not linked tables: document, key-value, column, graph."
    ],
    [
     "Embedding",
     "Numbers that stand for the meaning of text or an image."
    ]
   ],
   "fde": "Most client AI work starts with moving data into one clean place and ends with a dashboard or a retrieval step.",
   "res": [
    {
     "t": "The analytics process that turns data into insights",
     "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
     "s": "Microsoft Learn",
     "tag": "Free"
    },
    {
     "t": "The analytics process that turns data into insights",
     "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
     "s": "Microsoft Learn",
     "tag": "Free"
    },
    {
     "t": "The analytics process that turns data into insights",
     "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
     "s": "Microsoft Learn",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "OLTP handles...",
     "o": [
      "Only images",
      "Many small day-to-day transactions",
      "Only reports",
      "Only backups"
     ],
     "a": 1,
     "why": "Operational work."
    },
    {
     "q": "Data mining looks for...",
     "o": [
      "Backups",
      "Keys",
      "Patterns you did not specify",
      "Typos"
     ],
     "a": 2,
     "why": "Discovery."
    },
    {
     "q": "ETL stands for...",
     "o": [
      "Edit, Test, Launch",
      "Export, Trim, Link",
      "Extract, Transform, Load",
      "Enter, Type, Log"
     ],
     "a": 2,
     "why": "The three steps of a data pipeline."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "OLAP, warehouses, data marts and dimensions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 20,
     "why": "Mr. Wood's database runs his day (orders in, orders out). The owner now asks, \"Which month and which product earn me the most?\" That is a different job, handled by a different design.",
     "learn": [
      {
       "h": "OLTP vs OLAP",
       "p": [
        "<b>OLTP</b> (online transaction processing) is the day-to-day system: many small reads and writes. <b>OLAP</b> (online analytical processing) answers big questions across lots of history: totals by month, region or product."
       ]
      },
      {
       "h": "Data warehouse and data mart",
       "p": [
        "A <b>data warehouse</b> is a separate database that collects cleaned history from many systems for analysis. A <b>data mart</b> is a smaller slice of it for one team, such as sales."
       ]
      },
      {
       "h": "Facts and dimensions",
       "p": [
        "A <b>fact table</b> stores measurements (sale amount, quantity). <b>Dimension tables</b> describe them (product, customer, date, region). Drawn as a fact in the middle with dimensions around it, this is a <b>star schema</b>. OLAP questions slice by dimension: sales by month by product."
       ]
      }
     ],
     "worked": {
      "setup": "Design a tiny star schema for sales.",
      "steps": [
       {
        "do": "Pick the fact.",
        "why": "sales(amount, quantity) with keys to each dimension."
       },
       {
        "do": "Pick dimensions.",
        "why": "product, customer, date."
       },
       {
        "do": "Ask a question.",
        "why": "Total amount by product and month."
       }
      ],
      "result": "Fact in the middle, dimensions around it."
     },
     "turn": {
      "q": "In a star schema, is \"sale amount\" stored in the fact table or a dimension table? Type fact or dimension.",
      "a": [
       "fact",
       "facttable"
      ],
      "hint": "Facts are measurements.",
      "sol": "Fact table."
     },
     "field": {
      "client": "Reporting for a client's owner",
      "ask": "You build a nightly copy into a simple star schema so the dashboard never slows the live app."
     },
     "explain": "In your own words: why not run big reports straight on the live database?",
     "quiz": [
      {
       "q": "OLTP handles...",
       "o": [
        "Only images",
        "Many small day-to-day transactions",
        "Only reports",
        "Only backups"
       ],
       "a": 1,
       "why": "Operational work."
      },
      {
       "q": "OLAP handles...",
       "o": [
        "Logins",
        "Backups",
        "Big analytical questions over history",
        "One-row edits"
       ],
       "a": 2,
       "why": "Analysis."
      },
      {
       "q": "A data mart is...",
       "o": [
        "A store",
        "A key",
        "A trigger",
        "A smaller slice of a warehouse for one team"
       ],
       "a": 3,
       "why": "Focused subset."
      },
      {
       "q": "Dimension tables describe...",
       "o": [
        "The facts (who, what, when)",
        "Money only",
        "Indexes",
        "Backups"
       ],
       "a": 0,
       "why": "Context for measurements."
      },
      {
       "q": "A star schema has...",
       "o": [
        "Only text",
        "A fact table with dimensions around it",
        "Only one table",
        "No keys"
       ],
       "a": 1,
       "why": "Fact center, dimension points."
      }
     ],
     "cards": [
      [
       "OLAP",
       "Analytical processing over history."
      ],
      [
       "Fact table",
       "Measurements."
      ],
      [
       "Dimension table",
       "Descriptions that slice the facts."
      ]
     ],
     "img": "media/lesson-cgs1540c-6-1.jpg",
     "imgAlt": "A long library table with a large leather ledger at center and smaller labeled ledgers fanned around it",
     "best": {
      "t": "The analytics process that turns data into insights",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40,
      "yt": {
       "id": "PQFWQmL3fLY",
       "t": "Data Lake vs. Data Warehouse vs. Data Lakehouse",
       "by": "IBM Technology"
      }
     },
     "refresh": "cgs1540c.olap"
    },
    {
     "id": "6-2",
     "t": "Data mining in one lesson",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client has years of customer records and asks, \"Can the computer find patterns I have not thought to ask about?\" That is data mining.",
     "learn": [
      {
       "h": "What it is",
       "p": [
        "<b>Data mining</b> is searching large data sets for patterns, groups and unusual cases that you did not specify in advance."
       ]
      },
      {
       "h": "Common tasks",
       "p": [
        "<b>Clustering</b>: group similar items with no labels given (customer segments). <b>Classification</b>: predict a label from examples (will this customer churn?). <b>Association</b>: find items that occur together (customers who buy A also buy B). <b>Anomaly detection</b>: find the odd one out (fraud)."
       ]
      },
      {
       "h": "Where it sits",
       "p": [
        "Mining usually runs on warehouse data. It overlaps with machine learning, which you meet in later AI classes. Bad data in means bad patterns out, so cleaning and design from this course come first."
       ]
      }
     ],
     "worked": {
      "setup": "Group customers by spend and visits with no labels.",
      "steps": [
       {
        "do": "Pick the task.",
        "why": "No labels given: clustering."
       },
       {
        "do": "Run it.",
        "why": "The tool finds groups of similar customers."
       },
       {
        "do": "Interpret.",
        "why": "You name the groups: regulars, one-time, big-ticket."
       }
      ],
      "result": "Clustering finds segments."
     },
     "turn": {
      "q": "Grouping customers into similar segments with no labels is called ___. Type the word.",
      "a": [
       "clustering",
       "cluster"
      ],
      "hint": "No labels means unsupervised.",
      "sol": "Clustering."
     },
     "field": {
      "client": "Finding patterns for a client",
      "ask": "You first check the data quality, then pick the mining task that matches the business question."
     },
     "explain": "In your own words: one business question for each of clustering and classification.",
     "quiz": [
      {
       "q": "Data mining looks for...",
       "o": [
        "Backups",
        "Keys",
        "Patterns you did not specify",
        "Typos"
       ],
       "a": 2,
       "why": "Discovery."
      },
      {
       "q": "Predicting a label from examples is...",
       "o": [
        "Clustering",
        "Sorting",
        "Joining",
        "Classification"
       ],
       "a": 3,
       "why": "Supervised."
      },
      {
       "q": "Finding items bought together is...",
       "o": [
        "Association",
        "Normalization",
        "Indexing",
        "Locking"
       ],
       "a": 0,
       "why": "Market basket style."
      },
      {
       "q": "Fraud spotting is often...",
       "o": [
        "A trigger",
        "Anomaly detection",
        "A view",
        "A key"
       ],
       "a": 1,
       "why": "Find the odd case."
      },
      {
       "q": "Mining on dirty data gives...",
       "o": [
        "No results",
        "Faster results",
        "Unreliable patterns",
        "Perfect results"
       ],
       "a": 2,
       "why": "Garbage in, garbage out."
      }
     ],
     "cards": [
      [
       "Clustering",
       "Group similar items without labels."
      ],
      [
       "Classification",
       "Predict a label."
      ],
      [
       "Anomaly detection",
       "Find unusual cases."
      ]
     ],
     "img": "media/lesson-cgs1540c-6-2.jpg",
     "imgAlt": "A brass sieve over a table of mixed gold and dark beads, a few beads grouped by color",
     "best": {
      "t": "The analytics process that turns data into insights",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40,
      "yt": {
       "id": "7rs0i-9nOjo",
       "t": "What is Data Mining?",
       "by": "IBM Technology"
      }
     },
     "refresh": "cgs1540c.mining"
    },
    {
     "t": "ETL, ELT and dashboards",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "S",
      "A"
     ],
     "mins": 20,
     "imgAlt": "A brass funnel pouring sorted coins into labeled glass jars on a dark walnut desk",
     "why": "A client's sales sit in a shop app, a payment tool and three spreadsheets. The owner wants one Monday dashboard. Before any chart, the data has to be pulled together and cleaned. That pipeline is where most of the real work hides.",
     "learn": [
      {
       "h": "ETL",
       "p": [
        "<b>ETL</b> is Extract, Transform, Load. Pull data out of the sources (<b>extract</b>), clean and reshape it (<b>transform</b>), then put it into the warehouse (<b>load</b>)."
       ]
      },
      {
       "h": "ELT",
       "p": [
        "<b>ELT</b> flips the last two steps: load the raw data first, then transform it inside the warehouse with SQL. Modern warehouses are fast enough that this is now common, and the raw data stays available if the rules change."
       ]
      },
      {
       "h": "Dashboards and BI",
       "p": [
        "<b>Business intelligence (BI)</b> tools turn warehouse tables into charts and tables people can filter. A dashboard is only as good as its numbers: agree what \"revenue\" means (before or after refunds?) and write it once.",
        "Good dashboards answer a question: how much do customers still owe? A page of every possible chart answers nothing."
       ],
       "ex": "raw sales -> clean (fix dates, remove duplicates) -> table sales_clean -> dashboard"
      }
     ],
     "worked": {
      "setup": "Three spreadsheets list sales with dates written three ways (12/05, 5 Dec, 2026-12-05). Build the pipeline plan.",
      "steps": [
       {
        "do": "Extract.",
        "why": "Copy each file into a raw table, untouched."
       },
       {
        "do": "Transform.",
        "why": "One SQL step converts every date to 2026-12-05 and removes duplicate order IDs."
       },
       {
        "do": "Load and chart.",
        "why": "Write sales_clean and point the dashboard at it."
       }
      ],
      "result": "A repeatable pipeline instead of a manual copy-paste every Monday."
     },
     "turn": {
      "q": "In ELT, which step happens inside the warehouse after the data is loaded: Extract or Transform? Type one word.",
      "a": [
       "transform",
       "transformation"
      ],
      "hint": "Raw data is loaded first, then reshaped.",
      "sol": "Transform. ELT loads raw data and then transforms it with SQL in the warehouse."
     },
     "field": {
      "client": "A client who wants one dashboard",
      "ask": "You write down each metric's definition in one sentence, and the owner signs off before you build a single chart."
     },
     "explain": "In your own words: explain the difference between ETL and ELT to a client.",
     "quiz": [
      {
       "q": "ETL stands for...",
       "o": [
        "Edit, Test, Launch",
        "Export, Trim, Link",
        "Extract, Transform, Load",
        "Enter, Type, Log"
       ],
       "a": 2,
       "why": "The three steps of a data pipeline."
      },
      {
       "q": "ELT loads data...",
       "o": [
        "Raw first, transformed after",
        "Never",
        "Only after charts",
        "Twice"
       ],
       "a": 0,
       "why": "It transforms inside the warehouse."
      },
      {
       "q": "A BI dashboard should...",
       "o": [
        "Show every chart possible",
        "Answer a specific business question",
        "Hide the numbers",
        "Replace the database"
       ],
       "a": 1,
       "why": "Focus makes it useful."
      },
      {
       "q": "Two dates written 12/05 and 2026-12-05 are fixed in the...",
       "o": [
        "Transform step",
        "Extract step",
        "Chart step",
        "Backup step"
       ],
       "a": 0,
       "why": "Cleaning and reshaping is Transform."
      },
      {
       "q": "Why write one definition for \"revenue\"?",
       "o": [
        "SQL requires it",
        "It speeds up disk",
        "Charts need colors",
        "So every chart uses the same number"
       ],
       "a": 3,
       "why": "Two definitions give two different totals."
      }
     ],
     "cards": [
      [
       "ETL",
       "Extract, transform, then load into the warehouse."
      ],
      [
       "ELT",
       "Load raw first, transform inside the warehouse."
      ],
      [
       "BI",
       "Tools that turn warehouse data into dashboards."
      ]
     ],
     "id": "6-3",
     "img": "media/lesson-cgs1540c-6-3.jpg",
     "best": {
      "t": "The analytics process that turns data into insights",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-concepts-of-data-analytics/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40,
      "yt": {
       "id": "KIv2Na2-u24",
       "t": "ETL vs ELT: Powering Data Pipelines for AI & Analytics",
       "by": "IBM Technology"
      }
     },
     "refresh": "cgs1540c.etl"
    },
    {
     "t": "NoSQL and vector databases for AI",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "imgAlt": "A brass compass over a scatter of small brass pins on a dark walnut desk, a map of nearby ideas",
     "why": "A client wants a chatbot that answers from 5,000 policy documents. A normal table cannot find \"documents about the same idea\" because it only matches exact words and numbers. That is the job of a vector database.",
     "learn": [
      {
       "h": "NoSQL in one minute",
       "p": [
        "<b>NoSQL</b> means databases that are not built on linked tables. The common kinds are <b>document</b> (JSON-like records), <b>key-value</b> (a name and a value, very fast), <b>column</b> and <b>graph</b> (things and links). They trade some rules or joins for flexible shape or huge scale."
       ]
      },
      {
       "h": "Embeddings",
       "p": [
        "An <b>embedding</b> is a list of numbers that stands for the meaning of a piece of text or an image. Two pieces with similar meaning get lists that are close together."
       ]
      },
      {
       "h": "Vector databases",
       "p": [
        "A <b>vector database</b> stores embeddings and finds the nearest ones to a question. This is called similarity search, and it is the retrieval step of RAG (retrieval-augmented generation): fetch the most relevant text, then hand it to the model.",
        "You do not always need a new product. Postgres has an add-on called pgvector that stores vectors next to your normal tables."
       ],
       "ex": "question -> embedding -> nearest 3 chunks -> given to the model with the question"
      },
      {
       "h": "Choosing",
       "p": [
        "Records with clear rules and money in them: relational. Flexible JSON from many sources: document store. Meaning-based search for an AI app: vector search, often inside Postgres."
       ]
      }
     ],
     "worked": {
      "setup": "A law office wants to search 2,000 contract PDFs by meaning. Pick a store.",
      "steps": [
       {
        "do": "Ask what a user types.",
        "why": "Questions in plain English, not exact IDs."
       },
       {
        "do": "Choose similarity search.",
        "why": "Turn every contract chunk into an embedding and store it."
       },
       {
        "do": "Keep the facts relational.",
        "why": "Client names, dates and billing stay in normal tables, with the vector column beside them."
       }
      ],
      "result": "Postgres with pgvector: one database, meaning search plus safe records."
     },
     "turn": {
      "q": "A vector database finds the stored items that are ___ to your question's embedding. Type one word (not \"far\").",
      "a": [
       "closest",
       "nearest",
       "close",
       "near",
       "similar"
      ],
      "hint": "Similar meaning means a short distance.",
      "sol": "Nearest (closest). Similarity search returns the items with the smallest distance."
     },
     "field": {
      "client": "A document-heavy client",
      "ask": "You test search on 20 real questions the staff actually ask and show where the top 3 results miss, before anyone trusts the chatbot."
     },
     "explain": "In your own words: why can an exact-match table not do \"documents with the same meaning\"?",
     "quiz": [
      {
       "q": "NoSQL means...",
       "o": [
        "No data",
        "Databases not built on linked tables",
        "No queries",
        "SQL with errors"
       ],
       "a": 1,
       "why": "It covers document, key-value, column and graph stores."
      },
      {
       "q": "An embedding is...",
       "o": [
        "A list of numbers that stands for meaning",
        "A kind of key",
        "A table",
        "A password"
       ],
       "a": 0,
       "why": "Similar meaning gives close numbers."
      },
      {
       "q": "Vector search returns...",
       "o": [
        "The nearest items to the question",
        "Exact word matches only",
        "Random rows",
        "Deleted rows"
       ],
       "a": 0,
       "why": "It ranks by distance."
      },
      {
       "q": "RAG stands for...",
       "o": [
        "Random access gate",
        "Relational add-on grid",
        "Retrieval-augmented generation",
        "Read and group"
       ],
       "a": 2,
       "why": "Retrieve text first, then let the model answer from it."
      },
      {
       "q": "Money records with strict rules belong in...",
       "o": [
        "A vector store only",
        "A chat log",
        "A spreadsheet macro",
        "A relational database"
       ],
       "a": 3,
       "why": "Relational rules protect important facts."
      }
     ],
     "cards": [
      [
       "NoSQL",
       "Databases that are not linked tables: document, key-value, column, graph."
      ],
      [
       "Embedding",
       "Numbers that stand for the meaning of text or an image."
      ],
      [
       "pgvector",
       "A Postgres add-on that stores and searches vectors."
      ]
     ],
     "id": "6-4",
     "img": "media/lesson-cgs1540c-6-4.jpg",
     "best": {
      "t": "Non-relational data offerings",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-non-relational-data-offerings-azure/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40,
      "yt": {
       "id": "gl1r1XV0SLw",
       "t": "What is a Vector Database? Powering Semantic Search",
       "by": "IBM Technology"
      }
     },
     "refresh": "cgs1540c.nosql"
    },
    {
     "t": "Databases in the cloud, and who works with them",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Infrastructure",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 20,
     "imgAlt": "A brass cloud-shaped weathervane above a row of small brass desk lamps, dark walnut study desk",
     "why": "A client asks, \"Do we host the database in the back room or in the cloud? And who looks after it?\" You need a clear answer on cost, safety and people, because those decide who gets called at 2 a.m.",
     "learn": [
      {
       "h": "Managed cloud databases",
       "p": [
        "A <b>managed</b> cloud database is run for you by a provider such as Azure, AWS or Google Cloud, or by a database company. They handle servers, backups, patches and failover. You choose the engine (PostgreSQL, MySQL, SQL Server), the size and the region."
       ]
      },
      {
       "h": "Trade-offs",
       "p": [
        "You gain easy setup, scaling and backups. You pay a monthly bill that can grow, you depend on the provider, and you must set access rules carefully because the database is reachable over the internet. Always lock it to known addresses and require logins."
       ]
      },
      {
       "h": "Who works with databases",
       "p": [
        "A <b>DBA</b> (database administrator) keeps databases healthy: backups, security, speed. A <b>developer</b> writes the app and the queries. A <b>data analyst</b> asks questions of the data. An FDE often plays all three at a small client."
       ]
      }
     ],
     "worked": {
      "setup": "A 6-person shop wants an orders database and has no IT person. Pick where it lives.",
      "steps": [
       {
        "do": "List the needs.",
        "why": "Backups, access from two locations, nobody to maintain a server."
       },
       {
        "do": "Choose managed cloud.",
        "why": "The provider handles backups and updates."
       },
       {
        "do": "Set the guardrails.",
        "why": "A monthly spending alert, a read-only login for reports, and backups tested once."
       }
      ],
      "result": "A managed PostgreSQL database with a budget alert and a tested restore."
     },
     "turn": {
      "q": "Who handles backups and patches on a managed cloud database: you or the provider? Type one word.",
      "a": [
       "provider",
       "theprovider"
      ],
      "hint": "That is what \"managed\" means.",
      "sol": "The provider. That is the value of a managed service."
     },
     "field": {
      "client": "A small client with no IT staff",
      "ask": "You pick managed cloud, put a spending alert on it, and test a restore before launch so nobody finds out backups were broken during a crisis."
     },
     "explain": "In your own words: give one benefit and one risk of putting a client database in the cloud.",
     "quiz": [
      {
       "q": "A managed cloud database means...",
       "o": [
        "You rack the servers",
        "The provider runs servers, backups and patches",
        "It has no backups",
        "It cannot use SQL"
       ],
       "a": 1,
       "why": "You manage the data, they manage the machine."
      },
      {
       "q": "One risk of cloud databases is...",
       "o": [
        "A bill that can grow and open internet access",
        "No SQL support",
        "No backups ever",
        "Fewer users allowed"
       ],
       "a": 0,
       "why": "Watch cost and lock down access."
      },
      {
       "q": "A DBA mainly...",
       "o": [
        "Designs logos",
        "Writes ads",
        "Keeps databases healthy and safe",
        "Sells hardware"
       ],
       "a": 2,
       "why": "Backups, security and performance."
      },
      {
       "q": "Before launch you should test a...",
       "o": [
        "Restore from backup",
        "Screen saver",
        "Font",
        "Mouse"
       ],
       "a": 0,
       "why": "A backup that was never restored is a guess."
      },
      {
       "q": "A data analyst mostly...",
       "o": [
        "Replaces servers",
        "Installs power",
        "Writes drivers",
        "Asks questions of the data"
       ],
       "a": 3,
       "why": "They query and explain the data."
      }
     ],
     "cards": [
      [
       "Managed database",
       "A database whose servers and backups a provider runs."
      ],
      [
       "DBA",
       "Database administrator: backups, security, speed."
      ],
      [
       "Region",
       "The place where the provider stores your database."
      ]
     ],
     "id": "6-5",
     "img": "media/lesson-cgs1540c-6-5.jpg",
     "best": {
      "t": "Data roles and services",
      "u": "https://learn.microsoft.com/en-us/training/modules/explore-roles-responsibilities-world-of-data/",
      "by": "Microsoft Learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 40
     },
     "refresh": "cgs1540c.cloud"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: Mr. Wood's database and Claude",
   "lanes": [
    "S",
    "A",
    "I"
   ],
   "sum": "Design a customer and job database, load it, query it, and let Claude use it safely through MCP.",
   "learn": [
    {
     "h": "Prove you can ship it",
     "p": [
      "The capstone is a normalized SQLite database with invented data, queries checked by their plans, and a read-only MCP server with a few named tools."
     ]
    }
   ],
   "terms": [
    [
     "Capstone",
     "The build that proves the skills."
    ],
    [
     "Junction table",
     "Links a many-to-many pair."
    ],
    [
     "MCP",
     "Open standard linking AI apps to external systems."
    ],
    [
     "Read-only",
     "Connection that cannot change data."
    ]
   ],
   "fde": "A database a model can query safely is the shape of many real FDE builds.",
   "res": [
    {
     "t": "Lecture 2 Designing: Designing the schema",
     "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=408s",
     "s": "Harvard CS50 SQL",
     "tag": "Free"
    },
    {
     "t": "What is MCP? Introduction",
     "u": "https://modelcontextprotocol.io/docs/getting-started/intro",
     "s": "Model Context Protocol",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Many jobs use many materials. You add...",
     "o": [
      "Nothing",
      "A view",
      "A junction table",
      "A bigger column"
     ],
     "a": 2,
     "why": "job_materials."
    },
    {
     "q": "MCP is...",
     "o": [
      "A SQL dialect",
      "A database",
      "A backup tool",
      "An open standard for connecting AI apps to external systems"
     ],
     "a": 3,
     "why": "That is the protocol's own description on its intro page."
    }
   ],
   "teach": "Explain this unit to a client who has never heard of it, in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Capstone part 1: design Mr. Wood's database",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "Client",
     "lanes": [
      "L",
      "I"
     ],
     "mins": 20,
     "why": "Mr. Wood runs a custom furniture shop. He wants to know who his customers are, what jobs he has, what materials each uses, and who still owes him money. You will design it from interview to tables.",
     "learn": [
      {
       "h": "Step 1: requirements",
       "p": [
        "Write 5 use cases (add customer, record job, add materials to job, record payment, list unpaid jobs) and 3 non-functional rules (local file, no real customer data in the trainer, read-only reports)."
       ]
      },
      {
       "h": "Step 2: ER diagram",
       "p": [
        "Entities: customers, jobs, materials, payments. Relationships: customer 1-N jobs; job N-M materials (through job_materials); job 1-N payments."
       ]
      },
      {
       "h": "Step 3: tables to 3NF",
       "p": [
        "customers(id, name, phone, city), jobs(id, customer_id, title, price, status, due_date), materials(id, name, unit_cost), job_materials(job_id, material_id, quantity), payments(id, job_id, amount, paid_on). Check each column depends on its own table's key."
       ]
      },
      {
       "h": "Safety rule",
       "p": [
        "Use invented sample data only. Never put real customer data in this trainer or in a chat."
       ]
      }
     ],
     "worked": {
      "setup": "Count the tables.",
      "steps": [
       {
        "do": "List entities.",
        "why": "customers, jobs, materials, payments."
       },
       {
        "do": "Add the junction.",
        "why": "job_materials links jobs and materials."
       },
       {
        "do": "Total.",
        "why": "5 tables."
       }
      ],
      "result": "Five tables."
     },
     "turn": {
      "q": "Mr. Wood's design has customers, jobs, materials, payments and one junction table. How many tables is that in total? Type a number.",
      "a": [
       "5",
       "five"
      ],
      "hint": "Count the four entities plus the junction.",
      "sol": "5."
     },
     "field": {
      "client": "Your first client schema",
      "ask": "You deliver a one-page diagram, the CREATE TABLE file, and a list of sample questions it can answer."
     },
     "explain": "In your own words: which table would you add if Mr. Wood also tracks suppliers?",
     "quiz": [
      {
       "q": "Many jobs use many materials. You add...",
       "o": [
        "Nothing",
        "A view",
        "A junction table",
        "A bigger column"
       ],
       "a": 2,
       "why": "job_materials."
      },
      {
       "q": "Payments belong to...",
       "o": [
        "A material",
        "Nothing",
        "A supplier only",
        "A job"
       ],
       "a": 3,
       "why": "Foreign key to jobs."
      },
      {
       "q": "3NF check means...",
       "o": [
        "Each column depends on its own table's key only",
        "Add indexes",
        "Delete payments",
        "Use one table"
       ],
       "a": 0,
       "why": "The key, the whole key."
      },
      {
       "q": "Sample data should be...",
       "o": [
        "Unlimited",
        "Invented",
        "Real customers",
        "Copied from the client"
       ],
       "a": 1,
       "why": "Protect privacy."
      },
      {
       "q": "First deliverable to the client:",
       "o": [
        "A bill",
        "Nothing",
        "A one-page ER diagram to confirm",
        "Production code"
       ],
       "a": 2,
       "why": "Confirm the design before building."
      }
     ],
     "cards": [
      [
       "Capstone",
       "The build that proves the skills."
      ],
      [
       "Junction table",
       "Links a many-to-many pair."
      ],
      [
       "3NF",
       "No transitive dependencies."
      ]
     ],
     "img": "media/lesson-cgs1540c-7-1.jpg",
     "imgAlt": "Architect style plans of a small furniture workshop and a paper ER-style sketch pinned to a drafting table",
     "best": {
      "t": "Lecture 2 Designing: Designing the schema",
      "u": "https://www.youtube.com/watch?v=QzRW6bfv3Fo&t=408s",
      "by": "Harvard CS50 SQL",
      "tag": "Free",
      "s": "Official video, opens at 6:48. Linked and credited, never copied.",
      "mins": 14,
      "yt": {
       "id": "QzRW6bfv3Fo",
       "t": "Lecture 2 Designing: Designing the schema",
       "by": "Harvard CS50 SQL",
       "start": 408
      }
     },
     "refresh": "cgs1540c.cap1"
    },
    {
     "id": "7-2",
     "t": "Capstone part 2: load, query and expose it to Claude through MCP",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "Client",
     "lanes": [
      "S",
      "A",
      "I"
     ],
     "mins": 20,
     "why": "The database exists. Now Mr. Wood wants to ask in plain English, \"Who still owes me money, and how much?\" You will load sample data, write the queries, then let Claude call them through a safe interface.",
     "learn": [
      {
       "h": "Step 1: build and load",
       "p": [
        "Run your CREATE TABLE file in SQLite. Turn on foreign keys. Load invented sample rows: about 8 customers, 15 jobs, 6 materials, 12 payments."
       ]
      },
      {
       "h": "Step 2: write the questions",
       "p": [
        "Write and test queries for: unpaid balance per customer (join + SUM + HAVING), jobs past due, material cost per job, monthly revenue. Check each with EXPLAIN QUERY PLAN and add an index where you see a scan on a big table."
       ]
      },
      {
       "h": "Step 3: expose through MCP",
       "p": [
        "<b>MCP</b>, the Model Context Protocol, is an open-source standard for connecting AI applications to external systems. You will write a small MCP server in Python or TypeScript that offers 3 or 4 named tools (list_unpaid_jobs, customer_balance, monthly_revenue). Each tool runs one fixed, parameterized query."
       ]
      },
      {
       "h": "Safety rules",
       "p": [
        "Open the database <b>read-only</b>. Do not let Claude send free-form SQL; give it named tools with parameters. Use only invented data in the trainer. Log every tool call. Ask Claude to explain results and check numbers against your own query."
       ]
      }
     ],
     "worked": {
      "setup": "Why named tools instead of free SQL?",
      "steps": [
       {
        "do": "Free SQL.",
        "why": "The model could write DELETE or read private columns."
       },
       {
        "do": "Named tools.",
        "why": "You decide exactly what each can do."
       },
       {
        "do": "Result.",
        "why": "Safer and easier to audit."
       }
      ],
      "result": "Narrow tools beat open access."
     },
     "turn": {
      "q": "What access mode should the database connection use so Claude cannot change data? Type one word.",
      "a": [
       "read-only",
       "readonly",
       "read only"
      ],
      "hint": "Think what you want Claude to be allowed to do.",
      "sol": "Read-only."
     },
     "field": {
      "client": "Putting an AI on top of a client's data",
      "ask": "You ship named, read-only tools with logging, and show the client three example questions end to end."
     },
     "explain": "In your own words: list two risks of giving an AI direct SQL access, and one fix for each.",
     "quiz": [
      {
       "q": "MCP is...",
       "o": [
        "A SQL dialect",
        "A database",
        "A backup tool",
        "An open standard for connecting AI apps to external systems"
       ],
       "a": 3,
       "why": "That is the protocol's own description on its intro page."
      },
      {
       "q": "Safest database mode for the AI tools:",
       "o": [
        "Read-only",
        "Admin",
        "Delete-enabled",
        "Anonymous write"
       ],
       "a": 0,
       "why": "Least privilege."
      },
      {
       "q": "Parameterized named tools prevent...",
       "o": [
        "Backups",
        "Arbitrary SQL from the model",
        "All bugs",
        "Indexes"
       ],
       "a": 1,
       "why": "Fixed queries, fixed shapes."
      },
      {
       "q": "Before trusting Claude's numbers you should...",
       "o": [
        "Trust fully",
        "Delete the data",
        "Compare with your own query",
        "Skip checking"
       ],
       "a": 2,
       "why": "Verify results."
      },
      {
       "q": "Real customer data in the trainer is...",
       "o": [
        "Encouraged",
        "Required",
        "Fine on Fridays",
        "Never allowed"
       ],
       "a": 3,
       "why": "Only invented sample data."
      }
     ],
     "cards": [
      [
       "MCP",
       "Open standard linking AI apps to external systems."
      ],
      [
       "Read-only",
       "Connection that cannot change data."
      ],
      [
       "Parameterized query",
       "Fixed SQL with filled-in values."
      ]
     ],
     "best": {
      "t": "What is MCP? Introduction",
      "u": "https://modelcontextprotocol.io/docs/getting-started/intro",
      "by": "Model Context Protocol",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "eur8dUO9mvE",
       "t": "What is MCP? Integrate AI Agents with Databases and APIs",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cgs1540c-7-2.jpg",
     "imgAlt": "A fitted leather case holding a brass key and a sealed envelope, beside a workbench lamp",
     "refresh": "cgs1540c.cap2"
    }
   ]
  }
 ],
 "mission": {
  "title": "Mr. Wood's database, queried by Claude through MCP",
  "why": "Design, build and query a real-shaped customer and job database, then give Claude safe read-only tools so a client can ask questions in plain English.",
  "steps": [
   "Write 5 use cases and 3 non-functional rules for a furniture shop (requirements.md).",
   "Draw the ER diagram, then write schema.sql normalized to 3NF with keys, NOT NULL, UNIQUE and CHECK rules.",
   "Write seed.sql with invented data only (about 8 customers, 15 jobs, 6 materials, 12 payments).",
   "Write queries.sql: unpaid balance per customer, jobs past due, material cost per job, monthly revenue. Check each with EXPLAIN QUERY PLAN and add one index with a before and after plan.",
   "Build a small MCP server (Python or TypeScript) with 3 or 4 named tools, each one fixed parameterized query, database opened read-only, every call logged.",
   "README: how to run, three example questions with Claude's answers, and a note comparing each answer with your own SQL."
  ],
  "deliver": "A GitHub repo that rebuilds the database from nothing, passes its example queries and lets an MCP client ask the questions.",
  "stretch": "Add a vector column with pgvector in PostgreSQL and a search tool over job notes."
 },
 "learner": "Juelz",
 "crumb": "Databases",
 "cert": {
  "name": "Microsoft Azure Data Fundamentals (DP-900)",
  "why": "An entry-level data certification covering relational and non-relational data, SQL and analytics. It never expires, and it lines up almost exactly with this class.",
  "domains": [
   [
    "Core data concepts",
    "",
    "Units 1 and 7"
   ],
   [
    "Relational data",
    "",
    "Units 2 to 4"
   ],
   [
    "Non-relational data",
    "",
    "Lesson 6-4"
   ],
   [
    "Analytics workloads",
    "",
    "Lessons 6-1 to 6-3"
   ]
  ],
  "plan": "Take it right after the semester. Microsoft Learn has a free DP-900 learning path and practice assessment. Check the current exam guide and price before booking.",
  "u": "https://learn.microsoft.com/credentials/certifications/azure-data-fundamentals/",
  "date": "Dec 2026"
 }
};
