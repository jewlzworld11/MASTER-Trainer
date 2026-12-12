/* CAI 2300C · Natural Language Processing · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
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
 "lede": "Language AI: the #1 thing clients ask an FDE for. <b>45 lessons in 7 units</b>, from tokens to transformers to deployed chatbots and RAG.",
 "why": [
  {
   "b": "For class",
   "s": "NLP foundations, text prep, word vectors, models, deployment, Transformers/BERT/GPT."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering: build LLM apps, RAG (search your docs + answer) and agents for clients."
  },
  {
   "b": "Do alongside",
   "s": "The Hugging Face LLM Course, one chapter a week."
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
   "u": "https://huggingface.co/learn/llm-course/chapter1/1",
   "s": "Free course on Transformers, tokenizers, datasets and fine-tuning. Chapters 1–4 match this class.",
   "tag": "Free"
  },
  {
   "t": "NLTK Book · Natural Language Processing with Python",
   "u": "https://www.nltk.org/book/",
   "s": "The NLTK library your class uses, explained chapter by chapter.",
   "tag": "Free"
  },
  {
   "t": "The Illustrated Transformer (Jay Alammar)",
   "u": "https://jalammar.github.io/illustrated-transformer/",
   "s": "The clearest visual explanation of how Transformers work.",
   "tag": "Free"
  },
  {
   "t": "Neural Networks: Zero to Hero (Andrej Karpathy)",
   "u": "https://karpathy.ai/zero-to-hero.html",
   "s": "Build a GPT from scratch in Python. Hard, but it makes everything click.",
   "tag": "Free video"
  },
  {
   "t": "Claude docs · Prompt engineering",
   "u": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview",
   "s": "How to get reliable output from a modern LLM: the skill you'll use most on client builds.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "found",
   "title": "NLP Foundations",
   "lanes": [
    "A"
   ],
   "sum": "AI for NLP, applications, bag-of-words, and classic NLP algorithms.",
   "learn": [
    {
     "h": "Turning words into numbers",
     "p": [
      "Models only do math, so text must become numbers. The simplest way is <b>bag-of-words (BOW)</b>: count how often each word appears and ignore order."
     ],
     "ex": "\"great food, great vibe\" → {great: 2, food: 1, vibe: 1}"
    },
    {
     "h": "Where NLP shows up",
     "list": [
      "Search, spam filters, autocomplete.",
      "Sentiment, translation, summarization.",
      "Chatbots and AI assistants."
     ]
    }
   ],
   "terms": [
    [
     "Corpus",
     "A collection of text used for training."
    ],
    [
     "Bag-of-words",
     "Text as word counts, order ignored."
    ],
    [
     "Vocabulary",
     "All unique words the model knows."
    ],
    [
     "TF-IDF",
     "Word counts weighted so rare, telling words matter more."
    ]
   ],
   "fde": "Bag-of-words + logistic regression is still a great baseline for tagging client tickets or reviews before reaching for an LLM.",
   "res": [
    {
     "t": "NLTK Book · Ch. 1",
     "u": "https://www.nltk.org/book/",
     "s": "Language processing and Python.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Bag-of-words ignores…",
     "o": [
      "Word order",
      "Word counts",
      "The vocabulary",
      "Numbers"
     ],
     "a": 0,
     "why": "It only counts words."
    },
    {
     "q": "TF-IDF gives more weight to…",
     "o": [
      "Rare words that are frequent in one document",
      "Common words like \"the\"",
      "Punctuation",
      "Longer documents"
     ],
     "a": 0,
     "why": "Rare-but-telling words score higher."
    },
    {
     "q": "A large collection of text for training is a…",
     "o": [
      "Corpus",
      "Vector",
      "Token",
      "Schema"
     ],
     "a": 0,
     "why": "Corpus = body of text."
    }
   ],
   "teach": "Explain bag-of-words and its biggest weakness using two reviews that use the same words but mean different things.",
   "lessons": [
    {
     "id": "1-1",
     "t": "What NLP is and where it's used",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "A short history: rules, statistics, neural, LLMs",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Language is messy: ambiguity and context",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "NLP tasks map: classify, extract, generate",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Your NLP toolkit: NLTK, spaCy, Hugging Face",
     "skill": "Tools",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Ethics of language AI",
     "skill": "Ethics",
     "soon": true
    }
   ]
  },
  {
   "id": "prep",
   "title": "Text Preprocessing",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Sentence segmentation, tokenization, lemmatization, stop words.",
   "learn": [
    {
     "h": "The cleanup pipeline",
     "list": [
      "<b>Segmentation</b>: split text into sentences.",
      "<b>Tokenization</b>: split into tokens (words or word pieces).",
      "<b>Lowercase</b> and strip punctuation (sometimes).",
      "<b>Stop-word removal</b>: drop \"the, is, and\" for classic models.",
      "<b>Lemmatization</b>: reduce words to their root: running → run, better → good."
     ]
    },
    {
     "h": "LLM tokens are different",
     "p": [
      "Modern LLMs use <b>subword tokens</b>: \"unbelievable\" might be \"un\", \"believ\", \"able\". You pay per token with APIs, so tokens = cost."
     ]
    }
   ],
   "terms": [
    [
     "Token",
     "A piece of text the model reads."
    ],
    [
     "Tokenization",
     "Splitting text into tokens."
    ],
    [
     "Stop words",
     "Very common words often removed."
    ],
    [
     "Lemmatization",
     "Reducing words to their dictionary root."
    ],
    [
     "Stemming",
     "Chopping word endings (cruder than lemmatizing)."
    ]
   ],
   "fde": "Tokens drive LLM cost. Estimating tokens per request x requests per month is how you price a chatbot for a client.",
   "res": [
    {
     "t": "HF LLM Course · Tokenizers",
     "u": "https://huggingface.co/learn/llm-course/chapter1/1",
     "s": "How modern tokenizers work.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Turning \"running\" into \"run\" is…",
     "o": [
      "Lemmatization",
      "Tokenization",
      "Segmentation",
      "Embedding"
     ],
     "a": 0,
     "why": "Reducing to the root."
    },
    {
     "q": "With LLM APIs, cost is mostly based on…",
     "o": [
      "Tokens",
      "Sentences",
      "Pages",
      "Fonts"
     ],
     "a": 0,
     "why": "You pay per token."
    },
    {
     "q": "\"the\", \"is\", \"and\" are usually…",
     "o": [
      "Stop words",
      "Entities",
      "Lemmas",
      "Labels"
     ],
     "a": 0,
     "why": "Very common, low-meaning words."
    }
   ],
   "teach": "Walk through the preprocessing pipeline on one real customer message.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Tokenization",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Normalization: lowercasing, stemming, lemmatization",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Stop words",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Regular expressions",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Part-of-speech tagging",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Named entity recognition",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "vectors",
   "title": "Word Vectors & Similarity",
   "lanes": [
    "A"
   ],
   "sum": "Word vectors, vectorization, document similarity, cosine similarity.",
   "learn": [
    {
     "h": "Meaning as a location",
     "p": [
      "<b>Word vectors (embeddings)</b> place words as points in space so similar meanings sit close together. \"king\" is near \"queen\"; \"stock\" is near \"shares.\""
     ]
    },
    {
     "h": "Cosine similarity",
     "p": [
      "Measures the angle between two vectors: 1 = same direction (very similar), 0 = unrelated."
     ],
     "ex": "Client asks \"refund policy?\" → embed it → find the help-doc chunk with the highest cosine similarity → answer from it. That's the core of RAG."
    }
   ],
   "terms": [
    [
     "Embedding",
     "A list of numbers that captures meaning."
    ],
    [
     "Vector space",
     "The \"map\" where embeddings live."
    ],
    [
     "Cosine similarity",
     "How closely two vectors point the same way."
    ],
    [
     "RAG",
     "Retrieval-augmented generation: find relevant docs, then let the LLM answer from them."
    ]
   ],
   "fde": "RAG over a client's documents is the single most common FDE build. This unit is its engine.",
   "res": [
    {
     "t": "The Illustrated Word2vec (Jay Alammar)",
     "u": "https://jalammar.github.io/illustrated-word2vec/",
     "s": "Visual guide to word embeddings.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Cosine similarity of 1 means two vectors are…",
     "o": [
      "Pointing the same direction (very similar)",
      "Unrelated",
      "Opposites",
      "Broken"
     ],
     "a": 0,
     "why": "1 = same direction."
    },
    {
     "q": "RAG means…",
     "o": [
      "Find relevant documents, then have the LLM answer from them",
      "Randomly generate answers",
      "Retrain the whole model",
      "Delete old data"
     ],
     "a": 0,
     "why": "Retrieval first, then generation."
    },
    {
     "q": "In a good embedding space, \"stock\" is closest to…",
     "o": [
      "\"shares\"",
      "\"banana\"",
      "\"guitar\"",
      "\"the\""
     ],
     "a": 0,
     "why": "Similar meanings sit close."
    }
   ],
   "teach": "Explain RAG to a client who wants a chatbot that answers from their policies.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Bag of words",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "TF-IDF",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Word embeddings: word2vec and GloVe",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Cosine similarity",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Sentence embeddings",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Semantic search",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "data",
   "title": "NLP Data & Visualization",
   "lanes": [
    "S"
   ],
   "sum": "Comparing datasets, storage, curated sources, NLTK downloads, NLP charts.",
   "learn": [
    {
     "h": "Getting text data",
     "list": [
      "Curated sets: NLTK corpora, Hugging Face Datasets.",
      "Client data: tickets, emails, chat logs, PDFs.",
      "Store raw text plus cleaned versions, and track where each came from."
     ]
    },
    {
     "h": "Seeing text",
     "list": [
      "Word frequency bar charts.",
      "Word clouds (fun, not precise).",
      "2D plots of embeddings to see clusters."
     ]
    }
   ],
   "terms": [
    [
     "Dataset card",
     "Documentation of where data came from and its limits."
    ],
    [
     "Hugging Face Datasets",
     "A hub and library of ready text datasets."
    ],
    [
     "PII",
     "Personally identifiable information: names, phones, emails."
    ],
    [
     "Annotation",
     "Humans adding labels to text."
    ]
   ],
   "fde": "Client text is full of PII. Strip or mask names and phone numbers before sending text to any outside model.",
   "res": [
    {
     "t": "Hugging Face Datasets",
     "u": "https://huggingface.co/datasets",
     "s": "Thousands of text datasets to practice on.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Customer phone numbers in chat logs are…",
     "o": [
      "PII",
      "Stop words",
      "Embeddings",
      "Tokens only"
     ],
     "a": 0,
     "why": "Personally identifiable information."
    },
    {
     "q": "Humans adding labels to text is…",
     "o": [
      "Annotation",
      "Tokenization",
      "Deployment",
      "Inference"
     ],
     "a": 0,
     "why": "Annotation creates labels."
    },
    {
     "q": "Before sending client text to an outside model you should…",
     "o": [
      "Mask or remove PII",
      "Add more PII",
      "Skip permission",
      "Translate it"
     ],
     "a": 0,
     "why": "Protect personal data."
    }
   ],
   "teach": "Explain how you'd collect and protect text data for a client chatbot.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Finding and labeling text data",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Text data quality and bias",
     "skill": "Data, ethics",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Visualizing text: frequencies and word clouds",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Multilingual data (English, Spanish, Portuguese)",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Privacy in text data: removing PII",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Building a text dataset for a client",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "models",
   "title": "NLP Models",
   "lanes": [
    "A"
   ],
   "sum": "Classifiers, n-grams, RNNs, sequence models, named entity recognition.",
   "learn": [
    {
     "h": "From counts to sequences",
     "list": [
      "<b>n-grams</b>: predict the next word from the previous n−1 words.",
      "<b>RNNs</b> (recurrent neural networks) and <b>LSTMs</b> read text in order and carry memory along.",
      "They struggle with long text, which is why Transformers took over."
     ]
    },
    {
     "h": "Named entity recognition (NER)",
     "p": [
      "NER finds names of people, companies, places, dates and money in text."
     ],
     "ex": "\"Book David at Wynwood on Dec 12 for $500\" → PERSON, LOCATION, DATE, MONEY."
    }
   ],
   "terms": [
    [
     "n-gram",
     "A sequence of n words."
    ],
    [
     "RNN",
     "A network that reads sequences step by step."
    ],
    [
     "LSTM",
     "An RNN with better long-term memory."
    ],
    [
     "NER",
     "Finding names, places, dates, amounts in text."
    ],
    [
     "Language model",
     "A model that predicts the next token."
    ]
   ],
   "fde": "NER is how you pull structured data (names, dates, amounts) out of messy client emails into a database automatically.",
   "res": [
    {
     "t": "NLTK Book · Ch. 7 Extracting information",
     "u": "https://www.nltk.org/book/",
     "s": "Named entity recognition.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Finding \"Miami\" as a LOCATION in text is…",
     "o": [
      "Named entity recognition",
      "Sentiment analysis",
      "Tokenization",
      "Clustering"
     ],
     "a": 0,
     "why": "NER tags entities."
    },
    {
     "q": "A model that predicts the next token is a…",
     "o": [
      "Language model",
      "Database",
      "Tokenizer",
      "Router"
     ],
     "a": 0,
     "why": "By definition."
    },
    {
     "q": "Why did Transformers replace RNNs?",
     "o": [
      "They handle long text better and train in parallel",
      "They use less data",
      "They don't need math",
      "They only work offline"
     ],
     "a": 0,
     "why": "Attention sees all words at once."
    }
   ],
   "teach": "Describe an NER pipeline that turns client booking emails into calendar entries.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Text classification",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Sentiment analysis",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Topic modeling",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Sequence models: RNNs and LSTMs",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Machine translation",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Summarization",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-7",
     "t": "Evaluating NLP models",
     "skill": "Quality control",
     "soon": true
    }
   ]
  },
  {
   "id": "llm",
   "title": "Transformers, BERT & GPT",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "LSTM vs. Transformers, BERT family vs. GPT, zero/few-shot learning, ethics.",
   "learn": [
    {
     "h": "Attention",
     "p": [
      "A <b>Transformer</b> uses <b>attention</b>: every word looks at every other word to decide what matters. \"It\" in \"the trade hit its stop because it reversed\" links to \"trade.\""
     ]
    },
    {
     "h": "Two families",
     "list": [
      "<b>BERT-style (encoders)</b>: read and understand: classification, search, NER. DistilBERT and RoBERTa are variants.",
      "<b>GPT-style (decoders)</b>: generate text: chat, writing, code. Claude and GPT are here.",
      "<b>BART/T5</b>: both, great for summarizing."
     ]
    },
    {
     "h": "Zero-, one-, few-shot",
     "p": [
      "<b>Zero-shot</b>: just ask. <b>One-shot</b>: give one example. <b>Few-shot</b>: give several. Examples in the prompt often beat retraining."
     ]
    }
   ],
   "terms": [
    [
     "Transformer",
     "Architecture built on attention."
    ],
    [
     "Attention",
     "Each token weighs how relevant every other token is."
    ],
    [
     "BERT",
     "An encoder model for understanding text."
    ],
    [
     "GPT",
     "A decoder model that generates text."
    ],
    [
     "Few-shot",
     "Giving a few examples in the prompt."
    ],
    [
     "Hallucination",
     "An LLM confidently stating something false."
    ]
   ],
   "fde": "Your default client stack: a hosted LLM + few-shot prompts + RAG + evaluation tests. Fine-tune only when that clearly isn't enough.",
   "res": [
    {
     "t": "The Illustrated Transformer",
     "u": "https://jalammar.github.io/illustrated-transformer/",
     "s": "How attention works, visually.",
     "tag": "Free"
    },
    {
     "t": "Claude docs · Prompt engineering",
     "u": "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview",
     "s": "Few-shot, roles, structured output.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Classifying support tickets fits best with a…",
     "o": [
      "BERT-style encoder",
      "Image GAN",
      "Random number generator",
      "Spreadsheet only"
     ],
     "a": 0,
     "why": "Encoders are great at understanding/classifying."
    },
    {
     "q": "Putting three examples in a prompt is…",
     "o": [
      "Few-shot learning",
      "Zero-shot learning",
      "Fine-tuning",
      "Tokenization"
     ],
     "a": 0,
     "why": "Several examples = few-shot."
    },
    {
     "q": "An LLM confidently inventing a fact is a…",
     "o": [
      "Hallucination",
      "Embedding",
      "Lemma",
      "Token limit"
     ],
     "a": 0,
     "why": "Hallucination."
    }
   ],
   "teach": "Explain attention and the difference between BERT and GPT to a client choosing a model.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Attention and transformers",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "BERT and encoder models",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "GPT and decoder models",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Prompt engineering",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Fine-tuning vs. prompting",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Retrieval-augmented generation (RAG)",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-7",
     "t": "Evaluating LLM output",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "6-8",
     "t": "LLM costs, latency and limits",
     "skill": "Cloud and deployment",
     "soon": true
    }
   ]
  },
  {
   "id": "deploy",
   "title": "Chatbots & Deployment",
   "lanes": [
    "S",
    "I",
    "L"
   ],
   "sum": "Chatbot types and frameworks, deployment platforms, translation, sentiment, language detection.",
   "learn": [
    {
     "h": "Chatbot types",
     "list": [
      "<b>Rule-based</b>: menus and keywords. Predictable, limited.",
      "<b>Retrieval</b>: picks the best stored answer (cosine similarity).",
      "<b>Generative (LLM)</b>: writes answers. Add RAG and guardrails."
     ]
    },
    {
     "h": "Ship it",
     "list": [
      "Wrap the bot in an API (FastAPI) or app (Streamlit, Gradio).",
      "Host it: Hugging Face Spaces, a cloud function, or a PaaS.",
      "<b>Evaluate</b>: a test set of real questions with expected answers, rerun on every change."
     ]
    }
   ],
   "terms": [
    [
     "Guardrails",
     "Rules that keep a bot on topic and safe."
    ],
    [
     "Evaluation set",
     "Real questions with known good answers to test the bot."
    ],
    [
     "Gradio",
     "A Python library for quick AI demo UIs."
    ],
    [
     "Hugging Face Spaces",
     "Free hosting for ML demos."
    ],
    [
     "Language detection",
     "Identifying what language text is in."
    ]
   ],
   "fde": "A bot without an evaluation set is a demo, not a product. Build the test set with the client: it doubles as their acceptance criteria.",
   "res": [
    {
     "t": "Gradio · Quickstart",
     "u": "https://www.gradio.app/guides/quickstart",
     "s": "A chat UI in a few lines of Python.",
     "tag": "Free"
    },
    {
     "t": "Hugging Face Spaces",
     "u": "https://huggingface.co/spaces",
     "s": "Host your chatbot demo free.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Real questions with known good answers used to test a bot are an…",
     "o": [
      "Evaluation set",
      "Embedding",
      "Corpus",
      "Index"
     ],
     "a": 0,
     "why": "They measure quality."
    },
    {
     "q": "Rules that keep a bot from going off-topic are…",
     "o": [
      "Guardrails",
      "Tokens",
      "Lemmas",
      "Weights"
     ],
     "a": 0,
     "why": "Guardrails constrain behavior."
    },
    {
     "q": "A quick free place to host a Python AI demo is…",
     "o": [
      "Hugging Face Spaces",
      "A printer",
      "Excel",
      "Email"
     ],
     "a": 0,
     "why": "Spaces hosts ML apps."
    }
   ],
   "teach": "Pitch a chatbot for David's gallery: type, data source, guardrails, and how you'll test it.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Chatbot design",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "7-2",
     "t": "Building a chatbot with an LLM API",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "7-3",
     "t": "Tools and function calling",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "7-4",
     "t": "AI agents",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "7-5",
     "t": "Guardrails and safety",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "7-6",
     "t": "Deploying and monitoring a language app",
     "skill": "Cloud and deployment",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Client Docs Chatbot (RAG)",
  "why": "The #1 FDE build. A chatbot that answers only from a client's own documents, with sources.",
  "steps": [
   "Collect 5–20 client docs (FAQs, policies, price sheets) and remove PII.",
   "Split them into chunks and create embeddings.",
   "For each question, retrieve the top 3 chunks by cosine similarity.",
   "Prompt an LLM to answer only from those chunks and cite them; say \"I don't know\" otherwise.",
   "Write 20 test questions with the client and score the bot before launch."
  ],
  "deliver": "A live chatbot demo (Gradio or Streamlit) + an evaluation scorecard + a cost-per-month estimate.",
  "stretch": "Add a tool: let the bot create a booking or log a lead in their database."
 },
 "learner": "Juelz"
};
