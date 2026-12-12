/* CAI 2840C · Computer Vision · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "cai2840c",
 "name": "Computer Vision",
 "code": "CAI 2840C",
 "term": "Fall 2027",
 "color": "#2FE6C8",
 "bg": "fde",
 "title": [
  "Vision",
  "Lab"
 ],
 "lede": "Teaching machines to see. <b>36 lessons in 6 units</b>, from pixels to CNNs, detection, generation and edge AI.",
 "why": [
  {
   "b": "For class",
   "s": "CV foundations, image data, CNNs, libraries, GANs, vendor solutions, the future of CV."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering: inspection, counting, tagging and visual search for clients."
  },
  {
   "b": "Do alongside",
   "s": "fast.ai lessons 1–3: you'll train a real image classifier in week one."
  }
 ],
 "fde": {
  "big": "Vision projects wow clients fast: count products on a shelf, tag photos, estimate a room's size. The FDE skill is picking a pretrained model, fine-tuning it on a little client data, and handling privacy.",
  "lanes": {
   "A": "CNNs, transfer learning, generative models.",
   "I": "Edge devices and deploying to vendor clouds.",
   "L": "Privacy and consent around images and faces."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/CAI2840C%20Introduction%20to%20Computer%20Vision.pdf",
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
    "Tools",
    "Python, OpenCV, a deep learning library"
   ]
  ]
 },
 "path": [
  {
   "t": "fast.ai · Practical Deep Learning for Coders",
   "u": "https://course.fast.ai/",
   "s": "Top-down, code-first. Train a strong image classifier in lesson 1.",
   "tag": "Free"
  },
  {
   "t": "Kaggle Learn · Computer Vision",
   "u": "https://www.kaggle.com/learn/computer-vision",
   "s": "Convolutions, pooling and transfer learning in notebooks.",
   "tag": "Free · certificate"
  },
  {
   "t": "Stanford CS231n notes",
   "u": "https://cs231n.github.io/",
   "s": "The classic course notes on CNNs for visual recognition. Go here for depth.",
   "tag": "Free"
  },
  {
   "t": "OpenCV-Python tutorials",
   "u": "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html",
   "s": "Image processing basics: color spaces, thresholding, contours.",
   "tag": "Free"
  },
  {
   "t": "PyTorch tutorials",
   "u": "https://pytorch.org/tutorials/",
   "s": "The deep learning library most vision work uses.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "found",
   "title": "Vision Foundations",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "History, applications, societal impact, and the math behind images.",
   "learn": [
    {
     "h": "Images are math",
     "p": [
      "A color image is 3 grids (red, green, blue) of numbers 0–255. A 1080×1080 photo is over 3.4 million numbers.",
      "Vision models learn which patterns of numbers mean \"edge,\" \"eye,\" \"car.\""
     ]
    },
    {
     "h": "Where it's used",
     "list": [
      "Retail: shelf counting, checkout-free stores.",
      "Health: reading scans.",
      "Real estate: room measurement, staging.",
      "Security: detection (privacy-sensitive)."
     ]
    }
   ],
   "terms": [
    [
     "Pixel",
     "One point of an image."
    ],
    [
     "RGB",
     "Red, green and blue channels."
    ],
    [
     "Resolution",
     "Width × height in pixels."
    ],
    [
     "Feature",
     "A pattern the model detects, like an edge."
    ]
   ],
   "fde": "Lead with the business win, then raise the privacy question yourself: whose images, and did they consent?",
   "res": [
    {
     "t": "CS231n · Image classification intro",
     "u": "https://cs231n.github.io/classification/",
     "s": "Why seeing is hard for computers.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A color image is stored as…",
     "o": [
      "Three grids of numbers (RGB)",
      "A sentence",
      "One number",
      "A sound file"
     ],
     "a": 0,
     "why": "R, G, B channels."
    },
    {
     "q": "Each RGB value ranges from…",
     "o": [
      "0 to 255",
      "0 to 1,000,000",
      "−1 to 1 only",
      "A to Z"
     ],
     "a": 0,
     "why": "8 bits per channel."
    },
    {
     "q": "Which use has the highest privacy risk?",
     "o": [
      "Recognizing people in security footage",
      "Counting boxes",
      "Detecting rust",
      "Sorting fruit"
     ],
     "a": 0,
     "why": "It identifies people."
    }
   ],
   "teach": "Explain to a client how a computer \"sees\" a photo.",
   "lessons": [
    {
     "id": "1-1",
     "t": "How computers see: pixels and color channels",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Vision tasks: classify, detect, segment, generate",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Classic image processing with OpenCV",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Filters, edges and features",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Where vision is used in business",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Vision ethics: faces, consent, surveillance",
     "skill": "Ethics",
     "soon": true
    }
   ]
  },
  {
   "id": "data",
   "title": "Image Data & Preprocessing",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Collecting images, imbalance, augmentation, segmentation, ethics.",
   "learn": [
    {
     "h": "Getting it ready",
     "list": [
      "Resize images to the same size and normalize pixel values.",
      "<b>Augmentation</b>: flip, rotate, crop and recolor to create more training variety.",
      "<b>Imbalance</b>: 950 \"good\" photos and 50 \"defect\" photos → oversample or weight the rare class."
     ]
    },
    {
     "h": "Segmentation basics",
     "p": [
      "<b>Color segmentation</b> separates regions by color (green screen). <b>Image segmentation</b> labels every pixel by object."
     ]
    }
   ],
   "terms": [
    [
     "Augmentation",
     "Creating new training images by changing existing ones."
    ],
    [
     "Normalization",
     "Scaling pixel values to a standard range."
    ],
    [
     "Class imbalance",
     "Far more examples of one class than another."
    ],
    [
     "Segmentation",
     "Labeling regions or pixels by what they are."
    ]
   ],
   "fde": "Clients rarely have big labeled image sets. Augmentation + transfer learning lets you start with a few hundred photos.",
   "res": [
    {
     "t": "Kaggle · Computer Vision · Data augmentation",
     "u": "https://www.kaggle.com/learn/computer-vision",
     "s": "Augmentation in practice.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Flipping and rotating images to get more training variety is…",
     "o": [
      "Augmentation",
      "Segmentation",
      "Compression",
      "Labeling"
     ],
     "a": 0,
     "why": "Augmentation."
    },
    {
     "q": "950 good vs 50 defect photos is a…",
     "o": [
      "Class imbalance problem",
      "Perfect data set",
      "Resolution issue",
      "Color space"
     ],
     "a": 0,
     "why": "One class dominates."
    },
    {
     "q": "Labeling every pixel by object is…",
     "o": [
      "Image segmentation",
      "Classification",
      "Augmentation",
      "Normalization"
     ],
     "a": 0,
     "why": "Pixel-level labels."
    }
   ],
   "teach": "A client has 80 photos of defects and 2,000 of good parts. What do you do?",
   "lessons": [
    {
     "id": "2-1",
     "t": "Image datasets and labeling",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Annotation tools and bounding boxes",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Resizing, normalizing and batching",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Data augmentation",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Bias in image data",
     "skill": "Data, ethics",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Video as data",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "cnn",
   "title": "Convolutional Neural Networks",
   "lanes": [
    "A"
   ],
   "sum": "How CNNs work, layers, activations, architectures, tuning.",
   "learn": [
    {
     "h": "Convolutions",
     "p": [
      "A <b>filter</b> (small grid) slides across the image and lights up where it finds its pattern: an edge, a corner. Early layers find edges; deeper layers find eyes, wheels, faces.",
      "It mirrors the brain's visual cortex, which builds from simple to complex."
     ]
    },
    {
     "h": "The layer stack",
     "list": [
      "<b>Convolution</b> → <b>activation</b> (ReLU: keep positives, zero out negatives) → <b>pooling</b> (shrink, keep the strongest signals).",
      "Repeat, then <b>fully connected</b> layers make the final call.",
      "Famous architectures: LeNet, AlexNet, VGG, ResNet."
     ]
    }
   ],
   "terms": [
    [
     "CNN",
     "A neural network built for images using convolutions."
    ],
    [
     "Filter / kernel",
     "A small grid that detects a pattern."
    ],
    [
     "ReLU",
     "An activation that zeros out negatives."
    ],
    [
     "Pooling",
     "Shrinking feature maps while keeping key signals."
    ],
    [
     "Epoch",
     "One full pass over the training data."
    ]
   ],
   "fde": "You won't design CNNs from scratch for clients, but knowing the layers helps you debug and explain them.",
   "res": [
    {
     "t": "CS231n · Convolutional networks",
     "u": "https://cs231n.github.io/convolutional-networks/",
     "s": "The definitive explanation.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Early CNN layers usually detect…",
     "o": [
      "Edges and simple patterns",
      "Full faces",
      "Text meaning",
      "Prices"
     ],
     "a": 0,
     "why": "Simple first, complex deeper."
    },
    {
     "q": "ReLU does what?",
     "o": [
      "Keeps positive values, zeros negatives",
      "Doubles every value",
      "Sorts pixels",
      "Compresses files"
     ],
     "a": 0,
     "why": "max(0, x)."
    },
    {
     "q": "Pooling layers mainly…",
     "o": [
      "Shrink the data while keeping strong signals",
      "Add color",
      "Label images",
      "Store passwords"
     ],
     "a": 0,
     "why": "Downsampling."
    }
   ],
   "teach": "Explain how a CNN goes from pixels to \"this is a dog\" in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Convolutions explained visually",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Pooling and layers",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Building a CNN in Keras or PyTorch",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Training and overfitting in vision",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Famous architectures: LeNet to ResNet",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Vision transformers",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "transfer",
   "title": "Transfer Learning & Libraries",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Pretrained models, fine-tuning, and open-source and proprietary libraries.",
   "learn": [
    {
     "h": "Don't start from zero",
     "p": [
      "<b>Transfer learning</b>: take a model trained on millions of images (like ResNet on ImageNet) and retrain only its last layers on your small data set."
     ],
     "ex": "Fine-tune a pretrained model on 300 photos of Mr. Wood's flooring types and it can tag new photos by type."
    },
    {
     "h": "The toolbox",
     "list": [
      "<b>OpenCV</b>: classic image processing.",
      "<b>PyTorch / TensorFlow</b>: deep learning.",
      "<b>Ultralytics YOLO</b>: fast object detection.",
      "<b>Hugging Face</b>: pretrained vision models."
     ]
    }
   ],
   "terms": [
    [
     "Transfer learning",
     "Reusing a pretrained model for a new task."
    ],
    [
     "Fine-tuning",
     "Retraining part of a pretrained model on new data."
    ],
    [
     "ImageNet",
     "A huge labeled image set many models trained on."
    ],
    [
     "YOLO",
     "A fast object-detection model family."
    ]
   ],
   "fde": "Transfer learning is the FDE superpower: strong results from small client data, in days not months.",
   "res": [
    {
     "t": "fast.ai · Lesson 1",
     "u": "https://course.fast.ai/",
     "s": "Fine-tune a pretrained model in a few lines.",
     "tag": "Free"
    },
    {
     "t": "PyTorch · Transfer learning tutorial",
     "u": "https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
     "s": "Step-by-step fine-tuning.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Retraining only the last layers of a pretrained model is…",
     "o": [
      "Fine-tuning / transfer learning",
      "Augmentation",
      "Segmentation",
      "Pooling"
     ],
     "a": 0,
     "why": "Reuse + retrain the top."
    },
    {
     "q": "Why is transfer learning great for clients?",
     "o": [
      "It works with small data sets",
      "It needs no data at all",
      "It is always 100% accurate",
      "It avoids Python"
     ],
     "a": 0,
     "why": "Pretrained features carry over."
    },
    {
     "q": "YOLO is mainly used for…",
     "o": [
      "Fast object detection",
      "Text translation",
      "Database design",
      "Email"
     ],
     "a": 0,
     "why": "You Only Look Once = detection."
    }
   ],
   "teach": "Explain transfer learning using learning to scalp futures after already trading stocks.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Transfer learning",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Fine-tuning a pretrained model",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Object detection with YOLO",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Image segmentation",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Hugging Face and timm model hubs",
     "skill": "Tools",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Evaluating vision models",
     "skill": "Quality control",
     "soon": true
    }
   ]
  },
  {
   "id": "gan",
   "title": "Generative Models (GANs)",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "How GANs work, uses, ethics, and building one end to end.",
   "learn": [
    {
     "h": "Two networks compete",
     "p": [
      "A <b>generator</b> makes fake images; a <b>discriminator</b> tries to spot fakes. They push each other until the fakes look real."
     ]
    },
    {
     "h": "Today's generative tools",
     "p": [
      "GANs led the way; <b>diffusion models</b> power most image generators today (like the tools inside Higgsfield)."
     ],
     "list": [
      "Uses: product mockups, data augmentation, art.",
      "Risks: deepfakes, consent, copyright."
     ]
    }
   ],
   "terms": [
    [
     "GAN",
     "Generative adversarial network: generator vs. discriminator."
    ],
    [
     "Generator",
     "The network that creates images."
    ],
    [
     "Discriminator",
     "The network that judges real vs. fake."
    ],
    [
     "Diffusion model",
     "Generates images by removing noise step by step."
    ],
    [
     "Deepfake",
     "Realistic fake media of a real person."
    ]
   ],
   "fde": "Clients will ask for AI images and avatars. Know the tech, and always get written consent before using anyone's likeness.",
   "res": [
    {
     "t": "Google · GAN course",
     "u": "https://developers.google.com/machine-learning/gan",
     "s": "Short, clear GAN overview.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "In a GAN, the part that judges real vs. fake is the…",
     "o": [
      "Discriminator",
      "Generator",
      "Tokenizer",
      "Pooling layer"
     ],
     "a": 0,
     "why": "It discriminates."
    },
    {
     "q": "Most modern image generators are…",
     "o": [
      "Diffusion models",
      "Decision trees",
      "SQL databases",
      "RNNs"
     ],
     "a": 0,
     "why": "Diffusion took over from GANs."
    },
    {
     "q": "Before generating an avatar of a real person you need…",
     "o": [
      "Their consent",
      "Nothing",
      "A bigger GPU only",
      "A logo"
     ],
     "a": 0,
     "why": "Likeness requires consent."
    }
   ],
   "teach": "Explain GANs vs. diffusion and the consent rules you follow for client avatars.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Autoencoders",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "GANs: generator vs. discriminator",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Diffusion models",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Text-to-image and image editing",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Deepfakes and content authenticity",
     "skill": "Ethics",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Generative vision for clients",
     "skill": "Discovery and scoping",
     "soon": true
    }
   ]
  },
  {
   "id": "vendor",
   "title": "Vendor Tools, Edge AI & the Future",
   "lanes": [
    "I",
    "A"
   ],
   "sum": "Vendor workflows, pretrained toolkits, Edge AI, IoT, cloud deployment, limits.",
   "learn": [
    {
     "h": "Buy vs. build",
     "list": [
      "Vendor vision APIs (AWS Rekognition, Google Vision, Azure AI Vision): fastest start, pay per image.",
      "Custom fine-tuned models: more control and lower cost at scale."
     ]
    },
    {
     "h": "Edge AI",
     "p": [
      "Running models on the device (phone, camera, Raspberry Pi) instead of the cloud: faster, works offline, keeps images private."
     ]
    }
   ],
   "terms": [
    [
     "Vision API",
     "A cloud service that analyzes images for you."
    ],
    [
     "Edge AI",
     "Running AI on the device itself."
    ],
    [
     "Latency",
     "Delay between input and answer."
    ],
    [
     "IoT",
     "Internet-connected devices."
    ]
   ],
   "fde": "Start with a vendor API for the pilot, then go custom only if cost, accuracy or privacy demand it. Say that in the proposal.",
   "res": [
    {
     "t": "Google Cloud Vision",
     "u": "https://cloud.google.com/vision",
     "s": "A vendor vision API: try the live demo.",
     "tag": "Free tier"
    }
   ],
   "quiz": [
    {
     "q": "Running a model on a camera instead of the cloud is…",
     "o": [
      "Edge AI",
      "SaaS",
      "A GAN",
      "Data augmentation"
     ],
     "a": 0,
     "why": "On-device = edge."
    },
    {
     "q": "Fastest way to start a vision pilot is usually…",
     "o": [
      "A vendor vision API",
      "Training a CNN from scratch",
      "Hiring a research lab",
      "Waiting"
     ],
     "a": 0,
     "why": "APIs work on day one."
    },
    {
     "q": "A key benefit of Edge AI is…",
     "o": [
      "Privacy and speed (images stay local)",
      "Unlimited GPUs",
      "No code needed",
      "Free cloud bills forever"
     ],
     "a": 0,
     "why": "Local processing."
    }
   ],
   "teach": "Recommend vendor API vs. custom model for a client counting inventory from shelf photos.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Cloud vision APIs: AWS, Google, Azure",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Build vs. buy for vision",
     "skill": "Discovery and scoping",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Edge AI: running models on phones and devices",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Multimodal models: vision plus language",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Deploying a vision app",
     "skill": "Cloud and deployment",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "The future of computer vision",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Visual Tagger for a Client",
  "why": "A real vision tool from a small client data set, the way an FDE actually does it.",
  "steps": [
   "Pick a client use: tag flooring types, sort artwork styles, or count items on a shelf.",
   "Collect 200–500 photos (with permission) and label them.",
   "Baseline with a vendor vision API.",
   "Fine-tune a pretrained model (fast.ai or PyTorch) and compare accuracy.",
   "Ship a phone-friendly demo: snap a photo, get the tag."
  ],
  "deliver": "Phone demo + a comparison table (vendor vs. custom: accuracy, cost, privacy).",
  "stretch": "Run it on-device (Edge AI) so photos never leave the phone."
 },
 "learner": "Juelz"
};
