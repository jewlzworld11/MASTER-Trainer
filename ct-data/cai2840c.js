/* CAI 2840C · Computer Vision · Fall 2027 · built to LESSON_STANDARD.md (12/13/2026).
   30 lessons in 8 units from master-trainer-drafts/CAI2840C (replaces the old 36-title placeholder map).
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys cai2840c.*). When the syllabus arrives: set syllabus.loaded = true, fill syllabus.info, add SCHOOL tags. */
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
 "lede": "<b>30 lessons in 8 units</b> built from the MDC CAI 2840C competencies, ending in an image-tagger capstone for a real client. Plain English, a worked example, a type-in turn, and a quiz of 5 that brings your misses back.",
 "why": [
  {
   "b": "For class",
   "s": "Covers all 7 MDC competencies. Tags say BACHELOR'S + FDE; SCHOOL is added when the syllabus arrives."
  },
  {
   "b": "For the FDE job",
   "s": "Most client vision work is classify, detect, or measure photos the client already has."
  },
  {
   "b": "How it counts",
   "s": "Quizzes save on this device. Missed questions return in later lessons."
  }
 ],
 "units": [
  {
   "id": "u1",
   "title": "Seeing as math",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Pixels, channels, vectors, matrices, and the convolution idea, plus a short history.",
   "learn": [
    {
     "h": "What computer vision is and where it is used",
     "p": [
      "A camera gives a computer a grid of numbers, nothing more. CV is the set of methods that turns those numbers into an answer: a label, a box around an object, or a yes/no."
     ]
    }
   ],
   "terms": [
    [
     "Computer vision",
     "Software that gets useful information out of images and video."
    ],
    [
     "Classification",
     "Giving the whole image one label."
    ],
    [
     "Pixel",
     "One dot in an image, stored as one number (gray) or three (color)."
    ],
    [
     "Channel",
     "One layer of color: red, green or blue."
    ],
    [
     "Dot product",
     "Multiply two lists item by item, then add."
    ],
    [
     "Filter (kernel)",
     "A small grid of numbers slid over an image to detect a pattern."
    ],
    [
     "ImageNet",
     "A large labeled image dataset used to train and compare models."
    ],
    [
     "Training data gap",
     "A kind of image the model never saw, so it handles badly."
    ]
   ],
   "fde": "You decide with the client whether the question is classification (which floor?) or detection (where is the damage?). That choice drives the data you collect.",
   "res": [
    {
     "t": "fast.ai · Practical Deep Learning for Coders (official course home)",
     "u": "https://course.fast.ai/",
     "by": "fast.ai",
     "tag": "Free",
     "s": "Course home. Part 1 lessons cover image classification, deployment and convolutions. Pick the matching lesson after this one."
    },
    {
     "t": "OpenCV docs · Basic Operations on Images",
     "u": "https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html",
     "by": "OpenCV",
     "tag": "Official",
     "s": "Official Python tutorial: read a pixel, split channels, crop."
    }
   ],
   "quiz": [
    {
     "q": "Asking \"which pixels are the road?\" is which task?",
     "o": [
      "Segmentation",
      "Classification",
      "Detection",
      "Compression"
     ],
     "a": 0,
     "why": "Labeling pixels by what they belong to is segmentation."
    },
    {
     "q": "A grayscale pixel is usually…",
     "o": [
      "One number from 0 to 255",
      "Three numbers",
      "A letter",
      "A color name"
     ],
     "a": 0,
     "why": "Gray needs only a brightness value."
    },
    {
     "q": "[1, 2] · [3, 4] =",
     "o": [
      "11",
      "7",
      "10",
      "24"
     ],
     "a": 0,
     "why": "3 + 8 = 11."
    },
    {
     "q": "Early CV mostly used…",
     "o": [
      "Hand-written rules",
      "Only deep learning",
      "Quantum chips",
      "No images"
     ],
     "a": 0,
     "why": "Deep learning came later."
    }
   ],
   "teach": "In your own words: what is the difference between classification and detection? Give one example of each.",
   "lessons": [
    {
     "id": "1-1",
     "t": "What computer vision is and where it is used",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "A flooring client sends you 400 job-site photos and asks, \"Can the computer tell which are oak and which are tile?\" That question is computer vision. <b>Computer vision (CV)</b> is software that gets useful information out of images and video.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "A camera gives a computer a grid of numbers, nothing more. CV is the set of methods that turns those numbers into an answer: a label, a box around an object, or a yes/no.",
        "The three jobs you will meet most: <b>classification</b> (what is in this picture?), <b>detection</b> (what is where?), and <b>segmentation</b> (which pixels belong to what?)."
       ]
      },
      {
       "h": "Where it shows up",
       "p": [
        "Reading text on documents, sorting photos, checking parts on a factory line, reading medical scans, and sorting inventory photos. In FDE work, the client usually already has photos and a slow human process. Your job is to find the narrow question a model can answer reliably."
       ]
      },
      {
       "h": "What it is not",
       "p": [
        "It does not \"understand\" a scene like a person. It finds patterns in pixels that matched labels it was trained on. Change the lighting or camera and it can fail."
       ]
      }
     ],
     "worked": {
      "setup": "A photo of one floor board needs a single answer: oak or maple.",
      "steps": [
       {
        "do": "Name the task: one label for the whole image.",
        "why": "Whole-image label means classification."
       },
       {
        "do": "Name the input: a grid of pixel numbers.",
        "why": "The model never sees \"wood\", only numbers."
       },
       {
        "do": "Name the output: one of two words, plus a confidence.",
        "why": "Confidence tells a human when to double-check."
       }
      ],
      "result": "Task: image classification with 2 classes."
     },
     "turn": {
      "q": "A phone app draws a box around each car in a parking-lot photo and labels each one. Is this classification, detection or segmentation? Type one word.",
      "a": [
       "detection"
      ],
      "hint": "The output is boxes with labels, not one label for the whole image and not a label for every pixel.",
      "sol": "Detection: it finds what is where. Classification gives one label per image. Segmentation labels each pixel."
     },
     "field": {
      "client": "Floor-type photos for a flooring client",
      "ask": "You decide with the client whether the question is classification (which floor?) or detection (where is the damage?). That choice drives the data you collect."
     },
     "explain": "In your own words: what is the difference between classification and detection? Give one example of each.",
     "quiz": [
      {
       "q": "Asking \"which pixels are the road?\" is which task?",
       "o": [
        "Segmentation",
        "Classification",
        "Detection",
        "Compression"
       ],
       "a": 0,
       "why": "Labeling pixels by what they belong to is segmentation."
      },
      {
       "q": "A model labels a whole photo \"tile\". That is…",
       "o": [
        "Augmentation",
        "Classification",
        "Detection",
        "Segmentation"
       ],
       "a": 1,
       "why": "One label for the whole image is classification."
      },
      {
       "q": "What does a computer receive from a camera?",
       "o": [
        "A list of words",
        "A 3D model",
        "A grid of numbers",
        "A description of objects"
       ],
       "a": 2,
       "why": "Pixels are numbers; everything else is built on top."
      },
      {
       "q": "Why can a model fail when the lighting changes?",
       "o": [
        "Computers dislike dark rooms",
        "Light deletes pixels",
        "The labels got longer",
        "It learned patterns from photos with different lighting"
       ],
       "a": 3,
       "why": "Models match patterns seen in training; a shifted pattern can break the match."
      },
      {
       "q": "In client work, the first thing to find is…",
       "o": [
        "The narrow question the model can answer reliably",
        "The biggest model available",
        "The most expensive camera",
        "A way to skip labeling"
       ],
       "a": 0,
       "why": "Scope the question before choosing any tool."
      }
     ],
     "cards": [
      [
       "Computer vision",
       "Software that gets useful information out of images and video."
      ],
      [
       "Classification",
       "Giving the whole image one label."
      ]
     ],
     "best": {
      "t": "Lecture 5: Computer vision",
      "u": "https://www.youtube.com/watch?v=J1QD9hLDEDY&t=3181s",
      "by": "Harvard CS50 AI",
      "tag": "Free",
      "s": "Official video, opens at 53:01. Linked and credited, never copied.",
      "mins": 10,
      "yt": {
       "id": "-4E2-0sxVUM",
       "t": "Computer Vision: Crash Course Computer Science #35",
       "by": "CrashCourse"
      }
     },
     "refresh": "cai2840c.1_1",
     "img": "media/lesson-cai2840c-1-1.jpg",
     "imgAlt": "A weathered wooden workbench with a loose spread of printed floor-sample photographs and a brass magnifying glass"
    },
    {
     "id": "1-2",
     "t": "Images as numbers: pixels and channels",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "The client's phone photo is 3000 by 4000 pixels. Before you can resize it, tag it or feed it to a model, you need to know exactly what is inside that file. It is numbers. Every CV tool you will use starts here.",
     "learn": [
      {
       "h": "Pixels",
       "p": [
        "A <b>pixel</b> is one dot in the image. A grayscale pixel is one number, usually from 0 (black) to 255 (white). A picture is a grid of those numbers: rows by columns."
       ]
      },
      {
       "h": "Channels",
       "p": [
        "A color image has <b>3 channels</b>: red, green and blue (RGB). Each pixel is three numbers, so the image is <b>height × width × 3</b>. Some libraries (OpenCV) store them as BGR, blue first. Mixing that up swaps your colors, a classic bug."
       ]
      },
      {
       "h": "Why numbers matter",
       "p": [
        "Brightness, contrast, and cropping are just arithmetic on that grid. Add 30 to every pixel and the picture gets brighter. A crop is slicing the grid."
       ]
      },
      {
       "h": "Size in memory",
       "p": [
        "Count of numbers = height × width × channels. A 100 × 100 RGB image holds 30,000 numbers."
       ]
      }
     ],
     "worked": {
      "setup": "How many numbers are in a 200 × 150 RGB image?",
      "steps": [
       {
        "do": "Multiply height by width: 200 × 150 = 30,000 pixels.",
        "why": "Each pixel position holds one value per channel."
       },
       {
        "do": "Multiply by 3 channels: 30,000 × 3.",
        "why": "Red, green and blue each need a number."
       }
      ],
      "result": "90,000 numbers."
     },
     "turn": {
      "q": "How many numbers are in a 64 × 64 RGB image? Type the number, no commas.",
      "a": [
       "12288"
      ],
      "hint": "64 × 64 = 4096 pixels. Then multiply by 3.",
      "sol": "64 × 64 = 4,096. 4,096 × 3 = 12,288."
     },
     "field": {
      "client": "Phone photos of floors from job sites",
      "ask": "Photos arrive in different sizes and orientations. You will standardize them before any model sees them."
     },
     "explain": "In your own words: why does a color photo have three numbers per pixel?",
     "quiz": [
      {
       "q": "A grayscale pixel is usually…",
       "o": [
        "A color name",
        "One number from 0 to 255",
        "Three numbers",
        "A letter"
       ],
       "a": 1,
       "why": "Gray needs only a brightness value."
      },
      {
       "q": "A 10 × 10 RGB image has how many numbers?",
       "o": [
        "30",
        "1,000",
        "300",
        "100"
       ],
       "a": 2,
       "why": "10 × 10 × 3 = 300."
      },
      {
       "q": "OpenCV's default color order is…",
       "o": [
        "RGB",
        "GRB",
        "Gray only",
        "BGR"
       ],
       "a": 3,
       "why": "OpenCV reads blue first. Convert before showing or sharing."
      },
      {
       "q": "Adding 30 to every pixel does what (up to the max)?",
       "o": [
        "Makes the image brighter",
        "Makes it blurrier",
        "Rotates it",
        "Removes color"
       ],
       "a": 0,
       "why": "Larger brightness values are brighter."
      },
      {
       "q": "A crop is best described as…",
       "o": [
        "Adding noise",
        "Slicing out part of the grid of numbers",
        "Re-training the model",
        "Changing the channel count"
       ],
       "a": 1,
       "why": "Cropping keeps a rectangle of rows and columns."
      }
     ],
     "cards": [
      [
       "Pixel",
       "One dot in an image, stored as one number (gray) or three (color)."
      ],
      [
       "Channel",
       "One layer of color: red, green or blue."
      ]
     ],
     "best": {
      "t": "OpenCV docs · Basic Operations on Images",
      "u": "https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html",
      "by": "OpenCV",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "06OHflWNCOE",
       "t": "Digital Images",
       "by": "Computerphile"
      }
     },
     "refresh": "cai2840c.1_2",
     "img": "media/lesson-cai2840c-1-2.jpg",
     "imgAlt": "A close-up of a woven linen cloth with every thread clearly visible, a brass magnifier resting on it"
    },
    {
     "id": "1-3",
     "t": "Math you need: vectors, matrices and the convolution idea",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 25,
     "why": "A CNN is mostly the same small multiply-and-add done millions of times. If you can follow one multiply-and-add by hand, you can follow the whole network. This lesson is the minimum math for the course.",
     "learn": [
      {
       "h": "Vectors and matrices",
       "p": [
        "A <b>vector</b> is a list of numbers, like [2, 5, 1]. A <b>matrix</b> is a grid of numbers. A grayscale image is a matrix."
       ]
      },
      {
       "h": "Dot product",
       "p": [
        "Multiply two lists item by item, then add. [1, 2, 3] · [4, 5, 6] = 4 + 10 + 18 = 32. A neuron does this: inputs times weights, summed."
       ]
      },
      {
       "h": "The convolution idea",
       "p": [
        "Take a small grid called a <b>filter</b> (or kernel). Lay it on one patch of the image, multiply matching cells, and add. That is one output number. Slide the filter over the image and you get a new grid that highlights what the filter looks for, like an edge.",
        "Details of sliding come in Unit 3. Today you just need the multiply-and-add."
       ]
      }
     ],
     "worked": {
      "setup": "Patch [[1,2],[3,4]] with filter [[1,0],[0,1]].",
      "steps": [
       {
        "do": "Multiply matching cells: 1×1, 2×0, 3×0, 4×1.",
        "why": "Same position pairs up."
       },
       {
        "do": "Add: 1 + 0 + 0 + 4.",
        "why": "Sum is the single output."
       }
      ],
      "result": "Output = 5."
     },
     "turn": {
      "q": "Dot product of [2, 3, 4] and [1, 0, 2]. Type the number.",
      "a": [
       "10"
      ],
      "hint": "2×1 + 3×0 + 4×2.",
      "sol": "2 + 0 + 8 = 10."
     },
     "field": {
      "client": "Explaining a model to a non-technical client",
      "ask": "Saying \"it multiplies and adds small patches of pixels\" is honest and clear. You will explain this often."
     },
     "explain": "In your own words: what happens when a filter is laid on one patch of an image?",
     "quiz": [
      {
       "q": "[1, 2] · [3, 4] =",
       "o": [
        "10",
        "24",
        "11",
        "7"
       ],
       "a": 2,
       "why": "3 + 8 = 11."
      },
      {
       "q": "A grayscale image is best seen as a…",
       "o": [
        "Single number",
        "Sentence",
        "Tree",
        "Matrix"
       ],
       "a": 3,
       "why": "Rows and columns of brightness values."
      },
      {
       "q": "A filter laid on a patch produces…",
       "o": [
        "One number",
        "A whole new image at once",
        "A label",
        "An error"
       ],
       "a": 0,
       "why": "Multiply matching cells and sum to one output."
      },
      {
       "q": "A neuron's core calculation is…",
       "o": [
        "Averaging labels",
        "Inputs times weights, summed",
        "Sorting",
        "Copying"
       ],
       "a": 1,
       "why": "It is a dot product (plus a bias)."
      },
      {
       "q": "Sliding a filter across the image gives…",
       "o": [
        "A backup",
        "A random image",
        "A new grid highlighting what the filter detects",
        "A smaller file"
       ],
       "a": 2,
       "why": "The output map shows where the pattern appears."
      }
     ],
     "cards": [
      [
       "Dot product",
       "Multiply two lists item by item, then add."
      ],
      [
       "Filter (kernel)",
       "A small grid of numbers slid over an image to detect a pattern."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Linear algebra",
      "u": "https://www.3blue1brown.com/topics/linear-algebra",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "KuXjwB4LzSA",
       "t": "But what is a convolution?",
       "by": "3Blue1Brown"
      }
     },
     "refresh": "cai2840c.1_3",
     "img": "media/lesson-cai2840c-1-3.jpg",
     "imgAlt": "A graph-paper notebook with hand-drawn grids and a brass ruler, pencil across it"
    },
    {
     "id": "1-4",
     "t": "A short history and social impact",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "A client asks, \"Is this safe to use on our customers?\" You need the history and the stakes to answer. CV has gone from hand-written rules to learned patterns, and the social effects have grown with it.",
     "learn": [
      {
       "h": "From rules to learning",
       "p": [
        "Early CV used rules a person wrote: find edges, match shapes. Around the early 2010s, deep networks trained on big labeled image sets (ImageNet is the famous one) started beating rule-based methods at classification, and learned features became the default."
       ]
      },
      {
       "h": "Why the data matters",
       "p": [
        "Models copy their training data. If the photos leave out certain people, places or lighting, the model does worse there. That is a technical problem with human consequences."
       ]
      },
      {
       "h": "Social impact",
       "p": [
        "Good: reading scans faster, inspecting parts, accessibility tools. Risky: identifying people without consent, surveillance, and bias in who gets misidentified. Lesson 26 goes deeper."
       ]
      },
      {
       "h": "Note",
       "p": [
        "I did not pull exact dates from a source for this lesson; check dates in the linked course before quoting any year to a client."
       ]
      }
     ],
     "worked": {
      "setup": "A client wants to tag staff photos. What question comes before any code?",
      "steps": [
       {
        "do": "Ask: do the people in the photos agree to this?",
        "why": "Consent comes first."
       },
       {
        "do": "Ask: is a face-based method needed at all?",
        "why": "Often the task can avoid faces."
       }
      ],
      "result": "Decide consent and necessity before building."
     },
     "turn": {
      "q": "A model trained mostly on bright daytime photos fails at night. Name the cause in two words.",
      "a": [
       "trainingdata",
       "trainingdatagap",
       "datagap",
       "databias",
       "samplingbias"
      ],
      "hint": "Think about what the model was shown.",
      "sol": "The training data did not include night photos, so it never learned them."
     },
     "field": {
      "client": "A client asking whether CV is safe for customers",
      "ask": "You answer with the data they used, consent, and error rates by group, not a blanket yes."
     },
     "explain": "In your own words: why can a model be less accurate for some groups of people?",
     "quiz": [
      {
       "q": "Early CV mostly used…",
       "o": [
        "Only deep learning",
        "Quantum chips",
        "No images",
        "Hand-written rules"
       ],
       "a": 3,
       "why": "Deep learning came later."
      },
      {
       "q": "A model works badly on a group missing from its training photos. This is a…",
       "o": [
        "Data gap",
        "Hardware fault",
        "Screen problem",
        "Licensing issue"
       ],
       "a": 0,
       "why": "Models reflect what they were trained on."
      },
      {
       "q": "ImageNet is best described as…",
       "o": [
        "A GPU",
        "A large labeled image dataset",
        "A phone",
        "A camera brand"
       ],
       "a": 1,
       "why": "It is a labeled dataset used to train and compare models."
      },
      {
       "q": "Before tagging photos of people you should…",
       "o": [
        "Buy more GPUs",
        "Delete labels",
        "Confirm consent and whether faces are needed",
        "Skip testing"
       ],
       "a": 2,
       "why": "Consent and necessity come first."
      },
      {
       "q": "A fair summary of CV's impact is…",
       "o": [
        "Always harmless",
        "Always harmful",
        "Irrelevant",
        "Useful and risky depending on use"
       ],
       "a": 3,
       "why": "Same tool, different uses."
      }
     ],
     "cards": [
      [
       "ImageNet",
       "A large labeled image dataset used to train and compare models."
      ],
      [
       "Training data gap",
       "A kind of image the model never saw, so it handles badly."
      ]
     ],
     "best": {
      "t": "Gender Shades: overview",
      "u": "https://www.media.mit.edu/projects/gender-shades/overview/",
      "by": "MIT Media Lab",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai2840c.1_4",
     "img": "media/lesson-cai2840c-1-4.jpg",
     "imgAlt": "An old wooden camera on a tripod beside a stack of vintage photo prints on a library table"
    }
   ]
  },
  {
   "id": "u2",
   "title": "Data",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "The steps of a CV project, collecting and labeling with ethics, preprocessing, imbalance and segmentation.",
   "learn": [
    {
     "h": "Steps of a computer vision project",
     "p": [
      "1. <b>Define the question</b> and what counts as success. 2. <b>Collect</b> images. 3. <b>Label</b> them. 4. <b>Preprocess</b> (resize, clean). 5. <b>Train</b> a model. 6. <b>Evaluate</b> on images it never saw. 7. <b>Deploy</b> and watch it. 8. <b>Improve</b> from mistakes."
     ]
    }
   ],
   "terms": [
    [
     "Evaluation",
     "Testing a model on images it never trained on."
    ],
    [
     "Labeling",
     "Attaching the right answer to each training image."
    ],
    [
     "Label",
     "The correct answer attached to a training image."
    ],
    [
     "Provenance",
     "A record of where data came from and your right to use it."
    ],
    [
     "Augmentation",
     "Making varied training copies by flipping, shifting or brightening images."
    ],
    [
     "Normalization",
     "Scaling pixel values to a small range such as 0 to 1."
    ],
    [
     "Imbalanced data",
     "Data where some classes have far more examples than others."
    ],
    [
     "Majority class",
     "The class with the most examples."
    ],
    [
     "Mask",
     "A grid, same size as the image, marking what each pixel is."
    ],
    [
     "Color segmentation",
     "Choosing pixels by color range."
    ]
   ],
   "fde": "A one-page plan with the question, the data source and the success number is the first deliverable.",
   "res": [
    {
     "t": "fast.ai · Practical Deep Learning for Coders (official course home)",
     "u": "https://course.fast.ai/",
     "by": "fast.ai",
     "tag": "Free",
     "s": "Course home. Part 1 lessons cover image classification, deployment and convolutions. Pick the matching lesson after this one."
    },
    {
     "t": "fast.ai · Practical Deep Learning for Coders (official course home)",
     "u": "https://course.fast.ai/",
     "by": "fast.ai",
     "tag": "Free",
     "s": "Course home. Part 1 lessons cover image classification, deployment and convolutions. Pick the matching lesson after this one."
    }
   ],
   "quiz": [
    {
     "q": "The first step is…",
     "o": [
      "Define the question and success target",
      "Train the model",
      "Deploy",
      "Buy a GPU"
     ],
     "a": 0,
     "why": "A goal makes the rest testable."
    },
    {
     "q": "Photos found online are…",
     "o": [
      "Not automatically free to use",
      "Always free",
      "Always yours",
      "Public domain"
     ],
     "a": 0,
     "why": "Check the license."
    },
    {
     "q": "Resizing gives the model…",
     "o": [
      "A fixed input shape",
      "More colors",
      "Labels",
      "A new camera"
     ],
     "a": 0,
     "why": "Models need consistent input size."
    },
    {
     "q": "An imbalanced dataset has…",
     "o": [
      "Very uneven class counts",
      "Equal classes",
      "No labels",
      "Only color images"
     ],
     "a": 0,
     "why": "That is the definition."
    },
    {
     "q": "Segmentation outputs…",
     "o": [
      "A per-pixel mask",
      "One label",
      "A file name",
      "A video"
     ],
     "a": 0,
     "why": "Each pixel gets a class."
    }
   ],
   "teach": "In your own words: why is defining the success number before training important?",
   "lessons": [
    {
     "id": "2-1",
     "t": "Steps of a computer vision project",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "Mr. Wood says, \"Just make it recognize floors.\" Without a plan you spend weeks training the wrong thing. Every CV project follows the same loop, and knowing it lets you scope work and say no to vague asks.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "1. <b>Define the question</b> and what counts as success. 2. <b>Collect</b> images. 3. <b>Label</b> them. 4. <b>Preprocess</b> (resize, clean). 5. <b>Train</b> a model. 6. <b>Evaluate</b> on images it never saw. 7. <b>Deploy</b> and watch it. 8. <b>Improve</b> from mistakes."
       ]
      },
      {
       "h": "Where time goes",
       "p": [
        "Most of the effort is steps 2 to 4 (data), not training. A clean small dataset beats a messy big one."
       ]
      },
      {
       "h": "Success in numbers",
       "p": [
        "Agree on a target before building, like \"correct on 9 of 10 test photos\". Without it, you cannot tell the client whether you are done."
       ]
      }
     ],
     "worked": {
      "setup": "Client: \"Sort my floor photos.\" Which step comes first?",
      "steps": [
       {
        "do": "Define the question: which classes, what accuracy?",
        "why": "Everything later depends on it."
       },
       {
        "do": "Then collect and label images.",
        "why": "Data comes before training."
       }
      ],
      "result": "Define the question and success target first."
     },
     "turn": {
      "q": "Which step uses images the model has never seen: training or evaluating? Type one word.",
      "a": [
       "evaluating",
       "evaluation",
       "evaluate"
      ],
      "hint": "Think about why you hold photos back.",
      "sol": "Evaluation uses unseen photos to check the model honestly."
     },
     "field": {
      "client": "Scoping any new vision job with a client",
      "ask": "A one-page plan with the question, the data source and the success number is the first deliverable."
     },
     "explain": "In your own words: why is defining the success number before training important?",
     "quiz": [
      {
       "q": "The first step is…",
       "o": [
        "Buy a GPU",
        "Define the question and success target",
        "Train the model",
        "Deploy"
       ],
       "a": 1,
       "why": "A goal makes the rest testable."
      },
      {
       "q": "Most project time usually goes to…",
       "o": [
        "Choosing colors",
        "Meetings only",
        "Data collection and labeling",
        "Typing model code"
       ],
       "a": 2,
       "why": "Data work dominates."
      },
      {
       "q": "You evaluate a model on…",
       "o": [
        "Its training images only",
        "No images",
        "Random text",
        "Images it did not train on"
       ],
       "a": 3,
       "why": "Otherwise you only measure memorization."
      },
      {
       "q": "Success should be…",
       "o": [
        "Agreed as a number before building",
        "Decided afterward",
        "Unnecessary",
        "Set by the camera"
       ],
       "a": 0,
       "why": "A target prevents moving goalposts."
      },
      {
       "q": "After deploy you should…",
       "o": [
        "Retrain daily without checking",
        "Monitor and improve from mistakes",
        "Stop forever",
        "Delete the data"
       ],
       "a": 1,
       "why": "Models drift as real photos change."
      }
     ],
     "cards": [
      [
       "Evaluation",
       "Testing a model on images it never trained on."
      ],
      [
       "Labeling",
       "Attaching the right answer to each training image."
      ]
     ],
     "best": {
      "t": "ML Phase I: your first pipeline",
      "u": "https://developers.google.com/machine-learning/guides/rules-of-ml#ml_phase_i_your_first_pipeline",
      "by": "Google Rules of Machine Learning",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 15
     },
     "refresh": "cai2840c.2_1",
     "img": "media/lesson-cai2840c-2-1.jpg",
     "imgAlt": "A carpenter's blueprint spread flat with a pencil, tape measure and a stack of index cards in sequence"
    },
    {
     "id": "2-2",
     "t": "Collecting and labeling data, with ethics",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 20,
     "why": "The client hands you a folder of photos, some taken by employees, some pulled from a website. Before you train anything: do you have the right to use these, and are the labels right?",
     "learn": [
      {
       "h": "Where images come from",
       "p": [
        "Client-owned photos, public datasets, licensed stock, and new photos you take. Use only what the client owns or has permission to use. A photo being online does not make it free to use."
       ]
      },
      {
       "h": "Labeling",
       "p": [
        "A label is the right answer attached to an image, like \"oak\". Write a short rule (\"if more than half the board is covered, label it \"covered\"\") so two people label the same way. Check a sample of labels for mistakes."
       ]
      },
      {
       "h": "Ethics checklist",
       "p": [
        "Consent for photos of people. Faces and license plates are personal data: avoid them or blur them. Check the data for missing groups. Keep a record of where each image came from."
       ]
      },
      {
       "h": "The course capstone rule",
       "p": [
        "Capstone images must be ones the client owns and agrees to share. No face images."
       ]
      }
     ],
     "worked": {
      "setup": "The client's folder has 50 photos from a stock website. Can you train on them?",
      "steps": [
       {
        "do": "Check the license for each photo.",
        "why": "Stock sites set terms on use."
       },
       {
        "do": "Ask the client what they own.",
        "why": "Use client-owned photos first."
       }
      ],
      "result": "Only after the license or ownership is confirmed."
     },
     "turn": {
      "q": "What should you write down so two people label the same way? Type two words.",
      "a": [
       "labelingrule",
       "labelrule",
       "labelingguide",
       "labelguide",
       "writtenrule"
      ],
      "hint": "Think: a short written ___ ___.",
      "sol": "A labeling rule or guide."
     },
     "field": {
      "client": "Mr. Wood's job-site photos",
      "ask": "Confirm they are his photos and that nobody identifiable is in them before you load a single file."
     },
     "explain": "In your own words: name two things to check before using a folder of photos from a client.",
     "quiz": [
      {
       "q": "Photos found online are…",
       "o": [
        "Always yours",
        "Public domain",
        "Not automatically free to use",
        "Always free"
       ],
       "a": 2,
       "why": "Check the license."
      },
      {
       "q": "Why write a labeling rule?",
       "o": [
        "Faster cameras",
        "Smaller files",
        "More colors",
        "Consistent labels"
       ],
       "a": 3,
       "why": "Inconsistent labels teach the model confusion."
      },
      {
       "q": "Faces in training data call for…",
       "o": [
        "Consent or avoiding faces",
        "Nothing special",
        "More faces",
        "Ignoring privacy"
       ],
       "a": 0,
       "why": "Faces are personal data."
      },
      {
       "q": "Keeping a record of image sources helps…",
       "o": [
        "Pick the model",
        "Prove you had the right to use them",
        "Increase accuracy automatically",
        "Compress images"
       ],
       "a": 1,
       "why": "Provenance protects you and the client."
      },
      {
       "q": "Good practice for labels is to…",
       "o": [
        "Delete half",
        "Change them every run",
        "Spot-check a sample",
        "Trust them blindly"
       ],
       "a": 2,
       "why": "Checking finds errors early."
      }
     ],
     "cards": [
      [
       "Label",
       "The correct answer attached to a training image."
      ],
      [
       "Provenance",
       "A record of where data came from and your right to use it."
      ]
     ],
     "best": {
      "t": "Data Collection + Evaluation",
      "u": "https://pair.withgoogle.com/chapter/data-collection/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "refresh": "cai2840c.2_2",
     "img": "media/lesson-cai2840c-2-2.jpg",
     "imgAlt": "Rows of labeled manila folders and wooden sample boards on a shelf, tags without readable text"
    },
    {
     "id": "2-3",
     "t": "Preprocessing and augmentation",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 20,
     "why": "Photos come in every size, brightness and orientation. A model needs a fixed input shape, and with few photos you can stretch your data by transforming copies. Both are standard steps.",
     "learn": [
      {
       "h": "Preprocessing",
       "p": [
        "<b>Resize</b> every image to one size (like 224 × 224). <b>Normalize</b> pixel values to a smaller range (like 0 to 1) so training is stable. <b>Crop</b> to the part that matters."
       ]
      },
      {
       "h": "Augmentation",
       "p": [
        "<b>Augmentation</b> makes new training images by changing existing ones: flip, rotate a little, shift, change brightness. The label stays the same. It teaches the model that small changes do not change the answer."
       ]
      },
      {
       "h": "Use it carefully",
       "p": [
        "Do not augment in ways that change the label. Flipping a photo of text turns it into mirror text. Apply augmentation only to the training set, never to the test set."
       ]
      }
     ],
     "worked": {
      "setup": "Normalize a pixel value of 51 to the 0-to-1 range (max 255).",
      "steps": [
       {
        "do": "Divide by 255.",
        "why": "255 is the largest value."
       },
       {
        "do": "51 ÷ 255 = 0.2.",
        "why": "Now between 0 and 1."
       }
      ],
      "result": "0.2."
     },
     "turn": {
      "q": "Normalize a pixel value of 255 to the 0-to-1 range. Type the number.",
      "a": [
       "1",
       "1.0"
      ],
      "hint": "Divide by 255.",
      "sol": "255 ÷ 255 = 1."
     },
     "field": {
      "client": "Small client datasets",
      "ask": "A client with 200 photos can still train something useful if you augment sensibly and test on untouched photos."
     },
     "explain": "In your own words: why is the test set left unaugmented?",
     "quiz": [
      {
       "q": "Resizing gives the model…",
       "o": [
        "More colors",
        "Labels",
        "A new camera",
        "A fixed input shape"
       ],
       "a": 3,
       "why": "Models need consistent input size."
      },
      {
       "q": "Augmentation is…",
       "o": [
        "Creating varied copies of training images",
        "Deleting images",
        "Making labels longer",
        "Compressing files"
       ],
       "a": 0,
       "why": "Transformed copies add variety."
      },
      {
       "q": "Where should augmentation be applied?",
       "o": [
        "Neither",
        "Training set only",
        "Test set only",
        "Both equally"
       ],
       "a": 1,
       "why": "The test set must stay honest."
      },
      {
       "q": "Which could ruin the label?",
       "o": [
        "Small crop",
        "Tiny rotation",
        "Flipping a photo of text",
        "Small brightness change"
       ],
       "a": 2,
       "why": "Mirror text changes what is shown."
      },
      {
       "q": "Normalizing 0 to 255 values to 0 to 1 means…",
       "o": [
        "Multiplying by 255",
        "Adding 255",
        "Subtracting 1",
        "Dividing by 255"
       ],
       "a": 3,
       "why": "Divide by the max."
      }
     ],
     "cards": [
      [
       "Augmentation",
       "Making varied training copies by flipping, shifting or brightening images."
      ],
      [
       "Normalization",
       "Scaling pixel values to a small range such as 0 to 1."
      ]
     ],
     "best": {
      "t": "torchvision docs · Transforming images, videos, boxes and more",
      "u": "https://docs.pytorch.org/vision/stable/transforms.html",
      "by": "PyTorch",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "JI8saFjK84o",
       "t": "Data Augmentation",
       "by": "DeepLearning.AI"
      }
     },
     "refresh": "cai2840c.2_3",
     "img": "media/lesson-cai2840c-2-3.jpg",
     "imgAlt": "Printed floor photos cropped with a brass paper trimmer, offcuts on the desk"
    },
    {
     "id": "2-4",
     "t": "Imbalanced data",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "A client wants to catch cracked tiles. Only 3 of every 100 photos show a crack. A model that always says \"no crack\" is 97% right and completely useless. This trap catches many beginners.",
     "learn": [
      {
       "h": "What imbalance is",
       "p": [
        "<b>Imbalanced data</b> means some classes have far more examples than others. Accuracy then hides failure on the rare class."
       ]
      },
      {
       "h": "Fixes",
       "p": [
        "Collect more of the rare class. Give rare examples more weight in training. Repeat or augment rare images. Reduce the common class. Judge the model by how it does on the rare class, not just overall accuracy."
       ]
      },
      {
       "h": "Say it to the client",
       "p": [
        "\"Overall accuracy looks high because most photos are fine. What matters is how many real cracks we catch.\""
       ]
      }
     ],
     "worked": {
      "setup": "100 photos: 97 fine, 3 cracked. The model always says \"fine\". Accuracy?",
      "steps": [
       {
        "do": "It is right on all 97 fine photos.",
        "why": "It gets none of the cracks."
       },
       {
        "do": "97 ÷ 100 = 97%.",
        "why": "High number, zero cracks found."
       }
      ],
      "result": "97% accuracy, 0% of cracks caught."
     },
     "turn": {
      "q": "In the example above, what percent of cracks does the always-fine model catch? Type the number.",
      "a": [
       "0",
       "0%"
      ],
      "hint": "It never says crack.",
      "sol": "Zero cracks caught."
     },
     "field": {
      "client": "Defect detection (cracks, stains, damage)",
      "ask": "Defects are rare by nature. Always ask how many real defects the model finds and how many it misses."
     },
     "explain": "In your own words: why can 97% accuracy still be a bad model?",
     "quiz": [
      {
       "q": "An imbalanced dataset has…",
       "o": [
        "Very uneven class counts",
        "Equal classes",
        "No labels",
        "Only color images"
       ],
       "a": 0,
       "why": "That is the definition."
      },
      {
       "q": "A model always says the common class. Accuracy is…",
       "o": [
        "Perfect and useful",
        "High but useless",
        "Always 50%",
        "Zero"
       ],
       "a": 1,
       "why": "The rare class is ignored."
      },
      {
       "q": "One fix is…",
       "o": [
        "Hide results",
        "Lower resolution",
        "Collect more rare-class images",
        "Delete the rare class"
       ],
       "a": 2,
       "why": "More rare examples help."
      },
      {
       "q": "Judge a rare-class model by…",
       "o": [
        "Overall accuracy only",
        "File size",
        "Training time",
        "Performance on the rare class"
       ],
       "a": 3,
       "why": "The rare class is the goal."
      },
      {
       "q": "Overall accuracy can mislead when…",
       "o": [
        "Classes are very uneven",
        "Photos are color",
        "Training is fast",
        "Labels exist"
       ],
       "a": 0,
       "why": "Majority class dominates the score."
      }
     ],
     "cards": [
      [
       "Imbalanced data",
       "Data where some classes have far more examples than others."
      ],
      [
       "Majority class",
       "The class with the most examples."
      ]
     ],
     "best": {
      "t": "Accuracy, recall, precision and related metrics",
      "u": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10
     },
     "refresh": "cai2840c.2_4",
     "img": "media/lesson-cai2840c-2-4.jpg",
     "imgAlt": "A scale balance with a heavy pile of plain wood blocks on one side and a single small cracked tile on the other"
    },
    {
     "id": "2-5",
     "t": "Segmentation: image versus color",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 20,
     "why": "The client wants to measure how much of a wall is covered by tile. You need to know which pixels are tile, not just whether tile appears. That is segmentation.",
     "learn": [
      {
       "h": "Two kinds",
       "p": [
        "<b>Color segmentation</b> picks pixels by color range, like \"all pixels that are brownish\". Simple and fast, but breaks when lighting changes. <b>Image segmentation</b> uses a trained model to label each pixel by what it belongs to, which copes better with shadows and texture."
       ]
      },
      {
       "h": "Output",
       "p": [
        "A <b>mask</b>: a grid the same size as the image where each cell says what that pixel is."
       ]
      },
      {
       "h": "Choosing",
       "p": [
        "Try color segmentation first if the scene is controlled (same light, plain background). Use a model when the scene varies."
       ]
      }
     ],
     "worked": {
      "setup": "Mask for a 4 × 4 image: 6 pixels are tile. What fraction is tile?",
      "steps": [
       {
        "do": "Total pixels: 4 × 4 = 16.",
        "why": "Rows times columns."
       },
       {
        "do": "Tile pixels ÷ total: 6 ÷ 16.",
        "why": "The mask counts tile pixels."
       }
      ],
      "result": "6/16 = 0.375, or 37.5%."
     },
     "turn": {
      "q": "A mask for a 10 × 10 image has 25 tile pixels. What percent is tile? Type the number.",
      "a": [
       "25",
       "25%"
      ],
      "hint": "Total pixels are 100.",
      "sol": "25 ÷ 100 = 25%."
     },
     "field": {
      "client": "Measuring coverage, area or damage in photos",
      "ask": "Percent of pixels in a mask turns a photo into a number the client can act on."
     },
     "explain": "In your own words: when would you choose color segmentation over a trained model?",
     "quiz": [
      {
       "q": "Segmentation outputs…",
       "o": [
        "A video",
        "A per-pixel mask",
        "One label",
        "A file name"
       ],
       "a": 1,
       "why": "Each pixel gets a class."
      },
      {
       "q": "Color segmentation uses…",
       "o": [
        "Faces",
        "Audio",
        "Color ranges",
        "A deep network always"
       ],
       "a": 2,
       "why": "Pixels within a color range."
      },
      {
       "q": "Color segmentation is weak when…",
       "o": [
        "Image is small",
        "File is PNG",
        "Labels exist",
        "Lighting changes"
       ],
       "a": 3,
       "why": "Colors shift with light."
      },
      {
       "q": "When the scene varies, prefer…",
       "o": [
        "A trained segmentation model",
        "Color range only",
        "No analysis",
        "Guessing"
       ],
       "a": 0,
       "why": "Learned models adapt better."
      },
      {
       "q": "A mask is the same size as…",
       "o": [
        "The label file",
        "The image",
        "The dataset",
        "The GPU"
       ],
       "a": 1,
       "why": "One cell per pixel."
      }
     ],
     "cards": [
      [
       "Mask",
       "A grid, same size as the image, marking what each pixel is."
      ],
      [
       "Color segmentation",
       "Choosing pixels by color range."
      ]
     ],
     "best": {
      "t": "OpenCV docs · OpenCV-Python Tutorials",
      "u": "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html",
      "by": "OpenCV",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in).",
      "yt": {
       "id": "5QUmlXBb0MY",
       "t": "Image Segmentation, Semantic Segmentation, Instance Segmentation",
       "by": "LearnOpenCV"
      }
     },
     "refresh": "cai2840c.2_5",
     "img": "media/lesson-cai2840c-2-5.jpg",
     "imgAlt": "Colored tile samples sorted into separate neat groups on a table"
    }
   ]
  },
  {
   "id": "u3",
   "title": "CNNs",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Features, convolution, pooling, activations, building and training a CNN, architectures, and the confusion matrix.",
   "learn": [
    {
     "h": "From pixels to features",
     "p": [
      "A <b>feature</b> is a pattern in the image that helps answer the question: an edge, a texture, a corner, a shape."
     ]
    }
   ],
   "terms": [
    [
     "Feature",
     "A pattern in an image that helps answer the question."
    ],
    [
     "Edge",
     "A place where brightness changes sharply."
    ],
    [
     "Stride",
     "How many pixels the filter moves each step."
    ],
    [
     "Pooling",
     "Shrinking a map by keeping one value (such as the max) from each window."
    ],
    [
     "ReLU",
     "An activation that keeps positives and turns negatives into 0."
    ],
    [
     "Softmax",
     "Turns scores into probabilities that add up to 1."
    ],
    [
     "Flatten",
     "Turning feature maps into one long list of numbers."
    ],
    [
     "Parameter",
     "A weight the model learns in training."
    ],
    [
     "Epoch",
     "One full pass through the training data."
    ],
    [
     "Overfitting",
     "Memorizing training data instead of learning general patterns."
    ],
    [
     "ResNet",
     "A CNN family built on skip connections that allow very deep networks."
    ],
    [
     "Backbone",
     "The main feature-extracting part of a model."
    ],
    [
     "Precision",
     "Of the cases the model called yes, the share that were right."
    ],
    [
     "Recall",
     "Of the real yes cases, the share the model found."
    ]
   ],
   "fde": "Learned filters only find patterns they have seen examples of.",
   "res": [
    {
     "t": "Stanford CS231n notes · Convolutional Neural Networks",
     "u": "https://cs231n.github.io/convolutional-networks/",
     "by": "Stanford CS231n",
     "tag": "Free",
     "s": "Official course notes on layers, filter sizes, stride and padding."
    },
    {
     "t": "Stanford CS231n notes · Convolutional Neural Networks",
     "u": "https://cs231n.github.io/convolutional-networks/",
     "by": "Stanford CS231n",
     "tag": "Free",
     "s": "Official course notes on layers, filter sizes, stride and padding."
    }
   ],
   "quiz": [
    {
     "q": "A feature is…",
     "o": [
      "A pattern that helps answer the question",
      "A file type",
      "A label",
      "A camera setting"
     ],
     "a": 0,
     "why": "Edges and textures are features."
    },
    {
     "q": "(10 − 3 + 0) ÷ 1 + 1 =",
     "o": [
      "8",
      "7",
      "10",
      "9"
     ],
     "a": 0,
     "why": "7 + 1 = 8."
    },
    {
     "q": "ReLU(−6) =",
     "o": [
      "0",
      "−6",
      "6",
      "1"
     ],
     "a": 0,
     "why": "Negatives become 0."
    },
    {
     "q": "Flatten does…",
     "o": [
      "Turns maps into one long list",
      "Adds filters",
      "Resizes the photo",
      "Removes labels"
     ],
     "a": 0,
     "why": "Prepares for dense layers."
    },
    {
     "q": "Learning rate is…",
     "o": [
      "Size of each weight adjustment",
      "Image count",
      "Number of classes",
      "File size"
     ],
     "a": 0,
     "why": "Too big overshoots; too small crawls."
    },
    {
     "q": "Skip connections come from…",
     "o": [
      "ResNet",
      "LeNet",
      "VGG",
      "None"
     ],
     "a": 0,
     "why": "Residual blocks."
    },
    {
     "q": "A false negative is…",
     "o": [
      "A missed real case",
      "A false alarm",
      "A correct yes",
      "A correct no"
     ],
     "a": 0,
     "why": "Said no, truth was yes."
    }
   ],
   "teach": "In your own words: how can a layer detect an edge using subtraction?",
   "lessons": [
    {
     "id": "3-1",
     "t": "From pixels to features",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 20,
     "why": "A floor photo is thousands of numbers. The model cannot judge it pixel by pixel. It builds up from simple patterns (edges) to bigger ones (grain, board shape) to a final answer. That building-up is the point of a CNN.",
     "learn": [
      {
       "h": "What a feature is",
       "p": [
        "A <b>feature</b> is a pattern in the image that helps answer the question: an edge, a texture, a corner, a shape."
       ]
      },
      {
       "h": "Edges from a filter",
       "p": [
        "A filter like [−1, +1] subtracts a pixel from its neighbor. Where the brightness jumps, the result is large: that is an edge. Where it is flat, the result is 0."
       ]
      },
      {
       "h": "Layers build up",
       "p": [
        "Early layers find edges and textures. Middle layers combine them into parts. Later layers combine parts into whole things. Old methods hand-built features; CNNs learn the filters from data."
       ]
      }
     ],
     "worked": {
      "setup": "Row of pixels [10, 10, 10, 50, 50] with filter [−1, +1] (previous pixel subtracted from the next).",
      "steps": [
       {
        "do": "Pairs: (10,10), (10,10), (10,50), (50,50).",
        "why": "Each step looks at two neighbors."
       },
       {
        "do": "Differences: 0, 0, 40, 0.",
        "why": "Only the jump is nonzero."
       }
      ],
      "result": "Output [0, 0, 40, 0]. The 40 marks the edge."
     },
     "turn": {
      "q": "Row [5, 5, 9, 9] with filter [−1, +1]. Type the three outputs separated by commas.",
      "a": [
       "0,4,0"
      ],
      "hint": "Subtract each pixel from the next one.",
      "sol": "5−5 = 0, 9−5 = 4, 9−9 = 0."
     },
     "field": {
      "client": "Explaining why a model needs lots of varied photos",
      "ask": "Learned filters only find patterns they have seen examples of."
     },
     "explain": "In your own words: how can a layer detect an edge using subtraction?",
     "quiz": [
      {
       "q": "A feature is…",
       "o": [
        "A label",
        "A camera setting",
        "A pattern that helps answer the question",
        "A file type"
       ],
       "a": 2,
       "why": "Edges and textures are features."
      },
      {
       "q": "A big output from [−1,+1] means…",
       "o": [
        "A flat area",
        "A bug",
        "A color",
        "A brightness jump (edge)"
       ],
       "a": 3,
       "why": "The filter responds to change."
      },
      {
       "q": "Early CNN layers usually find…",
       "o": [
        "Edges and textures",
        "Whole objects",
        "Labels",
        "File names"
       ],
       "a": 0,
       "why": "Simple patterns come first."
      },
      {
       "q": "CNN filters are…",
       "o": [
        "Printed on the camera",
        "Learned from data",
        "Always hand-written",
        "Random forever"
       ],
       "a": 1,
       "why": "Training adjusts them."
      },
      {
       "q": "Later layers combine…",
       "o": [
        "Labels into pixels",
        "Nothing",
        "Earlier patterns into bigger ones",
        "Pixels into files"
       ],
       "a": 2,
       "why": "Features build on features."
      }
     ],
     "cards": [
      [
       "Feature",
       "A pattern in an image that helps answer the question."
      ],
      [
       "Edge",
       "A place where brightness changes sharply."
      ]
     ],
     "best": {
      "t": "Stanford CS231n notes · Convolutional Neural Networks",
      "u": "https://cs231n.github.io/convolutional-networks/",
      "by": "Stanford CS231n",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cai2840c.3_1",
     "img": "media/lesson-cai2840c-3-1.jpg",
     "imgAlt": "Close-up of oak plank grain showing edges and rings in warm light"
    },
    {
     "id": "3-2",
     "t": "Convolution and pooling",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "You must know how a layer shrinks or keeps the image size, or your model will not even build. Two formulas and two ideas cover it.",
     "learn": [
      {
       "h": "Convolution layer",
       "p": [
        "Slide a filter over the image with a step called <b>stride</b>. <b>Padding</b> adds a border of zeros so edges get used and size is preserved. Each filter makes one output map."
       ]
      },
      {
       "h": "Output size",
       "p": [
        "Output size = (W − F + 2P) ÷ S + 1, where W is input width, F filter size, P padding, S stride."
       ]
      },
      {
       "h": "Pooling",
       "p": [
        "<b>Max pooling</b> keeps the largest value in each small window (often 2 × 2 with stride 2). It halves width and height, keeps the strongest signals, and makes the model less sensitive to small shifts."
       ]
      }
     ],
     "worked": {
      "setup": "Input 32 wide, filter 3, padding 0, stride 1.",
      "steps": [
       {
        "do": "Plug in: (32 − 3 + 0) ÷ 1 + 1.",
        "why": "Use the formula."
       },
       {
        "do": "29 + 1 = 30.",
        "why": "Output width is 30."
       }
      ],
      "result": "Output width 30."
     },
     "turn": {
      "q": "Input 28 wide, filter 5, padding 0, stride 1. Output width? Type the number.",
      "a": [
       "24"
      ],
      "hint": "(28 − 5) ÷ 1 + 1.",
      "sol": "23 + 1 = 24."
     },
     "field": {
      "client": "Debugging a model that will not build",
      "ask": "Shape mismatches are the most common first error. The formula finds it."
     },
     "explain": "In your own words: what does padding do and why would you use it?",
     "quiz": [
      {
       "q": "(10 − 3 + 0) ÷ 1 + 1 =",
       "o": [
        "7",
        "10",
        "9",
        "8"
       ],
       "a": 3,
       "why": "7 + 1 = 8."
      },
      {
       "q": "Padding is used to…",
       "o": [
        "Keep edges and size",
        "Remove color",
        "Add labels",
        "Speed up the camera"
       ],
       "a": 0,
       "why": "Zeros around the border."
      },
      {
       "q": "Max pooling keeps…",
       "o": [
        "The smallest",
        "The largest value in each window",
        "The average",
        "All values"
       ],
       "a": 1,
       "why": "Hence \"max\"."
      },
      {
       "q": "2 × 2 pooling with stride 2 on 8 × 8 gives…",
       "o": [
        "2 × 2",
        "16 × 16",
        "4 × 4",
        "8 × 8"
       ],
       "a": 2,
       "why": "Half the width and height."
      },
      {
       "q": "Stride is…",
       "o": [
        "The number of labels",
        "The image size",
        "The color mode",
        "The step size of the slide"
       ],
       "a": 3,
       "why": "Bigger stride shrinks output."
      }
     ],
     "cards": [
      [
       "Stride",
       "How many pixels the filter moves each step."
      ],
      [
       "Pooling",
       "Shrinking a map by keeping one value (such as the max) from each window."
      ]
     ],
     "best": {
      "t": "Stanford CS231n notes · Convolutional Neural Networks",
      "u": "https://cs231n.github.io/convolutional-networks/",
      "by": "Stanford CS231n",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "QzY57FaENXg",
       "t": "What are Convolutional Neural Networks (CNNs)?",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai2840c.3_2",
     "img": "media/lesson-cai2840c-3-2.jpg",
     "imgAlt": "A small wooden frame placed over one patch of a printed photo, brass magnifier above"
    },
    {
     "id": "3-3",
     "t": "Activation functions",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "Stacking convolutions alone is just more multiplication, which collapses into one simple operation. Activation functions add the bend that lets networks learn complex patterns.",
     "learn": [
      {
       "h": "Why they exist",
       "p": [
        "After each layer's multiply-and-add, an <b>activation function</b> reshapes the number. Without it, many layers would act like one."
       ]
      },
      {
       "h": "The common ones",
       "p": [
        "<b>ReLU</b>: keep positive numbers, turn negatives into 0. <b>Sigmoid</b>: squash to between 0 and 1. <b>Softmax</b>: turn a list of scores into probabilities that add up to 1; used at the end for classification."
       ]
      }
     ],
     "worked": {
      "setup": "ReLU on [−4, 2, 0, 7].",
      "steps": [
       {
        "do": "Negative becomes 0: −4 → 0.",
        "why": "ReLU = max(0, x)."
       },
       {
        "do": "Others stay: 2, 0, 7.",
        "why": "Non-negative values pass."
       }
      ],
      "result": "[0, 2, 0, 7]."
     },
     "turn": {
      "q": "ReLU of [−3, 5, −1]. Type the three outputs separated by commas.",
      "a": [
       "0,5,0"
      ],
      "hint": "Negatives become 0.",
      "sol": "[0, 5, 0]."
     },
     "field": {
      "client": "Reading model output",
      "ask": "\"87% oak\" comes from softmax. It is a score, not a guarantee."
     },
     "explain": "In your own words: what does ReLU do to a negative number?",
     "quiz": [
      {
       "q": "ReLU(−6) =",
       "o": [
        "0",
        "−6",
        "6",
        "1"
       ],
       "a": 0,
       "why": "Negatives become 0."
      },
      {
       "q": "Softmax outputs…",
       "o": [
        "Filters",
        "Probabilities that sum to 1",
        "Only 0 or 1",
        "Raw pixels"
       ],
       "a": 1,
       "why": "It normalizes scores."
      },
      {
       "q": "Sigmoid squashes values to…",
       "o": [
        "Above 100",
        "Exactly 2",
        "Between 0 and 1",
        "Between −5 and 5"
       ],
       "a": 2,
       "why": "S-shaped curve."
      },
      {
       "q": "Why use activations?",
       "o": [
        "Shrink files",
        "Add labels",
        "Pick colors",
        "Let the network learn complex patterns"
       ],
       "a": 3,
       "why": "They add non-linearity."
      },
      {
       "q": "Which is common as the last layer for classes?",
       "o": [
        "Softmax",
        "ReLU only",
        "Pooling",
        "Dropout"
       ],
       "a": 0,
       "why": "Gives class probabilities."
      }
     ],
     "cards": [
      [
       "ReLU",
       "An activation that keeps positives and turns negatives into 0."
      ],
      [
       "Softmax",
       "Turns scores into probabilities that add up to 1."
      ]
     ],
     "best": {
      "t": "Stanford CS231n notes · Convolutional Neural Networks",
      "u": "https://cs231n.github.io/convolutional-networks/",
      "by": "Stanford CS231n",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "68BZ5f7P94E",
       "t": "Neural Networks Pt. 3: ReLU In Action!!!",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "cai2840c.3_3",
     "img": "media/lesson-cai2840c-3-3.jpg",
     "imgAlt": "A brass valve and gauge on a workshop pipe, no glow"
    },
    {
     "id": "3-4",
     "t": "Building a CNN",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "You can now read a CNN diagram. Almost every one is the same recipe: conv, activation, pool, repeat, then flatten and classify.",
     "learn": [
      {
       "h": "The recipe",
       "p": [
        "Convolution → ReLU → pooling, repeated a few times. Then <b>flatten</b> the maps into one long list and pass it through one or more fully connected layers, ending in softmax with one output per class."
       ]
      },
      {
       "h": "Parameters",
       "p": [
        "The weights the model learns are <b>parameters</b>. A conv layer has (F × F × input channels + 1) × number of filters. The +1 is each filter's bias."
       ]
      },
      {
       "h": "Start small",
       "p": [
        "For a small client dataset, a few layers are enough. Bigger is not always better and can overfit."
       ]
      }
     ],
     "worked": {
      "setup": "Conv layer: 3 × 3 filter, 3 input channels, 16 filters. Parameters?",
      "steps": [
       {
        "do": "Weights per filter: 3 × 3 × 3 = 27.",
        "why": "Filter covers all channels."
       },
       {
        "do": "Add bias: 28.",
        "why": "One bias per filter."
       },
       {
        "do": "× 16 filters = 448.",
        "why": "Total."
       }
      ],
      "result": "448 parameters."
     },
     "turn": {
      "q": "Conv layer: 3 × 3 filter, 1 input channel, 8 filters. Parameters? Type the number.",
      "a": [
       "80"
      ],
      "hint": "(3×3×1 + 1) × 8.",
      "sol": "(9 + 1) × 8 = 80."
     },
     "field": {
      "client": "Choosing model size for a client",
      "ask": "Start with a small model or a pretrained one, and only grow it if it underfits."
     },
     "explain": "In your own words: describe the layers of a simple CNN in order.",
     "quiz": [
      {
       "q": "Flatten does…",
       "o": [
        "Removes labels",
        "Turns maps into one long list",
        "Adds filters",
        "Resizes the photo"
       ],
       "a": 1,
       "why": "Prepares for dense layers."
      },
      {
       "q": "A typical order is…",
       "o": [
        "Softmax, conv",
        "Flatten, resize",
        "Conv, ReLU, pool",
        "Pool, label, conv"
       ],
       "a": 2,
       "why": "Then repeat."
      },
      {
       "q": "Output layer size equals…",
       "o": [
        "Number of pixels",
        "Number of filters",
        "Batch size",
        "Number of classes"
       ],
       "a": 3,
       "why": "One score per class."
      },
      {
       "q": "Parameters are…",
       "o": [
        "Weights learned in training",
        "Image sizes",
        "Labels",
        "Folders"
       ],
       "a": 0,
       "why": "Training adjusts them."
      },
      {
       "q": "For small datasets, bigger models…",
       "o": [
        "Need no data",
        "Can overfit",
        "Always win",
        "Never train"
       ],
       "a": 1,
       "why": "Too much capacity memorizes."
      }
     ],
     "cards": [
      [
       "Flatten",
       "Turning feature maps into one long list of numbers."
      ],
      [
       "Parameter",
       "A weight the model learns in training."
      ]
     ],
     "best": {
      "t": "PyTorch · Learn the Basics",
      "u": "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
      "by": "PyTorch",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "HGwBXDKFk9I",
       "t": "Neural Networks Part 8: Image Classification with Convolutional Neural Networks",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "cai2840c.3_4",
     "img": "media/lesson-cai2840c-3-4.jpg",
     "imgAlt": "Stacked wooden building blocks forming a clear layered tower on a workbench"
    },
    {
     "id": "3-5",
     "t": "Hyperparameters and training",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "Two engineers train the same model; one gets 95% and one gets 60%. The difference is usually settings, called hyperparameters, and whether the model memorized instead of learned.",
     "learn": [
      {
       "h": "Hyperparameters",
       "p": [
        "Settings you choose before training: <b>learning rate</b> (size of each adjustment), <b>batch size</b> (images per step), <b>epochs</b> (passes through the data), number of layers and filters."
       ]
      },
      {
       "h": "How training works",
       "p": [
        "The model guesses, a <b>loss</b> number measures how wrong, and weights are nudged to lower it. Repeat."
       ]
      },
      {
       "h": "Overfitting",
       "p": [
        "If training accuracy keeps rising but accuracy on separate validation photos stalls or drops, the model is memorizing. Fix it with more data, augmentation, a smaller model, or stopping earlier."
       ]
      }
     ],
     "worked": {
      "setup": "1,000 training images, batch size 100. Steps per epoch?",
      "steps": [
       {
        "do": "Divide: 1000 ÷ 100.",
        "why": "Each step uses one batch."
       },
       {
        "do": "= 10 steps.",
        "why": "One epoch is one pass."
       }
      ],
      "result": "10 steps per epoch."
     },
     "turn": {
      "q": "600 images, batch size 50. Steps per epoch? Type the number.",
      "a": [
       "12"
      ],
      "hint": "600 ÷ 50.",
      "sol": "12."
     },
     "field": {
      "client": "Explaining why more training is not always better",
      "ask": "Show the client the gap between training and validation scores."
     },
     "explain": "In your own words: what does it mean when training accuracy is high but validation accuracy is low?",
     "quiz": [
      {
       "q": "Learning rate is…",
       "o": [
        "Number of classes",
        "File size",
        "Size of each weight adjustment",
        "Image count"
       ],
       "a": 2,
       "why": "Too big overshoots; too small crawls."
      },
      {
       "q": "An epoch is…",
       "o": [
        "One image",
        "One layer",
        "One label",
        "One pass through the training data"
       ],
       "a": 3,
       "why": "Many epochs are common."
      },
      {
       "q": "Training 99%, validation 70% suggests…",
       "o": [
        "Overfitting",
        "Underfitting",
        "Perfect model",
        "Bad camera"
       ],
       "a": 0,
       "why": "Large gap means memorizing."
      },
      {
       "q": "Loss measures…",
       "o": [
        "Colors",
        "How wrong the model is",
        "Image size",
        "Time"
       ],
       "a": 1,
       "why": "Training lowers it."
      },
      {
       "q": "Validation photos are…",
       "o": [
        "Always augmented",
        "Unlabeled",
        "Held out to check generalization",
        "The training set"
       ],
       "a": 2,
       "why": "Used for honest tracking."
      }
     ],
     "cards": [
      [
       "Epoch",
       "One full pass through the training data."
      ],
      [
       "Overfitting",
       "Memorizing training data instead of learning general patterns."
      ]
     ],
     "best": {
      "t": "Karpathy · Neural Networks: Zero to Hero",
      "u": "https://karpathy.ai/zero-to-hero.html",
      "by": "Andrej Karpathy",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in)."
     },
     "refresh": "cai2840c.3_5",
     "img": "media/lesson-cai2840c-3-5.jpg",
     "imgAlt": "A brass dial with a hand-turned knob and a stopwatch beside an open ledger"
    },
    {
     "id": "3-6",
     "t": "Famous architectures (overview)",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "You rarely design a CNN from scratch. You pick a proven one. Knowing the names and the idea behind each lets you read a vendor page or a model library list without panic.",
     "learn": [
      {
       "h": "The line of descent",
       "p": [
        "<b>LeNet</b>: an early small CNN for digits. <b>AlexNet</b>: a deeper CNN trained on GPUs that stood out in the ImageNet competition. <b>VGG</b>: many stacked 3 × 3 convolutions. <b>Inception/GoogLeNet</b>: runs filters of several sizes side by side. <b>ResNet</b>: adds skip connections so very deep networks train well."
       ]
      },
      {
       "h": "The ResNet idea",
       "p": [
        "A <b>skip connection</b> adds a layer's input to its output, so each block only learns a small correction. That made much deeper networks trainable."
       ]
      },
      {
       "h": "In practice",
       "p": [
        "Libraries ship these with pretrained weights. You choose by size and speed, not by memorizing designs.",
        "Check exact years and results in the course notes before quoting them."
       ]
      }
     ],
     "worked": {
      "setup": "Which architecture would you try first for a small client dataset?",
      "steps": [
       {
        "do": "Pick a pretrained, mid-size one.",
        "why": "Pretrained weights save data and time."
       },
       {
        "do": "Check the model's size and speed on your target device.",
        "why": "Edge devices need small models."
       }
      ],
      "result": "A pretrained ResNet-style model is a reasonable first try."
     },
     "turn": {
      "q": "Which architecture introduced skip connections? Type one word.",
      "a": [
       "resnet"
      ],
      "hint": "The name has \"res\" for residual.",
      "sol": "ResNet."
     },
     "field": {
      "client": "Reading a vendor page that lists model names",
      "ask": "\"ResNet-50 backbone\" is just a standard pretrained network."
     },
     "explain": "In your own words: what problem did skip connections solve?",
     "quiz": [
      {
       "q": "Skip connections come from…",
       "o": [
        "LeNet",
        "VGG",
        "None",
        "ResNet"
       ],
       "a": 3,
       "why": "Residual blocks."
      },
      {
       "q": "LeNet is…",
       "o": [
        "An early small CNN",
        "A phone",
        "A dataset",
        "A GPU"
       ],
       "a": 0,
       "why": "Early digit recognition."
      },
      {
       "q": "VGG uses…",
       "o": [
        "Only pooling",
        "Stacks of 3 × 3 convs",
        "Skip connections",
        "No convs"
       ],
       "a": 1,
       "why": "Simple repeated blocks."
      },
      {
       "q": "You usually choose an architecture by…",
       "o": [
        "Alphabet order",
        "Color",
        "Size, speed and available pretrained weights",
        "Its release date"
       ],
       "a": 2,
       "why": "Practical trade-offs."
      },
      {
       "q": "Inception runs…",
       "o": [
        "One layer",
        "No filters",
        "Only softmax",
        "Several filter sizes side by side"
       ],
       "a": 3,
       "why": "Multiple scales at once."
      }
     ],
     "cards": [
      [
       "ResNet",
       "A CNN family built on skip connections that allow very deep networks."
      ],
      [
       "Backbone",
       "The main feature-extracting part of a model."
      ]
     ],
     "best": {
      "t": "Stanford CS231n notes · Convolutional Neural Networks",
      "u": "https://cs231n.github.io/convolutional-networks/",
      "by": "Stanford CS231n",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cai2840c.3_6",
     "img": "media/lesson-cai2840c-3-6.jpg",
     "imgAlt": "A row of antique wooden hand tools of increasing size laid out on green felt"
    },
    {
     "id": "3-7",
     "t": "Reading a confusion matrix",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "The model says 94% accurate. The client asks, \"But did it catch the bad tiles?\" A confusion matrix answers it by showing exactly which mistakes happen.",
     "learn": [
      {
       "h": "Four counts (for a yes/no question)",
       "p": [
        "<b>TP</b>: said yes and was right. <b>FP</b>: said yes but wrong. <b>FN</b>: said no but it was yes (a miss). <b>TN</b>: said no and was right."
       ]
      },
      {
       "h": "Two key scores",
       "p": [
        "<b>Precision</b> = TP ÷ (TP + FP): when it says yes, how often is it right? <b>Recall</b> = TP ÷ (TP + FN): of the real yes cases, how many did it find?"
       ]
      },
      {
       "h": "Which matters",
       "p": [
        "For cracks, a miss (FN) is costly, so watch recall. For auto-approving, a false yes is costly, so watch precision. Ask the client which mistake hurts more."
       ]
      }
     ],
     "worked": {
      "setup": "TP = 8, FP = 2, FN = 4, TN = 86. Find precision and recall.",
      "steps": [
       {
        "do": "Precision = 8 ÷ (8 + 2).",
        "why": "Right answers among the yes calls."
       },
       {
        "do": "= 0.8.",
        "why": "80%."
       },
       {
        "do": "Recall = 8 ÷ (8 + 4) = 0.667.",
        "why": "Found 8 of 12 real cases."
       }
      ],
      "result": "Precision 80%, recall about 67%."
     },
     "turn": {
      "q": "TP = 6, FP = 2, FN = 3. What is precision? Type a decimal or a fraction.",
      "a": [
       "0.75",
       "75%",
       "3/4"
      ],
      "hint": "TP ÷ (TP + FP).",
      "sol": "6 ÷ 8 = 0.75."
     },
     "field": {
      "client": "Reporting results to a client",
      "ask": "Report precision and recall in plain words, not just one accuracy number."
     },
     "explain": "In your own words: when would you care more about recall than precision?",
     "quiz": [
      {
       "q": "A false negative is…",
       "o": [
        "A missed real case",
        "A false alarm",
        "A correct yes",
        "A correct no"
       ],
       "a": 0,
       "why": "Said no, truth was yes."
      },
      {
       "q": "Recall measures…",
       "o": [
        "Label count",
        "How many real cases were found",
        "Image quality",
        "Speed"
       ],
       "a": 1,
       "why": "Found ÷ all real."
      },
      {
       "q": "Precision = TP ÷…",
       "o": [
        "TN + FP",
        "All images",
        "TP + FP",
        "TP + FN"
       ],
       "a": 2,
       "why": "Out of everything called yes."
      },
      {
       "q": "If misses are costly, watch…",
       "o": [
        "Image size",
        "Epochs",
        "Color",
        "Recall"
       ],
       "a": 3,
       "why": "Raise recall."
      },
      {
       "q": "A confusion matrix shows…",
       "o": [
        "Which mistakes happen",
        "Only accuracy",
        "Only loss",
        "Filters"
       ],
       "a": 0,
       "why": "Counts of each type."
      }
     ],
     "cards": [
      [
       "Precision",
       "Of the cases the model called yes, the share that were right."
      ],
      [
       "Recall",
       "Of the real yes cases, the share the model found."
      ]
     ],
     "best": {
      "t": "scikit-learn docs · confusion_matrix",
      "u": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html",
      "by": "scikit-learn",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "Kdsp6soqA7o",
       "t": "Machine Learning Fundamentals: The Confusion Matrix",
       "by": "StatQuest with Josh Starmer"
      }
     },
     "refresh": "cai2840c.3_7",
     "img": "media/lesson-cai2840c-3-7.jpg",
     "imgAlt": "A wooden grid tray with four compartments holding sorted screws and washers"
    }
   ]
  },
  {
   "id": "u4",
   "title": "Transfer learning",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Reuse a pretrained model, fine-tune it, and cope with small data.",
   "learn": [
    {
     "h": "What transfer learning is",
     "p": [
      "A <b>pretrained model</b> has already learned edges, textures and shapes from millions of images. Those early features are useful for almost any photo task. You reuse them and train only what is new."
     ]
    }
   ],
   "terms": [
    [
     "Pretrained model",
     "A model already trained on a large dataset."
    ],
    [
     "Transfer learning",
     "Reusing a pretrained model's features for a new task."
    ],
    [
     "Freezing",
     "Locking a layer's weights so they do not change."
    ],
    [
     "Fine-tuning",
     "Gently training some pretrained layers on your data."
    ],
    [
     "Early stopping",
     "Ending training when validation results stop improving."
    ],
    [
     "Data leakage",
     "When test information sneaks into training, inflating scores."
    ]
   ],
   "fde": "Transfer learning turns \"we do not have enough data\" into \"we have enough to start\".",
   "res": [
    {
     "t": "Stanford CS231n notes · Transfer Learning",
     "u": "https://cs231n.github.io/transfer-learning/",
     "by": "Stanford CS231n",
     "tag": "Free",
     "s": "Official course notes on when to freeze layers and when to fine-tune."
    },
    {
     "t": "PyTorch · Transfer Learning for Computer Vision Tutorial",
     "u": "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
     "by": "PyTorch",
     "tag": "Official",
     "s": "Official tutorial: fine-tune and freeze a pretrained network."
    }
   ],
   "quiz": [
    {
     "q": "A pretrained model has…",
     "o": [
      "Already learned features from a big dataset",
      "No weights",
      "Only labels",
      "A new camera"
     ],
     "a": 0,
     "why": "It brings learned weights."
    },
    {
     "q": "The head is…",
     "o": [
      "The last layer(s) that give the answer",
      "The first layer",
      "The dataset",
      "The label"
     ],
     "a": 0,
     "why": "Swap it for your classes."
    },
    {
     "q": "A small-data trick is…",
     "o": [
      "Augmentation",
      "Deleting the test set",
      "Training on test photos",
      "More epochs always"
     ],
     "a": 0,
     "why": "Adds variety."
    }
   ],
   "teach": "In your own words: why can a model trained on animals help classify floors?",
   "lessons": [
    {
     "id": "4-1",
     "t": "What transfer learning is",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 15,
     "why": "Training a vision model from nothing takes huge data and time. A client with 300 photos cannot do that. Transfer learning starts from a model already trained on a big image set and adapts it.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "A <b>pretrained model</b> has already learned edges, textures and shapes from millions of images. Those early features are useful for almost any photo task. You reuse them and train only what is new."
       ]
      },
      {
       "h": "Why it works",
       "p": [
        "The first layers are general (edges). Only the last layers are specific to the original task. You keep the general part."
       ]
      },
      {
       "h": "Cost",
       "p": [
        "Needs far less data, time and compute than training from scratch. It is the default approach for client projects."
       ]
      }
     ],
     "worked": {
      "setup": "A client has 300 floor photos and wants a classifier. Train from scratch or transfer?",
      "steps": [
       {
        "do": "Count the data: 300 is small.",
        "why": "Scratch training needs far more."
       },
       {
        "do": "Pick transfer learning.",
        "why": "Reuse learned features."
       }
      ],
      "result": "Use transfer learning."
     },
     "turn": {
      "q": "Do the first layers of a pretrained model hold general features or task-specific ones? Type one word.",
      "a": [
       "general"
      ],
      "hint": "Think edges and textures.",
      "sol": "General."
     },
     "field": {
      "client": "A client with a few hundred photos",
      "ask": "Transfer learning turns \"we do not have enough data\" into \"we have enough to start\"."
     },
     "explain": "In your own words: why can a model trained on animals help classify floors?",
     "quiz": [
      {
       "q": "A pretrained model has…",
       "o": [
        "No weights",
        "Only labels",
        "A new camera",
        "Already learned features from a big dataset"
       ],
       "a": 3,
       "why": "It brings learned weights."
      },
      {
       "q": "Transfer learning helps most when…",
       "o": [
        "You have little data",
        "You have infinite data",
        "You have no images",
        "You have no GPU ever"
       ],
       "a": 0,
       "why": "Small data is the main case."
      },
      {
       "q": "General features live in…",
       "o": [
        "The file name",
        "Early layers",
        "Only the last layer",
        "The labels"
       ],
       "a": 1,
       "why": "Edges and textures."
      },
      {
       "q": "Compared with scratch, transfer needs…",
       "o": [
        "The same",
        "No training",
        "Less data and time",
        "More data"
       ],
       "a": 2,
       "why": "That is the point."
      },
      {
       "q": "The default for client projects is usually…",
       "o": [
        "Always scratch",
        "Never train",
        "Only rules",
        "Start from a pretrained model"
       ],
       "a": 3,
       "why": "Practical choice."
      }
     ],
     "cards": [
      [
       "Pretrained model",
       "A model already trained on a large dataset."
      ],
      [
       "Transfer learning",
       "Reusing a pretrained model's features for a new task."
      ]
     ],
     "best": {
      "t": "Stanford CS231n notes · Transfer Learning",
      "u": "https://cs231n.github.io/transfer-learning/",
      "by": "Stanford CS231n",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "BqqfQnyjmgg",
       "t": "What is Transfer Learning?",
       "by": "Hugging Face"
      }
     },
     "refresh": "cai2840c.4_1",
     "img": "media/lesson-cai2840c-4-1.jpg",
     "imgAlt": "A well-used apprentice's toolbox handed across a workbench, no faces visible"
    },
    {
     "id": "4-2",
     "t": "Fine-tuning a pretrained model",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "You downloaded a model trained for 1,000 everyday categories. Your client needs 4 floor types. You must swap the ending and train it carefully.",
     "learn": [
      {
       "h": "Replace the head",
       "p": [
        "The <b>head</b> is the last layer(s) that give the answer. Swap it for a new one with your number of classes."
       ]
      },
      {
       "h": "Freeze, then maybe unfreeze",
       "p": [
        "<b>Freezing</b> means a layer's weights are locked and not updated. Start by freezing the base and training only the new head. If there is enough data, unfreeze some later layers and train them with a small learning rate. This is <b>fine-tuning</b>."
       ]
      },
      {
       "h": "Match the input",
       "p": [
        "Resize and normalize photos the same way the pretrained model expects. The library docs state it."
       ]
      }
     ],
     "worked": {
      "setup": "Pretrained head: 1,000 outputs. You need 4 classes.",
      "steps": [
       {
        "do": "Remove the 1,000-output layer.",
        "why": "It predicts the old classes."
       },
       {
        "do": "Add a new layer with 4 outputs.",
        "why": "One per floor type."
       },
       {
        "do": "Freeze the base, train the head first.",
        "why": "Cheap and stable."
       }
      ],
      "result": "Swap to a 4-output head and train it."
     },
     "turn": {
      "q": "A pretrained model gives 1,000 scores. You need 3 classes. How many outputs should the new head have? Type the number.",
      "a": [
       "3"
      ],
      "hint": "One per class.",
      "sol": "3."
     },
     "field": {
      "client": "Every client image classifier",
      "ask": "The recipe is the same each time: pretrained base, new head, freeze, train, evaluate."
     },
     "explain": "In your own words: what is the difference between freezing and fine-tuning?",
     "quiz": [
      {
       "q": "The head is…",
       "o": [
        "The last layer(s) that give the answer",
        "The first layer",
        "The dataset",
        "The label"
       ],
       "a": 0,
       "why": "Swap it for your classes."
      },
      {
       "q": "Frozen layers…",
       "o": [
        "Train fastest",
        "Are not updated",
        "Are deleted",
        "Double in size"
       ],
       "a": 1,
       "why": "Weights stay fixed."
      },
      {
       "q": "Fine-tuning often uses…",
       "o": [
        "No data",
        "Random labels",
        "A small learning rate",
        "A huge learning rate"
       ],
       "a": 2,
       "why": "Gentle changes keep useful features."
      },
      {
       "q": "Input preprocessing should…",
       "o": [
        "Be random",
        "Be skipped",
        "Use sound",
        "Match what the model expects"
       ],
       "a": 3,
       "why": "Mismatch hurts accuracy."
      },
      {
       "q": "Train first…",
       "o": [
        "The new head",
        "Nothing",
        "Only the first layer",
        "The test set"
       ],
       "a": 0,
       "why": "Safe start."
      }
     ],
     "cards": [
      [
       "Freezing",
       "Locking a layer's weights so they do not change."
      ],
      [
       "Fine-tuning",
       "Gently training some pretrained layers on your data."
      ]
     ],
     "best": {
      "t": "PyTorch · Transfer Learning for Computer Vision Tutorial",
      "u": "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
      "by": "PyTorch",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "yofjFQddwHE",
       "t": "Transfer Learning",
       "by": "DeepLearning.AI"
      }
     },
     "refresh": "cai2840c.4_2",
     "img": "media/lesson-cai2840c-4-2.jpg",
     "imgAlt": "A craftsman's hands, no face, swapping the end cap on a brass pipe fitting"
    },
    {
     "id": "4-3",
     "t": "Small-data tricks",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 20,
     "why": "The client can only photograph 40 boards per type before the job ends. You need ways to get a trustworthy model from little data, and a way to tell if it is lying to you.",
     "learn": [
      {
       "h": "Tricks",
       "p": [
        "Augment training images. Freeze most of the pretrained model. Use a small model. Stop early when validation stops improving. Reuse pretrained features."
       ]
      },
      {
       "h": "Honest checks",
       "p": [
        "Keep a test set the model never sees, and keep a split by <b>source</b> (photos from the same job should not appear in both train and test, or you only measure memorizing the job)."
       ]
      },
      {
       "h": "Be honest",
       "p": [
        "If the numbers are shaky, say so and propose collecting more of the classes that confuse the model."
       ]
      }
     ],
     "worked": {
      "setup": "40 photos per class, 3 classes = 120. Split 80% train, 20% test. How many test photos?",
      "steps": [
       {
        "do": "Total 120.",
        "why": "3 × 40."
       },
       {
        "do": "20% of 120.",
        "why": "0.20 × 120 = 24."
       }
      ],
      "result": "24 test photos."
     },
     "turn": {
      "q": "100 photos, 20% held out for testing. How many in the test set? Type the number.",
      "a": [
       "20"
      ],
      "hint": "20% of 100.",
      "sol": "20."
     },
     "field": {
      "client": "Tight budgets and short photo shoots",
      "ask": "You ask for more photos of the confusing cases rather than more photos in general."
     },
     "explain": "In your own words: why should photos from one job not appear in both train and test?",
     "quiz": [
      {
       "q": "A small-data trick is…",
       "o": [
        "More epochs always",
        "Augmentation",
        "Deleting the test set",
        "Training on test photos"
       ],
       "a": 1,
       "why": "Adds variety."
      },
      {
       "q": "Why split by source?",
       "o": [
        "Smaller labels",
        "Color",
        "Avoid measuring memorized scenes",
        "Faster files"
       ],
       "a": 2,
       "why": "Same-job photos look alike."
      },
      {
       "q": "Early stopping means…",
       "o": [
        "Stop before data exists",
        "Never stop",
        "Stop labeling",
        "Stop when validation stops improving"
       ],
       "a": 3,
       "why": "Avoids overfitting."
      },
      {
       "q": "If numbers are shaky you should…",
       "o": [
        "Say so and collect more",
        "Hide them",
        "Change the test set",
        "Delete failures"
       ],
       "a": 0,
       "why": "Honesty protects trust."
      },
      {
       "q": "The test set must be…",
       "o": [
        "Duplicated in training",
        "Never used for training",
        "Augmented",
        "Blank"
       ],
       "a": 1,
       "why": "Otherwise scores lie."
      }
     ],
     "cards": [
      [
       "Early stopping",
       "Ending training when validation results stop improving."
      ],
      [
       "Data leakage",
       "When test information sneaks into training, inflating scores."
      ]
     ],
     "best": {
      "t": "Stanford CS231n notes · Transfer Learning",
      "u": "https://cs231n.github.io/transfer-learning/",
      "by": "Stanford CS231n",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cai2840c.4_3",
     "img": "media/lesson-cai2840c-4-3.jpg",
     "imgAlt": "A handful of sample boards laid out on a large empty table, soft daylight"
    }
   ]
  },
  {
   "id": "u5",
   "title": "Tools",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Image libraries, deep learning libraries, vendor APIs and Claude's image input.",
   "learn": [
    {
     "h": "OpenCV-style library tour",
     "p": [
      "Read and write images, convert color, resize, crop, draw boxes, blur, find edges, and read video frames. OpenCV is the best-known open-source one; Pillow is a lighter Python option."
     ]
    }
   ],
   "terms": [
    [
     "OpenCV",
     "An open-source library for image and video processing."
    ],
    [
     "BGR",
     "Blue-green-red channel order used by OpenCV."
    ],
    [
     "Tensor",
     "A multi-dimensional array used in deep learning libraries."
    ],
    [
     "Optimizer",
     "The part of training that updates weights."
    ],
    [
     "Multimodal model",
     "A model that takes more than text, such as images plus a question."
    ],
    [
     "Vendor API",
     "A ready-made cloud service you call over the internet."
    ]
   ],
   "fde": "Resize, rotate and sort before any model sees a photo.",
   "res": [
    {
     "t": "OpenCV docs · OpenCV-Python Tutorials",
     "u": "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html",
     "by": "OpenCV",
     "tag": "Official",
     "s": "Official tutorial index: GUI, core operations, image processing, feature detection."
    },
    {
     "t": "PyTorch · Learn the Basics",
     "u": "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
     "by": "PyTorch",
     "tag": "Official",
     "s": "Official walkthrough: tensors, datasets, building and training a model."
    }
   ],
   "quiz": [
    {
     "q": "OpenCV is…",
     "o": [
      "An open-source image library",
      "A GPU",
      "A dataset",
      "A phone"
     ],
     "a": 0,
     "why": "Widely used."
    },
    {
     "q": "A tensor is…",
     "o": [
      "An array that can run on a GPU",
      "A label",
      "A file",
      "A layer name"
     ],
     "a": 0,
     "why": "The basic data type."
    },
    {
     "q": "A multimodal model can…",
     "o": [
      "Take an image and a question",
      "Only read text",
      "Only count",
      "Replace cameras"
     ],
     "a": 0,
     "why": "Image plus prompt."
    }
   ],
   "teach": "In your own words: what would you do with OpenCV before training a model?",
   "lessons": [
    {
     "id": "5-1",
     "t": "OpenCV-style library tour",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "Before any model, you open the photos, fix orientation, resize, and look at them. A classic image library does that work in a few lines.",
     "learn": [
      {
       "h": "What these libraries do",
       "p": [
        "Read and write images, convert color, resize, crop, draw boxes, blur, find edges, and read video frames. OpenCV is the best-known open-source one; Pillow is a lighter Python option."
       ]
      },
      {
       "h": "Tiny example (Python)",
       "p": [
        "<code>import cv2</code>, <code>img = cv2.imread(\"floor.jpg\")</code>, <code>small = cv2.resize(img, (224, 224))</code>, <code>gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)</code>. Remember OpenCV reads BGR."
       ]
      },
      {
       "h": "Where it fits",
       "p": [
        "Cleaning and preparing images before a deep learning model, and simple jobs that need no training at all."
       ]
      },
      {
       "h": "Check before using",
       "p": [
        "Names in these docs change between versions. Confirm calls in the official tutorials."
       ]
      }
     ],
     "worked": {
      "setup": "Shrink every photo to 224 × 224.",
      "steps": [
       {
        "do": "Read the image with imread.",
        "why": "Returns an array of numbers."
       },
       {
        "do": "Call resize with (224, 224).",
        "why": "Fixed input shape."
       },
       {
        "do": "Save the result.",
        "why": "Same size for the whole folder."
       }
      ],
      "result": "One loop standardizes the folder."
     },
     "turn": {
      "q": "Which library function reads an image file in OpenCV? Type the function name, such as cv2.something.",
      "a": [
       "cv2.imread",
       "imread"
      ],
      "hint": "Think: image read.",
      "sol": "cv2.imread."
     },
     "field": {
      "client": "Cleaning a client's photo folder",
      "ask": "Resize, rotate and sort before any model sees a photo."
     },
     "explain": "In your own words: what would you do with OpenCV before training a model?",
     "quiz": [
      {
       "q": "OpenCV is…",
       "o": [
        "An open-source image library",
        "A GPU",
        "A dataset",
        "A phone"
       ],
       "a": 0,
       "why": "Widely used."
      },
      {
       "q": "OpenCV stores color in…",
       "o": [
        "CMYK",
        "BGR order",
        "RGB order",
        "Gray only"
       ],
       "a": 1,
       "why": "Convert for display."
      },
      {
       "q": "A good first use is…",
       "o": [
        "Labeling for you",
        "Printing",
        "Preparing images before training",
        "Replacing all models"
       ],
       "a": 2,
       "why": "Resize, convert, crop."
      },
      {
       "q": "Some jobs need no training because…",
       "o": [
        "Models are illegal",
        "Data is free",
        "GPUs are slow",
        "A simple rule works"
       ],
       "a": 3,
       "why": "Color or edge rules can be enough."
      },
      {
       "q": "Before copying a call, you should…",
       "o": [
        "Check the official docs",
        "Trust memory",
        "Skip it",
        "Rename it"
       ],
       "a": 0,
       "why": "APIs change."
      }
     ],
     "cards": [
      [
       "OpenCV",
       "An open-source library for image and video processing."
      ],
      [
       "BGR",
       "Blue-green-red channel order used by OpenCV."
      ]
     ],
     "best": {
      "t": "OpenCV docs · OpenCV-Python Tutorials",
      "u": "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html",
      "by": "OpenCV",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in)."
     },
     "refresh": "cai2840c.5_1",
     "img": "media/lesson-cai2840c-5-1.jpg",
     "imgAlt": "A tidy wall of hand tools and measuring instruments, each in its place"
    },
    {
     "id": "5-2",
     "t": "Deep learning libraries",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "S"
     ],
     "mins": 20,
     "why": "To train the model you need a library that handles layers, gradients and GPUs. You pick one and follow its tutorials.",
     "learn": [
      {
       "h": "The main options",
       "p": [
        "<b>PyTorch</b> (with <b>torchvision</b> for images) and TensorFlow/Keras are the two big ones. This course's links use PyTorch, which is also what fast.ai builds on. Do not assume your class will require one; wait for the syllabus."
       ]
      },
      {
       "h": "What they give you",
       "p": [
        "Tensors (arrays that run on GPU), layers, loss functions, optimizers, datasets and pretrained models."
       ]
      },
      {
       "h": "Where to start",
       "p": [
        "Do the official PyTorch beginner path, then the transfer learning tutorial in Unit 4."
       ]
      }
     ],
     "worked": {
      "setup": "Choose a library for your capstone.",
      "steps": [
       {
        "do": "Check what the course requires.",
        "why": "Syllabus decides."
       },
       {
        "do": "Default to PyTorch plus torchvision.",
        "why": "Good tutorials, pretrained models."
       }
      ],
      "result": "PyTorch unless told otherwise."
     },
     "turn": {
      "q": "What is the main array type in PyTorch called? Type one word.",
      "a": [
       "tensor"
      ],
      "hint": "Starts with t.",
      "sol": "Tensor."
     },
     "field": {
      "client": "Reading a client's existing code",
      "ask": "You will meet both libraries in the wild; know the basic ideas of each."
     },
     "explain": "In your own words: what is a tensor and why do libraries use them?",
     "quiz": [
      {
       "q": "A tensor is…",
       "o": [
        "A layer name",
        "An array that can run on a GPU",
        "A label",
        "A file"
       ],
       "a": 1,
       "why": "The basic data type."
      },
      {
       "q": "torchvision provides…",
       "o": [
        "Labels",
        "Servers",
        "Image datasets, transforms and pretrained models",
        "Cameras"
       ],
       "a": 2,
       "why": "Vision add-on."
      },
      {
       "q": "An optimizer…",
       "o": [
        "Loads images",
        "Draws boxes",
        "Sorts files",
        "Updates weights"
       ],
       "a": 3,
       "why": "Applies the gradient steps."
      },
      {
       "q": "Which two are the big deep learning libraries?",
       "o": [
        "PyTorch and TensorFlow",
        "Excel and Word",
        "Git and Bash",
        "None"
       ],
       "a": 0,
       "why": "Both are widely used."
      },
      {
       "q": "Choose a library by…",
       "o": [
        "Random",
        "Course requirement, then ecosystem",
        "Color",
        "Price of laptop"
       ],
       "a": 1,
       "why": "Follow the syllabus."
      }
     ],
     "cards": [
      [
       "Tensor",
       "A multi-dimensional array used in deep learning libraries."
      ],
      [
       "Optimizer",
       "The part of training that updates weights."
      ]
     ],
     "best": {
      "t": "PyTorch · Learn the Basics",
      "u": "https://docs.pytorch.org/tutorials/beginner/basics/intro.html",
      "by": "PyTorch",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cai2840c.5_2",
     "img": "media/lesson-cai2840c-5-2.jpg",
     "imgAlt": "A brass toolbox open to show organized drawers of parts, workshop light"
    },
    {
     "id": "5-3",
     "t": "Vendor vision APIs and Claude's image input",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "A client may not want to train anything. A cloud vision service or a multimodal model like Claude can read an image and answer a question about it. You need to know when that beats training your own.",
     "learn": [
      {
       "h": "Vendor and pretrained services",
       "p": [
        "Cloud vendors offer ready-made vision services (classify, detect, read text) you call over the internet. MDC's course sheet mentions vendor solutions but names no vendor, so wait for the syllabus before learning one in depth."
       ]
      },
      {
       "h": "Claude's image input",
       "p": [
        "Claude can accept an image along with a question and describe, extract or compare what it sees. It is flexible and needs no training set, but it is slower and costlier per image than a small trained model, and answers can vary, so you must test it on labeled examples first."
       ]
      },
      {
       "h": "Decide with numbers",
       "p": [
        "Compare cost per image, speed, accuracy on 30 labeled photos, and data privacy. Never send client photos to a service without permission."
       ]
      },
      {
       "h": "Link note",
       "p": [
        "I could only verify the Claude Academy home page, not its API course page. Look up the exact image-input page when you build this."
       ]
      }
     ],
     "worked": {
      "setup": "Client: 10,000 floor photos a month, one fixed question.",
      "steps": [
       {
        "do": "A small trained model is cheap per image.",
        "why": "Volume is high and question is fixed."
       },
       {
        "do": "Test Claude on 30 labeled photos as a baseline.",
        "why": "Prototype fast before training."
       }
      ],
      "result": "Prototype with an API, then train a small model if the volume justifies it."
     },
     "turn": {
      "q": "Before sending client photos to an outside service you need their…",
      "a": [
       "permission",
       "consent",
       "approval",
       "agreement"
      ],
      "hint": "One word.",
      "sol": "Permission."
     },
     "field": {
      "client": "Prototype before you build",
      "ask": "Calling an image API for a day proves whether the idea is worth training a model for."
     },
     "explain": "In your own words: when would you pick an API over training your own model?",
     "quiz": [
      {
       "q": "A multimodal model can…",
       "o": [
        "Only count",
        "Replace cameras",
        "Take an image and a question",
        "Only read text"
       ],
       "a": 2,
       "why": "Image plus prompt."
      },
      {
       "q": "API use needs no…",
       "o": [
        "Internet",
        "Photos",
        "Permission",
        "Training set"
       ],
       "a": 3,
       "why": "Pretrained service."
      },
      {
       "q": "A reason to train your own small model is…",
       "o": [
        "High volume, fixed question, low cost per image",
        "You hate APIs",
        "No data",
        "Privacy never matters"
       ],
       "a": 0,
       "why": "Scale favors small models."
      },
      {
       "q": "Always test an API on…",
       "o": [
        "The client's logo",
        "Labeled examples",
        "One lucky photo",
        "Nothing"
       ],
       "a": 1,
       "why": "Measure before trusting."
      },
      {
       "q": "Before using a vendor service, check…",
       "o": [
        "Team colors",
        "Nothing",
        "Privacy and permission",
        "The sky"
       ],
       "a": 2,
       "why": "Client data rules apply."
      }
     ],
     "cards": [
      [
       "Multimodal model",
       "A model that takes more than text, such as images plus a question."
      ],
      [
       "Vendor API",
       "A ready-made cloud service you call over the internet."
      ]
     ],
     "best": {
      "t": "Claude Academy (home)",
      "u": "https://academy.claude.com/",
      "by": "Anthropic",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "fnFpE6UEd_I",
       "t": "What Is Amazon Rekognition?",
       "by": "Amazon Web Services"
      }
     },
     "refresh": "cai2840c.5_3",
     "img": "media/lesson-cai2840c-5-3.jpg",
     "imgAlt": "A brass post box with a letter slot on a workshop wall, envelope half inside, no text"
    }
   ]
  },
  {
   "id": "u6",
   "title": "Generative and edge",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "GANs, diffusion models (Bachelor's+), and edge AI and IoT.",
   "learn": [
    {
     "h": "GANs: two networks that compete",
     "p": [
      "A <b>generative adversarial network</b> has two networks. The <b>generator</b> makes fake images from random noise. The <b>discriminator</b> looks at an image and says real or fake. They train against each other: the generator learns to fool, the discriminator learns to catch."
     ]
    }
   ],
   "terms": [
    [
     "Generator",
     "The GAN network that produces fake images."
    ],
    [
     "Discriminator",
     "The GAN network that judges real versus fake."
    ],
    [
     "Diffusion model",
     "A generator that makes images by removing noise step by step."
    ],
    [
     "Denoising",
     "Removing noise from an image."
    ],
    [
     "Edge AI",
     "Running AI models on the device where the data is captured."
    ],
    [
     "Quantization",
     "Storing model weights with fewer bits to shrink the model."
    ]
   ],
   "fde": "Fake samples can help fill a rare class, but test the final model only on real photos.",
   "res": [
    {
     "t": "PyTorch · DCGAN Tutorial",
     "u": "https://docs.pytorch.org/tutorials/beginner/dcgan_faces_tutorial.html",
     "by": "PyTorch",
     "tag": "Official",
     "s": "Official GAN tutorial. It trains on a celebrity-faces dataset: read it, but for your own build use client-owned non-face images."
    },
    {
     "t": "fast.ai · Practical Deep Learning for Coders (official course home)",
     "u": "https://course.fast.ai/",
     "by": "fast.ai",
     "tag": "Free",
     "s": "Course home. Part 1 lessons cover image classification, deployment and convolutions. Pick the matching lesson after this one."
    }
   ],
   "quiz": [
    {
     "q": "The discriminator…",
     "o": [
      "Judges real versus fake",
      "Makes images",
      "Labels classes",
      "Stores data"
     ],
     "a": 0,
     "why": "It is the critic."
    },
    {
     "q": "Diffusion generation works by…",
     "o": [
      "Removing noise step by step",
      "Drawing lines",
      "Copying photos",
      "Sorting files"
     ],
     "a": 0,
     "why": "Many denoising steps."
    },
    {
     "q": "Edge AI means…",
     "o": [
      "Running the model on the device",
      "Only cloud",
      "No model",
      "Printing"
     ],
     "a": 0,
     "why": "Close to the camera."
    }
   ],
   "teach": "In your own words: how do the generator and discriminator improve each other?",
   "lessons": [
    {
     "id": "6-1",
     "t": "GANs: two networks that compete",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 25,
     "why": "A client wants more sample floor images to fill a catalog, or wants to know if an image is fake. Both lead to GANs, a way to make new images from learned patterns.",
     "learn": [
      {
       "h": "How a GAN works",
       "p": [
        "A <b>generative adversarial network</b> has two networks. The <b>generator</b> makes fake images from random noise. The <b>discriminator</b> looks at an image and says real or fake. They train against each other: the generator learns to fool, the discriminator learns to catch."
       ]
      },
      {
       "h": "What they are used for",
       "p": [
        "Making synthetic training images, image style changes, filling in missing parts, and art. Newer diffusion models (next lesson) have taken over many of these jobs."
       ]
      },
      {
       "h": "Ethics",
       "p": [
        "GANs can make convincing fake images of real people. Never make fake images that mislead anyone, and label synthetic images as synthetic."
       ]
      },
      {
       "h": "Build one",
       "p": [
        "The course expects you to build one end to end. The PyTorch DCGAN tutorial is a worked example, but it trains on faces; for your own build use client-owned non-face images or a plain dataset like digits."
       ]
      }
     ],
     "worked": {
      "setup": "Walk through one training round.",
      "steps": [
       {
        "do": "Generator makes fake images from noise.",
        "why": "Starts as garbage."
       },
       {
        "do": "Discriminator sees real and fake, guesses.",
        "why": "Gets feedback."
       },
       {
        "do": "Both update: the generator to fool, the discriminator to detect.",
        "why": "They improve together."
       }
      ],
      "result": "After many rounds the fakes look plausible."
     },
     "turn": {
      "q": "Which network in a GAN tries to fool the other? Type one word.",
      "a": [
       "generator"
      ],
      "hint": "It generates.",
      "sol": "Generator."
     },
     "field": {
      "client": "Synthetic images for a rare defect",
      "ask": "Fake samples can help fill a rare class, but test the final model only on real photos."
     },
     "explain": "In your own words: how do the generator and discriminator improve each other?",
     "quiz": [
      {
       "q": "The discriminator…",
       "o": [
        "Stores data",
        "Judges real versus fake",
        "Makes images",
        "Labels classes"
       ],
       "a": 1,
       "why": "It is the critic."
      },
      {
       "q": "A generator starts from…",
       "o": [
        "A face",
        "A video",
        "Random noise",
        "A label"
       ],
       "a": 2,
       "why": "Noise is the seed."
      },
      {
       "q": "GANs are trained…",
       "o": [
        "One network alone",
        "Without data",
        "By hand",
        "Two networks against each other"
       ],
       "a": 3,
       "why": "Adversarial."
      },
      {
       "q": "A safe rule for synthetic images is…",
       "o": [
        "Label them as synthetic",
        "Hide it",
        "Use real people's faces",
        "Skip consent"
       ],
       "a": 0,
       "why": "No misleading use."
      },
      {
       "q": "Compared to GANs, newer image makers often use…",
       "o": [
        "Rules",
        "Diffusion models",
        "Spreadsheets",
        "Cameras only"
       ],
       "a": 1,
       "why": "Next lesson."
      }
     ],
     "cards": [
      [
       "Generator",
       "The GAN network that produces fake images."
      ],
      [
       "Discriminator",
       "The GAN network that judges real versus fake."
      ]
     ],
     "best": {
      "t": "PyTorch · DCGAN Tutorial",
      "u": "https://docs.pytorch.org/tutorials/beginner/dcgan_faces_tutorial.html",
      "by": "PyTorch",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "TpMIssRdhco",
       "t": "What are GANs (Generative Adversarial Networks)?",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai2840c.6_1",
     "img": "media/lesson-cai2840c-6-1.jpg",
     "imgAlt": "Two identical wooden chess pieces facing each other on a board, side lighting"
    },
    {
     "id": "6-2",
     "t": "Diffusion models: a first look (Bachelor's+)",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 20,
     "why": "Most modern image generators are diffusion models. Past the syllabus, but you will be asked about them in client meetings, so you need the one-minute explanation.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "During training, a real image is slowly turned into noise in many small steps. The model learns to undo one step of noise at a time. To make a new image, start from pure noise and remove noise step by step until a picture appears."
       ]
      },
      {
       "h": "Versus GANs",
       "p": [
        "Diffusion tends to train more steadily than a GAN and gives more varied results, but needs many steps to produce one image, so it is slower."
       ]
      },
      {
       "h": "Guiding it",
       "p": [
        "Text prompts can steer the denoising, which is how text-to-image works."
       ]
      },
      {
       "h": "Where to learn more",
       "p": [
        "fast.ai's course lists Stable Diffusion and diffusion lessons in Part 2 (titles only checked)."
       ]
      }
     ],
     "worked": {
      "setup": "Explain diffusion in two lines for a client.",
      "steps": [
       {
        "do": "Teach the model to clean up a little noise at a time.",
        "why": "Reverse of adding noise."
       },
       {
        "do": "Make images by cleaning up pure noise.",
        "why": "Prompts steer the cleanup."
       }
      ],
      "result": "Start with noise, remove it step by step."
     },
     "turn": {
      "q": "Diffusion starts generating from pure what? Type one word.",
      "a": [
       "noise"
      ],
      "hint": "Same as GAN seed.",
      "sol": "Noise."
     },
     "field": {
      "client": "Client questions about AI image generation",
      "ask": "You explain it honestly, and say where it fits or does not fit their job."
     },
     "explain": "In your own words: how is diffusion different from a GAN?",
     "quiz": [
      {
       "q": "Diffusion generation works by…",
       "o": [
        "Copying photos",
        "Sorting files",
        "Removing noise step by step",
        "Drawing lines"
       ],
       "a": 2,
       "why": "Many denoising steps."
      },
      {
       "q": "Compared with GANs, diffusion is usually…",
       "o": [
        "Faster per image always",
        "Without noise",
        "Not trained",
        "Slower per image"
       ],
       "a": 3,
       "why": "Many steps cost time."
      },
      {
       "q": "A text prompt…",
       "o": [
        "Steers the denoising",
        "Deletes noise",
        "Labels classes",
        "Stores weights"
       ],
       "a": 0,
       "why": "Guidance."
      },
      {
       "q": "Training adds noise to…",
       "o": [
        "Files",
        "Real images",
        "Labels",
        "Servers"
       ],
       "a": 1,
       "why": "Then learns to undo it."
      },
      {
       "q": "Diffusion is in this course as…",
       "o": [
        "A final exam",
        "Not related",
        "A first look",
        "A required build"
       ],
       "a": 2,
       "why": "Past the syllabus."
      }
     ],
     "cards": [
      [
       "Diffusion model",
       "A generator that makes images by removing noise step by step."
      ],
      [
       "Denoising",
       "Removing noise from an image."
      ]
     ],
     "best": {
      "t": "fast.ai · Practical Deep Learning for Coders",
      "u": "https://course.fast.ai/",
      "by": "fast.ai",
      "tag": "Free",
      "s": "Official page for this topic (course page, starts partway in).",
      "yt": {
       "id": "x2GRE-RzmD8",
       "t": "Diffusion Models for AI Image Generation",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai2840c.6_2",
     "img": "media/lesson-cai2840c-6-2.jpg",
     "imgAlt": "A glass of clear water with a drop of ink clouding it, macro photo"
    },
    {
     "id": "6-3",
     "t": "Edge AI and IoT deployment",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 20,
     "why": "A factory camera cannot wait for the cloud, or the site has no internet. Running the model on the device itself is called edge AI.",
     "learn": [
      {
       "h": "Why the edge",
       "p": [
        "Faster answers (no round trip), works offline, and photos never leave the site, which helps privacy. Costs: small memory, slow chips, limited power."
       ]
      },
      {
       "h": "Making models fit",
       "p": [
        "Pick a small model. <b>Quantize</b> it: store weights with fewer bits (for example 8 instead of 32), which shrinks size and speeds it up with a small accuracy cost. Always re-test accuracy after."
       ]
      },
      {
       "h": "IoT",
       "p": [
        "The <b>Internet of Things</b> is everyday devices with sensors that connect to a network. Cameras and sensors in the field are IoT devices."
       ]
      },
      {
       "h": "Link note",
       "p": [
        "I could not verify an official edge-AI deployment page, so none is linked. Check your vendor or course materials."
       ]
      }
     ],
     "worked": {
      "setup": "Model has 5 million weights stored as 32-bit numbers (4 bytes each). Size?",
      "steps": [
       {
        "do": "5,000,000 × 4 bytes = 20,000,000.",
        "why": "Bytes."
       },
       {
        "do": "About 20 MB.",
        "why": "1 MB = about a million bytes."
       }
      ],
      "result": "About 20 MB. At 8-bit it would be about 5 MB."
     },
     "turn": {
      "q": "2 million weights stored in 8 bits (1 byte each). Size in MB? Type the number.",
      "a": [
       "2"
      ],
      "hint": "1 byte per weight.",
      "sol": "2,000,000 bytes = 2 MB."
     },
     "field": {
      "client": "Factory or job-site cameras",
      "ask": "Ask where the model must run before choosing a model: that decides size and speed limits."
     },
     "explain": "In your own words: name one benefit and one limit of running a model on the device.",
     "quiz": [
      {
       "q": "Edge AI means…",
       "o": [
        "Only cloud",
        "No model",
        "Printing",
        "Running the model on the device"
       ],
       "a": 3,
       "why": "Close to the camera."
      },
      {
       "q": "A benefit of the edge is…",
       "o": [
        "Photos can stay on site",
        "Infinite memory",
        "No chips",
        "No testing"
       ],
       "a": 0,
       "why": "Privacy and offline use."
      },
      {
       "q": "Quantization…",
       "o": [
        "Removes labels",
        "Stores weights with fewer bits",
        "Adds layers",
        "Adds data"
       ],
       "a": 1,
       "why": "Smaller and faster."
      },
      {
       "q": "After quantizing you should…",
       "o": [
        "Ignore it",
        "Resize photos",
        "Re-test accuracy",
        "Delete tests"
       ],
       "a": 2,
       "why": "Small drop possible."
      },
      {
       "q": "IoT devices are…",
       "o": [
        "Only phones",
        "Only servers",
        "Books",
        "Network-connected devices with sensors"
       ],
       "a": 3,
       "why": "Often small and limited."
      }
     ],
     "cards": [
      [
       "Edge AI",
       "Running AI models on the device where the data is captured."
      ],
      [
       "Quantization",
       "Storing model weights with fewer bits to shrink the model."
      ]
     ],
     "best": {
      "t": "Production ML systems",
      "u": "https://developers.google.com/machine-learning/crash-course/production-ml-systems",
      "by": "Google ML Crash Course",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "jevuDDjFEsM",
       "t": "Edge AI vs. Distributed AI",
       "by": "IBM Technology"
      }
     },
     "refresh": "cai2840c.6_3",
     "img": "media/lesson-cai2840c-6-3.jpg",
     "imgAlt": "A weatherproof camera mounted on a steel post at a building site, daylight, no people"
    }
   ]
  },
  {
   "id": "u7",
   "title": "Ethics and future",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Face recognition, bias and surveillance; where CV is going and its limits.",
   "learn": [
    {
     "h": "Face recognition, bias and surveillance",
     "p": [
      "Detecting that a face exists is different from identifying who it is. Identifying people is far riskier."
     ]
    }
   ],
   "terms": [
    [
     "Face recognition",
     "Identifying who a person is from their face."
    ],
    [
     "Bias (model)",
     "Different error rates for different groups."
    ],
    [
     "Adversarial example",
     "An image changed slightly on purpose to fool a model."
    ],
    [
     "Drift",
     "Real-world data shifting away from what the model was trained on."
    ]
   ],
   "fde": "You can decline a design that you believe will harm people and propose a safer one.",
   "res": [
    {
     "t": "NIST AI Risk Management Framework",
     "u": "https://www.nist.gov/itl/ai-risk-management-framework",
     "by": "NIST",
     "tag": "Official",
     "s": "Loads on nist.gov. The tab title came back garbled, so read the page heading before quoting it."
    },
    {
     "t": "fast.ai · Practical Deep Learning for Coders (official course home)",
     "u": "https://course.fast.ai/",
     "by": "fast.ai",
     "tag": "Free",
     "s": "Course home. Part 1 lessons cover image classification, deployment and convolutions. Pick the matching lesson after this one."
    }
   ],
   "quiz": [
    {
     "q": "Recognition vs detection: recognition…",
     "o": [
      "Identifies who",
      "Finds that a face exists",
      "Counts pixels",
      "Resizes"
     ],
     "a": 0,
     "why": "Identifying is riskier."
    },
    {
     "q": "A lasting limit is…",
     "o": [
      "Confident wrong answers",
      "Perfect accuracy",
      "No cost",
      "No data needs"
     ],
     "a": 0,
     "why": "Still happens."
    }
   ],
   "teach": "In your own words: what would you ask a client before building anything that identifies people?",
   "lessons": [
    {
     "id": "7-1",
     "t": "Face recognition, bias and surveillance",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 20,
     "why": "A retailer wants a camera to recognize known shoplifters. This is the hardest CV ethics case you will meet, and a good FDE knows when to push back.",
     "learn": [
      {
       "h": "Detection versus recognition",
       "p": [
        "Detecting that a face exists is different from identifying who it is. Identifying people is far riskier."
       ]
      },
      {
       "h": "Bias",
       "p": [
        "Error rates can differ across groups when training data underrepresents them. A system can look 95% accurate overall and fail much more often for some people. Always ask for results per group."
       ]
      },
      {
       "h": "Surveillance and consent",
       "p": [
        "People may be tracked without agreeing. Ask: is this necessary, proportionate, consented, and who can check it? A wrong match can harm a real person."
       ]
      },
      {
       "h": "Frameworks",
       "p": [
        "NIST's AI Risk Management Framework is an official reference for thinking about AI risk. Read its heading before quoting it."
       ]
      }
     ],
     "worked": {
      "setup": "Retailer: \"Identify repeat shoplifters by face.\"",
      "steps": [
       {
        "do": "Ask what harm a wrong match causes.",
        "why": "A person could be accused."
       },
       {
        "do": "Ask for error rates by group.",
        "why": "Bias can hide in the average."
       },
       {
        "do": "Propose a human review step or a non-face approach.",
        "why": "Reduce harm."
       }
      ],
      "result": "Push back or add human review and consent."
     },
     "turn": {
      "q": "Group A error 2%, Group B error 10%. Group B's error is how many times higher? Type the number.",
      "a": [
       "5",
       "5x",
       "5times"
      ],
      "hint": "10 ÷ 2.",
      "sol": "5 times."
     },
     "field": {
      "client": "Face and person identification requests",
      "ask": "You can decline a design that you believe will harm people and propose a safer one."
     },
     "explain": "In your own words: what would you ask a client before building anything that identifies people?",
     "quiz": [
      {
       "q": "Recognition vs detection: recognition…",
       "o": [
        "Counts pixels",
        "Resizes",
        "Identifies who",
        "Finds that a face exists"
       ],
       "a": 2,
       "why": "Identifying is riskier."
      },
      {
       "q": "Bias can appear when…",
       "o": [
        "Photos are large",
        "Labels exist",
        "GPUs are fast",
        "Groups are underrepresented in training"
       ],
       "a": 3,
       "why": "Data gaps."
      },
      {
       "q": "Overall accuracy can hide…",
       "o": [
        "Worse results for some groups",
        "Nothing",
        "Color",
        "Speed"
       ],
       "a": 0,
       "why": "Report per group."
      },
      {
       "q": "A good FDE response to a risky face use is…",
       "o": [
        "Skip testing",
        "Ask about harm, consent and review",
        "Say yes",
        "Hide risks"
       ],
       "a": 1,
       "why": "Raise it early."
      },
      {
       "q": "A wrong match can…",
       "o": [
        "Only cost money to a GPU",
        "Fix itself",
        "Harm a real person",
        "Never matter"
       ],
       "a": 2,
       "why": "Real consequences."
      }
     ],
     "cards": [
      [
       "Face recognition",
       "Identifying who a person is from their face."
      ],
      [
       "Bias (model)",
       "Different error rates for different groups."
      ]
     ],
     "best": {
      "t": "Gender Shades: overview",
      "u": "https://www.media.mit.edu/projects/gender-shades/overview/",
      "by": "MIT Media Lab",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 10,
      "yt": {
       "id": "gV0_raKR2UQ",
       "t": "Algorithmic Bias and Fairness: Crash Course AI #18",
       "by": "CrashCourse"
      }
     },
     "refresh": "cai2840c.7_1",
     "img": "media/lesson-cai2840c-7-1.jpg",
     "imgAlt": "A wooden scale of justice on a desk beside a closed brass padlock, library light"
    },
    {
     "id": "7-2",
     "t": "Where CV is going, and its limits",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "L",
      "S"
     ],
     "mins": 15,
     "why": "A client asks, \"Will vision AI just handle everything soon?\" You need an honest map of what is improving and what is still hard.",
     "learn": [
      {
       "h": "Moving fast",
       "p": [
        "General models that handle images and language together, better generation, and smaller models on devices."
       ]
      },
      {
       "h": "Limits that remain",
       "p": [
        "Models can be wrong with high confidence, break on unusual lighting or angles, need labeled data for new tasks, can be fooled on purpose by tiny image changes, and cost real compute and energy."
       ]
      },
      {
       "h": "Your habit",
       "p": [
        "Test on real data, set a human fallback, and re-check as conditions change."
       ]
      },
      {
       "h": "Note",
       "p": [
        "I did not research current research trends for this lesson; update it with sources before quoting specifics."
       ]
      }
     ],
     "worked": {
      "setup": "A client wants the model to run unattended forever.",
      "steps": [
       {
        "do": "Say it needs monitoring.",
        "why": "Conditions change."
       },
       {
        "do": "Define a human fallback for low-confidence results.",
        "why": "Safe default."
       }
      ],
      "result": "Monitor and keep a human fallback."
     },
     "turn": {
      "q": "Can a model be wrong while very confident? Type yes or no.",
      "a": [
       "yes"
      ],
      "hint": "Think about unusual photos.",
      "sol": "Yes."
     },
     "field": {
      "client": "Setting client expectations",
      "ask": "Under-promising and monitoring wins long-term trust."
     },
     "explain": "In your own words: name two limits of vision models you would tell a client.",
     "quiz": [
      {
       "q": "A lasting limit is…",
       "o": [
        "Perfect accuracy",
        "No cost",
        "No data needs",
        "Confident wrong answers"
       ],
       "a": 3,
       "why": "Still happens."
      },
      {
       "q": "Models can be fooled by…",
       "o": [
        "Tiny deliberate image changes",
        "Nothing",
        "Color names",
        "File sizes"
       ],
       "a": 0,
       "why": "Adversarial examples."
      },
      {
       "q": "A good safety habit is…",
       "o": [
        "Skip logging",
        "Human fallback for low confidence",
        "Trust blindly",
        "Remove tests"
       ],
       "a": 1,
       "why": "Handle uncertainty."
      },
      {
       "q": "Conditions change, so…",
       "o": [
        "Delete it",
        "Stop logging",
        "Re-check the model over time",
        "Never touch it"
       ],
       "a": 2,
       "why": "Drift."
      },
      {
       "q": "Trend in vision models:",
       "o": [
        "Only getting simpler",
        "Disappearing",
        "Banned everywhere",
        "Combining images and language"
       ],
       "a": 3,
       "why": "Multimodal models."
      }
     ],
     "cards": [
      [
       "Adversarial example",
       "An image changed slightly on purpose to fool a model."
      ],
      [
       "Drift",
       "Real-world data shifting away from what the model was trained on."
      ]
     ],
     "best": {
      "t": "Explainability + Trust",
      "u": "https://pair.withgoogle.com/chapter/explainability-trust/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "refresh": "cai2840c.7_2",
     "img": "media/lesson-cai2840c-7-2.jpg",
     "imgAlt": "A road stretching toward a horizon at dawn with a fork, wide landscape photo"
    }
   ]
  },
  {
   "id": "u8",
   "title": "Capstone: image tagger",
   "lanes": [
    "A",
    "I"
   ],
   "sum": "Plan, build and train, then evaluate, deploy and document a tagger for a real client.",
   "learn": [
    {
     "h": "Capstone 1: plan the image tagger",
     "p": [
      "Write: the question (\"label each photo with one of N classes\"), the classes, where images come from, who owns them, how many photos per class, how you will label, your success target, and your risks."
     ]
    }
   ],
   "terms": [
    [
     "Capstone",
     "The final project that ties the course together."
    ],
    [
     "Test split",
     "Photos set aside and never trained on."
    ],
    [
     "Baseline",
     "The first working result you try to beat."
    ],
    [
     "Training log",
     "A record of each run's settings and scores."
    ],
    [
     "Held-out test",
     "Photos used only once for the final score."
    ],
    [
     "Confidence",
     "How sure the model is about its label."
    ]
   ],
   "fde": "One planning page protects both of you.",
   "res": [
    {
     "t": "fast.ai · Practical Deep Learning for Coders (official course home)",
     "u": "https://course.fast.ai/",
     "by": "fast.ai",
     "tag": "Free",
     "s": "Course home. Part 1 lessons cover image classification, deployment and convolutions. Pick the matching lesson after this one."
    },
    {
     "t": "PyTorch · Transfer Learning for Computer Vision Tutorial",
     "u": "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
     "by": "PyTorch",
     "tag": "Official",
     "s": "Official tutorial: fine-tune and freeze a pretrained network."
    }
   ],
   "quiz": [
    {
     "q": "The plan page starts with…",
     "o": [
      "The question and classes",
      "Model code",
      "Colors",
      "Hardware"
     ],
     "a": 0,
     "why": "Define first."
    },
    {
     "q": "Start the build with…",
     "o": [
      "A pretrained model",
      "A blank model",
      "The test set",
      "Faces"
     ],
     "a": 0,
     "why": "Less data needed."
    },
    {
     "q": "The test set is run…",
     "o": [
      "Once, at the end",
      "Every epoch",
      "Never",
      "On the training set"
     ],
     "a": 0,
     "why": "Keeps it honest."
    }
   ],
   "teach": "In your own words: what are the classes for your capstone, and who owns the photos?",
   "lessons": [
    {
     "id": "8-1",
     "t": "Capstone 1: plan the image tagger",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 30,
     "why": "Capstone: an image tagger for a real client. Choose floor types (Mr. Wood) or art styles (David). Use only images the client owns and agrees to share. No face images. This lesson is the plan, one page, before any code.",
     "learn": [
      {
       "h": "The plan page",
       "p": [
        "Write: the question (\"label each photo with one of N classes\"), the classes, where images come from, who owns them, how many photos per class, how you will label, your success target, and your risks."
       ]
      },
      {
       "h": "Sizes to aim for",
       "p": [
        "At least 40 photos per class to start, from different jobs or sessions, with an even-ish count. Keep 20% untouched for the test set, split by job."
       ]
      },
      {
       "h": "Agree on a target",
       "p": [
        "For example \"correct on at least 8 of 10 new photos, and the worst class no lower than 7 of 10\", agreed with the client, not invented by you."
       ]
      },
      {
       "h": "Class names",
       "p": [
        "The client decides the classes. I do not know their floor types, so do not assume any."
       ]
      }
     ],
     "worked": {
      "setup": "4 classes, 60 photos each, 20% held out for testing.",
      "steps": [
       {
        "do": "Total: 4 × 60 = 240.",
        "why": "All photos."
       },
       {
        "do": "Test: 20% of 240 = 48.",
        "why": "Held out."
       },
       {
        "do": "Train + validation: 192.",
        "why": "The rest."
       }
      ],
      "result": "48 test photos, 192 for training."
     },
     "turn": {
      "q": "3 classes, 50 photos each, 20% test. How many test photos? Type the number.",
      "a": [
       "30"
      ],
      "hint": "3 × 50 = 150, then take 20%.",
      "sol": "30."
     },
     "field": {
      "client": "Mr. Wood or David",
      "ask": "One planning page protects both of you."
     },
     "explain": "In your own words: what are the classes for your capstone, and who owns the photos?",
     "quiz": [
      {
       "q": "The plan page starts with…",
       "o": [
        "Model code",
        "Colors",
        "Hardware",
        "The question and classes"
       ],
       "a": 3,
       "why": "Define first."
      },
      {
       "q": "Capstone images must be…",
       "o": [
        "Client-owned and agreed",
        "Any web photo",
        "Faces",
        "Stolen"
       ],
       "a": 0,
       "why": "Rule of the course."
      },
      {
       "q": "The test set is split by…",
       "o": [
        "Name length",
        "Job or session",
        "Color",
        "Random pixel"
       ],
       "a": 1,
       "why": "Prevent leakage."
      },
      {
       "q": "Who chooses the classes?",
       "o": [
        "The model",
        "Random",
        "The client with you",
        "Nobody"
       ],
       "a": 2,
       "why": "Their business."
      },
      {
       "q": "A success target should be…",
       "o": [
        "Chosen after",
        "Hidden",
        "Zero",
        "Agreed before building"
       ],
       "a": 3,
       "why": "Measurable."
      }
     ],
     "cards": [
      [
       "Capstone",
       "The final project that ties the course together."
      ],
      [
       "Test split",
       "Photos set aside and never trained on."
      ]
     ],
     "best": {
      "t": "User Needs + Defining Success",
      "u": "https://pair.withgoogle.com/chapter/user-needs/",
      "by": "Google People + AI Guidebook",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "mins": 20
     },
     "refresh": "cai2840c.8_1",
     "img": "media/lesson-cai2840c-8-1.jpg",
     "imgAlt": "A large sheet of planning paper on a drafting table with pinned floor samples and a pencil"
    },
    {
     "id": "8-2",
     "t": "Capstone 2: build and train on a small set",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "A",
      "I"
     ],
     "mins": 35,
     "why": "Now you build. Start from a pretrained model, put a new head on it, train the head, check it on held-out photos.",
     "learn": [
      {
       "h": "Steps",
       "p": [
        "1. Put photos in one folder per class. 2. Resize and normalize as the model expects. 3. Split train/validation/test by job. 4. Load a pretrained model and replace the head with N outputs. 5. Freeze the base, train the head. 6. Check validation scores. 7. If needed, unfreeze later layers with a small learning rate."
       ]
      },
      {
       "h": "Run it",
       "p": [
        "Training on a laptop CPU is slow but works for small sets. A GPU speeds it up. I did not verify any free hosted notebook service, so check availability yourself."
       ]
      },
      {
       "h": "Keep a log",
       "p": [
        "Save each run: settings, scores and a note. This shows the client how you improved."
       ]
      }
     ],
     "worked": {
      "setup": "Pretrained model, 3 classes, your photos.",
      "steps": [
       {
        "do": "Load pretrained, replace head with 3 outputs.",
        "why": "Matches your classes."
       },
       {
        "do": "Freeze base, train 5 epochs.",
        "why": "Quick baseline."
       },
       {
        "do": "Record validation accuracy.",
        "why": "First number to beat."
       }
      ],
      "result": "A baseline model and a log entry."
     },
     "turn": {
      "q": "Your model has 5 classes. How many outputs does the new head have? Type the number.",
      "a": [
       "5"
      ],
      "hint": "One per class.",
      "sol": "5."
     },
     "field": {
      "client": "Delivering a first working demo",
      "ask": "A baseline in a day beats a perfect plan in a month."
     },
     "explain": "In your own words: describe your training steps in order.",
     "quiz": [
      {
       "q": "Start the build with…",
       "o": [
        "A pretrained model",
        "A blank model",
        "The test set",
        "Faces"
       ],
       "a": 0,
       "why": "Less data needed."
      },
      {
       "q": "Train the head first by…",
       "o": [
        "Merging classes",
        "Freezing the base",
        "Deleting it",
        "Resizing"
       ],
       "a": 1,
       "why": "Stable start."
      },
      {
       "q": "Keep a log of…",
       "o": [
        "Nothing",
        "Passwords",
        "Settings and scores per run",
        "Only the best run"
       ],
       "a": 2,
       "why": "Shows progress."
      },
      {
       "q": "When do you unfreeze later layers?",
       "o": [
        "Always, big rate",
        "Never",
        "Before loading",
        "If there is enough data, with a small learning rate"
       ],
       "a": 3,
       "why": "Careful tuning."
      },
      {
       "q": "Which set do you not train on?",
       "o": [
        "Test",
        "Training",
        "Both",
        "Neither"
       ],
       "a": 0,
       "why": "Held out."
      }
     ],
     "cards": [
      [
       "Baseline",
       "The first working result you try to beat."
      ],
      [
       "Training log",
       "A record of each run's settings and scores."
      ]
     ],
     "best": {
      "t": "PyTorch · Transfer Learning for Computer Vision Tutorial",
      "u": "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
      "by": "PyTorch",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cai2840c.8_2",
     "img": "media/lesson-cai2840c-8-2.jpg",
     "imgAlt": "A workshop bench with sample boards sorted in labeled trays and a closed laptop beside them"
    },
    {
     "id": "8-3",
     "t": "Capstone 3: evaluate, deploy, document",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vision",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 35,
     "why": "The model trains. Now prove it, ship it, and write it down so the client trusts it and someone else can run it.",
     "learn": [
      {
       "h": "Evaluate",
       "p": [
        "Run the held-out test photos once. Build a confusion matrix. Report accuracy, plus precision and recall for the class the client cares about. Show 5 wrong answers and explain likely causes."
       ]
      },
      {
       "h": "Deploy",
       "p": [
        "Simplest: a script that takes a folder of photos and writes a CSV of file, label and confidence. Mark low-confidence rows for human review."
       ]
      },
      {
       "h": "Document",
       "p": [
        "A short README: the question, classes, data source and ownership, results, known failures, how to run it, and a plain statement of limits."
       ]
      },
      {
       "h": "Limits sentence",
       "p": [
        "Example: \"Works on well-lit photos like the training set; unreliable on night or wet-floor photos.\" Write yours from your own failures."
       ]
      }
     ],
     "worked": {
      "setup": "41 of 48 test photos correct.",
      "steps": [
       {
        "do": "41 ÷ 48.",
        "why": "Correct over total."
       },
       {
        "do": "= 0.854, about 85%.",
        "why": "Rounded to a whole percent."
       }
      ],
      "result": "About 85% on the test set."
     },
     "turn": {
      "q": "45 of 50 test photos correct. Percent correct? Type the number.",
      "a": [
       "90",
       "90%"
      ],
      "hint": "45 ÷ 50.",
      "sol": "90%."
     },
     "field": {
      "client": "Handing the tagger to the client",
      "ask": "A clear README and honest limits are what turn a demo into something they can use."
     },
     "explain": "In your own words: write your one-sentence limits statement.",
     "quiz": [
      {
       "q": "The test set is run…",
       "o": [
        "On the training set",
        "Once, at the end",
        "Every epoch",
        "Never"
       ],
       "a": 1,
       "why": "Keeps it honest."
      },
      {
       "q": "Low-confidence rows should be…",
       "o": [
        "Deleted",
        "Trusted",
        "Flagged for human review",
        "Hidden"
       ],
       "a": 2,
       "why": "Safe default."
      },
      {
       "q": "A README should include…",
       "o": [
        "Only wins",
        "Passwords",
        "Nothing",
        "Known failures and limits"
       ],
       "a": 3,
       "why": "Honesty."
      },
      {
       "q": "Showing wrong answers helps…",
       "o": [
        "Understand failure causes",
        "Confuse the client",
        "Hide data",
        "Speed up"
       ],
       "a": 0,
       "why": "Improve next round."
      },
      {
       "q": "The deliverable output is…",
       "o": [
        "A phone",
        "A CSV of file, label and confidence",
        "A video",
        "A poster"
       ],
       "a": 1,
       "why": "Simple and useful."
      }
     ],
     "cards": [
      [
       "Held-out test",
       "Photos used only once for the final score."
      ],
      [
       "Confidence",
       "How sure the model is about its label."
      ]
     ],
     "best": {
      "t": "scikit-learn docs · confusion_matrix",
      "u": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html",
      "by": "scikit-learn",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "cai2840c.8_3",
     "img": "media/lesson-cai2840c-8-3.jpg",
     "imgAlt": "A finished binder and a stack of sorted floor sample boards on a clean desk, morning light"
    }
   ]
  }
 ],
 "mission": {
  "title": "Floor-type image tagger (or art-style tagger)",
  "why": "Turn a client's photo folder into a labeled CSV they can use.",
  "steps": [
   "Write the one-page plan: question, classes, image ownership, target.",
   "Collect at least 40 client-owned, non-face photos per class.",
   "Split train/validation/test by job.",
   "Fine-tune a pretrained model with a new head.",
   "Run the held-out test once; build a confusion matrix.",
   "Write a script: folder in, CSV of file, label, confidence out.",
   "Write a README with limits."
  ],
  "deliver": "A GitHub repo with the script, your CSV, the README and the confusion matrix.",
  "stretch": "Compare against a Claude image-input prototype on the same 30 photos."
 },
 "learner": "Juelz",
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
 "crumb": "Vision",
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
   "tag": "Free",
   "start": {
    "u": "https://cs231n.github.io/convolutional-networks/",
    "t": "Start with the CNN notes ›"
   }
  },
  {
   "t": "OpenCV-Python tutorials",
   "u": "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html",
   "s": "Image processing basics: color spaces, thresholding, contours.",
   "tag": "Free",
   "start": {
    "u": "https://docs.opencv.org/4.x/d3/df2/tutorial_py_basic_ops.html",
    "t": "Start with basic image operations ›"
   }
  },
  {
   "t": "PyTorch tutorials",
   "u": "https://pytorch.org/tutorials/",
   "s": "The deep learning library most vision work uses.",
   "tag": "Free"
  }
 ]
};
