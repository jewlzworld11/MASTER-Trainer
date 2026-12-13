/* CAI 2300C · Natural Language Processing · Fall 2027 · built to LESSON_STANDARD.md (12/13/2026).
   38 lessons in 8 units from master-trainer-drafts/CAI2300C (replaces the old 45-title placeholder map).
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cai2300c.*). When the syllabus arrives: set syllabus.loaded = true and fill syllabus.info. */
window.CT = {
 "id": "cai2300c",
 "name": "Natural Language Processing",
 "code": "CAI 2300C",
 "term": "Fall 2027",
 "color": "#B48CFF",
 "bg": "english",
 "title": [
  "Language",
  "Lab"
 ],
 "lede": "Language AI is the #1 thing clients ask an FDE for. <b>38 lessons in 8 units</b>: tokens and TF-IDF, classic models, embeddings, transformers, RAG, chatbots and ethics, with a document-search assistant as the capstone. Most lessons also carry Bachelor’s-level depth beyond the school sheet.",
 "why": [
  {
   "b": "For class",
   "s": "NLP foundations with NLTK, text preparation, similarity, classic models, neural language models, Transformers, BERT and GPT, chatbots and deployment."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering: connect a model to a client’s documents (RAG), measure it with a test set, and explain its limits."
  },
  {
   "b": "Do alongside",
   "s": "One Hugging Face LLM Course chapter a week. The phone covers the lessons; the code runs on your Mac."
  }
 ],
 "fde": {
  "big": "Most FDE work right now is LLM work: connect a model to a client's documents and tools, make it reliable, and measure it. This class gives you the theory; the mission makes it real.",
  "lanes": {
   "A": "Language models, embeddings, prompting, RAG.",
   "S": "Python NLP pipelines and APIs.",
   "L": "Setting honest expectations about what chatbots can and can't do."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CAI2300C%20Introduction%20to%20Natural%20Language%20Processing.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Prereq",
    "CAI 2100C"
   ],
   [
    "Key projects",
    "Language recognition app + deployed chatbot"
   ]
  ]
 },
 "path": [
  {
   "t": "Hugging Face · LLM Course",
   "u": "https://huggingface.co/learn/llm-course/chapter1/4",
   "s": "Free course on Transformers, tokenizers and fine-tuning. Chapter 1 pages match this class.",
   "tag": "Free",
   "start": {
    "u": "https://huggingface.co/learn/llm-course/chapter1/4",
    "t": "Start with how Transformers work ›"
   }
  },
  {
   "t": "NLTK Book · Natural Language Processing with Python",
   "u": "https://www.nltk.org/book/",
   "s": "The NLTK library your class uses, chapter by chapter.",
   "tag": "Free",
   "start": {
    "u": "https://www.nltk.org/book/ch01.html",
    "t": "Start with chapter 1 ›"
   }
  },
  {
   "t": "Speech and Language Processing (Jurafsky and Martin)",
   "u": "https://web.stanford.edu/~jurafsky/slp3/",
   "s": "The standard university NLP textbook, free draft chapters. The Go deeper links open exact chapters.",
   "tag": "Free"
  },
  {
   "t": "The Illustrated Transformer (Jay Alammar)",
   "u": "https://jalammar.github.io/illustrated-transformer/",
   "s": "The clearest picture-based explanation of how Transformers work.",
   "tag": "Free"
  },
  {
   "t": "Neural Networks: Zero to Hero (Andrej Karpathy)",
   "u": "https://karpathy.ai/zero-to-hero.html",
   "s": "Build up to a GPT in Python. Hard, but it makes everything click.",
   "tag": "Free video",
   "start": {
    "u": "https://karpathy.ai/zero-to-hero.html",
    "t": "Open the lecture list ›"
   }
  },
  {
   "t": "Claude Academy · Building with the Claude API",
   "u": "https://academy.claude.com/courses/building-with-the-claude-api",
   "s": "Lessons on prompts, embeddings, chunking, BM25 search and evals: the parts of the capstone.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "text",
   "title": "Text basics",
   "lanes": [
    "A"
   ],
   "sum": "What NLP is, how raw text is cleaned and split into tokens, and the first ways to turn words into numbers: bag-of-words and TF-IDF.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "What NLP is, how raw text is cleaned and split into tokens, and the first ways to turn words into numbers: bag-of-words and TF-IDF."
     ]
    }
   ],
   "terms": [
    [
     "NLP",
     "Getting computers to work with human language."
    ],
    [
     "Classification",
     "Putting a text in one of a fixed set of buckets."
    ],
    [
     "Sentiment analysis",
     "Scoring how positive or negative a text is."
    ],
    [
     "Ambiguity",
     "One word or sentence with more than one possible meaning."
    ],
    [
     "Token",
     "One piece of text after splitting, such as a word or subword."
    ],
    [
     "Tokenizing",
     "Splitting text into tokens."
    ],
    [
     "Lowercasing",
     "Making all letters lowercase so the same word matches."
    ],
    [
     "Subword",
     "A piece of a word used as a token."
    ]
   ],
   "fde": "Every client text job starts here: read their messy emails or documents, clean them, and turn them into numbers a model can use.",
   "res": [
    {
     "t": "Speech and Language Processing, Chapter 1: Introduction (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/1.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "Speech and Language Processing, Chapter 2: Words and Tokens (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/2.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "NLTK Book, Chapter 6: Learning to Classify Text",
     "u": "https://www.nltk.org/book/ch06.html",
     "s": "Bird, Klein and Loper, NLTK Book",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Sorting emails into 'billing', 'shipping' and 'other' is which task?",
     "o": [
      "Text classification",
      "Translation",
      "Summarization",
      "Speech recognition"
     ],
     "a": 0,
     "why": "Each email goes into one of a fixed set of buckets, which is classification."
    },
    {
     "q": "What is a token?",
     "o": [
      "A spelling mistake",
      "One piece of text, such as a word or subword",
      "A password for an API",
      "One whole document"
     ],
     "a": 1,
     "why": "Tokenizing splits text into pieces called tokens."
    },
    {
     "q": "A bag-of-words keeps which information?",
     "o": [
      "The grammar of the sentence",
      "The meaning of each word",
      "How many times each word appears",
      "The order of the words"
     ],
     "a": 2,
     "why": "Only counts are kept."
    }
   ],
   "teach": "Explain bag-of-words to a client in 5 sentences, including what it throws away.",
   "lessons": [
    {
     "id": "1-1",
     "t": "What NLP is, and where it's used",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 15,
     "why": "A client's support inbox gets 4,000 emails a week and two people read them. They ask you, 'Can AI read these?' <b>Natural language processing (NLP)</b> is the field of getting computers to work with human language: reading it, sorting it, searching it, answering it, or writing it. Before you pick a tool you have to name the task, because each task has its own methods.",
     "learn": [
      {
       "h": "The common tasks",
       "p": [
        "<b>Classification</b> puts a text in a bucket (spam or not spam, which department). <b>Sentiment analysis</b> is a kind of classification that scores how positive or negative the text is. <b>Named entity recognition</b> pulls out names, places, dates and amounts. <b>Search and retrieval</b> finds the right document for a question. <b>Translation</b> and <b>summarization</b> turn text into other text. <b>Question answering</b> and <b>chat</b> produce replies."
       ]
      },
      {
       "h": "The basic recipe",
       "p": [
        "Computers do math on numbers, not words. Almost every NLP system follows the same path: <b>text, then cleaning, then numbers, then a model, then an output</b>. Later lessons fill in each step. Today's goal is just to name the task correctly."
       ],
       "ex": "'My order never arrived' → classify as 'shipping problem' → route to the shipping team."
      },
      {
       "h": "Why language is hard",
       "p": [
        "The same word can mean different things (<b>ambiguity</b>): 'bank' can be money or a river. People use sarcasm, slang and typos. And meaning depends on context that is not in the sentence. This is why measuring a system on real examples matters more than trusting a demo."
       ]
      }
     ],
     "worked": {
      "setup": "A client says: 'Tell me which customer emails are angry so we can answer those first.' Name the NLP task.",
      "steps": [
       {
        "do": "Look at the input and the output. Input: an email. Output: a label or score.",
        "why": "A text going in and a label coming out is a sign of classification."
       },
       {
        "do": "Ask what the label measures. Here: how negative the feeling is.",
        "why": "Feeling or opinion in text is sentiment."
       },
       {
        "do": "Name the task: sentiment analysis, which is a kind of text classification.",
        "why": "Naming the task lets you pick a method and a way to measure it."
       }
      ],
      "result": "Task: sentiment analysis (a type of classification). Measure it by checking its labels against emails a person has already labeled."
     },
     "turn": {
      "q": "A client wants a tool that finds the dates, dollar amounts and company names inside contracts. What is this NLP task called? (Type the name.)",
      "a": [
       "named entity recognition",
       "ner",
       "namedentityrecognition",
       "entity extraction"
      ],
      "hint": "It pulls out names of things from text. Three words, or a three-letter short form.",
      "sol": "Named entity recognition (NER): finding and labeling names, dates, amounts and similar items in text. You will build the idea in lesson 13."
     },
     "field": {
      "client": "Triage support emails for a client",
      "ask": "You decide whether the job is classification, search, or generation before writing any code. Picking the wrong task is the most common early mistake."
     },
     "explain": "In your own words: name three NLP tasks and give one real client example of each.",
     "quiz": [
      {
       "q": "Sorting emails into 'billing', 'shipping' and 'other' is which task?",
       "o": [
        "Text classification",
        "Translation",
        "Summarization",
        "Speech recognition"
       ],
       "a": 0,
       "why": "Each email goes into one of a fixed set of buckets, which is classification."
      },
      {
       "q": "Which task finds the right document for a user's question?",
       "o": [
        "Named entity recognition",
        "Search and retrieval",
        "Sentiment analysis",
        "Transliteration"
       ],
       "a": 1,
       "why": "Retrieval ranks documents by how well they match the question."
      },
      {
       "q": "Why does 'I went to the bank' show why NLP is hard?",
       "o": [
        "Sentences with nouns break parsers",
        "Computers cannot read nouns",
        "The word 'bank' has more than one meaning",
        "Bank is a rare word"
       ],
       "a": 2,
       "why": "Ambiguity: the right meaning depends on context."
      },
      {
       "q": "Which is the usual order of an NLP system?",
       "o": [
        "Model, text, output, numbers",
        "Output, model, clean, text",
        "Numbers, text, model, clean",
        "Text, clean, turn into numbers, model, output"
       ],
       "a": 3,
       "why": "Raw text must be cleaned and converted to numbers before a model can use it."
      },
      {
       "q": "Which is the best way to know if an NLP demo is good enough for a client?",
       "o": [
        "Test it on real, labeled examples",
        "Check that it looks impressive",
        "Ask the model if it is accurate",
        "Run it once on a short sentence"
       ],
       "a": 0,
       "why": "A demo can hide failures. Measured results on real examples are evidence."
      }
     ],
     "cards": [
      [
       "NLP",
       "Getting computers to work with human language."
      ],
      [
       "Classification",
       "Putting a text in one of a fixed set of buckets."
      ],
      [
       "Sentiment analysis",
       "Scoring how positive or negative a text is."
      ],
      [
       "Ambiguity",
       "One word or sentence with more than one possible meaning."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 1: Introduction (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/1.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "fLvJ8VdHLA0",
       "t": "What is NLP (Natural Language Processing)?",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-1-1.jpg",
     "imgAlt": "Illustration for: What NLP is, and where it's used",
     "refresh": "cai2300c.1_1"
    },
    {
     "id": "1-2",
     "t": "Cleaning and tokenizing text",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "Your client's reviews come in as 'GREAT food!!!', 'great food' and 'Great Food :)'. To a computer those are three different strings. Before any model sees text, you clean it and cut it into pieces. A <b>token</b> is one of those pieces, usually a word or part of a word.",
     "learn": [
      {
       "h": "Cleaning",
       "p": [
        "Common cleaning steps: make everything <b>lowercase</b>, remove extra spaces, and decide what to do with punctuation, numbers, emoji and web addresses. There is no single right answer. Removing punctuation helps a topic classifier but can hurt a sentiment tool, because '!!!' carries feeling."
       ]
      },
      {
       "h": "Tokenizing",
       "p": [
        "<b>Tokenizing</b> means splitting text into tokens. The simplest way in Python is <code>text.split()</code>, which cuts on spaces. It leaves punctuation stuck to words ('food!' stays one token), so real projects use a tokenizer from a library or a regular expression."
       ],
       "ex": "'great food, great vibe'.split()  →  ['great', 'food,', 'great', 'vibe']"
      },
      {
       "h": "Words are not the only unit",
       "p": [
        "Modern language models often split words into smaller pieces called <b>subwords</b>, so 'unhappiness' might become 'un', 'happi', 'ness'. Lesson 24 covers how."
       ]
      }
     ],
     "worked": {
      "setup": "Turn 'Great Food, Great Vibe!' into clean lowercase tokens.",
      "steps": [
       {
        "do": "Lowercase: 'great food, great vibe!'",
        "why": "Now 'Great' and 'great' count as the same word."
       },
       {
        "do": "Remove punctuation: 'great food great vibe'",
        "why": "Commas and exclamation marks would otherwise stick to words."
       },
       {
        "do": "Split on spaces: ['great', 'food', 'great', 'vibe']",
        "why": "The list of tokens is what the next step counts or converts to numbers."
       }
      ],
      "result": "Four tokens: great, food, great, vibe."
     },
     "turn": {
      "q": "In Python, how many tokens does <code>'to be or not to be'.split()</code> produce? (Type the number.)",
      "a": [
       "6"
      ],
      "hint": "Count the words. split() cuts at each space.",
      "sol": "There are 6 words: to, be, or, not, to, be. The list has 6 items even though only 4 are different."
     },
     "field": {
      "client": "Cleaning a client's review export",
      "ask": "If cleaning is inconsistent between your training data and live data, accuracy drops in production and nobody sees why. You write the cleaning once and reuse it everywhere."
     },
     "explain": "In your own words: why is deleting punctuation fine for one task and risky for another? Give one example of each.",
     "quiz": [
      {
       "q": "What is a token?",
       "o": [
        "A spelling mistake",
        "One piece of text, such as a word or subword",
        "A password for an API",
        "One whole document"
       ],
       "a": 1,
       "why": "Tokenizing splits text into pieces called tokens."
      },
      {
       "q": "Why lowercase text before counting words?",
       "o": [
        "To remove all punctuation",
        "To translate it",
        "So 'Food' and 'food' count as the same word",
        "To make the file smaller"
       ],
       "a": 2,
       "why": "Otherwise the model sees two unrelated words."
      },
      {
       "q": "What does 'good, great'.split() give?",
       "o": [
        "['good', 'great']",
        "['good great']",
        "['g', 'o', 'o', 'd']",
        "['good,', 'great']"
       ],
       "a": 3,
       "why": "split() cuts on spaces only, so the comma stays on 'good,'."
      },
      {
       "q": "Which task is most likely hurt by removing '!!!' and emoji?",
       "o": [
        "Sentiment analysis",
        "Counting document length",
        "Sorting files by date",
        "Language detection by file name"
       ],
       "a": 0,
       "why": "Emphasis and emoji often carry feeling."
      },
      {
       "q": "What is a subword token?",
       "o": [
        "A word in a second language",
        "A piece of a word, like 'ness' in 'happiness'",
        "A word with a typo",
        "A hidden folder"
       ],
       "a": 1,
       "why": "Subword tokenizers split rare words into reusable parts."
      }
     ],
     "cards": [
      [
       "Token",
       "One piece of text after splitting, such as a word or subword."
      ],
      [
       "Tokenizing",
       "Splitting text into tokens."
      ],
      [
       "Lowercasing",
       "Making all letters lowercase so the same word matches."
      ],
      [
       "Subword",
       "A piece of a word used as a token."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 2: Words and Tokens (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/2.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "fOvTtapxa9c",
       "t": "Natural Language Processing: Crash Course Computer Science",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-cai2300c-1-2.jpg",
     "imgAlt": "Illustration for: Cleaning and tokenizing text",
     "refresh": "cai2300c.1_2"
    },
    {
     "id": "1-3",
     "t": "Bag-of-words",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client wants to know which topics their customers write about. The simplest useful trick: count words. A <b>bag-of-words (BOW)</b> turns each document into a list of word counts and ignores word order, like dumping the words into a bag and counting what's inside.",
     "learn": [
      {
       "h": "How it works",
       "p": [
        "First build the <b>vocabulary</b>: the list of every different word across all your documents. Then each document becomes a <b>vector</b> (a list of numbers) with one slot per vocabulary word. Each slot holds how many times that word appears."
       ],
       "ex": "Vocabulary: [great, food, vibe, slow]\n'great food great vibe' → [2, 1, 1, 0]"
      },
      {
       "h": "What it loses",
       "p": [
        "Order is gone, so 'dog bites man' and 'man bites dog' look identical. Meaning that depends on order, like 'not good', is easy to miss. But for sorting by topic, BOW is fast, easy to explain, and a strong baseline you should try first."
       ]
      },
      {
       "h": "Big and mostly zeros",
       "p": [
        "A real vocabulary can have tens of thousands of words, so each vector is mostly zeros. Libraries store these as <b>sparse</b> data so they don't waste memory."
       ]
      }
     ],
     "worked": {
      "setup": "Build BOW vectors for two documents: A = 'great food great vibe', B = 'slow food'.",
      "steps": [
       {
        "do": "List the vocabulary: great, food, vibe, slow.",
        "why": "Every different word across both documents gets one slot."
       },
       {
        "do": "Count for A: great 2, food 1, vibe 1, slow 0 → [2, 1, 1, 0].",
        "why": "Each slot holds how many times the word appears."
       },
       {
        "do": "Count for B: great 0, food 1, vibe 0, slow 1 → [0, 1, 0, 1].",
        "why": "Same slots, same order, so the two vectors can be compared."
       }
      ],
      "result": "A = [2,1,1,0], B = [0,1,0,1]."
     },
     "turn": {
      "q": "How many different words (vocabulary size) are in 'the cat sat on the mat'? (Type the number.)",
      "a": [
       "5"
      ],
      "hint": "'the' appears twice but is one vocabulary word.",
      "sol": "Different words: the, cat, sat, on, mat. That is 5, even though there are 6 words in total."
     },
     "field": {
      "client": "Topic counts over a client's survey answers",
      "ask": "BOW plus a simple classifier is the baseline you build first. If a fancy model can't beat it, the fancy model isn't worth the cost."
     },
     "explain": "In your own words: what does a bag-of-words keep, and what does it throw away? Give an example where that loss would cause a mistake.",
     "quiz": [
      {
       "q": "A bag-of-words keeps which information?",
       "o": [
        "The grammar of the sentence",
        "The meaning of each word",
        "How many times each word appears",
        "The order of the words"
       ],
       "a": 2,
       "why": "Only counts are kept."
      },
      {
       "q": "Which pair looks identical to a bag-of-words?",
       "o": [
        "'good' and 'bad'",
        "'cat' and 'cats'",
        "'hello' and 'goodbye'",
        "'dog bites man' and 'man bites dog'"
       ],
       "a": 3,
       "why": "Same words, same counts, different order."
      },
      {
       "q": "The vocabulary is...",
       "o": [
        "All different words across your documents",
        "Only the longest words",
        "The words a dictionary defines",
        "The words in the first document only"
       ],
       "a": 0,
       "why": "Each different word gets a slot."
      },
      {
       "q": "Why are BOW vectors usually mostly zeros?",
       "o": [
        "Spaces count as zeros",
        "Each document uses only a small part of the vocabulary",
        "Zeros save memory",
        "Counting always starts at zero"
       ],
       "a": 1,
       "why": "A real vocabulary is huge; one document uses few words."
      },
      {
       "q": "Why try BOW first?",
       "o": [
        "It understands meaning",
        "It never needs cleaning",
        "It's a fast baseline to beat",
        "It is the most accurate method"
       ],
       "a": 2,
       "why": "A simple baseline shows whether a complex model adds real value."
      }
     ],
     "cards": [
      [
       "Bag-of-words",
       "Each document as a list of word counts, ignoring order."
      ],
      [
       "Vocabulary",
       "The list of different words across all documents."
      ],
      [
       "Vector",
       "A list of numbers, one per feature."
      ],
      [
       "Sparse",
       "Mostly zeros, so stored compactly."
      ]
     ],
     "best": {
      "t": "NLTK Book, Chapter 6: Learning to Classify Text",
      "u": "https://www.nltk.org/book/ch06.html",
      "by": "Bird, Klein and Loper, NLTK Book",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-1-3.jpg",
     "imgAlt": "Illustration for: Bag-of-words",
     "refresh": "cai2300c.1_3"
    },
    {
     "id": "1-4",
     "t": "TF-IDF weighting and vectors",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "In a bag-of-words, 'the' and 'refund' are both just words. But 'the' appears everywhere and tells you nothing, while 'refund' tells you a lot. <b>TF-IDF</b> gives each word a score that goes up when the word is frequent in this document and goes down when it appears in many documents.",
     "learn": [
      {
       "h": "The two parts",
       "p": [
        "<b>TF (term frequency)</b>: how often the word appears in this document. A simple version is count divided by document length.",
        "<b>IDF (inverse document frequency)</b>: how rare the word is across all documents. One common version is log10(N / df), where N is the number of documents and df is how many documents contain the word. A word in every document gets IDF 0."
       ],
       "ex": "tf-idf = tf × idf"
      },
      {
       "h": "Reading the score",
       "p": [
        "High score: the word shows up a lot here and is unusual elsewhere, so it describes this document. Low score: common everywhere. Libraries use slightly different formulas (extra smoothing), so exact numbers differ between tools, but the idea is the same."
       ]
      }
     ],
     "worked": {
      "setup": "There are 100 support documents. 'refund' appears in 10 of them. In one document of 60 words, 'refund' appears 3 times. Find its TF-IDF (use log10).",
      "steps": [
       {
        "do": "TF = 3 / 60 = 0.05.",
        "why": "Share of the document taken by the word."
       },
       {
        "do": "IDF = log10(100 / 10) = log10(10) = 1.",
        "why": "Appearing in 1 of every 10 documents makes it fairly rare."
       },
       {
        "do": "TF-IDF = 0.05 × 1 = 0.05.",
        "why": "Multiply the two parts."
       }
      ],
      "result": "TF-IDF = 0.05."
     },
     "turn": {
      "q": "There are 1,000 documents. The word 'warranty' appears in 10 of them. What is its IDF using log10(N / df)? (Type the number.)",
      "a": [
       "2",
       "2.0"
      ],
      "hint": "1000 / 10 = 100. What power of 10 is 100?",
      "sol": "log10(1000 / 10) = log10(100) = 2."
     },
     "field": {
      "client": "Finding the key terms in each client document",
      "ask": "TF-IDF is a cheap way to surface what each document is about and a strong keyword-search baseline before reaching for embeddings."
     },
     "explain": "In your own words: why does a word in every document get a TF-IDF of zero, and why is that useful?",
     "quiz": [
      {
       "q": "What does a high TF-IDF mean?",
       "o": [
        "Frequent in all documents",
        "The word is misspelled",
        "The document is long",
        "Frequent in this document, rare in others"
       ],
       "a": 3,
       "why": "Both parts have to be high."
      },
      {
       "q": "A word in every document gets IDF...",
       "o": [
        "0 (using log10(N/df))",
        "1",
        "The highest score",
        "Undefined"
       ],
       "a": 0,
       "why": "N/df = 1, and log10(1) = 0."
      },
      {
       "q": "The 'TF' in TF-IDF stands for...",
       "o": [
        "Total features",
        "Term frequency",
        "Token filter",
        "Text format"
       ],
       "a": 1,
       "why": "How often the term appears in the document."
      },
      {
       "q": "Why can different libraries show different TF-IDF numbers?",
       "o": [
        "TF-IDF is random",
        "The documents change",
        "They use slightly different formulas, like extra smoothing",
        "Some libraries guess"
       ],
       "a": 2,
       "why": "The idea is the same; the details vary."
      },
      {
       "q": "TF-IDF is mostly used to...",
       "o": [
        "Translate text",
        "Detect language",
        "Generate replies",
        "Weight words by how informative they are"
       ],
       "a": 3,
       "why": "It down-weights common words and up-weights distinctive ones."
      }
     ],
     "cards": [
      [
       "TF",
       "Term frequency: how often a word appears in a document."
      ],
      [
       "IDF",
       "Inverse document frequency: how rare a word is across documents."
      ],
      [
       "TF-IDF",
       "TF times IDF; high when frequent here and rare elsewhere."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 5: Embeddings (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/5.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-1-4.jpg",
     "imgAlt": "Illustration for: TF-IDF weighting and vectors",
     "refresh": "cai2300c.1_4"
    },
    {
     "id": "1-5",
     "t": "The NLTK workflow",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Building",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Your class uses <b>NLTK</b>, the Natural Language Toolkit, a free Python library for working with text. A client dataset lands on your desk and you need to tokenize it in three lines instead of writing a tokenizer yourself. Knowing the NLTK pattern (import, download data, call a function) also prepares you for every other NLP library.",
     "learn": [
      {
       "h": "The pattern",
       "p": [
        "Install the library once (<code>pip install nltk</code>). Then in Python: import what you need, <b>download</b> any data packages it asks for (tokenizer models, word lists), then call the function. NLTK keeps its data separate from the code, so the first run often says a resource is missing. The error message tells you the exact download line to run."
       ],
       "ex": "import nltk\nnltk.download('punkt')   # newer versions may ask for 'punkt_tab'\nfrom nltk.tokenize import word_tokenize\nword_tokenize(\"Don't panic.\")\n# ['Do', \"n't\", 'panic', '.']"
      },
      {
       "h": "What NLTK gives you",
       "p": [
        "Tokenizers, stop word lists, stemmers and lemmatizers, part-of-speech taggers, example text collections called <b>corpora</b>, and tools to build simple classifiers. Later lessons use these one by one."
       ]
      },
      {
       "h": "Run it on your Mac",
       "p": [
        "This lesson is a 'read, predict, then run' lesson. Predict the output first, then run the code in a terminal or notebook on your Mac. A phone can't run it, but you can still read and predict."
       ]
      }
     ],
     "worked": {
      "setup": "Tokenize \"Don't panic.\" with NLTK and say why the result isn't a plain split.",
      "steps": [
       {
        "do": "Import: from nltk.tokenize import word_tokenize",
        "why": "This function splits text the way most English NLP tools expect."
       },
       {
        "do": "Call word_tokenize(\"Don't panic.\")",
        "why": "It separates punctuation and splits contractions."
       },
       {
        "do": "Read the output: ['Do', \"n't\", 'panic', '.']",
        "why": "The period became its own token and 'Don't' became 'Do' + 'n't', which a plain split() would not do."
       }
      ],
      "result": "NLTK handled punctuation and the contraction. split() would give [\"Don't\", 'panic.']."
     },
     "turn": {
      "q": "Type the one line of Python that imports word_tokenize from nltk.tokenize.",
      "a": [
       "from nltk.tokenize import word_tokenize",
       "fromnltk.tokenizeimportword_tokenize"
      ],
      "hint": "It starts with 'from' and uses the pattern: from MODULE import NAME.",
      "sol": "from nltk.tokenize import word_tokenize"
     },
     "field": {
      "client": "Quickly tokenizing a client's text export",
      "ask": "Knowing the library's pattern lets you move from a client's CSV to clean tokens in minutes, so more of your time goes into the hard parts."
     },
     "explain": "In your own words: why does NLTK need a separate 'download' step, and what do you do when it says a resource is missing?",
     "quiz": [
      {
       "q": "What does NLTK stand for?",
       "o": [
        "Natural Language Toolkit",
        "Neural Language Token Kit",
        "New Learning Text Kit",
        "Natural Learning Tokenizer"
       ],
       "a": 0,
       "why": "It's the Natural Language Toolkit."
      },
      {
       "q": "A 'resource not found' error from NLTK usually means...",
       "o": [
        "You need a new computer",
        "A data package needs to be downloaded",
        "Python is broken",
        "The text is too long"
       ],
       "a": 1,
       "why": "The error message includes the nltk.download line to run."
      },
      {
       "q": "Why use word_tokenize instead of split()?",
       "o": [
        "It translates text",
        "It removes all stop words",
        "It handles punctuation and contractions",
        "It is always faster"
       ],
       "a": 2,
       "why": "It separates punctuation as its own tokens."
      },
      {
       "q": "A corpus is...",
       "o": [
        "A kind of model",
        "A single word",
        "A Python error",
        "A collection of text used for study or training"
       ],
       "a": 3,
       "why": "NLTK ships several example corpora."
      },
      {
       "q": "Which is the right order?",
       "o": [
        "Import, download data, call the function",
        "Call, import, download",
        "Download, call, import",
        "Call the function, then fix errors"
       ],
       "a": 0,
       "why": "You can't call what you haven't imported, and the data has to exist first."
      }
     ],
     "cards": [
      [
       "NLTK",
       "Python library of NLP tools and example corpora."
      ],
      [
       "Corpus",
       "A collection of text used for study or training."
      ],
      [
       "nltk.download",
       "Fetches data packages NLTK needs."
      ]
     ],
     "best": {
      "t": "NLTK Book, Chapter 1: Language Processing and Python",
      "u": "https://www.nltk.org/book/ch01.html",
      "by": "Bird, Klein and Loper, NLTK Book",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-1-5.jpg",
     "imgAlt": "Illustration for: The NLTK workflow",
     "refresh": "cai2300c.1_5"
    }
   ]
  },
  {
   "id": "sim",
   "title": "Similarity and data",
   "lanes": [
    "A"
   ],
   "sum": "How to measure how close two texts are (distance, cosine similarity), where NLP data comes from, and the pipeline that connects the steps.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "How to measure how close two texts are (distance, cosine similarity), where NLP data comes from, and the pipeline that connects the steps."
     ]
    }
   ],
   "terms": [
    [
     "Distance",
     "A number saying how far apart two vectors are."
    ],
    [
     "Manhattan distance",
     "Sum of absolute differences."
    ],
    [
     "Euclidean distance",
     "Straight-line distance: square root of summed squares."
    ],
    [
     "Dot product",
     "Multiply matching slots, then add."
    ],
    [
     "Cosine similarity",
     "Dot product divided by the two lengths."
    ],
    [
     "Vector length",
     "Square root of the sum of squared slots."
    ],
    [
     "Dataset",
     "Examples a model learns from or is tested on."
    ],
    [
     "Label",
     "The correct answer attached to an example."
    ]
   ],
   "fde": "Duplicate detection, search and \"find similar tickets\" all rest on one idea: turn text into vectors and compare them.",
   "res": [
    {
     "t": "NLTK Book, Chapter 1: Language Processing and Python",
     "u": "https://www.nltk.org/book/ch01.html",
     "s": "Bird, Klein and Loper, NLTK Book",
     "tag": "Free"
    },
    {
     "t": "Speech and Language Processing, Chapter 5: Embeddings (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/5.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "NLTK Book, Chapter 2: Accessing Text Corpora and Lexical Resources",
     "u": "https://www.nltk.org/book/ch02.html",
     "s": "Bird, Klein and Loper, NLTK Book",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Small distance between two text vectors means...",
     "o": [
      "One text is longer",
      "The texts look similar",
      "The texts are unrelated",
      "The texts are in different languages"
     ],
     "a": 1,
     "why": "Close vectors have similar word counts."
    },
    {
     "q": "Cosine similarity of word counts ranges from...",
     "o": [
      "1 to 100",
      "0 to infinity",
      "0 to 1",
      "-10 to 10"
     ],
     "a": 2,
     "why": "Counts are never negative, so the result stays between 0 and 1."
    },
    {
     "q": "Labeled data means...",
     "o": [
      "It is in English",
      "It has been cleaned",
      "It was written by a company",
      "Each example has the correct answer attached"
     ],
     "a": 3,
     "why": "The label is the answer the model should learn."
    }
   ],
   "teach": "Explain cosine similarity to a client who has never seen a vector, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Distance measures",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "Two customer emails: are they about the same thing? Once text is a vector, 'similar' becomes 'close', and closeness is measured as a <b>distance</b>. Small distance means similar, large distance means different.",
     "learn": [
      {
       "h": "Two common distances",
       "p": [
        "<b>Manhattan distance</b> adds up the absolute differences in each slot, like walking along city blocks. <b>Euclidean distance</b> is the straight-line distance: square each difference, add them, take the square root."
       ],
       "ex": "a = (2,1,0), b = (0,1,2)\nManhattan = |2-0| + |1-1| + |0-2| = 4\nEuclidean = square root of (4 + 0 + 4) = about 2.83"
      },
      {
       "h": "A catch with text",
       "p": [
        "Distance is affected by <b>document length</b>. If you paste the same email twice, every count doubles, and the distance to the original gets big even though the content is identical. The next lesson shows a measure that fixes this."
       ]
      }
     ],
     "worked": {
      "setup": "Find the Manhattan and Euclidean distance between a = (2,1,0) and b = (0,1,2).",
      "steps": [
       {
        "do": "Differences slot by slot: 2, 0, -2.",
        "why": "Subtract matching slots."
       },
       {
        "do": "Manhattan: |2| + |0| + |-2| = 4.",
        "why": "Absolute value removes the signs, then add."
       },
       {
        "do": "Euclidean: square root of (4 + 0 + 4) = square root of 8 = about 2.83.",
        "why": "Square, add, then square root."
       }
      ],
      "result": "Manhattan = 4, Euclidean = about 2.83."
     },
     "turn": {
      "q": "Manhattan distance between a = (3,0,1) and b = (1,2,1)? (Type the number.)",
      "a": [
       "4"
      ],
      "hint": "Subtract slot by slot: 2, -2, 0. Then add the absolute values.",
      "sol": "|3-1| + |0-2| + |1-1| = 2 + 2 + 0 = 4."
     },
     "field": {
      "client": "Finding duplicate or near-duplicate tickets",
      "ask": "Distance is the first idea behind duplicate detection and clustering. Knowing its length problem helps you explain why a method gave odd results."
     },
     "explain": "In your own words: why does pasting the same email twice break a plain distance measure?",
     "quiz": [
      {
       "q": "Small distance between two text vectors means...",
       "o": [
        "One text is longer",
        "The texts look similar",
        "The texts are unrelated",
        "The texts are in different languages"
       ],
       "a": 1,
       "why": "Close vectors have similar word counts."
      },
      {
       "q": "Manhattan distance adds...",
       "o": [
        "Products of slots",
        "The largest slot only",
        "Absolute differences in each slot",
        "Squared differences"
       ],
       "a": 2,
       "why": "Like walking city blocks."
      },
      {
       "q": "Euclidean distance between (0,0) and (3,4) is...",
       "o": [
        "7",
        "12",
        "3.5",
        "5"
       ],
       "a": 3,
       "why": "Square root of 9 + 16 = 5."
      },
      {
       "q": "Why does document length cause problems?",
       "o": [
        "Longer documents have larger counts, so distances grow",
        "Long documents have fewer words",
        "Distance ignores counts",
        "Short documents cannot be vectors"
       ],
       "a": 0,
       "why": "Counts scale with length; the content may be identical."
      },
      {
       "q": "Distance between a vector and itself is...",
       "o": [
        "Not defined",
        "0",
        "1",
        "Infinite"
       ],
       "a": 1,
       "why": "No differences in any slot."
      }
     ],
     "cards": [
      [
       "Distance",
       "A number saying how far apart two vectors are."
      ],
      [
       "Manhattan distance",
       "Sum of absolute differences."
      ],
      [
       "Euclidean distance",
       "Straight-line distance: square root of summed squares."
      ]
     ],
     "best": {
      "t": "NLTK Book, Chapter 1: Language Processing and Python",
      "u": "https://www.nltk.org/book/ch01.html",
      "by": "Bird, Klein and Loper, NLTK Book",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-2-1.jpg",
     "imgAlt": "Illustration for: Distance measures",
     "refresh": "cai2300c.2_1"
    },
    {
     "id": "2-2",
     "t": "Cosine similarity",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client's long email and short email say the same thing. Plain distance calls them far apart. <b>Cosine similarity</b> ignores length and measures only whether the two vectors point in the same direction. It's the main way the field compares text and embeddings.",
     "learn": [
      {
       "h": "The formula",
       "p": [
        "cosine similarity = <b>(a · b) / (|a| × |b|)</b>. The <b>dot product</b> a · b multiplies matching slots and adds them. The <b>length</b> |a| is the square root of the sum of squared slots."
       ],
       "ex": "a = (1,1,0), b = (1,1,1)\na · b = 1 + 1 + 0 = 2\n|a| = square root of 2, |b| = square root of 3\ncosine = 2 / square root of 6 = about 0.82"
      },
      {
       "h": "Reading the number",
       "p": [
        "For word counts (which are never negative), the result runs from <b>0</b> (nothing in common) to <b>1</b> (same direction). Doubling every count doesn't change it, which fixes the length problem from the last lesson."
       ]
      }
     ],
     "worked": {
      "setup": "Compare a = (1,2) and b = (2,4).",
      "steps": [
       {
        "do": "Dot product: 1×2 + 2×4 = 10.",
        "why": "Multiply matching slots, then add."
       },
       {
        "do": "Lengths: |a| = square root of 5, |b| = square root of 20.",
        "why": "Square, add, square root."
       },
       {
        "do": "Cosine = 10 / (square root of 5 × square root of 20) = 10 / 10 = 1.",
        "why": "b is just a doubled, so they point the same way."
       }
      ],
      "result": "Cosine similarity = 1. Same direction, different length."
     },
     "turn": {
      "q": "What is the cosine similarity of a = (1,0) and b = (0,1)? (Type the number.)",
      "a": [
       "0",
       "0.0"
      ],
      "hint": "Dot product: 1×0 + 0×1.",
      "sol": "Dot product is 0, so cosine is 0. The vectors share nothing."
     },
     "field": {
      "client": "Matching a customer question to the right FAQ entry",
      "ask": "Cosine similarity is the core of FAQ matching, semantic search and RAG retrieval, so you'll use it in your capstone."
     },
     "explain": "In your own words: why is cosine similarity better than distance for comparing a short email and a long one?",
     "quiz": [
      {
       "q": "Cosine similarity of word counts ranges from...",
       "o": [
        "1 to 100",
        "0 to infinity",
        "0 to 1",
        "-10 to 10"
       ],
       "a": 2,
       "why": "Counts are never negative, so the result stays between 0 and 1."
      },
      {
       "q": "Which pair has cosine similarity 1?",
       "o": [
        "(1,2) and (2,1)",
        "(1,0) and (0,1)",
        "(1,1) and (1,-1)",
        "(1,2) and (3,6)"
       ],
       "a": 3,
       "why": "The second is the first multiplied by 3."
      },
      {
       "q": "The dot product of (1,2,3) and (4,0,2) is...",
       "o": [
        "10",
        "14",
        "12",
        "6"
       ],
       "a": 0,
       "why": "4 + 0 + 6 = 10."
      },
      {
       "q": "Cosine similarity ignores...",
       "o": [
        "Word counts entirely",
        "Vector length",
        "Direction",
        "The vocabulary"
       ],
       "a": 1,
       "why": "It looks only at direction."
      },
      {
       "q": "Cosine of 0 means...",
       "o": [
        "Same length",
        "A negative review",
        "No shared words",
        "Identical texts"
       ],
       "a": 2,
       "why": "Dot product zero means no overlap."
      }
     ],
     "cards": [
      [
       "Dot product",
       "Multiply matching slots, then add."
      ],
      [
       "Cosine similarity",
       "Dot product divided by the two lengths."
      ],
      [
       "Vector length",
       "Square root of the sum of squared slots."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 5: Embeddings (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/5.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "e9U0QAFbfLI",
       "t": "Cosine Similarity, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-2-2.jpg",
     "imgAlt": "Illustration for: Cosine similarity",
     "refresh": "cai2300c.2_2"
    },
    {
     "id": "2-3",
     "t": "NLP datasets and sources",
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
     "why": "A client says, 'We have lots of text.' Is it usable? Where does the practice data for your model come from? A <b>dataset</b> is a collection of examples a model learns from or is tested on. Where it comes from decides what's legal, fair and accurate.",
     "learn": [
      {
       "h": "Kinds of data",
       "p": [
        "<b>Labeled</b> data has the answer attached (each review marked positive or negative). <b>Unlabeled</b> data is raw text. A <b>corpus</b> is a body of text; plural <b>corpora</b>. Labeled data is slower and costlier to create, so you often hand-label a small set and use it to test."
       ]
      },
      {
       "h": "Where it comes from",
       "list": [
        "Teaching collections that ship with NLTK, good for learning.",
        "Public datasets from research groups and hubs, each with its own license.",
        "Your client's own documents, emails and tickets: most useful, and most sensitive.",
        "Text you collect from the web, where site terms and privacy law apply."
       ]
      },
      {
       "h": "Three habits",
       "p": [
        "Check the <b>license</b> before using data. Remove <b>personal information</b> (names, phone numbers, account numbers) unless the client has agreed and it is needed. Split your data into <b>train</b>, <b>validation</b> and <b>test</b> sets and never let the test set influence your choices."
       ]
      }
     ],
     "worked": {
      "setup": "A client gives you 1,000 labeled reviews. Split them 80% train, 10% validation, 10% test.",
      "steps": [
       {
        "do": "Train: 1,000 × 0.80 = 800.",
        "why": "The model learns from these."
       },
       {
        "do": "Validation: 1,000 × 0.10 = 100.",
        "why": "You tune settings against these."
       },
       {
        "do": "Test: 1,000 × 0.10 = 100.",
        "why": "Used once at the end for an honest score."
       }
      ],
      "result": "800 / 100 / 100."
     },
     "turn": {
      "q": "You have 2,000 labeled examples and split 80/10/10. How many go in the test set? (Type the number.)",
      "a": [
       "200"
      ],
      "hint": "10% of 2,000.",
      "sol": "2,000 × 0.10 = 200."
     },
     "field": {
      "client": "Auditing a client's data before building",
      "ask": "Half of an FDE's early work is learning what data exists, whether you may use it, and what's missing. Data surprises kill more projects than model choice does."
     },
     "explain": "In your own words: why must the test set stay untouched until the end?",
     "quiz": [
      {
       "q": "Labeled data means...",
       "o": [
        "It is in English",
        "It has been cleaned",
        "It was written by a company",
        "Each example has the correct answer attached"
       ],
       "a": 3,
       "why": "The label is the answer the model should learn."
      },
      {
       "q": "Which should you check before using a public dataset?",
       "o": [
        "Its license",
        "Its file size only",
        "Its color",
        "The author's age"
       ],
       "a": 0,
       "why": "The license says what you may do with it."
      },
      {
       "q": "The test set is for...",
       "o": [
        "Cleaning the data",
        "One honest final score",
        "Training the model",
        "Tuning settings repeatedly"
       ],
       "a": 1,
       "why": "If you tune on it, it stops being honest."
      },
      {
       "q": "What should you do with names and phone numbers in client text?",
       "o": [
        "Post them for review",
        "Translate them",
        "Remove or protect them unless needed and approved",
        "Always keep them"
       ],
       "a": 2,
       "why": "Personal information needs care and permission."
      },
      {
       "q": "A corpus is...",
       "o": [
        "A kind of vector",
        "A model's output",
        "A cleaning step",
        "A body of text"
       ],
       "a": 3,
       "why": "Plural: corpora."
      }
     ],
     "cards": [
      [
       "Dataset",
       "Examples a model learns from or is tested on."
      ],
      [
       "Label",
       "The correct answer attached to an example."
      ],
      [
       "Train/validation/test",
       "Learn, tune, final check."
      ],
      [
       "PII",
       "Personally identifiable information."
      ]
     ],
     "best": {
      "t": "NLTK Book, Chapter 2: Accessing Text Corpora and Lexical Resources",
      "u": "https://www.nltk.org/book/ch02.html",
      "by": "Bird, Klein and Loper, NLTK Book",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-2-3.jpg",
     "imgAlt": "Illustration for: NLP datasets and sources",
     "refresh": "cai2300c.2_3"
    },
    {
     "id": "2-4",
     "t": "The NLP data pipeline",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Building",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A model that works in a notebook but not in production usually has a pipeline problem: the live text was cleaned differently from the training text. A <b>pipeline</b> is the fixed chain of steps from raw text to a result, written so the same steps run in training and in real use.",
     "learn": [
      {
       "h": "The steps",
       "list": [
        "<b>Collect</b> text and labels.",
        "<b>Clean</b> (lowercase, remove junk, handle personal data).",
        "<b>Tokenize</b>.",
        "<b>Vectorize</b>: turn tokens into numbers (counts, TF-IDF, embeddings).",
        "<b>Model</b>: train a classifier or similar.",
        "<b>Evaluate</b> on held-out test data.",
        "<b>Deploy</b> and monitor."
       ]
      },
      {
       "h": "Data leakage",
       "p": [
        "<b>Leakage</b> is when information from the test set sneaks into training, making your score look better than reality. A classic cause: building the vocabulary or IDF values from all the data before splitting. Always split first, then fit on the training set only."
       ]
      },
      {
       "h": "Save the steps",
       "p": [
        "Package cleaning and vectorizing as one object or function so live text goes through exactly the same steps. Libraries call this a pipeline."
       ]
      }
     ],
     "worked": {
      "setup": "Design the pipeline for routing support tickets to 'billing' or 'shipping'.",
      "steps": [
       {
        "do": "Collect 2,000 past tickets with the team that handled each one.",
        "why": "The handling team is your label."
       },
       {
        "do": "Split 80/10/10 before anything else.",
        "why": "Prevents leakage."
       },
       {
        "do": "Clean, tokenize, TF-IDF fit on the training set only, then train a classifier.",
        "why": "The vocabulary and weights come from training data alone."
       },
       {
        "do": "Evaluate on the test set, then save cleaning + vectorizer + model together.",
        "why": "Live tickets must go through the same steps."
       }
      ],
      "result": "One saved pipeline: clean, tokenize, vectorize, classify."
     },
     "turn": {
      "q": "The pipeline step that turns tokens into numbers is called what? (One word.)",
      "a": [
       "vectorizing",
       "vectorization",
       "vectorize",
       "vectorizer"
      ],
      "hint": "It makes vectors.",
      "sol": "Vectorization: turning tokens into vectors (counts, TF-IDF or embeddings)."
     },
     "field": {
      "client": "Making a prototype safe to hand over",
      "ask": "A prototype that can't be rerun on new data isn't a deliverable. Pipelines make your work repeatable by the client's team."
     },
     "explain": "In your own words: what is data leakage, and how would building TF-IDF on all your data before splitting cause it?",
     "quiz": [
      {
       "q": "Which should come first: splitting or fitting the vectorizer?",
       "o": [
        "Splitting",
        "Fitting on all data",
        "Evaluating",
        "Deploying"
       ],
       "a": 0,
       "why": "Fitting before splitting leaks test information."
      },
      {
       "q": "Data leakage makes your score look...",
       "o": [
        "Exactly right",
        "Better than it really is",
        "Worse than it really is",
        "Random"
       ],
       "a": 1,
       "why": "The model has indirectly seen the test data."
      },
      {
       "q": "Why package cleaning and the model together?",
       "o": [
        "Models can't read clean text",
        "It removes the need for tests",
        "Live text must go through the same steps as training text",
        "It saves disk space"
       ],
       "a": 2,
       "why": "Mismatch between training and live steps is a common failure."
      },
      {
       "q": "Which is the right order?",
       "o": [
        "Model, clean, vectorize, tokenize",
        "Evaluate, model, vectorize",
        "Tokenize, evaluate, clean",
        "Clean, tokenize, vectorize, model, evaluate"
       ],
       "a": 3,
       "why": "You can't evaluate before you have a model."
      },
      {
       "q": "After deploying, you should...",
       "o": [
        "Monitor results on real text",
        "Stop checking",
        "Delete the test set",
        "Retrain every minute"
       ],
       "a": 0,
       "why": "Real text drifts away from your training data over time."
      }
     ],
     "cards": [
      [
       "Pipeline",
       "Fixed chain of steps from raw text to result."
      ],
      [
       "Vectorization",
       "Turning tokens into numbers."
      ],
      [
       "Leakage",
       "Test information sneaking into training."
      ]
     ],
     "best": {
      "t": "NLTK Book, Chapter 1: Language Processing and Python",
      "u": "https://www.nltk.org/book/ch01.html",
      "by": "Bird, Klein and Loper, NLTK Book",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-2-4.jpg",
     "imgAlt": "Illustration for: The NLP data pipeline",
     "refresh": "cai2300c.2_4"
    }
   ]
  },
  {
   "id": "classic",
   "title": "Classic models",
   "lanes": [
    "A"
   ],
   "sum": "Classic models that still ship: text classifiers, sentiment, n-gram language models, named entity recognition, and translation basics.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Classic models that still ship: text classifiers, sentiment, n-gram language models, named entity recognition, and translation basics."
     ]
    }
   ],
   "terms": [
    [
     "Classifier",
     "A model that assigns a label to a text."
    ],
    [
     "Precision",
     "True positives divided by everything flagged."
    ],
    [
     "Recall",
     "True positives divided by all real positives."
    ],
    [
     "F1",
     "A score combining precision and recall."
    ],
    [
     "Sentiment analysis",
     "Scoring text as positive, negative or neutral."
    ],
    [
     "Lexicon",
     "A word list with scores."
    ],
    [
     "Negation",
     "Words like 'not' that flip meaning."
    ],
    [
     "Language model",
     "A model that gives probabilities to words given context."
    ]
   ],
   "fde": "A plain classifier on clean text is the baseline you beat, or keep, before reaching for an LLM.",
   "res": [
    {
     "t": "Speech and Language Processing, Chapter 4: Logistic Regression and Text Classification (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/4.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "Speech and Language Processing, Chapter 3: N-gram Language Models (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/3.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "NLTK Book, Chapter 7: Extracting Information from Text",
     "u": "https://www.nltk.org/book/ch07.html",
     "s": "Bird, Klein and Loper, NLTK Book",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Precision answers...",
     "o": [
      "How fast is the model?",
      "How many classes exist?",
      "Of the items flagged, how many were truly positive?",
      "Of all positives, how many were found?"
     ],
     "a": 2,
     "why": "Precision looks at the flagged group."
    },
    {
     "q": "A sentiment lexicon is...",
     "o": [
      "A translation table",
      "A type of embedding",
      "A labeled dataset",
      "A word list with scores"
     ],
     "a": 3,
     "why": "Each word carries a positive or negative score."
    },
    {
     "q": "A bigram model predicts the next word using...",
     "o": [
      "The one previous word",
      "The whole document",
      "The next word",
      "Random choice"
     ],
     "a": 0,
     "why": "That's the definition of a bigram model."
    }
   ],
   "teach": "Explain why you would try a simple classifier before an LLM, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Text classifiers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "The client wants every incoming ticket tagged 'billing', 'shipping' or 'other'. A <b>text classifier</b> learns from labeled examples and then labels new text. The question you must answer is not 'does it work?' but 'how often is it right, and what kind of wrong?'",
     "learn": [
      {
       "h": "Two classic models",
       "p": [
        "<b>Naive Bayes</b> uses word counts and probability: for each class it asks how likely these words are, then picks the likeliest class. It's fast and works with little data. <b>Logistic regression</b> learns a weight for each feature (word) and combines them into a probability. Both are strong baselines on BOW or TF-IDF features."
       ]
      },
      {
       "h": "Scoring a classifier",
       "p": [
        "Accuracy alone can mislead: if 95% of emails are not spam, a model that says 'not spam' every time is 95% accurate and useless. Use <b>precision</b> (of the ones the model flagged, how many were truly positive) and <b>recall</b> (of all the true positives, how many it found). <b>F1</b> is a single score that combines both."
       ],
       "ex": "precision = TP / (TP + FP)\nrecall = TP / (TP + FN)"
      }
     ],
     "worked": {
      "setup": "100 emails, 20 are truly spam. The model flags 25, of which 15 are truly spam. Find precision and recall.",
      "steps": [
       {
        "do": "TP = 15 (flagged and truly spam). FP = 25 − 15 = 10. FN = 20 − 15 = 5.",
        "why": "Sort every email into hit, false alarm, or miss."
       },
       {
        "do": "Precision = 15 / (15 + 10) = 0.60.",
        "why": "Of the 25 flagged, 60% were really spam."
       },
       {
        "do": "Recall = 15 / (15 + 5) = 0.75.",
        "why": "Of the 20 real spam emails, 75% were found."
       }
      ],
      "result": "Precision 0.60, recall 0.75."
     },
     "turn": {
      "q": "A model flags 40 emails as spam and 30 of them truly are. What is the precision? (Type a decimal, like 0.5.)",
      "a": [
       "0.75",
       ".75",
       "75%",
       "3/4"
      ],
      "hint": "Precision = true positives divided by everything flagged.",
      "sol": "30 / 40 = 0.75."
     },
     "field": {
      "client": "Routing tickets and measuring the routing",
      "ask": "Clients care about the cost of each mistake. A missed urgent ticket (low recall) and a flooded inbox of false alarms (low precision) hurt differently, and you pick the balance with them."
     },
     "explain": "In your own words: when would you choose high recall over high precision? Give a client example.",
     "quiz": [
      {
       "q": "Precision answers...",
       "o": [
        "How fast is the model?",
        "How many classes exist?",
        "Of the items flagged, how many were truly positive?",
        "Of all positives, how many were found?"
       ],
       "a": 2,
       "why": "Precision looks at the flagged group."
      },
      {
       "q": "Recall answers...",
       "o": [
        "How many items were flagged?",
        "How accurate is the model overall?",
        "How many features exist?",
        "Of all true positives, how many did we find?"
       ],
       "a": 3,
       "why": "Recall looks at the real positives."
      },
      {
       "q": "Why can 95% accuracy still be bad?",
       "o": [
        "The data may be 95% one class, so 'always say no' scores 95%",
        "Accuracy is always wrong",
        "The model is always overfit",
        "95% is the maximum"
       ],
       "a": 0,
       "why": "Accuracy hides failures on the rare class."
      },
      {
       "q": "Naive Bayes mainly uses...",
       "o": [
        "Attention",
        "Word counts and probabilities",
        "Image pixels",
        "Hand-written rules only"
       ],
       "a": 1,
       "why": "It multiplies word likelihoods per class."
      },
      {
       "q": "Which check protects you from fooling yourself?",
       "o": [
        "Checking one example",
        "Reading the code",
        "Scoring on a held-out test set",
        "Scoring on the training data"
       ],
       "a": 2,
       "why": "Training scores are too optimistic."
      }
     ],
     "cards": [
      [
       "Classifier",
       "A model that assigns a label to a text."
      ],
      [
       "Precision",
       "True positives divided by everything flagged."
      ],
      [
       "Recall",
       "True positives divided by all real positives."
      ],
      [
       "F1",
       "A score combining precision and recall."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 4: Logistic Regression and Text Classification (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/4.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "hHiPs_wICsE",
       "t": "Text Classification: AI Techniques and Real-World Applications",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-3-1.jpg",
     "imgAlt": "Illustration for: Text classifiers",
     "refresh": "cai2300c.3_1"
    },
    {
     "id": "3-2",
     "t": "Sentiment analysis",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A restaurant chain asks, 'Are people happy this month?' <b>Sentiment analysis</b> scores text as positive, negative or neutral. Two ways to build it: use a list of words with scores, or train a classifier on labeled reviews.",
     "learn": [
      {
       "h": "Lexicon method",
       "p": [
        "A <b>lexicon</b> is a word list where each word has a score: good +1, great +2, bad −1, awful −2. Add up the scores in the text. It needs no training data and is easy to explain, but it misses context."
       ]
      },
      {
       "h": "Where it breaks",
       "list": [
        "<b>Negation</b>: 'not good' contains 'good'.",
        "<b>Sarcasm</b>: 'Great, another delay.'",
        "<b>Mixed feelings</b>: 'Loved the food, hated the wait.'",
        "<b>Domain words</b>: 'unpredictable' is good in a thriller and bad in a car."
       ]
      },
      {
       "h": "Learned method",
       "p": [
        "Train a classifier on reviews that people labeled. It learns which words go with which label in your domain. More accurate on your data, but needs labeled examples."
       ]
      }
     ],
     "worked": {
      "setup": "Lexicon: good = +1, bad = −1, awful = −2. Score 'good food but awful service and bad parking'.",
      "steps": [
       {
        "do": "Find scored words: good (+1), awful (−2), bad (−1).",
        "why": "Only lexicon words contribute."
       },
       {
        "do": "Add: 1 − 2 − 1 = −2.",
        "why": "Sum the scores."
       },
       {
        "do": "Label: negative, since the total is below 0.",
        "why": "Positive above 0, negative below, zero is neutral."
       }
      ],
      "result": "Score −2: negative."
     },
     "turn": {
      "q": "Lexicon: great = +2, slow = −1, rude = −2. What is the total score for 'great food but slow and rude'? (Type the number.)",
      "a": [
       "-1",
       "−1"
      ],
      "hint": "2 − 1 − 2.",
      "sol": "2 + (−1) + (−2) = −1."
     },
     "field": {
      "client": "Monthly customer mood report",
      "ask": "Sentiment charts are easy to ask for and easy to get wrong. Test on a few hundred of the client's own reviews and report accuracy, not just a pretty chart."
     },
     "explain": "In your own words: give an example sentence where a word-list sentiment method gives the wrong answer, and say why.",
     "quiz": [
      {
       "q": "A sentiment lexicon is...",
       "o": [
        "A translation table",
        "A type of embedding",
        "A labeled dataset",
        "A word list with scores"
       ],
       "a": 3,
       "why": "Each word carries a positive or negative score."
      },
      {
       "q": "'Not good' trips up a simple lexicon because...",
       "o": [
        "It sees 'good' and ignores the negation",
        "It has no words",
        "It is too short",
        "It is neutral"
       ],
       "a": 0,
       "why": "Negation flips meaning but the word list doesn't know."
      },
      {
       "q": "A learned sentiment model needs...",
       "o": [
        "A translator",
        "Labeled examples",
        "No data at all",
        "Only a dictionary"
       ],
       "a": 1,
       "why": "It learns patterns from labeled reviews."
      },
      {
       "q": "Why test sentiment on the client's own text?",
       "o": [
        "The model is random",
        "Reviews are always positive",
        "Words carry different feelings in different domains",
        "It's cheaper"
       ],
       "a": 2,
       "why": "Domain matters."
      },
      {
       "q": "A score of exactly 0 is usually...",
       "o": [
        "Positive",
        "An error",
        "Negative",
        "Neutral"
       ],
       "a": 3,
       "why": "Positive and negative cancel."
      }
     ],
     "cards": [
      [
       "Sentiment analysis",
       "Scoring text as positive, negative or neutral."
      ],
      [
       "Lexicon",
       "A word list with scores."
      ],
      [
       "Negation",
       "Words like 'not' that flip meaning."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 4: Logistic Regression and Text Classification (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/4.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "5HQCNAsSO-s",
       "t": "What is Sentiment Analysis?",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-3-2.jpg",
     "imgAlt": "Illustration for: Sentiment analysis",
     "refresh": "cai2300c.3_2"
    },
    {
     "id": "3-3",
     "t": "n-gram language models",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Your phone suggests the next word as you type. The oldest way to do that is an <b>n-gram language model</b>: count which words follow which. A <b>language model</b> assigns probabilities to words given what came before.",
     "learn": [
      {
       "h": "Bigrams",
       "p": [
        "A <b>bigram</b> is a pair of neighboring words. A bigram model says: the probability of a word depends only on the one word before it. P(next | previous) = count(previous next) / count(previous). A <b>trigram</b> uses two previous words, and so on (<b>n-gram</b>)."
       ],
       "ex": "Text: 'i like tea i like coffee i like tea'\ncount(i like) = 3, count(like tea) = 2, count(like) = 3\nP(tea | like) = 2/3"
      },
      {
       "h": "Strengths and limits",
       "p": [
        "Easy to build and explain. But long contexts need huge tables, and any word pair never seen in training gets probability 0 unless you add <b>smoothing</b>. Neural models later solve both problems."
       ]
      }
     ],
     "worked": {
      "setup": "From 'i like tea i like coffee i like tea', find P(tea | like).",
      "steps": [
       {
        "do": "Count 'like': 3.",
        "why": "'like' appears three times."
       },
       {
        "do": "Count 'like tea': 2.",
        "why": "Twice it's followed by tea."
       },
       {
        "do": "Divide: 2 / 3.",
        "why": "Of the 3 times we saw 'like', 2 were followed by 'tea'."
       }
      ],
      "result": "P(tea | like) = 2/3, about 0.67."
     },
     "turn": {
      "q": "In the same text, what is P(coffee | like)? (Type a fraction or decimal.)",
      "a": [
       "1/3",
       "0.33",
       "0.333",
       ".33",
       "0.3333"
      ],
      "hint": "count('like coffee') divided by count('like').",
      "sol": "'like coffee' appears once and 'like' appears 3 times, so 1/3."
     },
     "field": {
      "client": "Autocomplete and spelling suggestions",
      "ask": "n-grams are still used where speed and simplicity matter, like suggestions inside a form. They also teach the idea large models are built on: predicting the next token."
     },
     "explain": "In your own words: why does a bigram model give zero probability to a word pair it has never seen, and what is a fix?",
     "quiz": [
      {
       "q": "A bigram model predicts the next word using...",
       "o": [
        "The one previous word",
        "The whole document",
        "The next word",
        "Random choice"
       ],
       "a": 0,
       "why": "That's the definition of a bigram model."
      },
      {
       "q": "count('i like') = 3 and count('i') = 4. What is P(like | i)?",
       "o": [
        "1/4",
        "3/4",
        "4/3",
        "1/3"
       ],
       "a": 1,
       "why": "count(pair) / count(first word)."
      },
      {
       "q": "Why is smoothing used?",
       "o": [
        "To remove stop words",
        "To shorten the vocabulary",
        "So unseen word pairs don't get probability 0",
        "To make text uppercase"
       ],
       "a": 2,
       "why": "A zero would break any score using that pair."
      },
      {
       "q": "A trigram uses...",
       "o": [
        "Three next words",
        "Three documents",
        "One previous word",
        "The two previous words"
       ],
       "a": 3,
       "why": "n-gram: n−1 words of context."
      },
      {
       "q": "What did large language models inherit from n-grams?",
       "o": [
        "The task of predicting the next token",
        "The use of counts only",
        "The lack of context",
        "Their small size"
       ],
       "a": 0,
       "why": "Next-token prediction is the shared idea."
      }
     ],
     "cards": [
      [
       "Language model",
       "A model that gives probabilities to words given context."
      ],
      [
       "Bigram",
       "Pair of neighboring words."
      ],
      [
       "Smoothing",
       "Giving unseen n-grams a small nonzero probability."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 3: N-gram Language Models (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/3.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-3-3.jpg",
     "imgAlt": "Illustration for: n-gram language models",
     "refresh": "cai2300c.3_3"
    },
    {
     "id": "3-4",
     "t": "Named entity recognition",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A law firm client wants every person, company, date and dollar amount pulled out of 500 contracts. <b>Named entity recognition (NER)</b> finds spans of text that name real-world things and labels their type.",
     "learn": [
      {
       "h": "Entity types",
       "p": [
        "Common types: <b>PER</b> (person), <b>ORG</b> (organization), <b>LOC</b> (location), <b>DATE</b>, <b>MONEY</b>. The exact set depends on the tool and the client."
       ]
      },
      {
       "h": "BIO tagging",
       "p": [
        "To mark where an entity starts and continues, each token gets a tag: <b>B-</b> (begins), <b>I-</b> (inside), <b>O</b> (outside any entity)."
       ],
       "ex": "Maria/B-PER Lopez/I-PER joined/O Acme/B-ORG Corp/I-ORG in/O Miami/B-LOC"
      },
      {
       "h": "How it's done",
       "p": [
        "Rule-based (patterns, lists of names), classical models that tag each token using nearby words, or neural/LLM models. NLTK includes a simple chunking and NER tool. Whatever you use, check it on the client's documents: legal and medical text has names the general models haven't seen."
       ]
      }
     ],
     "worked": {
      "setup": "Tag 'Ana works at Zeta Labs in Tampa'.",
      "steps": [
       {
        "do": "Ana → B-PER.",
        "why": "A one-token person; it begins and ends here."
       },
       {
        "do": "works, at → O. Zeta → B-ORG, Labs → I-ORG.",
        "why": "Two-token organization: begins, then continues."
       },
       {
        "do": "in → O. Tampa → B-LOC.",
        "why": "A one-token location."
       }
      ],
      "result": "Ana/B-PER works/O at/O Zeta/B-ORG Labs/I-ORG in/O Tampa/B-LOC"
     },
     "turn": {
      "q": "In 'Acme Corp', what BIO tag does 'Corp' get if Acme Corp is an organization? (Type the tag.)",
      "a": [
       "i-org",
       "iorg"
      ],
      "hint": "It continues an entity that already began with 'Acme'.",
      "sol": "I-ORG: Acme is B-ORG, and Corp continues it."
     },
     "field": {
      "client": "Extracting parties, dates and amounts from contracts",
      "ask": "Extraction is where clients get fast savings. Always keep a human review step for important fields and measure precision and recall per entity type."
     },
     "explain": "In your own words: why do we need both B- and I- tags? Give an example where two entities sit side by side.",
     "quiz": [
      {
       "q": "NER stands for...",
       "o": [
        "New entry record",
        "Named entity recognition",
        "Natural entity ranking",
        "Neural encoding routine"
       ],
       "a": 1,
       "why": "Finding and labeling names of things."
      },
      {
       "q": "The tag 'O' means...",
       "o": [
        "Opening",
        "Output",
        "Outside any entity",
        "Organization"
       ],
       "a": 2,
       "why": "The token isn't part of an entity."
      },
      {
       "q": "'B-LOC' marks...",
       "o": [
        "The last token of a location",
        "A person",
        "A date",
        "The first token of a location"
       ],
       "a": 3,
       "why": "B- = begins."
      },
      {
       "q": "Which text is a typical MONEY entity?",
       "o": [
        "$1,200",
        "Tuesday",
        "Miami",
        "Acme"
       ],
       "a": 0,
       "why": "An amount of money."
      },
      {
       "q": "Why test NER on the client's own documents?",
       "o": [
        "Rules never change",
        "Domain names and formats differ from general text",
        "It is always perfect",
        "Clients dislike new models"
       ],
       "a": 1,
       "why": "General models miss domain-specific names."
      }
     ],
     "cards": [
      [
       "NER",
       "Finding and typing named things in text."
      ],
      [
       "BIO tags",
       "B begins, I continues, O is outside."
      ],
      [
       "Entity",
       "A name of a real thing, like a person or place."
      ]
     ],
     "best": {
      "t": "NLTK Book, Chapter 7: Extracting Information from Text",
      "u": "https://www.nltk.org/book/ch07.html",
      "by": "Bird, Klein and Loper, NLTK Book",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-3-4.jpg",
     "imgAlt": "Illustration for: Named entity recognition",
     "refresh": "cai2300c.3_4"
    },
    {
     "id": "3-5",
     "t": "Language detection, transliteration, translation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client's support inbox receives messages in English, Spanish and Portuguese. Before routing, you have to know the language. Three related jobs, and people mix them up: <b>detection</b>, <b>transliteration</b>, and <b>translation</b>.",
     "learn": [
      {
       "h": "Language detection",
       "p": [
        "Which language is this? A simple method: look at <b>character n-grams</b> (short letter sequences). Each language has its own common sequences ('th' and 'ing' in English, 'ção' in Portuguese). Short texts are hard: 'No' is both English and Spanish."
       ]
      },
      {
       "h": "Transliteration",
       "p": [
        "Writing the <i>sounds</i> of one script in another script, without changing the language or meaning. Example: 'Привет' → 'Privet'. Useful for names and search."
       ]
      },
      {
       "h": "Translation",
       "p": [
        "Changing the <i>meaning</i> into another language: 'Привет' → 'Hello'. Modern machine translation uses neural models. Quality varies by language pair, and names, idioms and domain terms need checking."
       ]
      }
     ],
     "worked": {
      "setup": "Which job is each? (a) 'Hola' → 'Hello'. (b) 'Привет' → 'Privet'. (c) Decide a message is Portuguese.",
      "steps": [
       {
        "do": "(a) The meaning moved to English.",
        "why": "That's translation."
       },
       {
        "do": "(b) Same word, new alphabet.",
        "why": "That's transliteration."
       },
       {
        "do": "(c) Naming the language only.",
        "why": "That's language detection."
       }
      ],
      "result": "(a) translation, (b) transliteration, (c) detection."
     },
     "turn": {
      "q": "Changing 'Привет' into the letters 'Privet' is translation or transliteration? (Type one word.)",
      "a": [
       "transliteration"
      ],
      "hint": "The meaning didn't change, only the alphabet.",
      "sol": "Transliteration. Translation would produce 'Hello'."
     },
     "field": {
      "client": "Routing multilingual tickets",
      "ask": "Detect first, then route or translate. Always keep the original text next to the translation so a person can check it."
     },
     "explain": "In your own words: why is detecting the language of a three-word message hard?",
     "quiz": [
      {
       "q": "Language detection answers...",
       "o": [
        "What alphabet should I use?",
        "Who wrote this?",
        "Which language is this?",
        "What does this mean in English?"
       ],
       "a": 2,
       "why": "It only names the language."
      },
      {
       "q": "Transliteration changes...",
       "o": [
        "The meaning, not the script",
        "Nothing",
        "The language into English",
        "The script, not the meaning"
       ],
       "a": 3,
       "why": "Same sounds, different letters."
      },
      {
       "q": "Which is a good clue for language detection?",
       "o": [
        "Common letter sequences",
        "Text color",
        "Sentence count only",
        "The file name"
       ],
       "a": 0,
       "why": "Character n-grams are language-specific."
      },
      {
       "q": "Why keep the original text next to a translation?",
       "o": [
        "Models require it",
        "So people can verify it",
        "To make files bigger",
        "Translation is illegal"
       ],
       "a": 1,
       "why": "Machine translation can make mistakes."
      },
      {
       "q": "Short messages like 'No' are hard because...",
       "o": [
        "They are always English",
        "Models ignore short text",
        "They fit more than one language",
        "They have no letters"
       ],
       "a": 2,
       "why": "Too little evidence."
      }
     ],
     "cards": [
      [
       "Language detection",
       "Naming the language of a text."
      ],
      [
       "Transliteration",
       "Writing sounds in another script."
      ],
      [
       "Translation",
       "Moving meaning to another language."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 13: Machine Translation (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/13.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-3-5.jpg",
     "imgAlt": "Illustration for: Language detection, transliteration, translation",
     "refresh": "cai2300c.3_5"
    }
   ]
  },
  {
   "id": "neural",
   "title": "Neural language",
   "lanes": [
    "A"
   ],
   "sum": "Neural networks for language: embeddings, RNNs, LSTMs, why gradients vanish, and a tiny character-level model you can read start to finish.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Neural networks for language: embeddings, RNNs, LSTMs, why gradients vanish, and a tiny character-level model you can read start to finish."
     ]
    }
   ],
   "terms": [
    [
     "Weight",
     "A learned number multiplying an input."
    ],
    [
     "Activation",
     "A function applied after the weighted sum."
    ],
    [
     "Loss",
     "A number measuring how wrong the model is."
    ],
    [
     "Backpropagation",
     "Working out weight updates by passing error backward."
    ],
    [
     "Embedding",
     "A dense vector representing a word or text."
    ],
    [
     "Static embedding",
     "One vector per word."
    ],
    [
     "Contextual embedding",
     "A vector that depends on the sentence."
    ],
    [
     "RNN",
     "A network that reads a sequence step by step with a hidden state."
    ]
   ],
   "fde": "Embeddings are the base of semantic search, the most requested feature on client document projects.",
   "res": [
    {
     "t": "Speech and Language Processing, Chapter 6: Neural Networks (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/6.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "Speech and Language Processing, Chapter 5: Embeddings (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/5.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "Speech and Language Processing, Chapter 14: RNNs and LSTMs (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/14.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Weights are...",
     "o": [
      "The input text",
      "The loss",
      "The vocabulary",
      "Numbers training adjusts"
     ],
     "a": 3,
     "why": "Training changes the weights to reduce the loss."
    },
    {
     "q": "An embedding is...",
     "o": [
      "A short dense vector that captures similarity of use",
      "A word count",
      "A cleaned sentence",
      "A translation"
     ],
     "a": 0,
     "why": "It places similar words close together."
    },
    {
     "q": "The hidden state is...",
     "o": [
      "The loss",
      "The RNN's memory carried between steps",
      "The output label",
      "The vocabulary"
     ],
     "a": 1,
     "why": "It summarizes what's been read."
    }
   ],
   "teach": "Explain what a word embedding is and why \"king\" and \"queen\" end up close together, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Neural nets recap",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "You met neural networks in your ML class. Language models are neural networks, so before the NLP-specific parts, here's the short version you need. A <b>neural network</b> is many small calculators (neurons) chained in layers, with numbers (weights) that training adjusts.",
     "learn": [
      {
       "h": "One neuron",
       "p": [
        "A neuron multiplies each input by a <b>weight</b>, adds them up with a <b>bias</b>, then applies an <b>activation function</b>. ReLU is the simplest: negative becomes 0, positive stays."
       ],
       "ex": "inputs x = (2, 1), weights w = (0.5, -1), bias b = 0.2\nsum = 2×0.5 + 1×(-1) + 0.2 = 0.2\nReLU(0.2) = 0.2"
      },
      {
       "h": "Layers and training",
       "p": [
        "Layers of neurons feed each other. A <b>loss</b> number measures how wrong the output is. <b>Gradient descent</b> nudges every weight a little in the direction that lowers the loss, over many examples. <b>Backpropagation</b> is the method that works out those nudges efficiently."
       ]
      }
     ],
     "worked": {
      "setup": "Compute one neuron: x = (1, 2), w = (0.5, -1), b = 0.5, ReLU activation.",
      "steps": [
       {
        "do": "Multiply and add: 1×0.5 + 2×(−1) + 0.5 = −1.",
        "why": "Weighted sum plus bias."
       },
       {
        "do": "Apply ReLU: negative becomes 0.",
        "why": "ReLU(x) = max(0, x)."
       }
      ],
      "result": "Output 0."
     },
     "turn": {
      "q": "Neuron: x = (3, 1), w = (0.5, -1), b = 0.5, ReLU. What is the output? (Type the number.)",
      "a": [
       "1",
       "1.0"
      ],
      "hint": "3×0.5 = 1.5, then −1, then +0.5.",
      "sol": "1.5 − 1 + 0.5 = 1.0, which is positive, so ReLU leaves it as 1."
     },
     "field": {
      "client": "Explaining a model to a client",
      "ask": "You'll often have to say what the model is made of without jargon: weights are numbers learned from examples, and training means adjusting them to cut mistakes."
     },
     "explain": "In your own words: what are weights, and what does training change?",
     "quiz": [
      {
       "q": "Weights are...",
       "o": [
        "The input text",
        "The loss",
        "The vocabulary",
        "Numbers training adjusts"
       ],
       "a": 3,
       "why": "Training changes the weights to reduce the loss."
      },
      {
       "q": "ReLU(−3) =",
       "o": [
        "0",
        "−3",
        "3",
        "1"
       ],
       "a": 0,
       "why": "Negative inputs become zero."
      },
      {
       "q": "What does loss measure?",
       "o": [
        "Training time",
        "How wrong the model's output is",
        "How many layers exist",
        "Data size"
       ],
       "a": 1,
       "why": "Lower is better."
      },
      {
       "q": "Gradient descent moves weights...",
       "o": [
        "Toward higher loss",
        "Never",
        "Slightly toward lower loss",
        "Randomly"
       ],
       "a": 2,
       "why": "It follows the downhill direction."
      },
      {
       "q": "Backpropagation is used to...",
       "o": [
        "Clean text",
        "Split data",
        "Translate",
        "Compute how to nudge each weight"
       ],
       "a": 3,
       "why": "It carries error information backward through the layers."
      }
     ],
     "cards": [
      [
       "Weight",
       "A learned number multiplying an input."
      ],
      [
       "Activation",
       "A function applied after the weighted sum."
      ],
      [
       "Loss",
       "A number measuring how wrong the model is."
      ],
      [
       "Backpropagation",
       "Working out weight updates by passing error backward."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 6: Neural Networks (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/6.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-4-1.jpg",
     "imgAlt": "Illustration for: Neural nets recap",
     "refresh": "cai2300c.4_1"
    },
    {
     "id": "4-2",
     "t": "Word embeddings",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Bag-of-words treats 'happy' and 'glad' as totally unrelated. An <b>embedding</b> represents each word as a short list of numbers (a <b>dense vector</b>) learned so that words used in similar contexts get similar vectors. It's the idea behind modern search and language models.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "Words that appear in similar company mean similar things ('You shall know a word by the company it keeps' is the famous slogan). A model reads lots of text and adjusts each word's vector so words in similar contexts end up near each other."
       ],
       "ex": "cat = (0.9, 0.1), dog = (0.8, 0.2), car = (0.1, 0.9)\ncosine(cat, dog) = 0.99, cosine(cat, car) = 0.22\n(toy numbers; real ones have hundreds of slots)"
      },
      {
       "h": "Static versus contextual",
       "p": [
        "Classic embeddings (word2vec, GloVe) give each word <b>one</b> vector, so 'bank' has the same vector in every sentence. Transformers produce <b>contextual</b> embeddings: the vector for 'bank' changes with the sentence around it. You'll see this in Unit 5."
       ]
      },
      {
       "h": "Famous but approximate",
       "p": [
        "You may hear that king − man + woman is near queen. Results like this appear in some trained embeddings, but they are tendencies, not guarantees, and they can reflect biases in the text (lesson 35)."
       ]
      }
     ],
     "worked": {
      "setup": "With the toy vectors above, which word is closer to 'cat' by cosine similarity: dog or car?",
      "steps": [
       {
        "do": "cosine(cat, dog) = about 0.99.",
        "why": "Both vectors lean toward the first slot."
       },
       {
        "do": "cosine(cat, car) = about 0.22.",
        "why": "car leans toward the second slot."
       },
       {
        "do": "Pick the larger cosine: dog.",
        "why": "Higher cosine means more similar."
       }
      ],
      "result": "dog."
     },
     "turn": {
      "q": "Using toy vectors, car = (0.1, 0.9) and truck = (0.2, 0.8) are close, and cat = (0.9, 0.1) is far from both. Which word is closest to car: truck or cat? (Type the word.)",
      "a": [
       "truck"
      ],
      "hint": "Look at which vector leans the same direction as car.",
      "sol": "truck. Its vector points almost the same way as car, while cat points the opposite way."
     },
     "field": {
      "client": "Making search understand synonyms",
      "ask": "Embeddings let a search for 'refund' also find 'money back'. This is why modern retrieval beats keyword matching for messy client text."
     },
     "explain": "In your own words: how is an embedding different from a bag-of-words vector?",
     "quiz": [
      {
       "q": "An embedding is...",
       "o": [
        "A short dense vector that captures similarity of use",
        "A word count",
        "A cleaned sentence",
        "A translation"
       ],
       "a": 0,
       "why": "It places similar words close together."
      },
      {
       "q": "Why are embeddings better than BOW for synonyms?",
       "o": [
        "They remove stop words",
        "Similar words get similar vectors",
        "They store spelling",
        "They count faster"
       ],
       "a": 1,
       "why": "BOW treats every word as unrelated."
      },
      {
       "q": "A static embedding gives 'bank' ...",
       "o": [
        "No vector",
        "A random vector",
        "One vector in every sentence",
        "A new vector each sentence"
       ],
       "a": 2,
       "why": "Contextual models fix this."
      },
      {
       "q": "The king − man + woman ≈ queen result is...",
       "o": [
        "A law of language",
        "Always exact",
        "Proof the model understands",
        "A tendency in some embeddings, not a guarantee"
       ],
       "a": 3,
       "why": "It's an observed pattern."
      },
      {
       "q": "Embeddings are compared using...",
       "o": [
        "Cosine similarity (commonly)",
        "Spell check",
        "Word count",
        "Sorting"
       ],
       "a": 0,
       "why": "Direction captures similarity."
      }
     ],
     "cards": [
      [
       "Embedding",
       "A dense vector representing a word or text."
      ],
      [
       "Static embedding",
       "One vector per word."
      ],
      [
       "Contextual embedding",
       "A vector that depends on the sentence."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 5: Embeddings (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/5.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "wgfSDrqYMJ4",
       "t": "What are Word Embeddings?",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-4-2.jpg",
     "imgAlt": "Illustration for: Word embeddings",
     "refresh": "cai2300c.4_2"
    },
    {
     "id": "4-3",
     "t": "RNNs and sequence models",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Text is a sequence: the meaning of a word depends on the ones before it. A <b>recurrent neural network (RNN)</b> reads one token at a time and carries a memory called the <b>hidden state</b> forward.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "At each step the RNN combines the new token with the previous hidden state to make a new hidden state. The same weights are used every step."
       ],
       "ex": "h(t) = f( input(t), h(t-1) )\nToy version: h(t) = 0.5 × h(t-1) + x(t)\nx = 1, 2, 3 → h = 1, 2.5, 4.25"
      },
      {
       "h": "What it's used for",
       "p": [
        "Next-word prediction, tagging each token (like NER), classifying a sentence from its final hidden state. It reads left to right, so it has to be run in order: slow to train compared with transformers, which read all tokens at once."
       ]
      },
      {
       "h": "Limits",
       "p": [
        "Plain RNNs forget things from long ago, because the memory is overwritten each step and training signals fade (next lessons)."
       ]
      }
     ],
     "worked": {
      "setup": "Toy RNN: h(t) = 0.5 × h(t−1) + x(t), h(0) = 0. Inputs 1, 2, 3.",
      "steps": [
       {
        "do": "h1 = 0.5×0 + 1 = 1.",
        "why": "Start from zero memory."
       },
       {
        "do": "h2 = 0.5×1 + 2 = 2.5.",
        "why": "Half the old memory plus the new input."
       },
       {
        "do": "h3 = 0.5×2.5 + 3 = 4.25.",
        "why": "Same rule again."
       }
      ],
      "result": "h = 1, 2.5, 4.25."
     },
     "turn": {
      "q": "Same toy RNN, inputs 2 then 2. What is h2? (Type the number.)",
      "a": [
       "3",
       "3.0"
      ],
      "hint": "h1 = 2. Then h2 = 0.5×h1 + 2.",
      "sol": "h1 = 2, h2 = 0.5×2 + 2 = 3."
     },
     "field": {
      "client": "Tagging or classifying text where order matters",
      "ask": "You won't build RNNs for most new client work, but you'll meet them in older systems and need to explain why transformers replaced them."
     },
     "explain": "In your own words: what does the hidden state remember, and why does an RNN have to read in order?",
     "quiz": [
      {
       "q": "The hidden state is...",
       "o": [
        "The loss",
        "The RNN's memory carried between steps",
        "The output label",
        "The vocabulary"
       ],
       "a": 1,
       "why": "It summarizes what's been read."
      },
      {
       "q": "An RNN reads text...",
       "o": [
        "Random order",
        "Backward only",
        "One token at a time, in order",
        "All at once"
       ],
       "a": 2,
       "why": "Each step needs the previous hidden state."
      },
      {
       "q": "Same weights are used...",
       "o": [
        "Only the first step",
        "Never",
        "Once per sentence",
        "At every step"
       ],
       "a": 3,
       "why": "That's what makes the network recurrent."
      },
      {
       "q": "Why are RNNs slow to train?",
       "o": [
        "Steps depend on each other, so they can't all run at once",
        "They have no weights",
        "They use images",
        "They need translation"
       ],
       "a": 0,
       "why": "No parallelism across tokens."
      },
      {
       "q": "A weakness of plain RNNs is...",
       "o": [
        "They are too accurate",
        "Forgetting information from far back",
        "They can't read letters",
        "They can't use numbers"
       ],
       "a": 1,
       "why": "Memory is overwritten and training signals fade."
      }
     ],
     "cards": [
      [
       "RNN",
       "A network that reads a sequence step by step with a hidden state."
      ],
      [
       "Hidden state",
       "Memory passed from one step to the next."
      ],
      [
       "Sequence model",
       "A model that handles ordered data."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 14: RNNs and LSTMs (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/14.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "AsNTP8Kwu80",
       "t": "Recurrent Neural Networks (RNNs), Clearly Explained!!!",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-4-3.jpg",
     "imgAlt": "Illustration for: RNNs and sequence models",
     "refresh": "cai2300c.4_3"
    },
    {
     "id": "4-4",
     "t": "LSTMs",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A contract says 'The tenant, who moved in last spring after signing a long lease with the previous owner, ... is responsible.' To connect 'tenant' with 'is responsible' a model must remember across many words. An <b>LSTM (long short-term memory)</b> is an RNN with a notebook (the <b>cell state</b>) and three gates controlling what to write, erase and read.",
     "learn": [
      {
       "h": "The gates",
       "list": [
        "<b>Forget gate</b>: how much of the old notebook to keep (0 = erase, 1 = keep).",
        "<b>Input gate</b>: how much of the new information to write.",
        "<b>Output gate</b>: how much of the notebook to show as output."
       ]
      },
      {
       "h": "The core update",
       "p": [
        "New cell state = forget × old cell + input × new candidate. Because the old cell can pass through mostly unchanged when the forget gate is near 1, information survives many steps."
       ],
       "ex": "c(new) = f × c(old) + i × g\nf = 0.5, c(old) = 8, i = 1, g = 2 → 4 + 2 = 6"
      }
     ],
     "worked": {
      "setup": "f = 0.5, old cell = 8, input gate = 1, candidate = 2. Find the new cell state.",
      "steps": [
       {
        "do": "Keep half the old memory: 0.5 × 8 = 4.",
        "why": "Forget gate scales the old value."
       },
       {
        "do": "Write the new candidate: 1 × 2 = 2.",
        "why": "Input gate scales what's added."
       },
       {
        "do": "Add: 4 + 2 = 6.",
        "why": "The cell update."
       }
      ],
      "result": "New cell state = 6."
     },
     "turn": {
      "q": "f = 0.25, old cell = 8, input gate = 0.5, candidate = 2. New cell state? (Type the number.)",
      "a": [
       "3",
       "3.0"
      ],
      "hint": "0.25×8 is the kept part; 0.5×2 is the written part.",
      "sol": "2 + 1 = 3."
     },
     "field": {
      "client": "Understanding why older language systems were built this way",
      "ask": "LSTMs show a design pattern, controlling what to remember, that returns in other forms. Many production systems still run them for small sequence tasks."
     },
     "explain": "In your own words: explain the three gates with the notebook picture.",
     "quiz": [
      {
       "q": "An LSTM was designed to fix...",
       "o": [
        "Spelling errors",
        "Too many words",
        "An RNN forgetting long-range information",
        "Slow internet"
       ],
       "a": 2,
       "why": "The cell state carries information further."
      },
      {
       "q": "A forget gate of 1 means...",
       "o": [
        "Erase it",
        "Output it",
        "Ignore the input",
        "Keep all the old memory"
       ],
       "a": 3,
       "why": "Gate values scale between 0 and 1."
      },
      {
       "q": "The cell state is like...",
       "o": [
        "A notebook the network can write in and erase",
        "A dictionary",
        "A test set",
        "A tokenizer"
       ],
       "a": 0,
       "why": "It's the long-term memory."
      },
      {
       "q": "How many gates does a standard LSTM have?",
       "o": [
        "None",
        "Three",
        "One",
        "Five"
       ],
       "a": 1,
       "why": "Forget, input, output."
      },
      {
       "q": "New cell = f × old + i × g. If f = 0 and i = 0, the new cell is...",
       "o": [
        "g",
        "1",
        "0",
        "The old cell"
       ],
       "a": 2,
       "why": "Everything is erased and nothing written."
      }
     ],
     "cards": [
      [
       "LSTM",
       "An RNN with a cell state and gates."
      ],
      [
       "Cell state",
       "Long-term memory in an LSTM."
      ],
      [
       "Gate",
       "A number between 0 and 1 controlling flow."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 14: RNNs and LSTMs (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/14.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "YCzL96nL7j0",
       "t": "Long Short-Term Memory (LSTM), Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-4-4.jpg",
     "imgAlt": "Illustration for: LSTMs",
     "refresh": "cai2300c.4_4"
    },
    {
     "id": "4-5",
     "t": "The vanishing gradient problem",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 15,
     "why": "Why can't we just run an RNN over a whole book? When training sends the error signal back through many steps, it gets multiplied by a number again and again. If that number is less than 1, the signal shrinks toward zero. That's the <b>vanishing gradient</b>.",
     "learn": [
      {
       "h": "The arithmetic",
       "p": [
        "A <b>gradient</b> tells a weight how to change. Going back 10 steps with a factor of 0.5 each time gives 0.5 multiplied by itself 10 times, about 0.001. Early words barely affect learning. The opposite, factors above 1, makes the signal blow up: <b>exploding gradients</b>."
       ],
       "ex": "0.5 × 0.5 × ... (10 times) = 0.5^10 = 0.00098"
      },
      {
       "h": "Fixes",
       "list": [
        "<b>LSTM gates</b> give the signal a path that doesn't shrink.",
        "<b>Gradient clipping</b> caps huge gradients.",
        "<b>Residual connections and attention</b> (Unit 5) give shortcuts."
       ]
      },
      {
       "h": "Go deeper by building",
       "p": [
        "Karpathy's lecture on activations, gradients and BatchNorm looks at how gradients behave in deep nets with real code. It's a 'watch, predict, then run on your Mac' job."
       ]
      }
     ],
     "worked": {
      "setup": "A gradient passes backward through 3 steps, shrinking by 0.1 each step. How big is it at the start?",
      "steps": [
       {
        "do": "Multiply: 0.1 × 0.1 × 0.1.",
        "why": "One factor per step."
       },
       {
        "do": "= 0.001.",
        "why": "Only a thousandth of the original signal."
       }
      ],
      "result": "0.001: almost nothing reaches the early steps."
     },
     "turn": {
      "q": "A gradient shrinks by a factor of 0.1 at each of 4 steps. What fraction remains? (Type the decimal.)",
      "a": [
       "0.0001",
       "1e-4",
       "1/10000",
       ".0001"
      ],
      "hint": "0.1 × 0.1 × 0.1 × 0.1.",
      "sol": "0.1 to the 4th power is 0.0001."
     },
     "field": {
      "client": "Choosing the right model for long documents",
      "ask": "Knowing why long-range learning is hard explains why transformers took over and why context length is a real engineering limit."
     },
     "explain": "In your own words: why does a shrinking gradient mean the model can't learn from early words?",
     "quiz": [
      {
       "q": "Vanishing gradients mean...",
       "o": [
        "Weights become huge",
        "Words vanish from text",
        "The model deletes data",
        "The learning signal shrinks toward zero as it goes back"
       ],
       "a": 3,
       "why": "Repeated multiplication by numbers below 1."
      },
      {
       "q": "0.5 multiplied by itself 10 times is about...",
       "o": [
        "0.001",
        "5",
        "0.5",
        "0.1"
       ],
       "a": 0,
       "why": "0.5^10 = 0.00098."
      },
      {
       "q": "Exploding gradients are...",
       "o": [
        "Slow servers",
        "Signals that grow too large",
        "Signals that vanish",
        "Words that repeat"
       ],
       "a": 1,
       "why": "Factors above 1 repeated."
      },
      {
       "q": "Which helps with exploding gradients?",
       "o": [
        "Lowercasing",
        "Translation",
        "Gradient clipping",
        "Stop words"
       ],
       "a": 2,
       "why": "Cap the size of the gradient."
      },
      {
       "q": "LSTMs help because...",
       "o": [
        "They skip training",
        "They shorten text",
        "They remove weights",
        "Gates give the signal a path that doesn't shrink"
       ],
       "a": 3,
       "why": "The cell state carries information with little change."
      }
     ],
     "cards": [
      [
       "Gradient",
       "A signal telling a weight how to change."
      ],
      [
       "Vanishing gradient",
       "A learning signal that shrinks toward zero."
      ],
      [
       "Exploding gradient",
       "A learning signal that grows too large."
      ]
     ],
     "best": {
      "t": "Neural Networks: Zero to Hero (Karpathy), makemore Part 3: Activations & Gradients, BatchNorm",
      "u": "https://karpathy.ai/zero-to-hero.html",
      "by": "Andrej Karpathy",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in).",
      "yt": {
       "id": "qhXZsFVxGKo",
       "t": "Vanishing/Exploding Gradients",
       "by": "DeepLearning.AI"
      }
     },
     "img": "media/lesson-cai2300c-4-5.jpg",
     "imgAlt": "Illustration for: The vanishing gradient problem",
     "refresh": "cai2300c.4_5"
    },
    {
     "id": "4-6",
     "t": "A character-level model from scratch",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Building",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Before transformers, build the smallest language model there is: a table of counts. Karpathy's 'makemore' starts here. Given the previous <b>character</b>, predict the next one. The code is tiny, but it contains the whole idea: count, normalize, sample.",
     "learn": [
      {
       "h": "Names as data",
       "p": [
        "Take a list of names. Mark the start and end with a dot '.'. Walking along '.emma.' gives pairs: .e, em, mm, ma, a. . Count every pair across all names into a table: rows = current character, columns = next character."
       ],
       "ex": "names = ['emma','eva']\n.emma. → .e em mm ma a.\n.eva.  → .e ev va a.\ncount('.e') = 2, count('em') = 1, count('ev') = 1"
      },
      {
       "h": "From counts to probabilities and new names",
       "p": [
        "Divide each row by its total so it sums to 1. P(next = 'm' | current = 'e') = count(em) / count of e-followed-by-anything. To <b>sample</b>, start at '.', pick the next character with those probabilities, repeat until you pick '.' again. The output looks name-like but isn't a real name."
       ]
      },
      {
       "h": "Run it on your Mac",
       "p": [
        "Read the worked example, predict the counts, then write the 12-line Python version in a notebook or terminal and print the table. Training bigger neural versions needs PyTorch and a real computer."
       ]
      }
     ],
     "worked": {
      "setup": "From ['emma','eva'] find P(m | e) and P(v | e).",
      "steps": [
       {
        "do": "Pairs starting with 'e': .e does not count (that's '.' first). Pairs where 'e' is current: em (1), ev (1).",
        "why": "We want what follows 'e'."
       },
       {
        "do": "Total for 'e' = 2.",
        "why": "Row total."
       },
       {
        "do": "P(m | e) = 1/2 and P(v | e) = 1/2.",
        "why": "Each next character appeared once."
       }
      ],
      "result": "P(m|e) = 0.5, P(v|e) = 0.5."
     },
     "turn": {
      "q": "How many adjacent pairs are in '.ana.' (with the dots)? (Type the number.)",
      "a": [
       "4"
      ],
      "hint": "The string has 5 characters. Pairs = characters − 1.",
      "sol": "4 pairs: .a, an, na, a."
     },
     "field": {
      "client": "Seeing language modeling with no black box",
      "ask": "When you can build a tiny model by hand, you can explain what a big model does at heart: predict the next token from patterns in data."
     },
     "explain": "In your own words: how do you turn a table of counts into a name generator?",
     "quiz": [
      {
       "q": "In a char-level bigram model, the table rows are...",
       "o": [
        "The current character",
        "The next character",
        "The sentence",
        "The label"
       ],
       "a": 0,
       "why": "Each row says what follows that character."
      },
      {
       "q": "Why add start and end dots?",
       "o": [
        "To remove spaces",
        "So the model can learn how names begin and end",
        "To save memory",
        "Dots are letters"
       ],
       "a": 1,
       "why": "Without them it can't start or stop."
      },
      {
       "q": "To sample a new name, you...",
       "o": [
        "Copy a real name",
        "Shuffle letters",
        "Pick each next character by the row's probabilities",
        "Pick the most common always"
       ],
       "a": 2,
       "why": "Random draws from the learned distribution."
      },
      {
       "q": "A bigram character model sees...",
       "o": [
        "The whole name",
        "The previous three",
        "The meaning",
        "Only the previous character"
       ],
       "a": 3,
       "why": "That's its limitation."
      },
      {
       "q": "Karpathy's makemore starts with...",
       "o": [
        "A bigram character-level language model",
        "A giant transformer",
        "A rule-based chatbot",
        "A spell checker"
       ],
       "a": 0,
       "why": "As the course page says, it begins with a bigram char-level model."
      }
     ],
     "cards": [
      [
       "Character-level model",
       "Predicts the next character."
      ],
      [
       "Sampling",
       "Choosing the next item by probabilities."
      ],
      [
       "Normalize",
       "Divide a row by its total so it sums to 1."
      ]
     ],
     "best": {
      "t": "Neural Networks: Zero to Hero (Karpathy), makemore: the spelled-out intro to language modeling",
      "u": "https://karpathy.ai/zero-to-hero.html",
      "by": "Andrej Karpathy",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in)."
     },
     "img": "media/lesson-cai2300c-4-6.jpg",
     "imgAlt": "Illustration for: A character-level model from scratch",
     "refresh": "cai2300c.4_6"
    }
   ]
  },
  {
   "id": "xformer",
   "title": "Transformers",
   "lanes": [
    "A"
   ],
   "sum": "Attention and the transformer: self-attention step by step, the block, tokenizers and BPE, encoder models (BERT), decoder models (GPT), and how to choose a pretrained model.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Attention and the transformer: self-attention step by step, the block, tokenizers and BPE, encoder models (BERT), decoder models (GPT), and how to choose a pretrained model."
     ]
    }
   ],
   "terms": [
    [
     "Attention",
     "Weighting other words by relevance."
    ],
    [
     "Weights",
     "Numbers that sum to 1 deciding how much to use each item."
    ],
    [
     "Query/Key/Value",
     "Roles each word's vector plays in attention."
    ],
    [
     "Softmax",
     "Turns scores into weights summing to 1."
    ],
    [
     "Multi-head attention",
     "Several attention operations in parallel."
    ],
    [
     "Transformer block",
     "Attention plus feed-forward, with residuals and normalization."
    ],
    [
     "Residual connection",
     "Adds the input back to the output."
    ],
    [
     "Positional encoding",
     "Information about token order."
    ]
   ],
   "fde": "You choose the model, explain its limits, and estimate its cost, so you need to know what is inside.",
   "res": [
    {
     "t": "The Illustrated Transformer (Jay Alammar)",
     "u": "https://jalammar.github.io/illustrated-transformer/",
     "s": "Jay Alammar",
     "tag": "Free"
    },
    {
     "t": "Hugging Face LLM Course, Chapter 1: How do Transformers work?",
     "u": "https://huggingface.co/learn/llm-course/chapter1/4",
     "s": "Hugging Face",
     "tag": "Free"
    },
    {
     "t": "Neural Networks: Zero to Hero (Karpathy), Let's build the GPT Tokenizer",
     "u": "https://karpathy.ai/zero-to-hero.html",
     "s": "Andrej Karpathy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Attention weights tell the model...",
     "o": [
      "How much to look at each word",
      "How to spell",
      "Which words to delete",
      "The language"
     ],
     "a": 0,
     "why": "Weights set influence."
    },
    {
     "q": "A query represents...",
     "o": [
      "Its position only",
      "What a word is looking for",
      "What it offers",
      "Its spelling"
     ],
     "a": 1,
     "why": "Queries are matched against keys."
    },
    {
     "q": "A transformer block has attention plus...",
     "o": [
      "A tokenizer",
      "A database",
      "A feed-forward network",
      "A spell checker"
     ],
     "a": 2,
     "why": "Each token gets processed on its own."
    }
   ],
   "teach": "Explain self-attention to a client in 5 sentences without the word \"matrix\".",
   "lessons": [
    {
     "id": "5-1",
     "t": "Attention in plain words",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "Read this sentence: 'The trophy didn't fit in the suitcase because <i>it</i> was too big.' What does 'it' mean? To decide, you look back at certain words more than others. <b>Attention</b> lets a model do the same: for each word, decide how much to look at every other word.",
     "learn": [
      {
       "h": "A weighted average",
       "p": [
        "Attention gives each word a <b>weight</b> (how much to look at it, all weights add up to 1) and then mixes the words' information using those weights. Big weight, big influence."
       ],
       "ex": "weights = (0.7, 0.2, 0.1) over values (10, 20, 30)\noutput = 0.7×10 + 0.2×20 + 0.1×30 = 14"
      },
      {
       "h": "Why it replaced RNNs",
       "p": [
        "An RNN passes information along a chain, so far-away words get weakened. Attention connects any word to any other directly in one step, and all words can be processed at the same time on modern hardware."
       ]
      }
     ],
     "worked": {
      "setup": "Attention weights over three words are (0.5, 0.3, 0.2) and their values are (10, 20, 30). What does the output become?",
      "steps": [
       {
        "do": "0.5×10 = 5.",
        "why": "First word's contribution."
       },
       {
        "do": "0.3×20 = 6 and 0.2×30 = 6.",
        "why": "Second and third contributions."
       },
       {
        "do": "Add: 5 + 6 + 6 = 17.",
        "why": "The weighted average."
       }
      ],
      "result": "Output = 17."
     },
     "turn": {
      "q": "Weights (0.5, 0.5, 0) over values (10, 20, 30). What is the output? (Type the number.)",
      "a": [
       "15",
       "15.0"
      ],
      "hint": "0.5×10 + 0.5×20 + 0×30.",
      "sol": "5 + 10 + 0 = 15."
     },
     "field": {
      "client": "Explaining why language models can handle long documents",
      "ask": "Clients ask why a model 'forgot' something in a long prompt. Attention is the mechanism that decides what the model looks at, and it has limits."
     },
     "explain": "In your own words: what are attention weights, and why must they add up to 1?",
     "quiz": [
      {
       "q": "Attention weights tell the model...",
       "o": [
        "How much to look at each word",
        "How to spell",
        "Which words to delete",
        "The language"
       ],
       "a": 0,
       "why": "Weights set influence."
      },
      {
       "q": "Attention weights for one word add up to...",
       "o": [
        "The number of words",
        "1",
        "0",
        "10"
       ],
       "a": 1,
       "why": "They're a distribution (a weighted average)."
      },
      {
       "q": "Compared with an RNN, attention...",
       "o": [
        "Needs no weights",
        "Works on images only",
        "Connects any two words directly",
        "Reads only the last word"
       ],
       "a": 2,
       "why": "No long chain."
      },
      {
       "q": "Weights (1, 0, 0) mean the output is...",
       "o": [
        "The average",
        "Zero",
        "The last value",
        "The first word's value only"
       ],
       "a": 3,
       "why": "All attention on one word."
      },
      {
       "q": "Attention helps resolve words like 'it' by...",
       "o": [
        "Weighting the words that 'it' likely refers to",
        "Deleting 'it'",
        "Translating",
        "Counting letters"
       ],
       "a": 0,
       "why": "Context determines the weights."
      }
     ],
     "cards": [
      [
       "Attention",
       "Weighting other words by relevance."
      ],
      [
       "Weights",
       "Numbers that sum to 1 deciding how much to use each item."
      ]
     ],
     "best": {
      "t": "The Illustrated Transformer (Jay Alammar)",
      "u": "https://jalammar.github.io/illustrated-transformer/",
      "by": "Jay Alammar",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "PSs6nxngL6k",
       "t": "Attention for Neural Networks, Clearly Explained!!!",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-5-1.jpg",
     "imgAlt": "Illustration for: Attention in plain words",
     "refresh": "cai2300c.5_1"
    },
    {
     "id": "5-2",
     "t": "Self-attention step by step",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Self-attention is how every word in a sentence looks at every other word in the same sentence. Think of a library: each word makes a <b>query</b> (what am I looking for?), every word holds a <b>key</b> (what do I offer?) and a <b>value</b> (the content I'll share). Match queries to keys, then take a weighted mix of values.",
     "learn": [
      {
       "h": "The five steps",
       "list": [
        "Turn each word's vector into a query, key and value using three learned weight matrices.",
        "<b>Scores</b>: for one word, dot product of its query with every key.",
        "Divide scores by the square root of the key size, to keep numbers from getting large.",
        "<b>Softmax</b> turns scores into weights that sum to 1.",
        "<b>Output</b>: the weights mixed with the values."
       ]
      },
      {
       "h": "Softmax",
       "p": [
        "Softmax raises e to each score and divides by the total, so bigger scores get bigger shares and everything sums to 1. Two equal scores give 0.5 and 0.5."
       ],
       "ex": "scores (0.71, 0) → e^0.71 = 2.03, e^0 = 1 → weights (0.67, 0.33)"
      },
      {
       "h": "Many heads",
       "p": [
        "<b>Multi-head attention</b> runs several of these in parallel, each free to look for a different pattern (for example, who did what to whom)."
       ]
      }
     ],
     "worked": {
      "setup": "A word's query is (1,0). Two keys: k1 = (1,0), k2 = (0,1). Key size is 2. Find the attention weights.",
      "steps": [
       {
        "do": "Scores: q·k1 = 1, q·k2 = 0.",
        "why": "Dot products."
       },
       {
        "do": "Divide by the square root of 2: 0.71 and 0.",
        "why": "Scaling."
       },
       {
        "do": "Softmax: e^0.71 = 2.03 and e^0 = 1; total 3.03; weights 0.67 and 0.33.",
        "why": "Bigger score, bigger share."
       }
      ],
      "result": "Weights (0.67, 0.33): the word looks mostly at word 1."
     },
     "turn": {
      "q": "Two scores are equal, say (0, 0). After softmax, what weight does each get? (Type the number.)",
      "a": [
       "0.5",
       ".5",
       "1/2",
       "50%"
      ],
      "hint": "e^0 = 1 for both.",
      "sol": "Each gets 1 / (1 + 1) = 0.5."
     },
     "field": {
      "client": "Reading model behavior",
      "ask": "When a client asks why a model attended to the wrong clause, query/key/value gives you a vocabulary for the answer and for reading research."
     },
     "explain": "In your own words: explain query, key and value using a library or a search engine.",
     "quiz": [
      {
       "q": "A query represents...",
       "o": [
        "Its position only",
        "What a word is looking for",
        "What it offers",
        "Its spelling"
       ],
       "a": 1,
       "why": "Queries are matched against keys."
      },
      {
       "q": "Softmax turns scores into...",
       "o": [
        "Words",
        "Labels",
        "Weights that sum to 1",
        "Negative numbers"
       ],
       "a": 2,
       "why": "A probability-like distribution."
      },
      {
       "q": "Why divide scores by the square root of the key size?",
       "o": [
        "To remove words",
        "To translate",
        "To slow it down",
        "To keep the numbers from getting too large"
       ],
       "a": 3,
       "why": "Large scores make softmax too extreme."
      },
      {
       "q": "Multi-head attention means...",
       "o": [
        "Several attentions in parallel looking for different patterns",
        "Many documents",
        "Many users",
        "Many languages"
       ],
       "a": 0,
       "why": "Each head learns its own pattern."
      },
      {
       "q": "The output of attention for a word is...",
       "o": [
        "The query",
        "A weighted mix of values",
        "Its key",
        "A label"
       ],
       "a": 1,
       "why": "Weights times values, added up."
      }
     ],
     "cards": [
      [
       "Query/Key/Value",
       "Roles each word's vector plays in attention."
      ],
      [
       "Softmax",
       "Turns scores into weights summing to 1."
      ],
      [
       "Multi-head attention",
       "Several attention operations in parallel."
      ]
     ],
     "best": {
      "t": "The Illustrated Transformer (Jay Alammar)",
      "u": "https://jalammar.github.io/illustrated-transformer/",
      "by": "Jay Alammar",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "PSs6nxngL6k",
       "t": "Attention for Neural Networks, Clearly Explained!!!",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-5-2.jpg",
     "imgAlt": "Illustration for: Self-attention step by step",
     "refresh": "cai2300c.5_2"
    },
    {
     "id": "5-3",
     "t": "The transformer block",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A transformer is a stack of identical blocks. Each block does two jobs: let tokens share information (attention), then let each token think on its own (a small neural network). Learn the block once and you understand the whole model.",
     "learn": [
      {
       "h": "What's inside one block",
       "list": [
        "<b>Self-attention</b>: tokens look at each other.",
        "<b>Feed-forward network</b>: a small neural net applied to each token separately.",
        "<b>Residual connections</b>: add each step's input back to its output, so information and gradients have a shortcut (fixing lesson 19's problem).",
        "<b>Layer normalization</b>: keeps numbers in a steady range."
       ]
      },
      {
       "h": "Position",
       "p": [
        "Attention alone doesn't know word order, so models add <b>positional information</b> to each token's vector. Without it, 'dog bites man' and 'man bites dog' would look the same."
       ]
      },
      {
       "h": "Shapes",
       "p": [
        "A block takes a table of size (tokens × model width) and returns a table of the same size. Stacking blocks is just repeating this: dozens of blocks for big models."
       ],
       "ex": "8 tokens, width 64 → block → 8 tokens, width 64"
      }
     ],
     "worked": {
      "setup": "A sentence has 10 tokens and the model width is 512. What shape goes in and out of one block?",
      "steps": [
       {
        "do": "Input table: 10 × 512.",
        "why": "One 512-number vector per token."
       },
       {
        "do": "Attention and feed-forward keep the width.",
        "why": "Residual connections need matching shapes."
       },
       {
        "do": "Output table: 10 × 512.",
        "why": "Same shape, richer content."
       }
      ],
      "result": "10 × 512 in, 10 × 512 out."
     },
     "turn": {
      "q": "8 tokens, model width 64. What shape comes out of a block? (Type like 8x64.)",
      "a": [
       "8x64",
       "8×64",
       "(8,64)",
       "8,64"
      ],
      "hint": "A block keeps the shape.",
      "sol": "8 × 64: same as the input."
     },
     "field": {
      "client": "Estimating cost and context limits",
      "ask": "Model cost grows with the number of tokens, blocks and width. Knowing the block helps you reason about why long inputs cost more and where limits come from."
     },
     "explain": "In your own words: what does each of the two main parts of a block do?",
     "quiz": [
      {
       "q": "A transformer block has attention plus...",
       "o": [
        "A tokenizer",
        "A database",
        "A feed-forward network",
        "A spell checker"
       ],
       "a": 2,
       "why": "Each token gets processed on its own."
      },
      {
       "q": "Residual connections...",
       "o": [
        "Delete layers",
        "Remove words",
        "Shrink the vocabulary",
        "Add a step's input to its output"
       ],
       "a": 3,
       "why": "They give a shortcut for information and gradients."
      },
      {
       "q": "Why add positional information?",
       "o": [
        "Attention alone ignores word order",
        "To make text longer",
        "To translate",
        "To count words"
       ],
       "a": 0,
       "why": "Order is otherwise lost."
      },
      {
       "q": "A block's output shape compared with its input is...",
       "o": [
        "Always 1",
        "The same",
        "Half",
        "Double"
       ],
       "a": 1,
       "why": "That lets blocks stack."
      },
      {
       "q": "Big models are mostly...",
       "o": [
        "A lookup table",
        "A database",
        "Many stacked blocks",
        "One huge rule list"
       ],
       "a": 2,
       "why": "Same block repeated."
      }
     ],
     "cards": [
      [
       "Transformer block",
       "Attention plus feed-forward, with residuals and normalization."
      ],
      [
       "Residual connection",
       "Adds the input back to the output."
      ],
      [
       "Positional encoding",
       "Information about token order."
      ]
     ],
     "best": {
      "t": "Hugging Face LLM Course, Chapter 1: How do Transformers work?",
      "u": "https://huggingface.co/learn/llm-course/chapter1/4",
      "by": "Hugging Face",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "zxQyTK8quyY",
       "t": "Transformer Neural Networks, ChatGPT's foundation, Clearly Explained!!!",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-5-3.jpg",
     "imgAlt": "Illustration for: The transformer block",
     "refresh": "cai2300c.5_3"
    },
    {
     "id": "5-4",
     "t": "Tokenizers and BPE",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Data",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "You were charged by 'tokens' and a long Spanish document cost more than the English one. Language models don't read words; they read <b>tokens</b>, chunks from a fixed list. <b>Byte pair encoding (BPE)</b> builds that list by repeatedly merging the most frequent neighboring pair.",
     "learn": [
      {
       "h": "How BPE builds the list",
       "p": [
        "Start with single characters. Count every adjacent pair. Merge the most frequent pair into one new token. Repeat until the list reaches a chosen size. Common words become one token; rare words split into pieces."
       ],
       "ex": "text: a b a b a b a b c\nmost frequent pair: (a, b) × 4 → merge to 'ab'\nresult: ab ab ab ab c"
      },
      {
       "h": "Why it matters in practice",
       "list": [
        "Costs and context limits are counted in tokens, not words.",
        "Other languages and unusual words often take more tokens.",
        "Numbers and odd spellings can split in surprising ways, causing odd model mistakes."
       ]
      },
      {
       "h": "Run it on your Mac",
       "p": [
        "Karpathy's tokenizer lecture builds this from scratch. Try a tokenizer on a few of your own sentences and count the tokens."
       ]
      }
     ],
     "worked": {
      "setup": "Start from the characters in 'ababab'. Do one BPE merge and count the tokens.",
      "steps": [
       {
        "do": "Pairs: (a,b) appears 3 times, (b,a) appears 2 times.",
        "why": "Count adjacent pairs."
       },
       {
        "do": "Most frequent: (a,b). Merge it into token 'ab'.",
        "why": "BPE merges the top pair."
       },
       {
        "do": "Rewrite: ab ab ab → 3 tokens.",
        "why": "Six characters became three tokens."
       }
      ],
      "result": "3 tokens."
     },
     "turn": {
      "q": "After merging (a,b) into 'ab', how many tokens is 'abababab' (8 characters)? (Type the number.)",
      "a": [
       "4"
      ],
      "hint": "Each 'ab' becomes one token.",
      "sol": "abababab = ab ab ab ab = 4 tokens."
     },
     "field": {
      "client": "Estimating the cost of a client's documents",
      "ask": "LLM bills are per token. You'll count tokens of sample documents to estimate monthly cost and check whether a document fits the context window."
     },
     "explain": "In your own words: why can the same sentence cost a different number of tokens in two languages?",
     "quiz": [
      {
       "q": "BPE starts with...",
       "o": [
        "Whole documents",
        "Sentences",
        "Embeddings",
        "Single characters"
       ],
       "a": 3,
       "why": "Then it merges frequent pairs."
      },
      {
       "q": "Each BPE step merges...",
       "o": [
        "The most frequent adjacent pair",
        "The rarest word",
        "Random tokens",
        "The longest word"
       ],
       "a": 0,
       "why": "Frequency drives the merges."
      },
      {
       "q": "Model costs and limits are counted in...",
       "o": [
        "Paragraphs",
        "Tokens",
        "Pages",
        "Sentences"
       ],
       "a": 1,
       "why": "Words and tokens differ."
      },
      {
       "q": "Rare words usually become...",
       "o": [
        "No tokens",
        "Spaces",
        "Several tokens",
        "One token"
       ],
       "a": 2,
       "why": "They're split into known pieces."
      },
      {
       "q": "Tokenizers are trained...",
       "o": [
        "Inside the attention layers",
        "Never",
        "Only after deployment",
        "Separately from the language model"
       ],
       "a": 3,
       "why": "As Karpathy's course says, the tokenizer is a separate stage with its own training."
      }
     ],
     "cards": [
      [
       "Token",
       "A chunk from the model's fixed list."
      ],
      [
       "BPE",
       "Builds tokens by merging frequent pairs."
      ],
      [
       "Context window",
       "The most tokens a model can read at once."
      ]
     ],
     "best": {
      "t": "Neural Networks: Zero to Hero (Karpathy), Let's build the GPT Tokenizer",
      "u": "https://karpathy.ai/zero-to-hero.html",
      "by": "Andrej Karpathy",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in).",
      "yt": {
       "id": "zduSFxRajkE",
       "start": 1430,
       "end": 3456,
       "t": "Let's build the GPT Tokenizer",
       "by": "Andrej Karpathy"
      }
     },
     "img": "media/lesson-cai2300c-5-4.jpg",
     "imgAlt": "Illustration for: Tokenizers and BPE",
     "refresh": "cai2300c.5_4"
    },
    {
     "id": "5-5",
     "t": "BERT and encoders",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "To classify a ticket or pull out entities, you want a model that reads the <i>whole</i> sentence at once, looking left and right. <b>BERT</b> is the best-known <b>encoder</b> model: it turns text into rich contextual vectors and is then adapted to a task.",
     "learn": [
      {
       "h": "Masked language modeling",
       "p": [
        "BERT is trained by hiding some of the words with a [MASK] token and asking it to guess them. To guess well it must use context from both sides."
       ],
       "ex": "'The client wants a [MASK] estimate.' → 'quick', 'rough', ..."
      },
      {
       "h": "Using BERT",
       "p": [
        "A special start token [CLS] gets a vector that summarizes the sentence; a classifier on top reads it. For per-token tasks (like NER) you read each token's vector. You start from a model pretrained by someone else and <b>fine-tune</b> it on a small labeled dataset."
       ]
      },
      {
       "h": "What it can't do",
       "p": [
        "Encoders don't write long text; they understand and label it. For writing, you use decoders (next lesson)."
       ]
      }
     ],
     "worked": {
      "setup": "Pick the model type for 'tag each token as person, place or other'.",
      "steps": [
       {
        "do": "The task labels existing text.",
        "why": "No new text must be written."
       },
       {
        "do": "It needs context from both sides of each word.",
        "why": "Encoders look both ways."
       },
       {
        "do": "Choose an encoder like BERT, fine-tuned with labeled sentences.",
        "why": "Small labeled data is enough on top of pretraining."
       }
      ],
      "result": "An encoder (BERT-style) model."
     },
     "turn": {
      "q": "Is BERT an encoder or a decoder? (Type one word.)",
      "a": [
       "encoder"
      ],
      "hint": "It reads the whole sentence both ways to understand it.",
      "sol": "Encoder."
     },
     "field": {
      "client": "Tagging or classifying documents cheaply",
      "ask": "Small fine-tuned encoders can be faster and cheaper than an LLM for focused jobs such as ticket routing at scale."
     },
     "explain": "In your own words: why does masked-word guessing teach a model about language?",
     "quiz": [
      {
       "q": "BERT is trained by...",
       "o": [
        "Guessing hidden words",
        "Translating",
        "Generating essays",
        "Counting tokens"
       ],
       "a": 0,
       "why": "The masked-language objective."
      },
      {
       "q": "BERT reads text...",
       "o": [
        "Letter by letter",
        "Using context on both sides",
        "Left to right only",
        "Right to left only"
       ],
       "a": 1,
       "why": "Bidirectional."
      },
      {
       "q": "The [CLS] vector is often used for...",
       "o": [
        "Translation",
        "Tokenizing",
        "Classifying the whole sentence",
        "Spelling"
       ],
       "a": 2,
       "why": "It summarizes the sentence."
      },
      {
       "q": "Fine-tuning means...",
       "o": [
        "Training from zero",
        "Deleting layers",
        "Writing prompts",
        "Adapting a pretrained model with labeled examples"
       ],
       "a": 3,
       "why": "Start from pretrained weights."
      },
      {
       "q": "Encoders are best for...",
       "o": [
        "Understanding and labeling text",
        "Writing long stories",
        "Playing audio",
        "Drawing"
       ],
       "a": 0,
       "why": "They produce vectors, not new text."
      }
     ],
     "cards": [
      [
       "Encoder",
       "A model that turns text into contextual vectors."
      ],
      [
       "BERT",
       "A well-known encoder model trained by masked-word guessing."
      ],
      [
       "Fine-tuning",
       "Adapting a pretrained model to a task."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 9: Masked Language Models (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/9.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "GDN649X_acE",
       "t": "Encoder-Only Transformers (like BERT) for RAG, Clearly Explained",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "img": "media/lesson-cai2300c-5-5.jpg",
     "imgAlt": "Illustration for: BERT and encoders",
     "refresh": "cai2300c.5_5"
    },
    {
     "id": "5-6",
     "t": "GPT and decoders",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "ChatGPT-style systems and Claude write text one token at a time. They use <b>decoders</b>: transformers trained to predict the next token. Each token may look only at tokens before it, enforced by a <b>causal mask</b>.",
     "learn": [
      {
       "h": "Next-token prediction",
       "p": [
        "Given the tokens so far, the model outputs a probability for every token in its list. Pick one, add it to the text, repeat. All of the model's writing is this loop."
       ]
      },
      {
       "h": "Controlling randomness",
       "p": [
        "<b>Temperature</b> rescales those probabilities. Low temperature makes the likeliest token win almost every time (predictable, repetitive). High temperature spreads probability out (varied, riskier). Other settings like top-k or top-p limit which tokens may be picked."
       ]
      },
      {
       "h": "After pretraining",
       "p": [
        "Raw next-token models are then <b>post-trained</b>, for example with examples of good answers and preference feedback, so they follow instructions. See lessons 31 and 32."
       ]
      }
     ],
     "worked": {
      "setup": "In a decoder with a causal mask, how many tokens can token 3 look at?",
      "steps": [
       {
        "do": "Token 3 can look at earlier tokens: 1 and 2.",
        "why": "No peeking at the future."
       },
       {
        "do": "It can also look at itself.",
        "why": "Self-attention includes the token itself."
       },
       {
        "do": "Total: 3.",
        "why": "Tokens 1, 2 and 3."
       }
      ],
      "result": "3 tokens."
     },
     "turn": {
      "q": "With causal masking, how many tokens (including itself) can token 5 attend to? (Type the number.)",
      "a": [
       "5"
      ],
      "hint": "Itself and all earlier tokens.",
      "sol": "Tokens 1 through 5: 5 tokens."
     },
     "field": {
      "client": "Tuning a client's assistant",
      "ask": "Temperature near 0 for extraction and customer-facing facts; a bit higher for brainstorming. Wrong settings cause 'inconsistent' complaints."
     },
     "explain": "In your own words: explain how a decoder writes a paragraph, one step at a time.",
     "quiz": [
      {
       "q": "A decoder is trained to...",
       "o": [
        "Count words",
        "Predict the next token",
        "Fill masked words only",
        "Translate"
       ],
       "a": 1,
       "why": "Next-token prediction."
      },
      {
       "q": "A causal mask stops a token from...",
       "o": [
        "Seeing earlier tokens",
        "Being tokenized",
        "Seeing later tokens",
        "Seeing itself"
       ],
       "a": 2,
       "why": "The future must stay hidden."
      },
      {
       "q": "A low temperature makes output...",
       "o": [
        "More random",
        "Longer",
        "Translated",
        "More predictable"
       ],
       "a": 3,
       "why": "The top token wins most of the time."
      },
      {
       "q": "Generating text means...",
       "o": [
        "Picking one token, adding it, repeating",
        "Writing it all at once",
        "Searching a database",
        "Translating"
       ],
       "a": 0,
       "why": "The loop."
      },
      {
       "q": "Instruction-following comes from...",
       "o": [
        "Lowercasing",
        "Post-training after pretraining",
        "The tokenizer",
        "The vocabulary"
       ],
       "a": 1,
       "why": "Raw next-token models need extra training."
      }
     ],
     "cards": [
      [
       "Decoder",
       "A transformer that predicts the next token."
      ],
      [
       "Causal mask",
       "Blocks attention to future tokens."
      ],
      [
       "Temperature",
       "Setting that controls output randomness."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 7: Transformers and Pretraining (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/7.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "ZXiruGOCn9s",
       "t": "What are Transformers (Machine Learning Model)?",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-5-6.jpg",
     "imgAlt": "Illustration for: GPT and decoders",
     "refresh": "cai2300c.5_6"
    },
    {
     "id": "5-7",
     "t": "Pretrained models compared",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client says 'just use the best model.' There's no single best. Different models were built for different jobs. The class names to know: <b>DistilBERT</b>, <b>RoBERTa</b>, <b>GPT and GPT-2</b>, and <b>BART</b>.",
     "learn": [
      {
       "h": "The comparison",
       "list": [
        "<b>BERT</b>: encoder, masked-word training. The reference point.",
        "<b>DistilBERT</b>: a smaller, faster model taught by BERT (a method called distillation). Pick it when speed and cost matter.",
        "<b>RoBERTa</b>: BERT trained more carefully with more data. Often scores better on the same tasks.",
        "<b>GPT / GPT-2</b>: decoders for writing text.",
        "<b>BART</b>: encoder plus decoder together, trained to repair corrupted text; a good fit for summarizing and rewriting."
       ]
      },
      {
       "h": "Picking one",
       "p": [
        "Ask three questions: does the task <b>label</b> text (encoder), <b>write</b> text (decoder), or <b>transform</b> text into other text (encoder-decoder)? How fast and cheap must it be? How much labeled data do you have? Then test two or three candidates on the client's own examples."
       ]
      }
     ],
     "worked": {
      "setup": "A client needs to compress long support threads into three-sentence summaries. Which family fits?",
      "steps": [
       {
        "do": "Input text becomes new, shorter text.",
        "why": "Text-to-text transformation."
       },
       {
        "do": "An encoder-decoder like BART suits this.",
        "why": "The encoder reads, the decoder writes."
       },
       {
        "do": "A decoder-only model can also do it with prompting.",
        "why": "Test both on real threads."
       }
      ],
      "result": "BART-style or a prompted decoder model; compare on real data."
     },
     "turn": {
      "q": "Of DistilBERT, RoBERTa, GPT-2 and BART, which one is encoder-decoder? (Type the name.)",
      "a": [
       "bart"
      ],
      "hint": "It's the one used for summarizing and rewriting.",
      "sol": "BART."
     },
     "field": {
      "client": "Choosing a model for a client",
      "ask": "The right answer is a short comparison on the client's data, with cost and speed beside accuracy. That table is a typical FDE deliverable."
     },
     "explain": "In your own words: when would you pick DistilBERT over RoBERTa?",
     "quiz": [
      {
       "q": "DistilBERT is...",
       "o": [
        "A translator",
        "A database",
        "A smaller, faster model distilled from BERT",
        "A larger BERT"
       ],
       "a": 2,
       "why": "Smaller means cheaper and faster, usually with some accuracy cost."
      },
      {
       "q": "RoBERTa is...",
       "o": [
        "A decoder",
        "A tokenizer",
        "A dataset",
        "BERT trained more carefully with more data"
       ],
       "a": 3,
       "why": "Same family, better training."
      },
      {
       "q": "GPT-2 is mainly a...",
       "o": [
        "Decoder for generating text",
        "Encoder for labeling",
        "Spell checker",
        "Image model"
       ],
       "a": 0,
       "why": "It writes text."
      },
      {
       "q": "BART combines...",
       "o": [
        "A database and a model",
        "An encoder and a decoder",
        "Two tokenizers",
        "Two languages only"
       ],
       "a": 1,
       "why": "Text in, text out."
      },
      {
       "q": "Best way to choose between models?",
       "o": [
        "Pick the newest",
        "Ask which is famous",
        "Test candidates on the client's own examples",
        "Pick the largest"
       ],
       "a": 2,
       "why": "Fit to the task and data beats reputation."
      }
     ],
     "cards": [
      [
       "DistilBERT",
       "Smaller, faster student of BERT."
      ],
      [
       "RoBERTa",
       "BERT with improved training."
      ],
      [
       "BART",
       "Encoder-decoder trained to repair corrupted text."
      ]
     ],
     "best": {
      "t": "Hugging Face LLM Course, Chapter 1: Transformer Architectures",
      "u": "https://huggingface.co/learn/llm-course/chapter1/6",
      "by": "Hugging Face",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "SZorAJ4I-sA",
       "t": "Transformers, explained: Understand the model behind GPT, BERT, and T5",
       "by": "Google Cloud Tech"
      }
     },
     "img": "media/lesson-cai2300c-5-7.jpg",
     "imgAlt": "Illustration for: Pretrained models compared",
     "refresh": "cai2300c.5_7"
    }
   ]
  },
  {
   "id": "llm",
   "title": "Using LLMs",
   "lanes": [
    "A"
   ],
   "sum": "Working with large language models: prompting, semantic search, RAG, fine-tuning and LoRA, and how to evaluate what a model writes.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Working with large language models: prompting, semantic search, RAG, fine-tuning and LoRA, and how to evaluate what a model writes."
     ]
    }
   ],
   "terms": [
    [
     "Zero-shot",
     "Task with no examples in the prompt."
    ],
    [
     "Few-shot",
     "Task with several examples in the prompt."
    ],
    [
     "Prompt",
     "The text you give a language model."
    ],
    [
     "Semantic search",
     "Search by meaning using embeddings."
    ],
    [
     "Top-k",
     "The k highest-scoring results."
    ],
    [
     "Vector store",
     "A place to keep and search embeddings."
    ],
    [
     "RAG",
     "Retrieve relevant text, then generate an answer from it."
    ],
    [
     "Chunk",
     "A passage cut from a document."
    ]
   ],
   "fde": "RAG plus a test set is the most common paid FDE build right now.",
   "res": [
    {
     "t": "Stanford CS224N: NLP with Deep Learning (course schedule)",
     "u": "https://web.stanford.edu/class/cs224n/",
     "s": "Stanford University",
     "tag": "Free"
    },
    {
     "t": "Speech and Language Processing, Chapter 11: Information Retrieval and RAG (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/11.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "Introducing retrieval augmented generation",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation",
     "s": "Claude Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Zero-shot prompting uses...",
     "o": [
      "A labeled dataset",
      "No examples",
      "One example",
      "Many examples"
     ],
     "a": 1,
     "why": "Only the task description."
    },
    {
     "q": "Semantic search compares...",
     "o": [
      "File size",
      "Dates",
      "Meaning, using embeddings",
      "Spelling only"
     ],
     "a": 2,
     "why": "Similar meaning, similar vectors."
    },
    {
     "q": "RAG stands for...",
     "o": [
      "Random answer generation",
      "Rapid access graph",
      "Ranked answer grouping",
      "Retrieval-augmented generation"
     ],
     "a": 3,
     "why": "Retrieve, then generate."
    }
   ],
   "teach": "Explain RAG and why it needs a test set, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Zero-shot, one-shot and few-shot prompting",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client has 50 product descriptions to sort into categories and no labeled data. With a large language model, you can often just <i>ask</i>. How many examples you put in the prompt has a name: <b>zero-shot</b> (none), <b>one-shot</b> (one), <b>few-shot</b> (a handful).",
     "learn": [
      {
       "h": "The three modes",
       "p": [
        "<b>Zero-shot</b>: describe the task only. <b>One-shot</b>: add one worked example. <b>Few-shot</b>: add several. Examples show the format and the boundary cases better than a description can."
       ],
       "ex": "Classify as billing, shipping or other.\nTicket: 'Where is my package?' → shipping\nTicket: 'You charged me twice.' → billing\nTicket: 'Do you sell gift cards?' →"
      },
      {
       "h": "Good habits",
       "list": [
        "Put the instruction first and the output format clearly (for example, 'answer with one word').",
        "Choose examples that cover the tricky cases, not only easy ones.",
        "Test the prompt on a set of real inputs you keep separate from the examples.",
        "Remember: the model isn't learning permanently; it only uses what's in the prompt."
       ]
      },
      {
       "h": "When prompting isn't enough",
       "p": [
        "If results are inconsistent or too costly at volume, move to a retrieval step (lesson 30) or fine-tuning (lesson 31)."
       ]
      }
     ],
     "worked": {
      "setup": "Turn the ticket-sorting job into a few-shot prompt.",
      "steps": [
       {
        "do": "State the task and allowed labels in one line.",
        "why": "The model needs the boundary."
       },
       {
        "do": "Add 2 to 5 labeled examples, including one hard one.",
        "why": "Examples set the format and edge cases."
       },
       {
        "do": "End with the new ticket and an empty label.",
        "why": "The model completes the pattern."
       }
      ],
      "result": "A prompt with task line, examples, and the new ticket last."
     },
     "turn": {
      "q": "A prompt that contains three solved examples before the real question is called ___-shot. (Type the word.)",
      "a": [
       "few",
       "few-shot",
       "fewshot"
      ],
      "hint": "Not zero, not one.",
      "sol": "Few-shot."
     },
     "field": {
      "client": "Fast prototypes on a client's data",
      "ask": "Prompting lets you show a working demo before any training. You then measure it on real examples and decide if it's good enough."
     },
     "explain": "In your own words: why does an example help more than a description?",
     "quiz": [
      {
       "q": "Zero-shot prompting uses...",
       "o": [
        "A labeled dataset",
        "No examples",
        "One example",
        "Many examples"
       ],
       "a": 1,
       "why": "Only the task description."
      },
      {
       "q": "Few-shot prompts include...",
       "o": [
        "A new model",
        "Only the answer",
        "Several worked examples",
        "No instructions"
       ],
       "a": 2,
       "why": "The examples show the pattern."
      },
      {
       "q": "Does the model permanently learn from prompt examples?",
       "o": [
        "Yes, forever",
        "Only on Tuesdays",
        "Yes, if you pay",
        "No, it only uses them in that prompt"
       ],
       "a": 3,
       "why": "The weights don't change."
      },
      {
       "q": "Good examples should include...",
       "o": [
        "Tricky cases",
        "Only easy cases",
        "Only one class",
        "Random text"
       ],
       "a": 0,
       "why": "Edge cases define the boundary."
      },
      {
       "q": "How should you judge a prompt?",
       "o": [
        "Count its words",
        "Test on real inputs kept apart from the examples",
        "Try one input",
        "Read it aloud"
       ],
       "a": 1,
       "why": "Same discipline as a test set."
      }
     ],
     "cards": [
      [
       "Zero-shot",
       "Task with no examples in the prompt."
      ],
      [
       "Few-shot",
       "Task with several examples in the prompt."
      ],
      [
       "Prompt",
       "The text you give a language model."
      ]
     ],
     "best": {
      "t": "Stanford CS224N: NLP with Deep Learning (course schedule)",
      "u": "https://web.stanford.edu/class/cs224n/",
      "by": "Stanford University",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in)."
     },
     "img": "media/lesson-cai2300c-6-1.jpg",
     "imgAlt": "Illustration for: Zero-shot, one-shot and few-shot prompting",
     "refresh": "cai2300c.6_1"
    },
    {
     "id": "6-2",
     "t": "Embeddings and semantic search",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A customer searches 'money back' and your keyword search finds nothing, because the policy says 'refund'. <b>Semantic search</b> compares <i>meaning</i>: turn the query and every document into embeddings, then return the documents with the highest cosine similarity.",
     "learn": [
      {
       "h": "The steps",
       "list": [
        "Embed every document once (and store the vectors).",
        "Embed the query when it arrives.",
        "Compute cosine similarity of the query with each document.",
        "Return the top results, called <b>top-k</b>."
       ]
      },
      {
       "h": "Strengths and traps",
       "p": [
        "It finds synonyms and paraphrases. But it can miss exact items like product codes or names, which keyword methods catch, so many systems combine both (lesson 30). The quality depends on the embedding model, so test it on the client's own questions."
       ],
       "ex": "query = (1,0,1)\n'refund policy' (1,0,1) → 1.00\n'shipping'      (1,1,0) → 0.50\n'hours'         (0,1,0) → 0.00"
      }
     ],
     "worked": {
      "setup": "Rank three documents for query (1,0,1) using the toy cosines above.",
      "steps": [
       {
        "do": "Compute each cosine: 1.00, 0.50, 0.00.",
        "why": "Same method as lesson 7."
       },
       {
        "do": "Sort high to low.",
        "why": "Higher means more similar."
       },
       {
        "do": "Top-1 is 'refund policy'.",
        "why": "Best match."
       }
      ],
      "result": "refund policy, then shipping, then hours."
     },
     "turn": {
      "q": "Query = (1,0). Doc A = (1,0). Doc B = (1,1). Which is more similar to the query by cosine, A or B? (Type A or B.)",
      "a": [
       "a"
      ],
      "hint": "A points exactly where the query points.",
      "sol": "A: cosine 1.0, versus about 0.71 for B."
     },
     "field": {
      "client": "Search over a client's policies, manuals and tickets",
      "ask": "This is the retrieval half of RAG and one of the first things clients ask for. Most of the quality work is testing the questions that fail."
     },
     "explain": "In your own words: why can semantic search miss an exact product code?",
     "quiz": [
      {
       "q": "Semantic search compares...",
       "o": [
        "File size",
        "Dates",
        "Meaning, using embeddings",
        "Spelling only"
       ],
       "a": 2,
       "why": "Similar meaning, similar vectors."
      },
      {
       "q": "Top-k means...",
       "o": [
        "The k worst",
        "k languages",
        "k words",
        "The k best-matching results"
       ],
       "a": 3,
       "why": "For example top-3."
      },
      {
       "q": "Why embed documents ahead of time?",
       "o": [
        "So only the query needs embedding at search time",
        "To save disk space",
        "Documents change often",
        "Queries are longer"
       ],
       "a": 0,
       "why": "Speed."
      },
      {
       "q": "Which can semantic search miss?",
       "o": [
        "Long questions",
        "Exact codes and rare names",
        "Synonyms",
        "Paraphrases"
       ],
       "a": 1,
       "why": "Keyword search handles exact strings."
      },
      {
       "q": "A good way to check a search system?",
       "o": [
        "Count its documents",
        "Read the code",
        "Run the client's real questions and see if the right document appears",
        "Check it looks fast"
       ],
       "a": 2,
       "why": "Measure on real questions."
      }
     ],
     "cards": [
      [
       "Semantic search",
       "Search by meaning using embeddings."
      ],
      [
       "Top-k",
       "The k highest-scoring results."
      ],
      [
       "Vector store",
       "A place to keep and search embeddings."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 11: Information Retrieval and RAG (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/11.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "gl1r1XV0SLw",
       "t": "What is a Vector Database? Powering Semantic Search",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-6-2.jpg",
     "imgAlt": "Illustration for: Embeddings and semantic search",
     "refresh": "cai2300c.6_2"
    },
    {
     "id": "6-3",
     "t": "RAG: chunking, retrieval, BM25 vs vectors",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Building",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "A language model doesn't know your client's refund policy and may invent one. <b>Retrieval-augmented generation (RAG)</b> fixes that: find the relevant passages, put them in the prompt, and tell the model to answer only from them. It's the most common thing an FDE builds.",
     "learn": [
      {
       "h": "The pipeline",
       "list": [
        "<b>Chunk</b>: split documents into passages (for example 300 to 500 words, sometimes with overlap).",
        "<b>Index</b>: embed each chunk (and/or build a keyword index).",
        "<b>Retrieve</b>: find the top few chunks for the question.",
        "<b>Generate</b>: prompt the model with the question and chunks; require citations and 'I don't know' when the chunks don't answer."
       ]
      },
      {
       "h": "BM25 versus vectors",
       "p": [
        "<b>BM25</b> is a keyword-scoring method that rewards rare matching words (a relative of TF-IDF). It's great for exact terms. <b>Vector search</b> finds paraphrases. Combining both is common (<b>hybrid search</b>)."
       ]
      },
      {
       "h": "Chunk sizes",
       "p": [
        "Too big: irrelevant text dilutes the answer and costs more. Too small: a passage loses its context. Overlap repeats a bit at the boundaries so a sentence isn't cut from what explains it. Test, don't guess."
       ],
       "ex": "2,000 words, chunk 500, overlap 100 → step 400 → starts at 0, 400, 800, 1200, 1600 → 5 chunks (the last one short)"
      }
     ],
     "worked": {
      "setup": "Count chunks for a 2,000-word document with chunk size 500 and no overlap.",
      "steps": [
       {
        "do": "2,000 / 500 = 4.",
        "why": "No overlap, so each chunk covers new text."
       },
       {
        "do": "With 100 overlap, each step is 400, giving 5 chunks.",
        "why": "More chunks, but fewer cut-off ideas."
       }
      ],
      "result": "4 chunks (no overlap), 5 chunks (overlap 100)."
     },
     "turn": {
      "q": "A 1,000-word document, chunk size 250, no overlap. How many chunks? (Type the number.)",
      "a": [
       "4"
      ],
      "hint": "1000 divided by 250.",
      "sol": "4."
     },
     "field": {
      "client": "The client docs assistant",
      "ask": "This is your capstone, and a staple FDE project: answers from the client's own documents with sources, plus a measured test."
     },
     "explain": "In your own words: why do we require the model to cite chunks and say 'I don't know'?",
     "quiz": [
      {
       "q": "RAG stands for...",
       "o": [
        "Random answer generation",
        "Rapid access graph",
        "Ranked answer grouping",
        "Retrieval-augmented generation"
       ],
       "a": 3,
       "why": "Retrieve, then generate."
      },
      {
       "q": "Why chunk documents?",
       "o": [
        "To retrieve only the relevant passages",
        "To translate them",
        "To compress them",
        "To hide them"
       ],
       "a": 0,
       "why": "Whole documents are too big to send."
      },
      {
       "q": "BM25 is good at...",
       "o": [
        "Audio",
        "Exact keyword matches",
        "Image search",
        "Paraphrases only"
       ],
       "a": 1,
       "why": "A keyword scoring method."
      },
      {
       "q": "Hybrid search means...",
       "o": [
        "Two languages",
        "Two clients",
        "Using keyword and vector search together",
        "Using two models for writing"
       ],
       "a": 2,
       "why": "Each covers the other's blind spots."
      },
      {
       "q": "What should the prompt require?",
       "o": [
        "Answer from memory",
        "Always answer",
        "Write long answers",
        "Answer only from the chunks and cite them"
       ],
       "a": 3,
       "why": "Grounding reduces invented answers."
      }
     ],
     "cards": [
      [
       "RAG",
       "Retrieve relevant text, then generate an answer from it."
      ],
      [
       "Chunk",
       "A passage cut from a document."
      ],
      [
       "BM25",
       "A keyword-based scoring method."
      ],
      [
       "Hybrid search",
       "Keyword plus vector search."
      ]
     ],
     "best": {
      "t": "Introducing retrieval augmented generation",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "T-D1OfcDW1M",
       "t": "What is Retrieval-Augmented Generation (RAG)?",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-6-3.jpg",
     "imgAlt": "Illustration for: RAG: chunking, retrieval, BM25 vs vectors",
     "refresh": "cai2300c.6_3"
    },
    {
     "id": "6-4",
     "t": "Fine-tuning ideas and LoRA",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client wants the assistant to always write in their company style. Prompts help, but at some point you might adjust the model itself. <b>Fine-tuning</b> continues training a pretrained model on your examples. <b>LoRA</b> does it cheaply by training only small add-on matrices.",
     "learn": [
      {
       "h": "Full versus parameter-efficient",
       "p": [
        "Full fine-tuning updates every weight, which needs lots of memory and storage per copy. <b>LoRA (low-rank adaptation)</b> freezes the original weights and trains two small matrices per layer whose product is added to the original. Far fewer numbers are trained."
       ],
       "ex": "One weight matrix is 1000 × 1000 = 1,000,000 numbers.\nLoRA with rank 8: 1000×8 + 8×1000 = 16,000 numbers (1.6%)"
      },
      {
       "h": "When to choose what",
       "list": [
        "Format, tone and fixed style: try prompting and examples first.",
        "Facts that change (policies, prices): use retrieval, not training.",
        "Narrow, repeated task at high volume where a small model must match a big one: fine-tuning may pay off.",
        "Always keep a held-out test set to confirm the tuned model is actually better."
       ]
      }
     ],
     "worked": {
      "setup": "How many numbers does LoRA train for a 1,000 × 1,000 matrix at rank 8?",
      "steps": [
       {
        "do": "First small matrix: 1000 × 8 = 8,000.",
        "why": "Tall and thin."
       },
       {
        "do": "Second: 8 × 1000 = 8,000.",
        "why": "Short and wide."
       },
       {
        "do": "Total: 16,000 versus 1,000,000.",
        "why": "About 1.6% of the full matrix."
       }
      ],
      "result": "16,000 numbers."
     },
     "turn": {
      "q": "A 500 × 500 matrix with LoRA rank 4. How many numbers are trained? (Type the number.)",
      "a": [
       "4000",
       "4,000"
      ],
      "hint": "500×4 plus 4×500.",
      "sol": "2,000 + 2,000 = 4,000."
     },
     "field": {
      "client": "Advising on tune-or-not",
      "ask": "Clients often ask for fine-tuning when retrieval or better prompts would do. Knowing the tradeoffs saves them money and weeks."
     },
     "explain": "In your own words: for each case, say whether you would reach for prompting, retrieval or fine-tuning, and why: (1) changing prices, (2) a strict output format, (3) a very high volume narrow task.",
     "quiz": [
      {
       "q": "Fine-tuning means...",
       "o": [
        "Continuing training on your examples",
        "Writing a longer prompt",
        "Deleting weights",
        "Retrieving documents"
       ],
       "a": 0,
       "why": "It changes the model's weights."
      },
      {
       "q": "LoRA trains...",
       "o": [
        "Nothing",
        "Small add-on matrices while the original stays frozen",
        "All weights",
        "Only the tokenizer"
       ],
       "a": 1,
       "why": "Far fewer parameters."
      },
      {
       "q": "For information that changes weekly, use...",
       "o": [
        "A bigger model",
        "Lowercasing",
        "Retrieval",
        "Fine-tuning every week"
       ],
       "a": 2,
       "why": "Retrieval reads current documents."
      },
      {
       "q": "Before adopting a tuned model, you should...",
       "o": [
        "Trust it",
        "Delete the old model",
        "Skip testing",
        "Compare it to the untuned model on a test set"
       ],
       "a": 3,
       "why": "Prove it's better."
      },
      {
       "q": "Why is LoRA cheaper?",
       "o": [
        "It trains far fewer numbers",
        "It uses smaller text",
        "It skips data",
        "It uses no GPU"
       ],
       "a": 0,
       "why": "1.6% of the matrix in the example."
      }
     ],
     "cards": [
      [
       "Fine-tuning",
       "Further training of a pretrained model on your data."
      ],
      [
       "LoRA",
       "Training small low-rank add-ons instead of all weights."
      ],
      [
       "Parameter",
       "A learned number in the model."
      ]
     ],
     "best": {
      "t": "Stanford CME295: Transformers & LLMs (syllabus)",
      "u": "https://cme295.stanford.edu/syllabus/",
      "by": "Stanford University",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in).",
      "yt": {
       "id": "00Q0G84kq3M",
       "t": "RAG vs. Fine Tuning",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-6-4.jpg",
     "imgAlt": "Illustration for: Fine-tuning ideas and LoRA",
     "refresh": "cai2300c.6_4"
    },
    {
     "id": "6-5",
     "t": "Evaluating LLM output",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A demo looked great, then the client's first real question got a confident wrong answer. You can't improve what you don't measure. <b>Evaluation</b> means running the system on a fixed set of test questions and scoring the results the same way every time.",
     "learn": [
      {
       "h": "Build the test set",
       "p": [
        "Collect 20 to 50 real questions with known good answers, covering easy ones, hard ones, and ones the documents can't answer (the system should say 'I don't know'). Keep them fixed so you can compare versions."
       ]
      },
      {
       "h": "Ways to score",
       "list": [
        "<b>Exact checks</b>: right label, right number, right source cited.",
        "<b>pass@k</b>: if the system tries k times, did at least one succeed? With success chance p each try, pass@k = 1 − (1 − p)^k. Common for code.",
        "<b>LLM-as-judge</b>: another model grades the answers against a rubric. Fast, but check it against human grades; known pitfalls include favoring longer or first-listed answers."
       ]
      },
      {
       "h": "Report honestly",
       "p": [
        "Report the number, the test set size, and examples of failures. A score on 10 questions is a hint, not a guarantee."
       ]
      }
     ],
     "worked": {
      "setup": "A system answers 17 of 20 test questions correctly. Another try: success chance 0.5 per attempt, 2 attempts. Compute both.",
      "steps": [
       {
        "do": "Accuracy: 17 / 20 = 0.85.",
        "why": "Right answers divided by questions."
       },
       {
        "do": "pass@2: 1 − (1 − 0.5)^2.",
        "why": "Chance that at least one of two attempts works."
       },
       {
        "do": "= 1 − 0.25 = 0.75.",
        "why": "Computed."
       }
      ],
      "result": "85% accuracy; pass@2 = 0.75."
     },
     "turn": {
      "q": "Success chance per try is 0.2. What is pass@2? (Type the decimal.)",
      "a": [
       "0.36",
       ".36",
       "36%"
      ],
      "hint": "1 − (1 − 0.2)^2 = 1 − 0.8^2.",
      "sol": "0.8 × 0.8 = 0.64, so 1 − 0.64 = 0.36."
     },
     "field": {
      "client": "The scorecard you hand a client",
      "ask": "A short evaluation report with failures shown is what turns 'trust me' into a deliverable. It's also how you prove a change helped."
     },
     "explain": "In your own words: why should a test set include questions the documents can't answer?",
     "quiz": [
      {
       "q": "A test set should be...",
       "o": [
        "Written by the model alone",
        "Fixed, so versions can be compared",
        "Changed every run",
        "Only easy questions"
       ],
       "a": 1,
       "why": "Consistency makes comparisons fair."
      },
      {
       "q": "pass@k with p = 0.5 and k = 3 is...",
       "o": [
        "0.125",
        "1.5",
        "0.875",
        "0.5"
       ],
       "a": 2,
       "why": "1 − 0.5^3 = 0.875."
      },
      {
       "q": "An LLM judge should be checked against...",
       "o": [
        "Itself",
        "The prompt",
        "A bigger font",
        "Human grades"
       ],
       "a": 3,
       "why": "Verify the judge."
      },
      {
       "q": "Why include unanswerable questions?",
       "o": [
        "To check the system says 'I don't know'",
        "To make the set bigger",
        "To confuse users",
        "They are easy"
       ],
       "a": 0,
       "why": "Inventing answers is a failure."
      },
      {
       "q": "A score on 10 questions is...",
       "o": [
        "Useless",
        "A weak hint, not a guarantee",
        "Proof",
        "Perfect"
       ],
       "a": 1,
       "why": "Small samples are noisy."
      }
     ],
     "cards": [
      [
       "Evaluation",
       "Scoring a system on a fixed test set."
      ],
      [
       "pass@k",
       "Chance that at least one of k tries succeeds."
      ],
      [
       "LLM-as-judge",
       "Using a model to grade outputs."
      ]
     ],
     "best": {
      "t": "A typical eval workflow",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/a-typical-eval-workflow",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "trfUBIDeI1Y",
       "t": "LLM as a Judge: Scaling AI Evaluation Strategies",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-cai2300c-6-5.jpg",
     "imgAlt": "Illustration for: Evaluating LLM output",
     "refresh": "cai2300c.6_5"
    }
   ]
  },
  {
   "id": "chat",
   "title": "Chatbots and ethics",
   "lanes": [
    "A"
   ],
   "sum": "Building and shipping a chatbot, from a simple similarity bot to a deployed demo, and the ethics of bias, privacy and hallucination.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Building and shipping a chatbot, from a simple similarity bot to a deployed demo, and the ethics of bias, privacy and hallucination."
     ]
    }
   ],
   "terms": [
    [
     "Retrieval-based chatbot",
     "Chooses a stored reply by similarity."
    ],
    [
     "Generative chatbot",
     "Writes replies with a language model."
    ],
    [
     "Threshold",
     "Minimum score to accept a match."
    ],
    [
     "Deployment",
     "Running software where its users can reach it."
    ],
    [
     "Environment variable",
     "A setting kept outside the code, such as a key."
    ],
    [
     "Rate limit",
     "A cap on how often something can be called."
    ],
    [
     "Bias",
     "Systematic unfairness inherited from data or design."
    ],
    [
     "PII",
     "Personally identifiable information."
    ]
   ],
   "fde": "Deploying is the easy half. Explaining limits and privacy to the client is the half that keeps the contract.",
   "res": [
    {
     "t": "Speech and Language Processing, Chapter 11: Information Retrieval and RAG (PDF)",
     "u": "https://web.stanford.edu/~jurafsky/slp3/11.pdf",
     "s": "Jurafsky and Martin, Speech and Language Processing",
     "tag": "Free"
    },
    {
     "t": "Gradio: Quickstart",
     "u": "https://gradio.app/guides/quickstart",
     "s": "Gradio",
     "tag": "Free"
    },
    {
     "t": "Hugging Face LLM Course, Chapter 1: Bias and limitations",
     "u": "https://huggingface.co/learn/llm-course/chapter1/9",
     "s": "Hugging Face",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A rule-based chatbot...",
     "o": [
      "Learns from the internet",
      "Needs no rules",
      "Answers with fixed replies when patterns match",
      "Writes new text"
     ],
     "a": 2,
     "why": "Predictable but narrow."
    },
    {
     "q": "Gradio and Streamlit are used to...",
     "o": [
      "Train models",
      "Tokenize text",
      "Translate",
      "Put a simple web interface around Python code"
     ],
     "a": 3,
     "why": "Fast demos and internal tools."
    },
    {
     "q": "A hallucination is...",
     "o": [
      "Fluent output that is false or unsupported",
      "A spelling error",
      "A slow response",
      "An empty reply"
     ],
     "a": 0,
     "why": "It sounds right but isn't."
    }
   ],
   "teach": "Explain to a client why a chatbot can sound sure and still be wrong, in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Chatbot types and a cosine-similarity chatbot",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Building",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "'Build us a chatbot' can mean three very different things. Naming the type first sets the price, the risk and the timeline. The class builds the simplest useful one: a bot that answers by finding the most similar FAQ question.",
     "learn": [
      {
       "h": "Three types",
       "list": [
        "<b>Rule-based</b>: if the message matches a pattern, give a fixed reply. Predictable, narrow.",
        "<b>Retrieval-based</b>: pick the best reply from a stored list by similarity. Safe, since every reply was written by a person.",
        "<b>Generative</b>: a language model writes the reply. Flexible, but can invent things, so it needs grounding (RAG) and testing."
       ]
      },
      {
       "h": "The cosine FAQ bot",
       "p": [
        "Store each FAQ question as a vector. When a message arrives, clean it, vectorize it the same way, compute cosine similarity against every FAQ question, and return the answer for the highest score. Add a <b>threshold</b>: if the best score is too low, say 'I'm not sure' and hand off to a person."
       ],
       "ex": "FAQ: 'refund policy', 'open hours', 'shipping time'\nuser: 'when are your open hours' → after cleaning: 'open hours'\ncosines: 0, 1.0, 0 → answer the 'open hours' entry"
      }
     ],
     "worked": {
      "setup": "User asks 'what is your policy for refund'. After removing common words the message is 'policy refund'. Which FAQ wins?",
      "steps": [
       {
        "do": "Vectorize 'policy refund' and each FAQ over the vocabulary (refund, policy, hours, open, shipping, time).",
        "why": "Same vocabulary for all."
       },
       {
        "do": "Cosines: refund policy = 1.0, open hours = 0, shipping time = 0.",
        "why": "Word order is ignored."
       },
       {
        "do": "Pick the highest and check it passes the threshold, say 0.5.",
        "why": "1.0 is above 0.5, so answer."
       }
      ],
      "result": "Answer with the 'refund policy' entry."
     },
     "turn": {
      "q": "A user message has cosine 0.9 with the 'open hours' FAQ and 0.1 with the others. Which FAQ does the bot answer with? (Type the FAQ name.)",
      "a": [
       "open hours",
       "openhours"
      ],
      "hint": "The highest cosine wins.",
      "sol": "open hours."
     },
     "field": {
      "client": "Scoping the chatbot a client asked for",
      "ask": "Naming the type early prevents a prototype for one thing being sold as another. Retrieval-first is often the safest starting point for a business."
     },
     "explain": "In your own words: why add a similarity threshold to a retrieval chatbot?",
     "quiz": [
      {
       "q": "A rule-based chatbot...",
       "o": [
        "Learns from the internet",
        "Needs no rules",
        "Answers with fixed replies when patterns match",
        "Writes new text"
       ],
       "a": 2,
       "why": "Predictable but narrow."
      },
      {
       "q": "A retrieval-based chatbot...",
       "o": [
        "Invents answers",
        "Translates",
        "Only works in English",
        "Picks the best stored reply"
       ],
       "a": 3,
       "why": "Every reply was written by a person."
      },
      {
       "q": "A generative chatbot's main risk is...",
       "o": [
        "Inventing wrong but confident answers",
        "Being too safe",
        "Having no replies",
        "Being too predictable"
       ],
       "a": 0,
       "why": "It writes new text."
      },
      {
       "q": "A threshold lets the bot say...",
       "o": [
        "Nothing ever",
        "'I'm not sure' when no FAQ matches well",
        "Hello",
        "Goodbye"
       ],
       "a": 1,
       "why": "Low similarity means no good match."
      },
      {
       "q": "The same cleaning must be applied to...",
       "o": [
        "Only the user",
        "Neither",
        "FAQ questions and the user message",
        "Only the FAQ"
       ],
       "a": 2,
       "why": "Otherwise the vectors don't match."
      }
     ],
     "cards": [
      [
       "Retrieval-based chatbot",
       "Chooses a stored reply by similarity."
      ],
      [
       "Generative chatbot",
       "Writes replies with a language model."
      ],
      [
       "Threshold",
       "Minimum score to accept a match."
      ]
     ],
     "best": {
      "t": "Speech and Language Processing, Chapter 11: Information Retrieval and RAG (PDF)",
      "u": "https://web.stanford.edu/~jurafsky/slp3/11.pdf",
      "by": "Jurafsky and Martin, Speech and Language Processing",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-7-1.jpg",
     "imgAlt": "Illustration for: Chatbot types and a cosine-similarity chatbot",
     "refresh": "cai2300c.7_1"
    },
    {
     "id": "7-2",
     "t": "Deploying a chatbot",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Building",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A chatbot on your laptop isn't a deliverable. <b>Deploying</b> means running it somewhere a client's team or customers can reach, safely, with a way to see what happened. Class asks you to deploy one; clients ask you to keep it running.",
     "learn": [
      {
       "h": "Checklist",
       "list": [
        "Wrap the logic in one function: message in, reply out.",
        "Add a simple interface. <b>Gradio</b> and <b>Streamlit</b> are Python tools that make a web page for a function in a few lines.",
        "Keep <b>secrets</b> (API keys) out of the code: read them from environment variables, and never commit them to GitHub.",
        "<b>Log</b> each question, the reply and the sources, without storing private data you don't need.",
        "Add basic limits: input length, rate limits, and a fallback message on errors.",
        "Know the <b>cost</b>: tokens per chat × chats per day × days, times the provider's current price."
       ]
      },
      {
       "h": "Estimating usage",
       "p": [
        "Do the math in tokens first, then multiply by the price on the provider's own pricing page the day you quote. Prices change, so never hard-code one in a plan."
       ],
       "ex": "1,000 chats/day × 800 tokens × 30 days = 24,000,000 tokens/month"
      }
     ],
     "worked": {
      "setup": "Estimate monthly tokens: 500 chats a day, 600 tokens per chat, 30 days.",
      "steps": [
       {
        "do": "500 × 600 = 300,000 tokens a day.",
        "why": "Per day."
       },
       {
        "do": "× 30 = 9,000,000 tokens a month.",
        "why": "Per month."
       },
       {
        "do": "Multiply by the provider's current price per token on quote day.",
        "why": "Never guess a price."
       }
      ],
      "result": "9,000,000 tokens per month before price."
     },
     "turn": {
      "q": "200 chats a day, 500 tokens each, 30 days. How many tokens a month? (Type the number.)",
      "a": [
       "3000000",
       "3,000,000",
       "3 million"
      ],
      "hint": "200 × 500 × 30.",
      "sol": "100,000 a day × 30 = 3,000,000."
     },
     "field": {
      "client": "Handing a working bot to a client",
      "ask": "The checklist is the difference between a demo and something a client can run. Secrets and logging mistakes are the most common embarrassing ones."
     },
     "explain": "In your own words: why must API keys never be saved in the code you push to GitHub?",
     "quiz": [
      {
       "q": "Gradio and Streamlit are used to...",
       "o": [
        "Train models",
        "Tokenize text",
        "Translate",
        "Put a simple web interface around Python code"
       ],
       "a": 3,
       "why": "Fast demos and internal tools."
      },
      {
       "q": "Where should API keys live?",
       "o": [
        "Environment variables, not in code",
        "In the README",
        "In a public repo",
        "In the prompt"
       ],
       "a": 0,
       "why": "Code gets shared; secrets must not."
      },
      {
       "q": "Why log questions and replies?",
       "o": [
        "To avoid testing",
        "To see failures and improve the bot",
        "To slow it down",
        "To impress users"
       ],
       "a": 1,
       "why": "Logs show what went wrong."
      },
      {
       "q": "A monthly token estimate is...",
       "o": [
        "Words ÷ 2",
        "Price only",
        "Tokens per chat × chats per day × days",
        "Chats ÷ days"
       ],
       "a": 2,
       "why": "Then multiply by price."
      },
      {
       "q": "Why not hard-code prices in a plan?",
       "o": [
        "Prices are secret",
        "They never change",
        "Models are free",
        "Prices change"
       ],
       "a": 3,
       "why": "Check the provider's current page."
      }
     ],
     "cards": [
      [
       "Deployment",
       "Running software where its users can reach it."
      ],
      [
       "Environment variable",
       "A setting kept outside the code, such as a key."
      ],
      [
       "Rate limit",
       "A cap on how often something can be called."
      ]
     ],
     "best": {
      "t": "Gradio: Quickstart",
      "u": "https://gradio.app/guides/quickstart",
      "by": "Gradio",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-7-2.jpg",
     "imgAlt": "Illustration for: Deploying a chatbot",
     "refresh": "cai2300c.7_2"
    },
    {
     "id": "7-3",
     "t": "Ethics: bias, privacy and hallucination",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Applied AI",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A hiring assistant that quietly ranks men higher, a chatbot that repeats a customer's phone number to someone else, an answer that cites a policy that doesn't exist: three real failure types. Language models learn from human text, so they inherit its problems. The class covers the ethics of language models, and clients will hold you responsible.",
     "learn": [
      {
       "h": "Bias",
       "p": [
        "If the training text treats groups differently, the model can too. Check results across groups on your test set, not only the overall score. Hugging Face's course page on bias and limitations shows examples with real models."
       ]
      },
      {
       "h": "Privacy",
       "p": [
        "Client data may contain names, health, money and other private details. Collect only what you need, remove or mask the rest, keep it out of logs and prompts you don't control, and follow the client's rules and the law that applies to them."
       ]
      },
      {
       "h": "Hallucination",
       "p": [
        "A <b>hallucination</b> is fluent output that is false or unsupported. Reduce it with retrieval and citations, an 'I don't know' option, and human review for high-stakes answers. You can't reduce it to zero, so say so."
       ]
      },
      {
       "h": "A frame to use",
       "p": [
        "NIST's AI Risk Management Framework is a free official guide for thinking about AI risks in organizations. Read its page heading first to confirm what you opened."
       ]
      }
     ],
     "worked": {
      "setup": "A bot tells a customer, 'Our refund window is 90 days.' The policy says 30. Name the problem and a fix.",
      "steps": [
       {
        "do": "The answer is fluent but unsupported by the documents.",
        "why": "That's a hallucination."
       },
       {
        "do": "Fix: retrieve the policy, answer only from it, show the source.",
        "why": "Grounding."
       },
       {
        "do": "Add a test question about the refund window to the evaluation set.",
        "why": "So it can't quietly come back."
       }
      ],
      "result": "Hallucination; fix with retrieval, citation and a regression test."
     },
     "turn": {
      "q": "A model invents a legal case that doesn't exist. What is this failure called? (Type one word.)",
      "a": [
       "hallucination",
       "hallucinating"
      ],
      "hint": "Fluent but false.",
      "sol": "Hallucination."
     },
     "field": {
      "client": "Risk conversations with clients",
      "ask": "Clients rarely ask about bias until something goes wrong. Raising it early, with a test, builds trust and protects them."
     },
     "explain": "In your own words: pick one of bias, privacy or hallucination and describe a client scenario and what you would do.",
     "quiz": [
      {
       "q": "A hallucination is...",
       "o": [
        "Fluent output that is false or unsupported",
        "A spelling error",
        "A slow response",
        "An empty reply"
       ],
       "a": 0,
       "why": "It sounds right but isn't."
      },
      {
       "q": "Which helps reduce hallucinations?",
       "o": [
        "Deleting tests",
        "Retrieval with citations",
        "Higher temperature",
        "Longer prompts only"
       ],
       "a": 1,
       "why": "Grounding in documents."
      },
      {
       "q": "To check for bias you should...",
       "o": [
        "Ask the model",
        "Skip testing",
        "Compare results across groups",
        "Check the average only"
       ],
       "a": 2,
       "why": "Averages hide group differences."
      },
      {
       "q": "A privacy habit is to...",
       "o": [
        "Keep everything",
        "Share logs freely",
        "Paste data into any tool",
        "Collect only the data you need"
       ],
       "a": 3,
       "why": "Less data, less risk."
      },
      {
       "q": "Can hallucination be reduced to zero?",
       "o": [
        "No, so plan for it",
        "Yes, always",
        "Yes, with temperature 0",
        "Yes, with a bigger prompt"
       ],
       "a": 0,
       "why": "Be honest with clients about this."
      }
     ],
     "cards": [
      [
       "Bias",
       "Systematic unfairness inherited from data or design."
      ],
      [
       "PII",
       "Personally identifiable information."
      ],
      [
       "Hallucination",
       "Fluent but false or unsupported output."
      ]
     ],
     "best": {
      "t": "Hugging Face LLM Course, Chapter 1: Bias and limitations",
      "u": "https://huggingface.co/learn/llm-course/chapter1/9",
      "by": "Hugging Face",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-cai2300c-7-3.jpg",
     "imgAlt": "Illustration for: Ethics: bias, privacy and hallucination",
     "refresh": "cai2300c.7_3"
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone",
   "lanes": [
    "A"
   ],
   "sum": "The capstone: plan, build and test a document search assistant for a real or realistic client, and write the report.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "The capstone: plan, build and test a document search assistant for a real or realistic client, and write the report."
     ]
    }
   ],
   "terms": [
    [
     "Scope",
     "What the project will and won't do."
    ],
    [
     "Done means",
     "The measurable finish line."
    ],
    [
     "Citation",
     "A pointer from a claim to its source text."
    ],
    [
     "Top-k retrieval",
     "Fetching the k best chunks."
    ],
    [
     "Hit rate",
     "Share of questions where the right source was retrieved."
    ],
    [
     "Failure analysis",
     "Studying wrong answers to find causes."
    ]
   ],
   "fde": "A working assistant with a test set and a cost estimate is portfolio proof of the whole FDE loop.",
   "res": [
    {
     "t": "Huyen, AI Engineering (O'Reilly) (book, may need a subscription)",
     "u": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
     "s": "Chip Huyen",
     "tag": "Paywalled book"
    },
    {
     "t": "Text chunking strategies",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/text-chunking-strategies",
     "s": "Claude Academy",
     "tag": "Free"
    },
    {
     "t": "Running the eval",
     "u": "https://academy.claude.com/courses/building-with-the-claude-api/running-the-eval",
     "s": "Claude Academy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Why write example questions first?",
     "o": [
      "They make the plan longer",
      "Clients like lists",
      "They replace documents",
      "They define what the assistant must do and become your test set"
     ],
     "a": 3,
     "why": "Real questions drive the whole build."
    },
    {
     "q": "Which do you check first when an answer is wrong?",
     "o": [
      "The retrieved chunks",
      "The font",
      "The tokenizer",
      "The temperature"
     ],
     "a": 0,
     "why": "No answer can be right without the right chunk."
    },
    {
     "q": "Retrieval hit rate measures...",
     "o": [
      "Typing errors",
      "How often the right source is in the top results",
      "Speed",
      "Cost"
     ],
     "a": 1,
     "why": "Retrieval quality."
    }
   ],
   "teach": "Walk a client through your test-set results in 5 sentences, including one failure.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Plan the client-document search assistant",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "FDE Craft",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Your capstone: a search assistant over a real client's documents (for example, a gallery's catalog), with sources and a measured test. Most capstones fail from planning mistakes, so this lesson plans first and writes no code.",
     "learn": [
      {
       "h": "Plan on one page",
       "list": [
        "<b>Who</b> asks and <b>what</b> they ask (write 10 real example questions).",
        "<b>Documents</b>: how many, what format, who owns them, anything private.",
        "<b>Done means</b>: for example, 80% of test questions answered right with the correct source, and 'I don't know' on questions with no answer.",
        "<b>Risks</b>: wrong answers, private data, cost.",
        "<b>Out of scope</b>: what you will not build."
       ]
      },
      {
       "h": "Size the job",
       "p": [
        "Estimate chunks: total words ÷ chunk size. 40 PDFs averaging 5,000 words is 200,000 words; at 500 words per chunk that's 400 chunks. Small enough to build fast and test by hand."
       ]
      }
     ],
     "worked": {
      "setup": "A client has 40 PDFs averaging 5,000 words. Chunk size 500, no overlap. How many chunks?",
      "steps": [
       {
        "do": "Total words: 40 × 5,000 = 200,000.",
        "why": "All text."
       },
       {
        "do": "Chunks: 200,000 / 500 = 400.",
        "why": "Divide by chunk size."
       }
      ],
      "result": "About 400 chunks."
     },
     "turn": {
      "q": "20 documents averaging 3,000 words each, chunk size 500, no overlap. How many chunks? (Type the number.)",
      "a": [
       "120"
      ],
      "hint": "20 × 3,000 first.",
      "sol": "60,000 / 500 = 120."
     },
     "field": {
      "client": "Scoping with a real client",
      "ask": "A written 'done means' is what protects you and the client. It's also your portfolio story."
     },
     "explain": "In your own words: write a one-paragraph 'done means' for your capstone.",
     "quiz": [
      {
       "q": "Why write example questions first?",
       "o": [
        "They make the plan longer",
        "Clients like lists",
        "They replace documents",
        "They define what the assistant must do and become your test set"
       ],
       "a": 3,
       "why": "Real questions drive the whole build."
      },
      {
       "q": "'Done means' should be...",
       "o": [
        "Measurable",
        "Vague",
        "Secret",
        "Optional"
       ],
       "a": 0,
       "why": "A number you can check."
      },
      {
       "q": "A document owner and privacy check come...",
       "o": [
        "Only if asked",
        "Before any data is used",
        "After launch",
        "Never"
       ],
       "a": 1,
       "why": "Permission first."
      },
      {
       "q": "Chunks for 100,000 words at 500 each (no overlap)?",
       "o": [
        "500",
        "50",
        "200",
        "20"
       ],
       "a": 2,
       "why": "100,000 / 500."
      },
      {
       "q": "'Out of scope' helps by...",
       "o": [
        "Adding features",
        "Hiding risks",
        "Cutting tests",
        "Stopping scope creep"
       ],
       "a": 3,
       "why": "Say what you won't do."
      }
     ],
     "cards": [
      [
       "Scope",
       "What the project will and won't do."
      ],
      [
       "Done means",
       "The measurable finish line."
      ]
     ],
     "best": {
      "t": "Huyen, AI Engineering (O'Reilly) (book, may need a subscription)",
      "u": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
      "by": "Chip Huyen",
      "tag": "Paywalled book",
      "s": "Official page for this topic (course page, starts partway in)."
     },
     "img": "media/lesson-cai2300c-8-1.jpg",
     "imgAlt": "Illustration for: Plan the client-document search assistant",
     "refresh": "cai2300c.8_1"
    },
    {
     "id": "8-2",
     "t": "Build retrieval and answers with citations",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "FDE Craft",
     "lanes": [
      "A"
     ],
     "mins": 45,
     "why": "Now build it: load the documents, chunk, embed, retrieve the top few chunks, ask the model to answer only from them, and show the sources. The part that makes it a client deliverable, not a toy, is the citation.",
     "learn": [
      {
       "h": "The build",
       "list": [
        "Load text from the documents and keep each chunk's source name and page.",
        "Chunk with a size you can defend, and test two sizes.",
        "Embed chunks and store them (a list and a file is fine for 400 chunks).",
        "For a question, retrieve top 3, build a prompt: the rules, the chunks labeled [1], [2], [3], then the question.",
        "Prompt rules: answer only from the chunks; cite like [1]; if the chunks don't answer, say 'I don't know.'",
        "Return the answer plus the cited chunks' sources."
       ],
       "ex": "Rules: Use only the sources below. Cite as [1], [2]. If they don't answer, say \"I don't know.\"\n[1] (catalog.pdf p.3) ...\n[2] (faq.pdf p.1) ...\nQuestion: ..."
      },
      {
       "h": "Run it on your Mac",
       "p": [
        "Write the code in small steps and print what each step returns. Read the retrieved chunks before you read the answer: if the right chunk isn't retrieved, no prompt will fix it."
       ]
      }
     ],
     "worked": {
      "setup": "The model's answer says 'Prints ship in 5 days [2].' What do you check?",
      "steps": [
       {
        "do": "Open source [2].",
        "why": "The citation must point at real text."
       },
       {
        "do": "Check that [2] says 5 days.",
        "why": "A citation can be wrong."
       },
       {
        "do": "If not, log it as a failure case.",
        "why": "Failures go into your evaluation."
       }
      ],
      "result": "Citations are claims you verify, not proof."
     },
     "turn": {
      "q": "What must each answer include so the client can check it? (One word.)",
      "a": [
       "citation",
       "citations",
       "source",
       "sources"
      ],
      "hint": "Something like [1].",
      "sol": "A citation (source) for every claim."
     },
     "field": {
      "client": "The client docs assistant",
      "ask": "This is the deliverable. Clients trust it only when they can click through to the source."
     },
     "explain": "In your own words: if the answer is wrong, how do you tell whether retrieval or generation failed?",
     "quiz": [
      {
       "q": "Which do you check first when an answer is wrong?",
       "o": [
        "The retrieved chunks",
        "The font",
        "The tokenizer",
        "The temperature"
       ],
       "a": 0,
       "why": "No answer can be right without the right chunk."
      },
      {
       "q": "The prompt should tell the model to...",
       "o": [
        "Be creative",
        "Answer only from the sources",
        "Use any knowledge",
        "Guess"
       ],
       "a": 1,
       "why": "Grounding rule."
      },
      {
       "q": "Each chunk should keep...",
       "o": [
        "A random id only",
        "The model's name",
        "Its source name and page",
        "Nothing"
       ],
       "a": 2,
       "why": "Needed for citations."
      },
      {
       "q": "A citation is...",
       "o": [
        "Proof",
        "Decoration",
        "Optional",
        "A claim you should verify"
       ],
       "a": 3,
       "why": "Models can cite wrongly."
      },
      {
       "q": "If no chunk answers the question, the bot should...",
       "o": [
        "Say 'I don't know'",
        "Make up an answer",
        "Pick the first chunk",
        "Refuse all questions"
       ],
       "a": 0,
       "why": "Honesty beats guessing."
      }
     ],
     "cards": [
      [
       "Citation",
       "A pointer from a claim to its source text."
      ],
      [
       "Top-k retrieval",
       "Fetching the k best chunks."
      ]
     ],
     "best": {
      "t": "Text chunking strategies",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/text-chunking-strategies",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "img": "media/lesson-cai2300c-8-2.jpg",
     "imgAlt": "Illustration for: Build retrieval and answers with citations",
     "refresh": "cai2300c.8_2"
    },
    {
     "id": "8-3",
     "t": "Evaluate it with a test set and write the report",
     "tags": [
      "FDE",
      "BACHELOR'S"
     ],
     "skill": "FDE Craft",
     "lanes": [
      "A"
     ],
     "mins": 45,
     "why": "Finish like a professional: run your assistant on a fixed test set, score it, study the failures, fix what you can, and write a short report. The report is your portfolio piece and what you'd hand a client.",
     "learn": [
      {
       "h": "What to measure",
       "list": [
        "<b>Retrieval hit rate</b>: how often the right source was in the top 3.",
        "<b>Answer correctness</b>: judged by you against known answers.",
        "<b>Citation validity</b>: does the cited text support the claim?",
        "<b>Honest refusals</b>: how often it said 'I don't know' when it should."
       ]
      },
      {
       "h": "The report (one to two pages)",
       "list": [
        "The goal and the 'done means' from lesson 36.",
        "Test set size and how you made it.",
        "Scores for each measure.",
        "Three failure examples and what you changed.",
        "Cost estimate per month (lesson 34) and known limits."
       ]
      }
     ],
     "worked": {
      "setup": "On 30 test questions, the right source was in the top 3 for 24. Find the retrieval hit rate.",
      "steps": [
       {
        "do": "24 / 30 = 0.8.",
        "why": "Hits divided by questions."
       },
       {
        "do": "Report as 80%.",
        "why": "Percent is easier to read."
       }
      ],
      "result": "Retrieval hit rate 80%."
     },
     "turn": {
      "q": "On 20 questions, the right source was in the top 3 for 17. What is the hit rate as a percent? (Type the percent.)",
      "a": [
       "85%",
       "85",
       "0.85"
      ],
      "hint": "17 divided by 20.",
      "sol": "17 / 20 = 0.85 = 85%."
     },
     "field": {
      "client": "The scorecard and report for the client",
      "ask": "A report with honest numbers, failures and costs is what separates an FDE from someone who ran a demo."
     },
     "explain": "In your own words: write the three-sentence summary a client would read first.",
     "quiz": [
      {
       "q": "Retrieval hit rate measures...",
       "o": [
        "Typing errors",
        "How often the right source is in the top results",
        "Speed",
        "Cost"
       ],
       "a": 1,
       "why": "Retrieval quality."
      },
      {
       "q": "Why show failure examples?",
       "o": [
        "To fill space",
        "They are required by law",
        "They show honesty and guide fixes",
        "To look bad"
       ],
       "a": 2,
       "why": "Clients trust honest reports."
      },
      {
       "q": "The test set should be...",
       "o": [
        "Rewritten after seeing results",
        "Secret from you",
        "Only easy questions",
        "Fixed before you tune"
       ],
       "a": 3,
       "why": "Don't tune to the test."
      },
      {
       "q": "Citation validity checks...",
       "o": [
        "Whether the cited text supports the claim",
        "That a citation exists",
        "Font size",
        "Length"
       ],
       "a": 0,
       "why": "Existence isn't enough."
      },
      {
       "q": "A report should include...",
       "o": [
        "Private data",
        "A monthly cost estimate",
        "Only praise",
        "No numbers"
       ],
       "a": 1,
       "why": "Clients need to budget."
      }
     ],
     "cards": [
      [
       "Hit rate",
       "Share of questions where the right source was retrieved."
      ],
      [
       "Failure analysis",
       "Studying wrong answers to find causes."
      ]
     ],
     "best": {
      "t": "Running the eval",
      "u": "https://academy.claude.com/courses/building-with-the-claude-api/running-the-eval",
      "by": "Claude Academy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "img": "media/lesson-cai2300c-8-3.jpg",
     "imgAlt": "Illustration for: Evaluate it with a test set and write the report",
     "refresh": "cai2300c.8_3"
    }
   ]
  }
 ],
 "mission": {
  "title": "Client Document Search Assistant",
  "why": "A real or realistic client with 10 to 50 documents (for example, an art gallery's catalog and FAQ). Get written permission to use the documents and remove personal data. Build an assistant that answers questions only from the client's documents, shows its sources, and says 'I don't know' when the documents don't answer. Measure it on a fixed test set and write a report.",
  "steps": [
   "Write the one-page plan: users, 10 example questions, documents, 'done means', risks, out of scope. (after lesson 8)",
   "Collect the documents, remove private data, and record where each one came from. (after lesson 2)",
   "Chunk the documents and keep source name and page for every chunk. (after lesson 6)",
   "Embed the chunks and build retrieval (try BM25 plus vectors if time allows). (after lesson 6)",
   "Write the prompt: answer only from the sources, cite as [1], say 'I don't know' otherwise. (after lesson 6)",
   "Add a simple Gradio or Streamlit page and keep secrets out of the code. (after lesson 7)",
   "Write a test set of 20 to 30 questions, including some with no answer, and score it. (after lesson 6)",
   "Study three failures, make one fix, rerun the test, and write the 1-2 page report with a monthly cost estimate. (after lesson 8)"
  ],
  "deliver": "A GitHub repo with README, the working assistant, the test set with scores, and the report, linked from your portfolio page.",
  "stretch": "Stretch: add a tool call so the bot can log a lead or create a booking, and add 10 more test questions that target it."
 },
 "learner": "Juelz",
 "crumb": "NLP"
};
