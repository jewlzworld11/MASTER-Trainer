/* CGS 1540C · Database Concepts & Design · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "cgs1540c",
 "name": "Database Concepts & Design",
 "code": "CGS 1540C",
 "term": "Spring 2027",
 "color": "#4F7BFF",
 "bg": "python",
 "title": [
  "Data",
  "Vault"
 ],
 "lede": "Every AI system sits on data, and most business data lives in databases. <b>42 lessons in 7 units</b>: design databases a client can trust, write real SQL, and understand the warehouses AI runs on.",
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
   "t": "CS50's Introduction to Databases with SQL (Harvard)",
   "u": "https://cs50.harvard.edu/sql/",
   "s": "Full Harvard course: querying, relating, designing, optimizing. The best free deep dive.",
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
   "id": "bridge",
   "title": "Bridge: Computer Basics for Databases",
   "lanes": [
    "I"
   ],
   "sum": "The CGS 1060C basics this class assumes: files, storage, spreadsheets vs. databases, and client-server.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Files, folders and file types",
     "skill": "Tools",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "How computers store data: bits, bytes, memory and disk",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Spreadsheets vs. databases: when each one wins",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Client-server and how apps talk to databases",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  },
  {
   "id": "basics",
   "title": "Database Fundamentals",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "Data vs. information, database models, and transactions.",
   "learn": [
    {
     "h": "Data vs. information",
     "p": [
      "<b>Data</b> is raw facts: 4512.25, \"ES\", 10:31. <b>Information</b> is data with meaning: \"You bought ES at 4512.25 at 10:31.\"",
      "A <b>database</b> stores data so it can be found, trusted and shared. A <b>DBMS</b> (database management system), like MySQL or PostgreSQL, is the software that runs it."
     ]
    },
    {
     "h": "Database models",
     "list": [
      "<b>Relational</b>: tables with rows and columns linked by keys. The standard.",
      "<b>NoSQL / document</b>: flexible JSON-like records (MongoDB).",
      "<b>Vector</b>: stores AI embeddings for search (used in chatbots that read documents)."
     ]
    },
    {
     "h": "Transactions",
     "p": [
      "A <b>transaction</b> is a group of changes that all succeed or all fail. Moving money: subtract from A <i>and</i> add to B, or do neither."
     ]
    }
   ],
   "terms": [
    [
     "Database",
     "An organized store of data."
    ],
    [
     "DBMS",
     "The software that manages a database."
    ],
    [
     "Relational database",
     "Data in linked tables."
    ],
    [
     "Transaction",
     "Changes that all happen or none do."
    ],
    [
     "Vector database",
     "Stores AI embeddings for similarity search."
    ]
   ],
   "fde": "First question at any client: \"Where does your data live, and what DBMS runs it?\" Knowing the models lets you answer fast.",
   "res": [
    {
     "t": "CS50 SQL · Lecture 0: Querying",
     "u": "https://cs50.harvard.edu/sql/",
     "s": "What databases are and why SQL.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "\"ES, 4512.25, 10:31\" with no context is…",
     "o": [
      "Data",
      "Information",
      "A transaction",
      "A schema"
     ],
     "a": 0,
     "why": "Raw facts with no meaning yet are data."
    },
    {
     "q": "Moving money between two accounts should be one…",
     "o": [
      "Transaction",
      "Index",
      "Column",
      "Report"
     ],
     "a": 0,
     "why": "Both changes succeed together or neither does."
    },
    {
     "q": "MySQL and PostgreSQL are examples of a…",
     "o": [
      "DBMS",
      "Spreadsheet",
      "Programming language",
      "Cloud provider"
     ],
     "a": 0,
     "why": "They are database management systems."
    }
   ],
   "teach": "Explain data vs. information and what a DBMS does, using your trade journal.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Data vs. information",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "What a database and a DBMS are",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Database models: hierarchical, network, relational, NoSQL",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Tables, rows, columns and keys",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Transactions and ACID: why databases don't lose money",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Who works with databases: users, DBAs and developers",
     "skill": "Client communication",
     "soon": true
    }
   ]
  },
  {
   "id": "concept",
   "title": "Requirements & Conceptual Design",
   "lanes": [
    "L",
    "I"
   ],
   "sum": "Use cases, requirements, and finding entities, attributes and relationships.",
   "learn": [
    {
     "h": "Start from the business",
     "p": [
      "Before tables, ask what the business needs to track. <b>Functional requirements</b> = what it must do (\"record every sale\"). <b>Non-functional</b> = how well (\"load in under 1 second\")."
     ]
    },
    {
     "h": "Entities, attributes, relationships",
     "list": [
      "<b>Entity</b>: a thing you track (Customer, Artwork, Order).",
      "<b>Attribute</b>: a detail about it (name, price, date).",
      "<b>Relationship</b>: how entities connect (a Customer places many Orders)."
     ],
     "ex": "David's gallery: Artist (name, bio) creates Artwork (title, price, status); Collector buys Artwork."
    }
   ],
   "terms": [
    [
     "Use case",
     "A story of how someone uses the system."
    ],
    [
     "Entity",
     "A thing the database tracks."
    ],
    [
     "Attribute",
     "A property of an entity."
    ],
    [
     "Relationship",
     "A link between entities."
    ],
    [
     "Non-functional requirement",
     "A quality target like speed or security."
    ]
   ],
   "fde": "This unit IS client discovery. You listen to the owner, then sketch entities and relationships while they talk.",
   "res": [
    {
     "t": "Lucidchart · ER diagrams",
     "u": "https://www.lucidchart.com/pages/er-diagrams",
     "s": "Entities, attributes, relationships with pictures.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "In a gallery database, \"price\" is a(n)…",
     "o": [
      "Attribute",
      "Entity",
      "Relationship",
      "Transaction"
     ],
     "a": 0,
     "why": "Price describes an Artwork, so it's an attribute."
    },
    {
     "q": "\"The page must load in under 1 second\" is a…",
     "o": [
      "Non-functional requirement",
      "Functional requirement",
      "Entity",
      "Primary key"
     ],
     "a": 0,
     "why": "It's about how well, not what."
    },
    {
     "q": "\"A Customer places many Orders\" describes a…",
     "o": [
      "Relationship",
      "Attribute",
      "Index",
      "View"
     ],
     "a": 0,
     "why": "It connects two entities."
    }
   ],
   "teach": "Pick one of your clients. List 3 entities, their attributes, and how they relate.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Gathering requirements from a client",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Business rules",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Entities, attributes and relationships",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Conceptual, logical and physical design",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Data dictionaries",
     "skill": "Communication",
     "soon": true
    }
   ]
  },
  {
   "id": "design",
   "title": "ER Diagrams & Normalization",
   "lanes": [
    "I"
   ],
   "sum": "Data types, keys, cardinality, ER diagrams, and third normal form.",
   "learn": [
    {
     "h": "Keys",
     "list": [
      "<b>Primary key</b>: a column that uniquely identifies each row (order_id).",
      "<b>Foreign key</b>: a column that points to another table's primary key (customer_id inside Orders)."
     ]
    },
    {
     "h": "Cardinality",
     "p": [
      "How many of one thing link to another: one-to-one, one-to-many, many-to-many. Many-to-many needs a middle table, called an <b>associative entity</b>."
     ],
     "ex": "Students and Classes are many-to-many, so you add an Enrollment table."
    },
    {
     "h": "Normalization to 3NF",
     "p": [
      "<b>Normalization</b> removes duplicate data so it can't get out of sync.",
      "<b>1NF</b>: one value per cell. <b>2NF</b>: every column depends on the whole key. <b>3NF</b>: no column depends on another non-key column."
     ],
     "ex": "Don't store the customer's phone on every order. Store it once in Customers and link with customer_id."
    }
   ],
   "terms": [
    [
     "Primary key",
     "Unique ID for each row."
    ],
    [
     "Foreign key",
     "A column pointing to another table's primary key."
    ],
    [
     "Cardinality",
     "How many rows relate on each side."
    ],
    [
     "Normalization",
     "Organizing tables to remove duplicate data."
    ],
    [
     "3NF",
     "Every non-key column depends only on the key."
    ]
   ],
   "fde": "Bad table design is the #1 reason client data is a mess. You'll often normalize their spreadsheet before any AI can use it.",
   "res": [
    {
     "t": "CS50 SQL · Lecture 2: Designing",
     "u": "https://cs50.harvard.edu/sql/",
     "s": "Schemas, keys, and normal forms with real examples.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "customer_id inside the Orders table is a…",
     "o": [
      "Foreign key",
      "Primary key of Orders",
      "Index type",
      "Attribute of Customers"
     ],
     "a": 0,
     "why": "It points to the Customers table."
    },
    {
     "q": "Students ↔ Classes is many-to-many. You need…",
     "o": [
      "An associative (middle) table",
      "One giant table",
      "No keys",
      "A second database"
     ],
     "a": 0,
     "why": "Many-to-many is resolved with a linking table."
    },
    {
     "q": "Storing a customer's phone on every order breaks…",
     "o": [
      "Normalization",
      "Encryption",
      "Indexing",
      "Transactions"
     ],
     "a": 0,
     "why": "Repeated data can get out of sync. Normalize it."
    }
   ],
   "teach": "Draw (on paper) an ER diagram for your trading journal: Trades, Instruments, Setups. Then explain your keys.",
   "lessons": [
    {
     "id": "4-1",
     "t": "ER diagrams",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Cardinality: one-to-one, one-to-many, many-to-many",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Primary and foreign keys",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Resolving many-to-many with junction tables",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Normalization: first normal form",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Second and third normal form",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-7",
     "t": "When to denormalize (and why AI pipelines often do)",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "sql1",
   "title": "SQL Basics",
   "lanes": [
    "S"
   ],
   "sum": "CREATE, INSERT, UPDATE, DELETE, constraints, and single-table SELECT.",
   "learn": [
    {
     "h": "The core commands",
     "list": [
      "<code>CREATE TABLE</code> builds a table.",
      "<code>INSERT INTO</code> adds rows.",
      "<code>UPDATE … SET … WHERE</code> changes rows.",
      "<code>DELETE FROM … WHERE</code> removes rows.",
      "<code>SELECT … FROM … WHERE … ORDER BY</code> reads rows."
     ]
    },
    {
     "h": "A real query",
     "ex": "<code>SELECT symbol, pnl FROM trades WHERE pnl > 0 ORDER BY pnl DESC;</code> → your winning trades, biggest first.",
     "p": [
      "<b>Never</b> run UPDATE or DELETE without WHERE. It hits every row."
     ]
    },
    {
     "h": "Constraints",
     "p": [
      "Rules the database enforces: <code>NOT NULL</code>, <code>UNIQUE</code>, <code>PRIMARY KEY</code>, <code>CHECK (price > 0)</code>. They keep bad data out."
     ]
    }
   ],
   "terms": [
    [
     "SELECT",
     "Read rows from a table."
    ],
    [
     "WHERE",
     "Filter which rows."
    ],
    [
     "ORDER BY",
     "Sort the results."
    ],
    [
     "Constraint",
     "A rule the database enforces on data."
    ],
    [
     "NULL",
     "Missing or unknown value."
    ]
   ],
   "fde": "You'll write SELECT queries in your first hour at a client. Practice until basic queries take seconds, not minutes.",
   "res": [
    {
     "t": "SQLBolt lessons 1–4",
     "u": "https://sqlbolt.com/",
     "s": "SELECT, WHERE, ORDER BY with instant feedback.",
     "tag": "Free"
    },
    {
     "t": "SQLBolt lessons 13–18",
     "u": "https://sqlbolt.com/",
     "s": "INSERT, UPDATE, DELETE, CREATE, ALTER, DROP.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which query returns only winning trades?",
     "o": [
      "SELECT * FROM trades WHERE pnl > 0;",
      "SELECT * FROM trades ORDER BY pnl;",
      "DELETE FROM trades WHERE pnl > 0;",
      "UPDATE trades SET pnl = 0;"
     ],
     "a": 0,
     "why": "WHERE filters rows; pnl > 0 means winners."
    },
    {
     "q": "What happens with <code>DELETE FROM trades;</code> (no WHERE)?",
     "o": [
      "Every row is deleted",
      "Nothing happens",
      "Only the last row is deleted",
      "It asks for confirmation"
     ],
     "a": 0,
     "why": "No WHERE = all rows. Always use WHERE."
    },
    {
     "q": "<code>CHECK (price > 0)</code> is a…",
     "o": [
      "Constraint",
      "Join",
      "Index",
      "Transaction"
     ],
     "a": 0,
     "why": "It enforces a rule on the data."
    }
   ],
   "teach": "Write (from memory) the SQL to create a trades table and select your 5 biggest losses. Explain each line.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Your first database: SQL and SQLite",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "CREATE TABLE and data types",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "INSERT, UPDATE and DELETE",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "SELECT and WHERE",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "ORDER BY, LIMIT and DISTINCT",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Aggregates: COUNT, SUM, AVG, GROUP BY, HAVING",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-7",
     "t": "Constraints: NOT NULL, UNIQUE, CHECK, DEFAULT",
     "skill": "Quality control",
     "soon": true
    }
   ]
  },
  {
   "id": "sql2",
   "title": "Joins, Subqueries & Indexes",
   "lanes": [
    "S",
    "I"
   ],
   "sum": "Combining tables, nested queries, foreign keys and fast lookups.",
   "learn": [
    {
     "h": "Joins",
     "list": [
      "<b>INNER JOIN</b>: only rows that match in both tables.",
      "<b>LEFT JOIN</b>: every row from the left table, plus matches (or NULL)."
     ],
     "ex": "<code>SELECT c.name, o.total FROM customers c JOIN orders o ON o.customer_id = c.id;</code>"
    },
    {
     "h": "Subqueries & aggregates",
     "p": [
      "A <b>subquery</b> is a query inside a query. <b>Aggregates</b> summarize: <code>COUNT, SUM, AVG, MIN, MAX</code> with <code>GROUP BY</code>."
     ],
     "ex": "<code>SELECT setup, AVG(pnl) FROM trades GROUP BY setup;</code> → your average P&L per setup."
    },
    {
     "h": "Indexes",
     "p": [
      "An <b>index</b> is like a book's index: it lets the database find rows without reading every page. B-tree indexes are the default. Bitmap indexes suit columns with few values."
     ]
    }
   ],
   "terms": [
    [
     "INNER JOIN",
     "Rows that match in both tables."
    ],
    [
     "LEFT JOIN",
     "All left rows plus any matches."
    ],
    [
     "GROUP BY",
     "Group rows to summarize them."
    ],
    [
     "Subquery",
     "A query nested inside another."
    ],
    [
     "Index",
     "A lookup structure that speeds up searches."
    ]
   ],
   "fde": "Client questions are almost always joins + GROUP BY: \"sales per region,\" \"tickets per agent.\" Nail this and you answer in the meeting.",
   "res": [
    {
     "t": "SQLBolt lessons 6–12",
     "u": "https://sqlbolt.com/",
     "s": "Joins, NULLs, expressions, aggregates.",
     "tag": "Free"
    },
    {
     "t": "Kaggle · Intro to SQL",
     "u": "https://www.kaggle.com/learn/intro-to-sql",
     "s": "GROUP BY and JOIN on big real data.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "You want every customer, even those with no orders. Use…",
     "o": [
      "LEFT JOIN",
      "INNER JOIN",
      "DELETE",
      "ORDER BY"
     ],
     "a": 0,
     "why": "LEFT JOIN keeps all left-side rows."
    },
    {
     "q": "Average P&L per setup needs…",
     "o": [
      "AVG with GROUP BY setup",
      "COUNT only",
      "An INNER JOIN only",
      "DROP TABLE"
     ],
     "a": 0,
     "why": "GROUP BY setup, then AVG(pnl)."
    },
    {
     "q": "An index mainly makes…",
     "o": [
      "Lookups faster",
      "Tables smaller",
      "Data more secure",
      "Joins unnecessary"
     ],
     "a": 0,
     "why": "It speeds up finding rows."
    }
   ],
   "teach": "Explain INNER vs LEFT JOIN with a client example where the difference changes the answer.",
   "lessons": [
    {
     "id": "6-1",
     "t": "INNER JOIN",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "LEFT, RIGHT and FULL joins",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Subqueries",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Views",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Indexes and query speed",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Transactions in SQL: COMMIT and ROLLBACK",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "6-7",
     "t": "Security: users, permissions and SQL injection",
     "skill": "Compliance",
     "soon": true
    }
   ]
  },
  {
   "id": "bi",
   "title": "Business Intelligence & Warehouses",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "OLAP, data mining, data warehouses vs. data marts, and dimensions.",
   "learn": [
    {
     "h": "Two kinds of database work",
     "list": [
      "<b>OLTP</b>: day-to-day transactions (each sale, each trade). Fast small writes.",
      "<b>OLAP</b>: analysis over lots of history (\"sales by month by region\"). Big reads."
     ]
    },
    {
     "h": "Warehouses and marts",
     "p": [
      "A <b>data warehouse</b> collects data from many systems into one place for analysis. A <b>data mart</b> is a smaller slice for one department, like Marketing.",
      "Warehouses use <b>fact tables</b> (the numbers: sales, P&L) and <b>dimension tables</b> (the \"by what\": date, product, region)."
     ]
    }
   ],
   "terms": [
    [
     "OLTP",
     "Systems that record daily transactions."
    ],
    [
     "OLAP",
     "Systems built for analysis over history."
    ],
    [
     "Data warehouse",
     "Central store for analysis across systems."
    ],
    [
     "Data mart",
     "A department-sized slice of a warehouse."
    ],
    [
     "Dimension",
     "A \"by what\" table like date or product."
    ]
   ],
   "fde": "AI projects need history, which usually lives in a warehouse (Snowflake, BigQuery, Redshift). Knowing fact vs. dimension tables helps you find training data fast.",
   "res": [
    {
     "t": "CS50 SQL · Lecture 5: Optimizing",
     "u": "https://cs50.harvard.edu/sql/",
     "s": "Indexes, query plans, and scaling up.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "\"Sales by month by region for 5 years\" is an…",
     "o": [
      "OLAP query",
      "OLTP transaction",
      "INSERT",
      "Constraint"
     ],
     "a": 0,
     "why": "Big analysis over history = OLAP."
    },
    {
     "q": "A Marketing-only slice of company data is a…",
     "o": [
      "Data mart",
      "Data warehouse",
      "Primary key",
      "Transaction"
     ],
     "a": 0,
     "why": "A mart serves one department."
    },
    {
     "q": "In a warehouse, \"date\" and \"product\" tables are…",
     "o": [
      "Dimensions",
      "Facts",
      "Indexes",
      "Views"
     ],
     "a": 0,
     "why": "Dimensions are the \"by what.\""
    }
   ],
   "teach": "Explain to a business owner why their sales app (OLTP) is different from the reporting system (OLAP) they need.",
   "lessons": [
    {
     "id": "7-1",
     "t": "OLTP vs. OLAP",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "7-2",
     "t": "Data warehouses and star schemas",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "7-3",
     "t": "ETL and ELT pipelines",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "7-4",
     "t": "Dashboards and BI tools",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "7-5",
     "t": "NoSQL and vector databases for AI",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-6",
     "t": "Databases in the cloud",
     "skill": "Cloud and deployment",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Client Data Model",
  "why": "Design and build the database for a real client or your own Pulse app, then answer 5 business questions with SQL.",
  "steps": [
   "Interview: list what the business tracks (entities) and 5 questions they want answered.",
   "Draw the ER diagram with keys and cardinality.",
   "Normalize to 3NF and write the CREATE TABLE statements.",
   "Load 30+ sample rows (made-up but realistic).",
   "Write 5 queries (at least 2 joins and 1 GROUP BY) that answer their questions."
  ],
  "deliver": "ER diagram image + SQL file + a one-page \"what your data says\" summary.",
  "stretch": "Host it free on Supabase or Neon (Postgres) and connect it to a simple dashboard."
 },
 "learner": "Juelz",
 "cert": {
  "name": "Microsoft Azure Data Fundamentals (DP-900)",
  "why": "An entry-level data certification covering relational and non-relational data, SQL and analytics. It never expires, and it lines up almost exactly with this class.",
  "domains": [
   [
    "Core data concepts",
    "",
    "Units 0–1"
   ],
   [
    "Relational data",
    "",
    "Units 2–5"
   ],
   [
    "Non-relational data",
    "",
    "Lesson 6.5"
   ],
   [
    "Analytics workloads",
    "",
    "Unit 6"
   ]
  ],
  "plan": "Take it right after the semester. Microsoft Learn has a free DP-900 learning path and practice assessment. Check the current exam guide and price before booking.",
  "u": "https://learn.microsoft.com/credentials/certifications/azure-data-fundamentals/",
  "date": "Dec 2026"
 }
};
