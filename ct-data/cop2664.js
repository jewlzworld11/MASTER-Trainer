/* iPhone App Development · COP 2664 / COP 2658 · Swift + SwiftUI · engine v2 data (12/13/2026). Built to LESSON_STANDARD.md. Official links only. Syllabus NOT received: check syllabus. */
window.CT = {
 "id": "ios",
 "name": "iPhone Apps",
 "code": "COP 2664 / COP 2658",
 "term": "Spring 2027",
 "color": "#D4A34B",
 "bg": "ios",
 "holo": "media/holo-ios-hero.webp",
 "title": [
  "iPhone",
  "Apps"
 ],
 "lede": "<b>26 lessons in 6 units.</b> Swift, SwiftUI, saved data, calling an API and a small client app you build on your MacBook. Each lesson has a plain-English hook, a worked example, a type-in turn, a 5-question quiz that brings misses back, a Stuck? Refresh it panel and an official Apple or Swift link. The last unit is your capstone: an iPhone app for a client tool.",
 "why": [
  {
   "b": "For class",
   "s": "COP 2664 and COP 2658 (iPhone Application Development 1 and 2) are planned for Spring 2027. Registration and syllabus: check syllabus. MDC's competency sheets mention Objective-C and Interface Builder, while this trainer teaches Swift and SwiftUI. Ask an advisor which one the class uses."
  },
  {
   "b": "For the FDE job",
   "s": "Clients often want the tool \"on the phones\" of their field crew. Being able to put a working app in their hands is a real edge."
  },
  {
   "b": "How it counts",
   "s": "Quizzes and your typed answers save on this device. A missed question comes back in a later lesson. You build the apps on your MacBook in Xcode. The trainer teaches and never does graded work."
  }
 ],
 "fde": {
  "big": "A small, working phone app that saves its data, handles bad input and keeps secrets out of the code is a delivery a client can hold in their hand.",
  "lanes": {
   "S": "Swift and SwiftUI code you can explain.",
   "A": "Calling an API from the phone, and what not to send.",
   "I": "Where data lives and how secrets stay safe.",
   "L": "Scoping a small first version and showing it to a client."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/COP2664%20iPhone%20Application%20Development%201.pdf",
  "info": [
   [
    "School courses",
    "COP 2664 iPhone Application Development 1 and COP 2658 iPhone Application Development 2, Miami Dade College. Spring 2027, registration pending. Professor, dates, grading and AI policy: check syllabus."
   ],
   [
    "ADVISOR CHECK",
    "MDC's competency sheets describe Objective-C (COP 2664) and Interface Builder, app delegate and toolbars (COP 2658). This trainer uses Swift and SwiftUI. Confirm with an advisor which one the class teaches before you rely on the school tags. Unit 5 covers the sheet topics that do not depend on the language."
   ],
   [
    "Prerequisites",
    "The sheets list COP 1332 or COP 1334 for COP 2664 and COP 2654 for COP 2658. Check syllabus and the course catalog."
   ],
   [
    "What you need",
    "A Mac with Xcode for the builds. A phone cannot run Xcode, so you learn and quiz here and build on the MacBook. Swift code in these lessons was not compiled here: build each one once in Xcode. Several tools need iOS 17 or later (check which version your Xcode targets)."
   ],
   [
    "AI rule",
    "Check syllabus. This trainer teaches. It never writes your graded work."
   ]
  ]
 },
 "path": [
  {
   "t": "Apple · Develop in Swift tutorials",
   "u": "https://developer.apple.com/tutorials/develop-in-swift/",
   "start": {
    "u": "https://developer.apple.com/tutorials/develop-in-swift/",
    "t": "Start the tutorials ›"
   },
   "s": "Apple's free guided tutorials: Swift, SwiftUI, data and a small app. Needs a Mac with Xcode to follow along.",
   "tag": "Free"
  },
  {
   "t": "The Swift Programming Language book",
   "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/",
   "start": {
    "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/",
    "t": "Start with The Basics ›"
   },
   "s": "The official language guide. Read a chapter beside the matching Unit 1 lesson.",
   "tag": "Official"
  },
  {
   "t": "Apple · SwiftUI documentation",
   "u": "https://developer.apple.com/documentation/swiftui",
   "start": {
    "u": "https://developer.apple.com/documentation/swiftui/view-fundamentals",
    "t": "Start with View fundamentals ›"
   },
   "s": "The official reference for every SwiftUI view. Reference for Units 2 and 3.",
   "tag": "Official"
  }
 ],
 "mission": {
  "title": "Twin Capture Kit for iPhone",
  "why": "Turn this class into a portfolio piece: a small SwiftUI app with a list, an add form and a detail screen, saved on the device, with a README a client can follow.",
  "steps": [
   "The app is Twin Capture Kit: your app for capturing a client's photos and voice recordings, with signed consent, to make AI twins. Version 1 is the small core: a list of clients, an add form, and a detail screen with a consent status. Pulse (credit-dispute and consumer credit law info app) is a second idea only, not part of this capstone.",
   "Write the one-page plan (lesson 6-1): who uses it, the one main task, 3 screens, the data, and what you will not build yet.",
   "Build the list, add form and detail screens with SwiftData (lesson 6-2) on the MacBook.",
   "Run it on the Simulator and, if you can, a real iPhone. Fix what breaks (lesson 6-3).",
   "Write the README: what it is, how to run it in 3 steps, what it stores, what it does not do yet, one screenshot."
  ],
  "deliver": "A GitHub repo with the app, no secrets in it, and a README. In your own words.",
  "stretch": "Fetch one list from a server you control with async/await and show loading and error states. Or add an iPad layout."
 },
 "interview": [
  {
   "q": "A client asks for \"an app for the team\". What do you do first?",
   "a": "I write a one-page plan: who uses it, the one main task, three screens, the data it keeps, and a list of what I will not build in version 1. I show it before I write code."
  },
  {
   "q": "Where does a phone app keep its secrets?",
   "a": "Not in the code. Keys go in the Keychain on the phone or, better, stay on a server I control so the app never holds them."
  },
  {
   "q": "How do you make sure the app works for everyone?",
   "a": "I use text that scales with Dynamic Type, give controls accessibility labels, and test portrait, landscape and iPad."
  }
 ],
 "units": [
  {
   "id": "swift",
   "title": "The Swift language",
   "lanes": [
    "S"
   ],
   "sum": "Setup, then the language itself: types and optionals, control flow and functions, structs, classes and enums, protocols and generics, closures and errors.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Setup, then the language itself: types and optionals, control flow and functions, structs, classes and enums, protocols and generics, closures and errors. You read and write code in your head here. You run it on the MacBook."
     ]
    }
   ],
   "terms": [
    [
     "Xcode",
     "Apple's app for writing and running iPhone apps. Runs on a Mac."
    ],
    [
     "Simulator",
     "A pretend iPhone on your Mac screen."
    ],
    [
     "let",
     "Makes a constant: a name whose value never changes."
    ],
    [
     "var",
     "Makes a variable: a name whose value can change."
    ],
    [
     "Optional",
     "A value that might be missing. Written with a ?."
    ],
    [
     "Struct",
     "A bundle of values copied when you pass it around."
    ],
    [
     "Class",
     "A bundle shared by reference; can inherit."
    ],
    [
     "Enum",
     "A type with a fixed list of cases."
    ],
    [
     "Protocol",
     "A list of things a type promises to do."
    ],
    [
     "Generic",
     "Code that works for many types."
    ],
    [
     "Closure",
     "A small block of code you can pass around."
    ],
    [
     "throws",
     "Marks a function that can fail with an error."
    ]
   ],
   "fde": "Swift's optionals and errors are what keep a client app from crashing on empty or bad data.",
   "res": [
    {
     "t": "The Swift Programming Language · The Basics",
     "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/",
     "s": "The official language guide",
     "tag": "Free"
    },
    {
     "t": "Apple · Xcode",
     "u": "https://developer.apple.com/documentation/xcode",
     "s": "The official Xcode documentation",
     "tag": "Free"
    }
   ],
   "teach": "Explain optionals to a client who has never programmed: why does the app say \"maybe there is a value\"?",
   "lessons": [
    {
     "id": "1-1",
     "t": "Setup: Xcode and the simulator",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "A client's field crew keeps asking for \"an app on their phones\" instead of another spreadsheet. Before you can build anything, you need the workbench: <b>Xcode</b> is Apple's free app for writing, running and packaging iPhone apps, and it only runs on a Mac.",
     "learn": [
      {
       "h": "What you install",
       "p": [
        "<b>Xcode</b> is the editor and toolbox. It comes with the <b>Simulator</b>, a pretend iPhone that runs on your Mac screen, so you can test without a real phone.",
        "Your phone cannot run Xcode. On this trainer you learn the ideas and quiz yourself anywhere, and you do the actual builds on your MacBook."
       ]
      },
      {
       "h": "The language and the toolkit",
       "p": [
        "<b>Swift</b> is the programming language. <b>SwiftUI</b> is the toolkit for describing screens in Swift code. You will learn Swift first (unit 1), then SwiftUI (unit 2).",
        "A <b>project</b> is the folder Xcode keeps for one app. A <b>target</b> is one thing it builds, like the app itself."
       ]
      },
      {
       "h": "The build-run loop",
       "p": [
        "You write code, press Run, the Simulator opens your app, you look, you change the code. Do this in tiny steps. If it breaks, you know the last change did it."
       ],
       "ex": "Change one word of text, press Run, see the change. That is the whole loop."
      }
     ],
     "worked": {
      "setup": "Plan a first run on the Mac.",
      "steps": [
       {
        "do": "Open Xcode and make a new iOS App project using SwiftUI.",
        "why": "SwiftUI is the toolkit this course uses."
       },
       {
        "do": "Pick a Simulator iPhone from the list at the top of the window.",
        "why": "The Simulator stands in for a real phone."
       },
       {
        "do": "Press Run and wait for the pretend phone to show the starter screen.",
        "why": "This proves the whole chain works before you write any code of your own."
       }
      ],
      "result": "You have a working loop: edit, Run, look."
     },
     "turn": {
      "q": "What do we call the pretend iPhone that runs on a Mac inside Xcode? One word.",
      "a": [
       "simulator",
       "thesimulator"
      ],
      "hint": "It starts with an S and it simulates a phone.",
      "sol": "The Simulator."
     },
     "field": {
      "client": "Mobile app for a field crew",
      "ask": "They want the app on phones, so the first job is a working Mac with Xcode, not code."
     },
     "explain": "In your own words: why can you not build an iPhone app on a phone alone?",
     "quiz": [
      {
       "q": "What do you use to write and run an iPhone app?",
       "o": [
        "Xcode",
        "Excel",
        "Safari",
        "Photoshop"
       ],
       "a": 0,
       "why": "Xcode is Apple's own app for building iPhone software."
      },
      {
       "q": "What is the Simulator?",
       "o": [
        "A pretend iPhone that runs on your Mac",
        "A paid phone plan",
        "A Swift library",
        "A spreadsheet tool"
       ],
       "a": 0,
       "why": "It lets you test an app without owning every phone model."
      },
      {
       "q": "Which language does this course use for the app code?",
       "o": [
        "Swift",
        "Visual Basic",
        "Fortran",
        "COBOL"
       ],
       "a": 0,
       "why": "Swift is Apple's language, and SwiftUI is written in it."
      },
      {
       "q": "Which computer do you need to run Xcode?",
       "o": [
        "A Mac",
        "Any Windows PC",
        "A phone",
        "A Chromebook"
       ],
       "a": 0,
       "why": "Xcode runs on macOS. That is why builds happen on the MacBook."
      },
      {
       "q": "What is SwiftUI?",
       "o": [
        "A toolkit for describing screens in Swift code",
        "A database",
        "A phone brand",
        "A cloud server"
       ],
       "a": 0,
       "why": "You describe what the screen looks like and SwiftUI draws it."
      }
     ],
     "best": {
      "t": "Apple · Xcode",
      "u": "https://developer.apple.com/documentation/xcode",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "EN7-6Oj7cL0",
       "t": "WWDC24: Xcode essentials",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-1-1.jpg",
     "imgAlt": "Photoreal brass tools and a blueprint beside an open laptop-shaped leather folder",
     "refresh": "ios.1-1"
    },
    {
     "id": "1-2",
     "t": "Variables, types and optionals",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client form has a field for \"phone number\" that is sometimes left empty. In Swift, \"maybe there is a value, maybe not\" is built into the language as an <b>optional</b>, so the app cannot crash by pretending the value is always there.",
     "learn": [
      {
       "h": "let and var",
       "p": [
        "<code>let</code> makes a <b>constant</b>, a name whose value never changes. <code>var</code> makes a <b>variable</b>, a name whose value can change. Use <code>let</code> unless you need to change it.",
        "Swift works out the type from the value (<b>type inference</b>). You can also write it: <code>var age: Int = 20</code>."
       ],
       "ex": "let city = \"Miami\"  // constant\nvar visits = 3     // variable"
      },
      {
       "h": "Common types",
       "p": [
        "<code>Int</code> whole numbers, <code>Double</code> decimals, <code>String</code> text, <code>Bool</code> true or false. Swift never mixes them silently. To add an Int and a Double, convert one: <code>Double(visits)</code>."
       ]
      },
      {
       "h": "Optionals",
       "p": [
        "An <b>optional</b> is a box that holds a value or holds <code>nil</code> (nothing). The type has a question mark: <code>String?</code>.",
        "To use the value, <b>unwrap</b> it. <code>if let phone = phone { ... }</code> runs only when there is a value. <code>phone ?? \"none\"</code> gives a default when it is nil.",
        "Force-unwrapping with <code>!</code> crashes the app if the box is empty. Avoid it."
       ]
      }
     ],
     "worked": {
      "setup": "Print a phone number or \"none\".",
      "steps": [
       {
        "do": "Declare <code>var phone: String? = nil</code>.",
        "why": "The question mark says it may be empty."
       },
       {
        "do": "Write <code>let shown = phone ?? \"none\"</code>.",
        "why": "The <code>??</code> operator supplies a default when the box is empty."
       },
       {
        "do": "Print <code>shown</code>.",
        "why": "It prints none now. After <code>phone = \"305-555-0100\"</code> it would print the number."
       }
      ],
      "result": "The app never crashes on a missing phone number."
     },
     "turn": {
      "q": "Write the line that declares a constant named rate with the value 3.",
      "a": [
       "letrate=3",
       "letrate:int=3"
      ],
      "hint": "Use let for a value that never changes.",
      "sol": "let rate = 3"
     },
     "field": {
      "client": "Client intake form",
      "ask": "A missing field must not crash the app, so the model uses optionals for optional fields."
     },
     "explain": "Explain the difference between let and var, and say when you would pick each.",
     "quiz": [
      {
       "q": "Which keyword makes a value that cannot change?",
       "o": [
        "let",
        "var",
        "new",
        "static"
       ],
       "a": 0,
       "why": "let is a constant."
      },
      {
       "q": "What does the type Int? mean?",
       "o": [
        "An Int or nil (nothing)",
        "Always an Int",
        "A decimal",
        "An error"
       ],
       "a": 0,
       "why": "The question mark makes it optional."
      },
      {
       "q": "What happens if you force-unwrap a nil with !?",
       "o": [
        "The app crashes",
        "It returns zero",
        "It returns an empty string",
        "Nothing"
       ],
       "a": 0,
       "why": "Force-unwrapping an empty box is a runtime error."
      },
      {
       "q": "What does name ?? \"Guest\" give when name is nil?",
       "o": [
        "Guest",
        "nil",
        "An error",
        "name"
       ],
       "a": 0,
       "why": "?? gives the default when the left side is empty."
      },
      {
       "q": "Which line safely uses an optional only when it has a value?",
       "o": [
        "if let x = x { ... }",
        "let x = x!",
        "x.crash()",
        "var x = nil"
       ],
       "a": 0,
       "why": "if let unwraps only when a value exists."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · The Basics",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/",
      "by": "Swift.org",
      "tag": "Free",
      "s": "Official Swift book chapter. Read the section that matches this lesson.",
      "yt": {
       "id": "NbthZRnz1C4",
       "t": "Introduction to Swift: Variables and constants",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-1-2.jpg",
     "imgAlt": "A brass-hinged wooden box, lid half open, with an empty velvet lining inside",
     "refresh": "ios.1-2"
    },
    {
     "id": "1-3",
     "t": "Control flow and functions",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A trading client wants a summary that says \"gain\", \"loss\" or \"flat\" for each day's total. That is a decision (if/switch) inside a small reusable piece of code (a function).",
     "learn": [
      {
       "h": "if, switch and loops",
       "p": [
        "<code>if</code> picks a branch. <code>switch</code> compares one value to several patterns, and Swift makes you cover every case so nothing is forgotten (it must be <b>exhaustive</b>).",
        "<code>for n in 1...3</code> repeats for 1, 2 and 3 (the <code>...</code> range includes the last number). <code>while</code> repeats while a condition is true."
       ],
       "ex": "switch total {\ncase ..<0: print(\"loss\")\ncase 0: print(\"flat\")\ndefault: print(\"gain\")\n}"
      },
      {
       "h": "Functions",
       "p": [
        "A <b>function</b> is a named recipe. <code>func double(_ n: Int) -> Int { n * 2 }</code>. The part after <code>-></code> is what it gives back.",
        "<b>Argument labels</b> make calls read like English: <code>move(from: a, to: b)</code>. The <code>_</code> means \"no label\"."
       ]
      },
      {
       "h": "guard",
       "p": [
        "<code>guard</code> checks a condition and leaves the function early if it fails. It keeps the main path of the code flat and easy to read: <code>guard let n = n else { return }</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Label a day.",
      "steps": [
       {
        "do": "Write <code>func label(_ total: Double) -> String</code>.",
        "why": "The input is the total, the output is a word."
       },
       {
        "do": "Use <code>if total > 0 { return \"gain\" }</code> and <code>if total < 0 { return \"loss\" }</code>.",
        "why": "Each check handles one case."
       },
       {
        "do": "End with <code>return \"flat\"</code>.",
        "why": "Whatever is left must be zero."
       }
      ],
      "result": "label(-4.5) gives loss."
     },
     "turn": {
      "q": "Write the first line of a function named double that takes an unlabeled Int called n and returns an Int. (Stop before the opening brace.)",
      "a": [
       "funcdouble(_n:int)->int",
       "funcdouble(_n:int)->int{"
      ],
      "hint": "func, then the name, then (_ n: Int), then -> Int.",
      "sol": "func double(_ n: Int) -> Int"
     },
     "field": {
      "client": "Daily trade summary",
      "ask": "Small named functions with clear inputs and outputs are what make a client's logic testable."
     },
     "explain": "Describe in your own words what the arrow -> in a function line tells you.",
     "quiz": [
      {
       "q": "What does for n in 1...3 loop over?",
       "o": [
        "1, 2 and 3",
        "1 and 2 only",
        "0, 1, 2",
        "Only 3"
       ],
       "a": 0,
       "why": "The ... range includes both ends."
      },
      {
       "q": "What must a Swift switch be?",
       "o": [
        "Exhaustive: every case covered",
        "Short",
        "Written in capitals",
        "Nested"
       ],
       "a": 0,
       "why": "Swift refuses a switch that could miss a case."
      },
      {
       "q": "What does -> Int after a function's parentheses mean?",
       "o": [
        "It returns an Int",
        "It takes an Int",
        "It loops",
        "It prints an Int"
       ],
       "a": 0,
       "why": "The arrow introduces the return type."
      },
      {
       "q": "What does guard do when its condition fails?",
       "o": [
        "Exits the current scope, usually with return",
        "Keeps going anyway",
        "Deletes the variable",
        "Restarts the app"
       ],
       "a": 0,
       "why": "A guard's else block must leave."
      },
      {
       "q": "What does _ mean in func f(_ x: Int)?",
       "o": [
        "No argument label at the call",
        "Ignore the value",
        "Private",
        "Optional"
       ],
       "a": 0,
       "why": "You call it f(5), not f(x: 5)."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · Functions",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/functions/",
      "by": "Swift.org",
      "tag": "Free",
      "s": "Official Swift book chapter. Read the section that matches this lesson.",
      "yt": {
       "id": "GbGhrnjZIP8",
       "t": "Summary: Conditions and loops - Swift for Complete Beginners",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-1-3.jpg",
     "imgAlt": "A brass railway switch lever at a fork of two tracks in a dim study",
     "refresh": "ios.1-3"
    },
    {
     "id": "1-4",
     "t": "Structs, classes and enums",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Your client app has a list of trades. Each trade has a symbol, a size and a result. A <b>struct</b> lets you bundle those into one tidy thing the rest of the app can pass around.",
     "learn": [
      {
       "h": "Struct",
       "p": [
        "A <b>struct</b> bundles named values (<b>properties</b>) and actions (<b>methods</b>). <code>struct Trade { var symbol: String; var pnl: Double }</code>.",
        "Structs are <b>value types</b>: when you assign one to another name, you get an independent copy."
       ],
       "ex": "var a = Trade(symbol: \"EURUSD\", pnl: 12)\nvar b = a\nb.pnl = 0   // a.pnl is still 12"
      },
      {
       "h": "Class",
       "p": [
        "A <b>class</b> looks similar but is a <b>reference type</b>: two names can point at the same object, so a change through one shows up in the other. Classes can inherit from other classes.",
        "Rule of thumb for this course: start with a struct. Use a class when you need shared, changing state (you will meet this in unit 3)."
       ]
      },
      {
       "h": "Enum",
       "p": [
        "An <b>enum</b> is a fixed list of choices: <code>enum Side { case buy, sell }</code>. Cases can carry data too. Enums plus switch make \"this or that\" impossible to forget."
       ]
      }
     ],
     "worked": {
      "setup": "Copy vs shared.",
      "steps": [
       {
        "do": "<code>var a = Trade(...)</code> then <code>var b = a</code>.",
        "why": "With a struct, b is a copy."
       },
       {
        "do": "Change <code>b.pnl</code>.",
        "why": "Only b changes."
       },
       {
        "do": "Do the same with a class.",
        "why": "Both names would see the change because they point at one object."
       }
      ],
      "result": "Structs copy, classes share."
     },
     "turn": {
      "q": "Write the line that declares an enum named Side with two cases, buy and sell, on one line.",
      "a": [
       "enumside{casebuy,sell}",
       "enumside{casebuy,casesell}"
      ],
      "hint": "enum Side { case ..., ... }",
      "sol": "enum Side { case buy, sell }"
     },
     "field": {
      "client": "Trade log",
      "ask": "A clear Trade struct is the center of the model; the screens only show it."
     },
     "explain": "Explain, with a small everyday example, the difference between a copy and a shared reference.",
     "quiz": [
      {
       "q": "Structs are what kind of type?",
       "o": [
        "Value type (copied on assignment)",
        "Reference type",
        "Function type",
        "Optional type"
       ],
       "a": 0,
       "why": "Assigning a struct copies it."
      },
      {
       "q": "Two names point at the same class instance. You change one. What happens?",
       "o": [
        "Both see the change",
        "Only one changes",
        "The app crashes",
        "Nothing"
       ],
       "a": 0,
       "why": "Classes are reference types."
      },
      {
       "q": "What is an enum good for?",
       "o": [
        "A fixed set of choices",
        "Storing any text",
        "Drawing pictures",
        "Network calls"
       ],
       "a": 0,
       "why": "Cases name each allowed choice."
      },
      {
       "q": "What is a property?",
       "o": [
        "A named value stored in a type",
        "A kind of loop",
        "A screen",
        "A file"
       ],
       "a": 0,
       "why": "Like pnl inside Trade."
      },
      {
       "q": "Which should you reach for first in this course?",
       "o": [
        "A struct",
        "A class",
        "A global variable",
        "An Int"
       ],
       "a": 0,
       "why": "Structs are simpler and safer by default."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · Structures and Classes",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/",
      "by": "Swift.org",
      "tag": "Free",
      "s": "Official Swift book chapter. Read the section that matches this lesson.",
      "yt": {
       "id": "bwqbf-1_7gE",
       "t": "How to create and use enums",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-1-4.jpg",
     "imgAlt": "Two identical brass keys on a leather board, one hanging separately from the other",
     "refresh": "ios.1-4"
    },
    {
     "id": "1-5",
     "t": "Protocols and generics",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client wants one list screen that works for trades today and for inspections tomorrow. <b>Protocols</b> describe what a type must be able to do, and <b>generics</b> let one piece of code work for many types.",
     "learn": [
      {
       "h": "Protocols",
       "p": [
        "A <b>protocol</b> is a list of requirements. A type that meets them <b>conforms</b> to the protocol: <code>struct Trade: Identifiable { let id: UUID }</code>.",
        "Many things in SwiftUI are protocols. <code>View</code> requires a <code>body</code>. <code>Identifiable</code> requires an <code>id</code> so lists can tell rows apart."
       ]
      },
      {
       "h": "Generics",
       "p": [
        "A <b>generic</b> uses a placeholder type: <code>func first<T>(_ items: [T]) -> T?</code> works for arrays of anything. <code>T</code> stands for \"some type, decided at the call\".",
        "You already use generics: <code>[Int]</code> and <code>Optional<String></code> are generic types."
       ]
      },
      {
       "h": "Constraints",
       "p": [
        "You can limit a generic: <code>func biggest<T: Comparable>(_ a: T, _ b: T) -> T</code> means T must support comparing with <code><</code>."
       ]
      }
     ],
     "worked": {
      "setup": "A tiny protocol.",
      "steps": [
       {
        "do": "Write <code>protocol Describable { var summary: String { get } }</code>.",
        "why": "It requires a readable text property."
       },
       {
        "do": "Make <code>Trade</code> conform and provide <code>summary</code>.",
        "why": "Now any Trade can be shown as text."
       },
       {
        "do": "Write a function that takes <code>any Describable</code>.",
        "why": "One function now works for every conforming type."
       }
      ],
      "result": "Code written once serves many types."
     },
     "turn": {
      "q": "Which protocol makes list rows distinguishable by giving each item an id? One word.",
      "a": [
       "identifiable"
      ],
      "hint": "It sounds like \"can be identified\".",
      "sol": "Identifiable"
     },
     "field": {
      "client": "Reusable list screen",
      "ask": "One generic list works for any record type that conforms, so the client's second app costs less."
     },
     "explain": "Describe in your own words what it means for a type to conform to a protocol.",
     "quiz": [
      {
       "q": "What is a protocol?",
       "o": [
        "A list of requirements a type can promise to meet",
        "A network password",
        "A kind of loop",
        "A Mac setting"
       ],
       "a": 0,
       "why": "Conforming means meeting the list."
      },
      {
       "q": "What does the View protocol require?",
       "o": [
        "A body property",
        "A database",
        "A name",
        "An id"
       ],
       "a": 0,
       "why": "The body describes the screen."
      },
      {
       "q": "What is T in func f<T>(_ x: T)?",
       "o": [
        "A placeholder for some type",
        "A number",
        "A string",
        "A function"
       ],
       "a": 0,
       "why": "It is filled in by the caller."
      },
      {
       "q": "What does T: Comparable do?",
       "o": [
        "Limits T to types that can be compared",
        "Makes T a number",
        "Makes T optional",
        "Removes T"
       ],
       "a": 0,
       "why": "It is a constraint on the generic."
      },
      {
       "q": "Why does a list want Identifiable items?",
       "o": [
        "So it can tell rows apart",
        "To sort them",
        "To color them",
        "To save them"
       ],
       "a": 0,
       "why": "Each id marks one row."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · Protocols",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/protocols/",
      "by": "Swift.org",
      "tag": "Free",
      "s": "Official Swift book chapter. Read the section that matches this lesson.",
      "yt": {
       "id": "AvRirfTKR9g",
       "t": "WWDC22: Embrace Swift generics",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-1-5.jpg",
     "imgAlt": "A drawer of brass-labelled index cards, all cut to one standard shape",
     "refresh": "ios.1-5"
    },
    {
     "id": "1-6",
     "t": "Closures and error handling",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "When a client app saves a file or calls a server, things can go wrong. Swift makes you handle that explicitly, and <b>closures</b> are how you hand a small piece of code to another function.",
     "learn": [
      {
       "h": "Closures",
       "p": [
        "A <b>closure</b> is a block of code you can pass around, like a function without a name: <code>{ n in n * 2 }</code>.",
        "<code>[1,2,3].map { $0 * 2 }</code> gives <code>[2,4,6]</code>. <code>$0</code> means \"the first thing passed in\". When the closure is the last argument you can write it after the parentheses (a <b>trailing closure</b>). SwiftUI uses this everywhere."
       ]
      },
      {
       "h": "Errors",
       "p": [
        "A function that can fail is marked <code>throws</code>. You call it with <code>try</code> inside <code>do { } catch { }</code>.",
        "<code>try?</code> turns failure into nil. Use <code>try!</code> never, unless a crash is acceptable."
       ],
       "ex": "do {\n  let data = try load()\n} catch {\n  print(\"Failed: \\(error)\")\n}"
      },
      {
       "h": "Why it matters on a phone",
       "p": [
        "Phones lose signal, run out of space, get permissions denied. Your code must expect failure and show a sensible message."
       ]
      }
     ],
     "worked": {
      "setup": "Double a list.",
      "steps": [
       {
        "do": "Start with <code>let nums = [1, 2, 3]</code>.",
        "why": "An array of Ints."
       },
       {
        "do": "Write <code>nums.map { $0 * 2 }</code>.",
        "why": "map applies the closure to every item."
       },
       {
        "do": "The result is <code>[2, 4, 6]</code>.",
        "why": "map returns a new array."
       }
      ],
      "result": "Closures let you describe what to do per item."
     },
     "turn": {
      "q": "What keyword marks a function that can fail, written after its parameter list? One word.",
      "a": [
       "throws"
      ],
      "hint": "It means \"it can throw an error\".",
      "sol": "throws"
     },
     "field": {
      "client": "Saving offline data",
      "ask": "The field crew has bad signal, so save and load must handle failure and tell them what happened."
     },
     "explain": "Explain in your own words what a closure is, and why $0 is handy.",
     "quiz": [
      {
       "q": "What does [1,2,3].map { $0 * 2 } give?",
       "o": [
        "[2, 4, 6]",
        "[1, 2, 3]",
        "6",
        "[3, 6, 9]"
       ],
       "a": 0,
       "why": "Each item is doubled."
      },
      {
       "q": "Where do you put code that might throw?",
       "o": [
        "Inside do, called with try",
        "Inside print",
        "Outside everything",
        "In an enum"
       ],
       "a": 0,
       "why": "do-catch handles the failure."
      },
      {
       "q": "What does try? give if the call fails?",
       "o": [
        "nil",
        "0",
        "An empty string",
        "A crash"
       ],
       "a": 0,
       "why": "try? turns the error into an optional."
      },
      {
       "q": "What is a trailing closure?",
       "o": [
        "A closure written after the parentheses",
        "A loop that never ends",
        "A private function",
        "A crash report"
       ],
       "a": 0,
       "why": "It makes SwiftUI code read cleanly."
      },
      {
       "q": "Which keyword marks a function that can fail?",
       "o": [
        "throws",
        "fails",
        "error",
        "catch"
       ],
       "a": 0,
       "why": "throws sits before the arrow."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · Closures",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/closures/",
      "by": "Swift.org",
      "tag": "Free",
      "s": "Official Swift book chapter. Read the section that matches this lesson.",
      "yt": {
       "id": "ND44vQ5iJyc",
       "t": "Swift Closures Explained",
       "by": "Sean Allen"
      }
     },
     "img": "media/lesson-ios-1-6.jpg",
     "imgAlt": "A brass safety net stretched under a miniature tightrope between two bookends",
     "refresh": "ios.1-6"
    }
   ],
   "quiz": [
    {
     "q": "Which computer do you need to run Xcode?",
     "o": [
      "A Mac",
      "Any Windows PC",
      "A phone",
      "A Chromebook"
     ],
     "a": 0,
     "why": "Xcode runs on macOS. That is why builds happen on the MacBook."
    },
    {
     "q": "What does name ?? \"Guest\" give when name is nil?",
     "o": [
      "Guest",
      "nil",
      "An error",
      "name"
     ],
     "a": 0,
     "why": "?? gives the default when the left side is empty."
    },
    {
     "q": "What does guard do when its condition fails?",
     "o": [
      "Exits the current scope, usually with return",
      "Keeps going anyway",
      "Deletes the variable",
      "Restarts the app"
     ],
     "a": 0,
     "why": "A guard's else block must leave."
    },
    {
     "q": "What is a property?",
     "o": [
      "A named value stored in a type",
      "A kind of loop",
      "A screen",
      "A file"
     ],
     "a": 0,
     "why": "Like pnl inside Trade."
    },
    {
     "q": "What does T: Comparable do?",
     "o": [
      "Limits T to types that can be compared",
      "Makes T a number",
      "Makes T optional",
      "Removes T"
     ],
     "a": 0,
     "why": "It is a constraint on the generic."
    },
    {
     "q": "What is a trailing closure?",
     "o": [
      "A closure written after the parentheses",
      "A loop that never ends",
      "A private function",
      "A crash report"
     ],
     "a": 0,
     "why": "It makes SwiftUI code read cleanly."
    }
   ]
  },
  {
   "id": "ui",
   "title": "SwiftUI basics",
   "lanes": [
    "S"
   ],
   "sum": "Describe screens in code: views and modifiers, stacks and layout, state and bindings, lists and navigation, sheets, alerts and pickers.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Describe screens in code: views and modifiers, stacks and layout, state and bindings, lists and navigation, sheets, alerts and pickers."
     ]
    }
   ],
   "terms": [
    [
     "View",
     "Anything drawn on screen, described in code."
    ],
    [
     "Modifier",
     "A call that changes a view, like .padding()."
    ],
    [
     "VStack / HStack / ZStack",
     "Stack views top to bottom, side by side, or on top of each other."
    ],
    [
     "@State",
     "A value a view owns; when it changes the screen redraws."
    ],
    [
     "Binding",
     "A two-way link to a value someone else owns. Written with $."
    ],
    [
     "List",
     "A scrolling column of rows."
    ],
    [
     "NavigationStack",
     "Moves between screens with a back button."
    ],
    [
     "Sheet",
     "A screen that slides up over the current one."
    ],
    [
     "Alert",
     "A small pop-up that asks or tells."
    ],
    [
     "Picker",
     "A control for choosing one option."
    ],
    [
     "Form",
     "A grouped list built for entering data."
    ]
   ],
   "fde": "Clients judge an app by its screens. Fast, clean screens are how you show progress in a first week.",
   "res": [
    {
     "t": "Apple · View fundamentals",
     "u": "https://developer.apple.com/documentation/swiftui/view-fundamentals",
     "s": "Official SwiftUI guide",
     "tag": "Free"
    },
    {
     "t": "Apple · Layout fundamentals",
     "u": "https://developer.apple.com/documentation/swiftui/layout-fundamentals",
     "s": "Official layout guide",
     "tag": "Free"
    }
   ],
   "teach": "Explain what @State does to a client who asks why the screen \"updates by itself\".",
   "lessons": [
    {
     "id": "2-1",
     "t": "Views and modifiers",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client wants a screen that shows a job's name and status. In SwiftUI you do not draw pixels; you <b>describe</b> the screen in code, and SwiftUI turns the description into what appears on the phone.",
     "learn": [
      {
       "h": "A view is a description",
       "p": [
        "A <b>view</b> is a struct that conforms to <code>View</code> and has a <code>body</code> that says what to show. <code>Text(\"Hello\")</code> is a view. Views can hold other views.",
        "<code>some View</code> means \"some kind of view; SwiftUI figures out which\"."
       ],
       "ex": "struct JobCard: View {\n  var body: some View {\n    Text(\"Roof repair\")\n  }\n}"
      },
      {
       "h": "Modifiers",
       "p": [
        "A <b>modifier</b> is a method that changes a view and gives back a new one: <code>Text(\"Hi\").font(.title).padding()</code>.",
        "<b>Order matters.</b> <code>.padding().background(.blue)</code> colors the padded area. <code>.background(.blue).padding()</code> colors only the text and adds space outside."
       ]
      },
      {
       "h": "Previews",
       "p": [
        "Xcode shows your view live next to the code (a <b>preview</b>) so you can adjust it without running the whole app."
       ]
      }
     ],
     "worked": {
      "setup": "Style a title.",
      "steps": [
       {
        "do": "Start with <code>Text(\"Roof repair\")</code>.",
        "why": "The plain view."
       },
       {
        "do": "Add <code>.font(.title)</code>.",
        "why": "Each modifier returns a new view."
       },
       {
        "do": "Add <code>.padding()</code>.",
        "why": "Space around the text."
       }
      ],
      "result": "A bigger padded title."
     },
     "turn": {
      "q": "What property must every SwiftUI view have, which holds the description of the screen? One word.",
      "a": [
       "body"
      ],
      "hint": "It is the part that says what to show.",
      "sol": "body"
     },
     "field": {
      "client": "Job status card",
      "ask": "A client-facing app is mostly small views like this, composed together."
     },
     "explain": "In your own words, why does the order of modifiers change the result?",
     "quiz": [
      {
       "q": "What does a SwiftUI view's body return?",
       "o": [
        "A description of what to show (some View)",
        "A picture file",
        "A number",
        "A database row"
       ],
       "a": 0,
       "why": "SwiftUI draws from the description."
      },
      {
       "q": "What is a modifier?",
       "o": [
        "A method that returns a changed copy of a view",
        "A loop",
        "A storage place",
        "A server"
       ],
       "a": 0,
       "why": "Chaining modifiers builds the look."
      },
      {
       "q": "Why does modifier order matter?",
       "o": [
        "Each modifier wraps the result of the one before",
        "It does not",
        "Swift sorts them",
        "Only for text"
       ],
       "a": 0,
       "why": "Padding then background is not the same as background then padding."
      },
      {
       "q": "What is some View?",
       "o": [
        "\"Some kind of view\" with the exact type hidden",
        "A button",
        "An optional",
        "A color"
       ],
       "a": 0,
       "why": "It is an opaque return type."
      },
      {
       "q": "What is a preview in Xcode?",
       "o": [
        "A live look at a view next to the code",
        "A published app",
        "A test report",
        "A backup"
       ],
       "a": 0,
       "why": "It speeds up design changes."
      }
     ],
     "best": {
      "t": "Apple · View fundamentals",
      "u": "https://developer.apple.com/documentation/swiftui/view-fundamentals",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "HyQgpxX__-A",
       "start": 94,
       "end": 786,
       "t": "WWDC24: SwiftUI essentials",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-2-1.jpg",
     "imgAlt": "A brass-framed blank card on an easel with a pencil and ruler beside it",
     "refresh": "ios.2-1"
    },
    {
     "id": "2-2",
     "t": "Stacks and layout",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client wants a list row with an icon on the left, two lines of text in the middle and a status on the right. You build that by nesting <b>stacks</b>.",
     "learn": [
      {
       "h": "VStack, HStack, ZStack",
       "p": [
        "<code>VStack</code> puts views top to bottom. <code>HStack</code> left to right. <code>ZStack</code> layers views on top of each other (back to front)."
       ],
       "ex": "HStack {\n  Image(systemName: \"wrench\")\n  VStack(alignment: .leading) {\n    Text(\"Roof repair\")\n    Text(\"Due Friday\")\n  }\n  Spacer()\n  Text(\"Open\")\n}"
      },
      {
       "h": "Spacer, padding and frame",
       "p": [
        "<code>Spacer()</code> grows to push things apart. <code>.padding()</code> adds room around a view. <code>.frame(width:height:)</code> asks for a size."
       ]
      },
      {
       "h": "How layout works",
       "p": [
        "The parent offers a size, each child chooses its own size within it, and the parent places the children. This is why the same code fits different phone screens."
       ]
      }
     ],
     "worked": {
      "setup": "Push a status to the right.",
      "steps": [
       {
        "do": "Put the title and status in an <code>HStack</code>.",
        "why": "Side by side."
       },
       {
        "do": "Insert <code>Spacer()</code> between them.",
        "why": "It takes all the free space."
       },
       {
        "do": "The status now sits at the right edge.",
        "why": "On any screen width."
       }
      ],
      "result": "A flexible row."
     },
     "turn": {
      "q": "Which stack puts views side by side, left to right? Type its name.",
      "a": [
       "hstack"
      ],
      "hint": "H is for horizontal.",
      "sol": "HStack"
     },
     "field": {
      "client": "Inspection row",
      "ask": "Almost every client list row is stacks plus a Spacer."
     },
     "explain": "Describe in your own words how you would lay out a row with an icon, two lines of text and a status.",
     "quiz": [
      {
       "q": "Which stack arranges views top to bottom?",
       "o": [
        "VStack",
        "HStack",
        "ZStack",
        "Spacer"
       ],
       "a": 0,
       "why": "V is vertical."
      },
      {
       "q": "What does ZStack do?",
       "o": [
        "Layers views front to back",
        "Sorts them",
        "Hides them",
        "Repeats them"
       ],
       "a": 0,
       "why": "Z is depth."
      },
      {
       "q": "What does Spacer do?",
       "o": [
        "Expands to take free space",
        "Draws a line",
        "Adds a border",
        "Closes the app"
       ],
       "a": 0,
       "why": "It pushes neighbors apart."
      },
      {
       "q": "Who chooses a child view's final size?",
       "o": [
        "The child, within the size the parent offers",
        "Only the parent",
        "Xcode",
        "The simulator"
       ],
       "a": 0,
       "why": "Parent offers, child chooses, parent places."
      },
      {
       "q": "How do you add room around a view?",
       "o": [
        "The padding modifier",
        "The Spacer view",
        "The Text view",
        "A list"
       ],
       "a": 0,
       "why": "Padding adds inset space."
      }
     ],
     "best": {
      "t": "Apple · Layout fundamentals",
      "u": "https://developer.apple.com/documentation/swiftui/layout-fundamentals",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "d3JQBEw8jhM",
       "t": "A guide to layout in SwiftUI - Meet with Apple",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-2-2.jpg",
     "imgAlt": "Three stacked brass trays, each holding a different small object, on a leather desk",
     "refresh": "ios.2-2"
    },
    {
     "id": "2-3",
     "t": "State and bindings",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client form needs a text box, a switch and a button. When the person types or flips the switch, the screen must change. In SwiftUI the screen is a <b>function of state</b>: change the data and the screen redraws itself.",
     "learn": [
      {
       "h": "@State",
       "p": [
        "<code>@State</code> marks a value that a view owns and that, when it changes, makes the view redraw: <code>@State private var count = 0</code>.",
        "You never tell the screen to update. You change the value."
       ],
       "ex": "struct Counter: View {\n  @State private var count = 0\n  var body: some View {\n    Button(\"Taps: \\(count)\") { count += 1 }\n  }\n}"
      },
      {
       "h": "Bindings",
       "p": [
        "A <b>binding</b> is a two-way link to a value that lives somewhere else. Writing <code>$name</code> gives a binding to <code>name</code>.",
        "<code>TextField(\"Name\", text: $name)</code> reads and writes <code>name</code>. A child view that edits its parent's value takes it as <code>@Binding var value</code>."
       ]
      },
      {
       "h": "One source of truth",
       "p": [
        "Keep each piece of data in one place and pass links to it. Copies drift apart and cause bugs."
       ]
      }
     ],
     "worked": {
      "setup": "A name box.",
      "steps": [
       {
        "do": "Add <code>@State private var name = \"\"</code>.",
        "why": "The view owns the text."
       },
       {
        "do": "Add <code>TextField(\"Name\", text: $name)</code>.",
        "why": "The dollar sign passes the two-way link."
       },
       {
        "do": "Add <code>Text(\"Hi \\(name)\")</code>.",
        "why": "It updates as you type."
       }
      ],
      "result": "Typing changes the greeting live."
     },
     "turn": {
      "q": "What character do you put in front of a state variable's name to pass a binding to a TextField? Type the character.",
      "a": [
       "$"
      ],
      "hint": "It is the dollar sign.",
      "sol": "$"
     },
     "field": {
      "client": "Client intake form",
      "ask": "Every form field is state plus a binding; the app saves it when the person taps Save."
     },
     "explain": "Explain in your own words what it means that a SwiftUI screen is a function of its state.",
     "quiz": [
      {
       "q": "What does @State do?",
       "o": [
        "Stores a value the view owns and redraws when it changes",
        "Saves to disk",
        "Calls a server",
        "Makes a color"
       ],
       "a": 0,
       "why": "Changing it triggers a redraw."
      },
      {
       "q": "What does $name give you?",
       "o": [
        "A binding (two-way link) to name",
        "The text",
        "A copy",
        "A number"
       ],
       "a": 0,
       "why": "The dollar sign makes a binding."
      },
      {
       "q": "A child view needs to edit its parent's value. What does it declare?",
       "o": [
        "@Binding",
        "@Copy",
        "@Print",
        "@Path"
       ],
       "a": 0,
       "why": "@Binding links to someone else's value."
      },
      {
       "q": "Why have one source of truth?",
       "o": [
        "Copies drift apart",
        "It is faster to type",
        "Xcode requires it",
        "It uses less ink"
       ],
       "a": 0,
       "why": "One place means no conflict."
      },
      {
       "q": "How do you update the screen after changing @State?",
       "o": [
        "You do not; it redraws itself",
        "Call refresh()",
        "Restart the app",
        "Reopen the preview"
       ],
       "a": 0,
       "why": "SwiftUI redraws automatically."
      }
     ],
     "best": {
      "t": "Apple · State",
      "u": "https://developer.apple.com/documentation/swiftui/state",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "Qxv4Tf4-AdU",
       "t": "Flow data through SwiftUI - Meet with Apple",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-2-3.jpg",
     "imgAlt": "A brass dial gauge and a hand turning a small knob on a leather panel",
     "refresh": "ios.2-3"
    },
    {
     "id": "2-4",
     "t": "Lists and navigation",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client wants a list of jobs and a detail screen when one is tapped. <b>List</b> shows the rows, and <b>NavigationStack</b> moves between screens.",
     "learn": [
      {
       "h": "List and ForEach",
       "p": [
        "<code>List(jobs) { job in Text(job.name) }</code> makes scrolling rows from an array. The items must be <code>Identifiable</code> (each has a unique <code>id</code>) so SwiftUI can tell rows apart when data changes.",
        "<code>ForEach</code> does the same inside other views."
       ]
      },
      {
       "h": "NavigationStack",
       "p": [
        "Wrap your screen in <code>NavigationStack</code>. A <code>NavigationLink</code> inside a row moves to a detail view, and the back button appears automatically."
       ],
       "ex": "NavigationStack {\n  List(jobs) { job in\n    NavigationLink(job.name, value: job)\n  }\n  .navigationDestination(for: Job.self) { job in\n    JobDetail(job: job)\n  }\n}"
      },
      {
       "h": "Navigation by value",
       "p": [
        "With <code>NavigationLink(value:)</code> plus <code>.navigationDestination(for:)</code>, the link carries a value and the destination builds the next screen from it. The value type must be <code>Hashable</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Tap to open.",
      "steps": [
       {
        "do": "Make <code>Job</code> conform to <code>Identifiable</code> and <code>Hashable</code>.",
        "why": "One for rows, one for navigation values."
       },
       {
        "do": "Wrap a List in NavigationStack.",
        "why": "The stack owns the back button."
       },
       {
        "do": "Add navigationDestination for Job.",
        "why": "It builds the detail screen."
       }
      ],
      "result": "Tapping a row opens its detail."
     },
     "turn": {
      "q": "What view wraps your screens so you can push and pop between them? Type its name.",
      "a": [
       "navigationstack"
      ],
      "hint": "It holds a stack of screens.",
      "sol": "NavigationStack"
     },
     "field": {
      "client": "Jobs list and detail",
      "ask": "The first screen a field worker sees is nearly always a list that opens a detail."
     },
     "explain": "In your own words, why must list items have a stable unique id?",
     "quiz": [
      {
       "q": "What does List need from its items?",
       "o": [
        "Each should be Identifiable",
        "A color",
        "A phone number",
        "An image"
       ],
       "a": 0,
       "why": "The id lets SwiftUI track rows."
      },
      {
       "q": "What gives you a back button automatically?",
       "o": [
        "NavigationStack",
        "Spacer",
        "ZStack",
        "Picker"
       ],
       "a": 0,
       "why": "The stack manages the back button."
      },
      {
       "q": "What does NavigationLink(value:) do with navigationDestination?",
       "o": [
        "Carries a value that builds the next screen",
        "Deletes the row",
        "Plays a sound",
        "Sorts the list"
       ],
       "a": 0,
       "why": "The destination reads the value."
      },
      {
       "q": "What does a value passed to navigationDestination need to be?",
       "o": [
        "Hashable",
        "A String only",
        "A Color",
        "Optional"
       ],
       "a": 0,
       "why": "Navigation tracks values by hash."
      },
      {
       "q": "What is ForEach for?",
       "o": [
        "Making views from a collection inside other views",
        "Looping forever",
        "Saving files",
        "Network calls"
       ],
       "a": 0,
       "why": "It builds a view per item."
      }
     ],
     "best": {
      "t": "Apple · NavigationStack",
      "u": "https://developer.apple.com/documentation/swiftui/navigationstack",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "Kd02qR_LyA0",
       "t": "WWDC22: Explore navigation design for iOS",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-2-4.jpg",
     "imgAlt": "A stack of ledger books, one open, with a brass bookmark ribbon",
     "refresh": "ios.2-4"
    },
    {
     "id": "2-5",
     "t": "Sheets, alerts and pickers",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client wants \"Add job\" to pop up a form, \"Delete\" to ask are you sure, and a status chooser. SwiftUI has a standard tool for each.",
     "learn": [
      {
       "h": "Sheets",
       "p": [
        "A <b>sheet</b> slides up over the current screen. Control it with a Bool state: <code>.sheet(isPresented: $showForm) { AddJobForm() }</code>. Set <code>showForm = true</code> to open it."
       ]
      },
      {
       "h": "Alerts",
       "p": [
        "An <b>alert</b> asks a short question: <code>.alert(\"Delete job?\", isPresented: $confirm) { Button(\"Delete\", role: .destructive) { ... } Button(\"Cancel\", role: .cancel) { } }</code>. Use it before anything that cannot be undone."
       ]
      },
      {
       "h": "Pickers and toggles",
       "p": [
        "<code>Picker(\"Status\", selection: $status)</code> lets the person choose one value from a few options. <code>Toggle(\"Urgent\", isOn: $urgent)</code> is a switch. Both use bindings, just like TextField."
       ]
      }
     ],
     "worked": {
      "setup": "Confirm a delete.",
      "steps": [
       {
        "do": "Add <code>@State private var confirm = false</code>.",
        "why": "It controls the alert."
       },
       {
        "do": "The Delete button sets <code>confirm = true</code>.",
        "why": "It opens the alert."
       },
       {
        "do": "The alert's Delete button does the real delete.",
        "why": "The user gets one more chance to stop."
       }
      ],
      "result": "Deleting needs a second tap."
     },
     "turn": {
      "q": "Which modifier shows a screen that slides up over the current one, taking an isPresented binding? Type the modifier name without the dot.",
      "a": [
       "sheet"
      ],
      "hint": "Think of a sheet of paper laid on top.",
      "sol": "sheet"
     },
     "field": {
      "client": "Safety checks",
      "ask": "A client app that deletes records must ask first; an alert is that check."
     },
     "explain": "Describe in your own words when you would use a sheet and when you would use an alert.",
     "quiz": [
      {
       "q": "What controls whether a sheet is showing?",
       "o": [
        "A Bool state bound with isPresented",
        "A String",
        "A Spacer",
        "A file"
       ],
       "a": 0,
       "why": "Flip the Bool to open or close."
      },
      {
       "q": "When should you show an alert?",
       "o": [
        "Before an action that cannot be undone",
        "On every tap",
        "Never",
        "When the app opens"
       ],
       "a": 0,
       "why": "It prevents mistakes."
      },
      {
       "q": "What does Picker(selection:) need?",
       "o": [
        "A binding to the chosen value",
        "A number of rows",
        "A server",
        "A color"
       ],
       "a": 0,
       "why": "The binding is where the choice is stored."
      },
      {
       "q": "What is Toggle for?",
       "o": [
        "A two-state on/off switch",
        "A list",
        "A sheet",
        "A network call"
       ],
       "a": 0,
       "why": "It uses a Bool binding."
      },
      {
       "q": "What does role: .destructive do on a button?",
       "o": [
        "Marks it as dangerous (shown in red)",
        "Deletes the app",
        "Disables it",
        "Hides it"
       ],
       "a": 0,
       "why": "It is a visual and accessibility signal."
      }
     ],
     "best": {
      "t": "Apple · Picker",
      "u": "https://developer.apple.com/documentation/swiftui/picker",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "QKUBGEMcbAY",
       "t": "Using alert and sheet with optionals",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-2-5.jpg",
     "imgAlt": "A brass bell on a leather desk next to a small hinged wooden panel",
     "refresh": "ios.2-5"
    }
   ],
   "quiz": [
    {
     "q": "What is some View?",
     "o": [
      "\"Some kind of view\" with the exact type hidden",
      "A button",
      "An optional",
      "A color"
     ],
     "a": 0,
     "why": "It is an opaque return type."
    },
    {
     "q": "Who chooses a child view's final size?",
     "o": [
      "The child, within the size the parent offers",
      "Only the parent",
      "Xcode",
      "The simulator"
     ],
     "a": 0,
     "why": "Parent offers, child chooses, parent places."
    },
    {
     "q": "Why have one source of truth?",
     "o": [
      "Copies drift apart",
      "It is faster to type",
      "Xcode requires it",
      "It uses less ink"
     ],
     "a": 0,
     "why": "One place means no conflict."
    },
    {
     "q": "What does a value passed to navigationDestination need to be?",
     "o": [
      "Hashable",
      "A String only",
      "A Color",
      "Optional"
     ],
     "a": 0,
     "why": "Navigation tracks values by hash."
    },
    {
     "q": "What is Toggle for?",
     "o": [
      "A two-state on/off switch",
      "A list",
      "A sheet",
      "A network call"
     ],
     "a": 0,
     "why": "It uses a Bool binding."
    }
   ]
  },
  {
   "id": "app",
   "title": "App structure",
   "lanes": [
    "S"
   ],
   "sum": "Keep the app tidy: model-view separation (MVVM), data flow end to end, the app lifecycle, animation, and orientation, iPad and accessibility.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Keep the app tidy: model-view separation (MVVM), data flow end to end, the app lifecycle, animation, and orientation, iPad and accessibility."
     ]
    }
   ],
   "terms": [
    [
     "MVVM",
     "Model, View, ViewModel: keep data rules out of the screen code."
    ],
    [
     "Model",
     "The data and rules of your app."
    ],
    [
     "ViewModel",
     "The middle piece that prepares model data for a view."
    ],
    [
     "@Observable",
     "Marks a class whose changes redraw the views that read it."
    ],
    [
     "Environment",
     "Values shared down a view tree without passing them by hand."
    ],
    [
     "App",
     "The entry point that starts your SwiftUI program."
    ],
    [
     "ScenePhase",
     "Tells you if the app is active, inactive or in the background."
    ],
    [
     "Dynamic Type",
     "Text sizes the user picks in Settings. Your app should follow them."
    ],
    [
     "Accessibility label",
     "The words a screen reader says for a control."
    ]
   ],
   "fde": "A tidy structure is what lets a client's next developer change your app without breaking it.",
   "res": [
    {
     "t": "Apple · Managing model data in your app",
     "u": "https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app",
     "s": "Official guide",
     "tag": "Free"
    },
    {
     "t": "Apple · Accessibility fundamentals",
     "u": "https://developer.apple.com/documentation/swiftui/accessibility-fundamentals",
     "s": "Official guide",
     "tag": "Free"
    }
   ],
   "teach": "Explain MVVM like you are telling a client why you keep rules away from the screens.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Model-view separation (MVVM)",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's first app works, then they ask for one more rule: \"jobs older than 30 days turn red\". If that rule is tangled into the screen code, every change is risky. Keeping the <b>model</b> (data and rules) apart from the <b>view</b> (what is shown) keeps changes small.",
     "learn": [
      {
       "h": "Three parts",
       "p": [
        "<b>Model</b>: the data and the rules (a Job, and \"is it overdue?\"). <b>View</b>: how it looks. <b>ViewModel</b>: the middle piece that holds the state for a screen and prepares data for the view.",
        "This pattern is called <b>MVVM</b> (Model, View, ViewModel)."
       ]
      },
      {
       "h": "An observable class",
       "p": [
        "A ViewModel is usually a class marked <code>@Observable</code>. Views that read its properties redraw when those properties change.",
        "The view stays simple: it shows values and calls methods like <code>vm.add(job)</code>."
       ],
       "ex": "@Observable class JobsViewModel {\n  var jobs: [Job] = []\n  func add(_ job: Job) { jobs.append(job) }\n}"
      },
      {
       "h": "Why bother",
       "p": [
        "You can test a ViewModel without any screen. You can change the look without touching the rules. A teammate can work on one without breaking the other."
       ]
      }
     ],
     "worked": {
      "setup": "Move a rule out of the view.",
      "steps": [
       {
        "do": "Find the code in the view that decides if a job is overdue.",
        "why": "This is business logic, not looks."
       },
       {
        "do": "Move it to a method on Job or the ViewModel.",
        "why": "Now it has one home."
       },
       {
        "do": "The view just calls it.",
        "why": "If the rule changes, you edit one place."
       }
      ],
      "result": "Looks and rules are separate."
     },
     "turn": {
      "q": "In MVVM, which letter stands for the part that holds the screen's state and prepares data for the view? Type the full word.",
      "a": [
       "viewmodel"
      ],
      "hint": "It is the middle part.",
      "sol": "ViewModel"
     },
     "field": {
      "client": "Rules that change",
      "ask": "Clients change business rules often; MVVM keeps those edits from breaking screens."
     },
     "explain": "Explain in your own words what belongs in the view and what belongs in the model.",
     "quiz": [
      {
       "q": "What does the Model hold?",
       "o": [
        "Data and rules",
        "Colors only",
        "Button shapes",
        "Screenshots"
       ],
       "a": 0,
       "why": "The model is the app's real subject matter."
      },
      {
       "q": "What does the View do?",
       "o": [
        "Shows values and sends user actions on",
        "Stores the database",
        "Contains all the rules",
        "Calls the server directly"
       ],
       "a": 0,
       "why": "Keep views simple."
      },
      {
       "q": "What does @Observable let you do on a class?",
       "o": [
        "Have views redraw when its properties change",
        "Save to disk",
        "Encrypt it",
        "Make it a struct"
       ],
       "a": 0,
       "why": "Observation drives redraws."
      },
      {
       "q": "A key benefit of a ViewModel?",
       "o": [
        "You can test it without a screen",
        "It is shorter",
        "It needs no Swift",
        "It runs faster than a struct"
       ],
       "a": 0,
       "why": "Logic is separate from drawing."
      },
      {
       "q": "Where should the \"overdue after 30 days\" rule live?",
       "o": [
        "On the model or ViewModel, not scattered in views",
        "In every view",
        "In the Simulator",
        "In the README"
       ],
       "a": 0,
       "why": "One home for each rule."
      }
     ],
     "best": {
      "t": "Apple · Managing model data in your app",
      "u": "https://developer.apple.com/documentation/swiftui/managing-model-data-in-your-app",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "7S6iEmHICkQ",
       "t": "Introducing MVVM into your SwiftUI project",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-3-1.jpg",
     "imgAlt": "A drafting table split into two clear halves, one with a floor plan and one with tools",
     "refresh": "ios.3-1"
    },
    {
     "id": "3-2",
     "t": "Data flow end to end",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's app has a list screen, a detail screen and a settings screen that all use the same job data. If each keeps its own copy, they disagree. <b>Data flow</b> is how you get one shared source to every screen.",
     "learn": [
      {
       "h": "Who owns the data",
       "p": [
        "The view that creates the ViewModel owns it with <code>@State</code>: <code>@State private var vm = JobsViewModel()</code>.",
        "Children receive it as a plain property: <code>JobList(vm: vm)</code>."
       ]
      },
      {
       "h": "Editing with @Bindable",
       "p": [
        "To make a TextField edit a property of an observable object you were given, wrap it with <code>@Bindable</code>: <code>@Bindable var job: Job</code>, then <code>TextField(\"Name\", text: $job.name)</code>."
       ]
      },
      {
       "h": "The environment",
       "p": [
        "To avoid passing something through many layers, put it in the <b>environment</b> once and read it where needed: <code>.environment(vm)</code> to provide, <code>@Environment(JobsViewModel.self) var vm</code> to read."
       ]
      }
     ],
     "worked": {
      "setup": "Share one list.",
      "steps": [
       {
        "do": "Create the ViewModel with @State in the top view.",
        "why": "The top view owns it."
       },
       {
        "do": "Provide it with <code>.environment(vm)</code>.",
        "why": "Every child below can reach it."
       },
       {
        "do": "Read it where needed with @Environment.",
        "why": "No copies, no drift."
       }
      ],
      "result": "All screens see one source."
     },
     "turn": {
      "q": "What do you add before a property to give it a $ binding when the object is passed in as a parameter? Type the wrapper name with the at sign.",
      "a": [
       "@bindable"
      ],
      "hint": "It sounds like \"can be bound\".",
      "sol": "@Bindable"
     },
     "field": {
      "client": "Multi-screen app",
      "ask": "One shared model across list, detail and settings is what stops the \"it shows different numbers\" bug."
     },
     "explain": "Describe in your own words why the same data copied into several screens causes bugs.",
     "quiz": [
      {
       "q": "Which wrapper owns a view-created ViewModel?",
       "o": [
        "@State",
        "@Binding",
        "@Print",
        "@Bindable"
       ],
       "a": 0,
       "why": "The creator owns it."
      },
      {
       "q": "What is @Environment good for?",
       "o": [
        "Reading a shared value without passing it layer by layer",
        "Playing sounds",
        "Drawing shapes",
        "Saving photos"
       ],
       "a": 0,
       "why": "It avoids long chains."
      },
      {
       "q": "What does @Bindable give you?",
       "o": [
        "$ bindings into an observable object's properties",
        "A new object",
        "A network call",
        "A color"
       ],
       "a": 0,
       "why": "It lets TextField edit the model."
      },
      {
       "q": "How does a child normally receive the ViewModel?",
       "o": [
        "As a plain property",
        "As a global",
        "By email",
        "As a Spacer"
       ],
       "a": 0,
       "why": "Plain properties are enough with @Observable."
      },
      {
       "q": "What is the risk of copying data into each screen?",
       "o": [
        "The copies disagree",
        "Slower typing",
        "More colors",
        "Nothing"
       ],
       "a": 0,
       "why": "One source of truth fixes it."
      }
     ],
     "best": {
      "t": "Apple · Model data",
      "u": "https://developer.apple.com/documentation/swiftui/model-data",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "W6FF70H_GwI",
       "t": "WWDC23: Discover Observation in SwiftUI",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-3-2.jpg",
     "imgAlt": "A brass pipe system feeding one central tank with several branches on a leather-topped table",
     "refresh": "ios.3-2"
    },
    {
     "id": "3-3",
     "t": "App lifecycle",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A field worker takes a call mid-form and the app goes to the background. When they come back, the form must still be there. You need to know what an app goes through between opening and closing.",
     "learn": [
      {
       "h": "The app entry point",
       "p": [
        "Every SwiftUI app starts at a type marked <code>@main</code> that conforms to <code>App</code>. Its <code>body</code> holds a <b>Scene</b>, usually a <code>WindowGroup</code> that shows your first view."
       ],
       "ex": "@main\nstruct JobsApp: App {\n  var body: some Scene {\n    WindowGroup { ContentView() }\n  }\n}"
      },
      {
       "h": "Scene phase",
       "p": [
        "The app moves between <b>active</b> (in front), <b>inactive</b> (transitioning) and <b>background</b> (not visible). Read it with <code>@Environment(\\.scenePhase)</code> and react with <code>.onChange(of: scenePhase)</code>."
       ]
      },
      {
       "h": "What to do",
       "p": [
        "Save the person's work when the phase becomes inactive or background. Do not rely on being able to run code later."
       ]
      }
     ],
     "worked": {
      "setup": "Save on leaving.",
      "steps": [
       {
        "do": "Read <code>scenePhase</code> from the environment.",
        "why": "It reports the current phase."
       },
       {
        "do": "Use <code>.onChange(of: scenePhase)</code>.",
        "why": "It runs when the phase changes."
       },
       {
        "do": "Call your save method when it is not .active.",
        "why": "The work is stored before the app might be stopped."
       }
      ],
      "result": "Unsaved work survives a phone call."
     },
     "turn": {
      "q": "Which attribute marks the entry point of a SwiftUI app? Type it with the at sign.",
      "a": [
       "@main"
      ],
      "hint": "It says \"start here\".",
      "sol": "@main"
     },
     "field": {
      "client": "Field-ready form",
      "ask": "Crews get interrupted constantly; saving on background is basic fieldwork reliability."
     },
     "explain": "Explain in your own words why you save when the app goes to the background, not later.",
     "quiz": [
      {
       "q": "What marks where a SwiftUI app starts?",
       "o": [
        "@main on a type that conforms to App",
        "A file called start",
        "A Spacer",
        "A Picker"
       ],
       "a": 0,
       "why": "@main names the entry point."
      },
      {
       "q": "What does WindowGroup do?",
       "o": [
        "Presents your first view in a window",
        "Plays audio",
        "Saves files",
        "Draws a circle"
       ],
       "a": 0,
       "why": "It is the usual scene."
      },
      {
       "q": "Which scene phase means visible and in front?",
       "o": [
        "active",
        "background",
        "inactive",
        "off"
       ],
       "a": 0,
       "why": "Active is the foreground phase."
      },
      {
       "q": "Where do you read the current phase?",
       "o": [
        "@Environment(\\.scenePhase)",
        "@State(\\.phase)",
        "print(phase)",
        "A Picker"
       ],
       "a": 0,
       "why": "The environment provides it."
      },
      {
       "q": "When should you save unsaved work?",
       "o": [
        "When the app leaves the foreground",
        "Never",
        "Only at launch",
        "After a week"
       ],
       "a": 0,
       "why": "You may not get another chance."
      }
     ],
     "best": {
      "t": "Apple · App",
      "u": "https://developer.apple.com/documentation/swiftui/app",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "sZSlTDlo0Ag",
       "t": "Understanding the basic structure of a SwiftUI app",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-3-3.jpg",
     "imgAlt": "A brass pocket watch lying open on a ledger, hands showing mid-hour",
     "refresh": "ios.3-3"
    },
    {
     "id": "3-4",
     "t": "Animation",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client wants the status badge to ease from \"Open\" to \"Done\" instead of snapping. Small, purposeful motion tells the user something changed.",
     "learn": [
      {
       "h": "Implicit animation",
       "p": [
        "<code>.animation(.easeInOut, value: isDone)</code> animates changes to the view whenever <code>isDone</code> changes. The <code>value:</code> says what to watch."
       ]
      },
      {
       "h": "Explicit animation",
       "p": [
        "<code>withAnimation { isDone.toggle() }</code> animates every change caused inside the braces."
       ],
       "ex": "Button(\"Done\") {\n  withAnimation { isDone.toggle() }\n}"
      },
      {
       "h": "Transitions",
       "p": [
        "A <b>transition</b> controls how a view appears or disappears, like fading or sliding in. Use it with <code>if</code> inside <code>withAnimation</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Fade a badge.",
      "steps": [
       {
        "do": "Keep <code>@State var isDone = false</code>.",
        "why": "The thing that changes."
       },
       {
        "do": "Wrap the toggle in <code>withAnimation</code>.",
        "why": "SwiftUI interpolates the change."
       },
       {
        "do": "Show the badge with <code>if isDone { Badge().transition(.opacity) }</code>.",
        "why": "It fades in and out."
       }
      ],
      "result": "The badge fades instead of snapping."
     },
     "turn": {
      "q": "Which function wraps a state change so the resulting view change is animated? Type the function name without parentheses.",
      "a": [
       "withanimation"
      ],
      "hint": "\"with ... animation\".",
      "sol": "withAnimation"
     },
     "field": {
      "client": "Status feedback",
      "ask": "Subtle motion confirms an action worked, which matters on small screens."
     },
     "explain": "In your own words, what is the difference between .animation(value:) and withAnimation?",
     "quiz": [
      {
       "q": "What does withAnimation do?",
       "o": [
        "Animates the changes caused inside it",
        "Deletes views",
        "Changes the language",
        "Saves data"
       ],
       "a": 0,
       "why": "It is an explicit animation."
      },
      {
       "q": "What does value: do in .animation(_, value:)?",
       "o": [
        "Names what to watch for changes",
        "Sets the color",
        "Names the file",
        "Sets the speed only"
       ],
       "a": 0,
       "why": "The animation runs when that value changes."
      },
      {
       "q": "What is a transition?",
       "o": [
        "How a view enters or leaves",
        "A loop",
        "A database",
        "A file type"
       ],
       "a": 0,
       "why": "Fade and slide are examples."
      },
      {
       "q": "Why use animation sparingly?",
       "o": [
        "It should explain a change, not decorate",
        "It costs money",
        "Xcode forbids it",
        "It makes text blurry"
       ],
       "a": 0,
       "why": "Purposeful motion helps users."
      },
      {
       "q": "What triggers an animation in SwiftUI?",
       "o": [
        "A change to state",
        "A Spacer",
        "A print",
        "A new project"
       ],
       "a": 0,
       "why": "State changes drive everything."
      }
     ],
     "best": {
      "t": "Apple · Animation",
      "u": "https://developer.apple.com/documentation/swiftui/animation",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "koVinhvGLQo",
       "t": "SwiftUI in motion - Meet with Apple",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-3-4.jpg",
     "imgAlt": "A brass clock mechanism with gears mid-turn behind a glass face",
     "refresh": "ios.3-4"
    },
    {
     "id": "3-5",
     "t": "Orientation, iPad and accessibility",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's app has to work on a small iPhone, a big iPad, in landscape and for people who set their text large or use VoiceOver. Designing for that from the start costs far less than retrofitting.",
     "learn": [
      {
       "h": "Adaptive layout",
       "p": [
        "Avoid hard-coded sizes. Stacks, Spacers and flexible frames adapt. On iPad, <code>NavigationSplitView</code> shows a list and a detail side by side, and collapses to a stack on a small phone."
       ]
      },
      {
       "h": "Dynamic Type",
       "p": [
        "People choose a text size in Settings. Use built-in fonts like <code>.font(.body)</code> and your text scales with it. Check that your layout still works at large sizes."
       ]
      },
      {
       "h": "VoiceOver labels",
       "p": [
        "<b>VoiceOver</b> reads the screen aloud. Give images and icon-only buttons a meaningful label: <code>.accessibilityLabel(\"Delete job\")</code>. Do not rely on color alone to carry meaning."
       ]
      }
     ],
     "worked": {
      "setup": "Check a screen.",
      "steps": [
       {
        "do": "Run the preview at the largest text size.",
        "why": "See what breaks."
       },
       {
        "do": "Rotate to landscape.",
        "why": "See if it still fits."
       },
       {
        "do": "Add an accessibility label to each icon-only button.",
        "why": "VoiceOver users hear a real name."
       }
      ],
      "result": "One screen that works for more people."
     },
     "turn": {
      "q": "Which modifier gives an icon-only button a spoken name for VoiceOver? Type the modifier name without the dot.",
      "a": [
       "accessibilitylabel"
      ],
      "hint": "It labels for accessibility.",
      "sol": "accessibilityLabel"
     },
     "field": {
      "client": "Accessible client app",
      "ask": "Accessibility is often a client requirement, and it widens the app's audience."
     },
     "explain": "Explain in your own words why hard-coded font sizes are a problem.",
     "quiz": [
      {
       "q": "What does Dynamic Type do?",
       "o": [
        "Scales text to the user's chosen size",
        "Types for you",
        "Animates text",
        "Encrypts text"
       ],
       "a": 0,
       "why": "Use built-in fonts to support it."
      },
      {
       "q": "What does NavigationSplitView show on iPad?",
       "o": [
        "A list and a detail side by side",
        "Only a menu",
        "A game",
        "A camera"
       ],
       "a": 0,
       "why": "It collapses on small screens."
      },
      {
       "q": "What does VoiceOver do?",
       "o": [
        "Reads the screen aloud",
        "Records audio",
        "Makes screenshots",
        "Adds music"
       ],
       "a": 0,
       "why": "It helps blind and low-vision users."
      },
      {
       "q": "Why avoid color alone to carry meaning?",
       "o": [
        "Some users cannot tell the colors apart",
        "It is slow",
        "It is illegal in Swift",
        "It uses more memory"
       ],
       "a": 0,
       "why": "Add text or a symbol too."
      },
      {
       "q": "What is the best way to support many screen sizes?",
       "o": [
        "Flexible layout, not fixed sizes",
        "Fixed pixel positions",
        "One layout for all",
        "Ignoring iPad"
       ],
       "a": 0,
       "why": "Stacks and flexible frames adapt."
      }
     ],
     "best": {
      "t": "Apple · Accessibility fundamentals",
      "u": "https://developer.apple.com/documentation/swiftui/accessibility-fundamentals",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "-4FD6zhHKKM",
       "t": "Prepare your app for Accessibility Nutrition Labels",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-3-5.jpg",
     "imgAlt": "A brass magnifier over large large blank brass plates and a small raised-dot plate",
     "refresh": "ios.3-5"
    }
   ],
   "quiz": [
    {
     "q": "A key benefit of a ViewModel?",
     "o": [
      "You can test it without a screen",
      "It is shorter",
      "It needs no Swift",
      "It runs faster than a struct"
     ],
     "a": 0,
     "why": "Logic is separate from drawing."
    },
    {
     "q": "How does a child normally receive the ViewModel?",
     "o": [
      "As a plain property",
      "As a global",
      "By email",
      "As a Spacer"
     ],
     "a": 0,
     "why": "Plain properties are enough with @Observable."
    },
    {
     "q": "Where do you read the current phase?",
     "o": [
      "@Environment(\\.scenePhase)",
      "@State(\\.phase)",
      "print(phase)",
      "A Picker"
     ],
     "a": 0,
     "why": "The environment provides it."
    },
    {
     "q": "Why use animation sparingly?",
     "o": [
      "It should explain a change, not decorate",
      "It costs money",
      "Xcode forbids it",
      "It makes text blurry"
     ],
     "a": 0,
     "why": "Purposeful motion helps users."
    },
    {
     "q": "Why avoid color alone to carry meaning?",
     "o": [
      "Some users cannot tell the colors apart",
      "It is slow",
      "It is illegal in Swift",
      "It uses more memory"
     ],
     "a": 0,
     "why": "Add text or a symbol too."
    }
   ]
  },
  {
   "id": "data",
   "title": "Data and the network",
   "lanes": [
    "S",
    "I"
   ],
   "sum": "Save data on the phone with SwiftData, search it, call an API with async/await, and keep secrets and private data safe.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Save data on the phone with SwiftData, search it, call an API with async/await, and keep secrets and private data safe."
     ]
    }
   ],
   "terms": [
    [
     "SwiftData",
     "Apple's tool for saving your app's data on the device."
    ],
    [
     "@Model",
     "Marks a class SwiftData should save."
    ],
    [
     "@Query",
     "Fetches saved records into a view and keeps them fresh."
    ],
    [
     "Predicate",
     "A rule that picks which records you want."
    ],
    [
     "API",
     "A way for programs to ask a server for data."
    ],
    [
     "URLSession",
     "Apple's tool for network requests."
    ],
    [
     "async / await",
     "Wait for slow work without freezing the screen."
    ],
    [
     "Keychain",
     "The phone's locked storage for small secrets."
    ],
    [
     "Privacy",
     "Asking permission and keeping only what you need."
    ]
   ],
   "fde": "Clients' data and keys are the part that gets you in trouble. This unit is how you keep them safe.",
   "res": [
    {
     "t": "Apple · SwiftData",
     "u": "https://developer.apple.com/documentation/swiftdata",
     "s": "Official SwiftData documentation",
     "tag": "Free"
    },
    {
     "t": "Apple · URLSession",
     "u": "https://developer.apple.com/documentation/foundation/urlsession",
     "s": "Official networking reference",
     "tag": "Free"
    }
   ],
   "teach": "Explain to a client why an API key must never sit inside the app.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Persistence with SwiftData",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A field worker logs ten jobs with no signal. When they reopen the app, the jobs must still be there. That needs <b>persistence</b>: storing data on the phone so it survives closing the app.",
     "learn": [
      {
       "h": "What SwiftData is",
       "p": [
        "<b>SwiftData</b> is Apple's framework for storing your app's objects on the device. You mark a class with <code>@Model</code>, and SwiftData saves and loads it."
       ],
       "ex": "@Model\nclass Job {\n  var name: String\n  var done: Bool\n  init(name: String, done: Bool = false) {\n    self.name = name; self.done = done\n  }\n}"
      },
      {
       "h": "Connecting it to the app",
       "p": [
        "Add <code>.modelContainer(for: Job.self)</code> to your scene. Then in a view, <code>@Query var jobs: [Job]</code> fetches the saved jobs and keeps the view up to date.",
        "Read the context with <code>@Environment(\\.modelContext)</code>, then <code>context.insert(job)</code> to add and <code>context.delete(job)</code> to remove."
       ]
      },
      {
       "h": "Small settings",
       "p": [
        "For one small value like \"show completed\", <code>@AppStorage</code> is simpler than a model."
       ]
      }
     ],
     "worked": {
      "setup": "Save a job.",
      "steps": [
       {
        "do": "Mark the class with @Model.",
        "why": "It becomes storable."
       },
       {
        "do": "Attach <code>.modelContainer(for: Job.self)</code>.",
        "why": "The app now has a store."
       },
       {
        "do": "Insert with the model context.",
        "why": "The job stays after the app closes."
       }
      ],
      "result": "Jobs survive relaunch."
     },
     "turn": {
      "q": "Which attribute marks a class so SwiftData can store it? Type it with the at sign.",
      "a": [
       "@model"
      ],
      "hint": "It names the thing being stored.",
      "sol": "@Model"
     },
     "field": {
      "client": "Offline logging",
      "ask": "A field crew with no signal needs saved data first, sync later."
     },
     "explain": "In your own words, what is persistence and why does a field app need it?",
     "quiz": [
      {
       "q": "What does @Model do?",
       "o": [
        "Marks a class for SwiftData to store",
        "Draws a view",
        "Starts a network call",
        "Makes a color"
       ],
       "a": 0,
       "why": "SwiftData persists @Model classes."
      },
      {
       "q": "What does @Query do?",
       "o": [
        "Fetches saved models and keeps the view updated",
        "Deletes data",
        "Makes a sheet",
        "Prints"
       ],
       "a": 0,
       "why": "The view redraws when data changes."
      },
      {
       "q": "How do you add a new object to the store?",
       "o": [
        "modelContext.insert(object)",
        "print(object)",
        "object.save()",
        "object.new()"
       ],
       "a": 0,
       "why": "The context manages inserts."
      },
      {
       "q": "What is @AppStorage best for?",
       "o": [
        "A single small setting",
        "Thousands of records",
        "Photos",
        "Passwords"
       ],
       "a": 0,
       "why": "Use models for real data."
      },
      {
       "q": "Why persist data on the phone?",
       "o": [
        "It survives closing the app and losing signal",
        "It looks nicer",
        "It is required by Swift",
        "It speeds up the network"
       ],
       "a": 0,
       "why": "Persistence is storage that outlasts the session."
      }
     ],
     "best": {
      "t": "Apple · SwiftData",
      "u": "https://developer.apple.com/documentation/swiftdata",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "Y7FLskzCTGE",
       "t": "WWDC23: Meet SwiftData",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-4-1.jpg",
     "imgAlt": "A brass-bound archive cabinet with drawers partly open on a dim library floor",
     "refresh": "ios.4-1"
    },
    {
     "id": "4-2",
     "t": "Searching and predicates",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "The jobs list grows to 400 rows. The client asks, \"show me only open jobs, newest first, and let me search by name.\" You tell the store what you want instead of loading everything.",
     "learn": [
      {
       "h": "Filter with a predicate",
       "p": [
        "A <b>predicate</b> is a yes/no test for each item. <code>#Predicate<Job> { !$0.done }</code> keeps the jobs that are not done.",
        "Pass it to @Query: <code>@Query(filter: #Predicate<Job> { !$0.done }, sort: \\Job.name) var open: [Job]</code>."
       ]
      },
      {
       "h": "Sorting",
       "p": [
        "<code>sort:</code> takes a key path (like <code>\\Job.name</code>) or a sort descriptor to say the order, ascending or descending."
       ]
      },
      {
       "h": "Search box",
       "p": [
        "<code>.searchable(text: $searchText)</code> adds a search field to the screen. To filter by it, build the query from the text."
       ]
      }
     ],
     "worked": {
      "setup": "Open jobs first.",
      "steps": [
       {
        "do": "Write the predicate <code>{ !$0.done }</code>.",
        "why": "Not done means open."
       },
       {
        "do": "Add <code>sort: \\Job.name</code>.",
        "why": "A stable order."
       },
       {
        "do": "Pass both to @Query.",
        "why": "The store returns only what you asked for."
       }
      ],
      "result": "A short, sorted list."
     },
     "turn": {
      "q": "What do you call a yes/no test used to filter items? One word.",
      "a": [
       "predicate"
      ],
      "hint": "It is what #Predicate builds.",
      "sol": "predicate"
     },
     "field": {
      "client": "Large client lists",
      "ask": "A real client has thousands of rows, so you filter at the source."
     },
     "explain": "Describe in your own words why filtering in the query beats loading everything and filtering later.",
     "quiz": [
      {
       "q": "What is a predicate?",
       "o": [
        "A yes/no test applied to each item",
        "A picture",
        "A name",
        "A color"
       ],
       "a": 0,
       "why": "True means keep it."
      },
      {
       "q": "What does the sort: argument take?",
       "o": [
        "A key path or sort descriptor",
        "A sentence",
        "A file",
        "A Bool only"
       ],
       "a": 0,
       "why": "It says what to sort by."
      },
      {
       "q": "What does .searchable add?",
       "o": [
        "A search field",
        "A sheet",
        "An alert",
        "A picker"
       ],
       "a": 0,
       "why": "It binds to your search text."
      },
      {
       "q": "Why filter in the query?",
       "o": [
        "Less data loaded, faster app",
        "Prettier code",
        "It is required",
        "It avoids Swift"
       ],
       "a": 0,
       "why": "The store does the work."
      },
      {
       "q": "What does !$0.done keep?",
       "o": [
        "Items that are not done",
        "Items that are done",
        "All items",
        "None"
       ],
       "a": 0,
       "why": "The ! flips the Bool."
      }
     ],
     "best": {
      "t": "Apple · Query",
      "u": "https://developer.apple.com/documentation/swiftdata/query",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "bV5KnqMHXe0",
       "t": "Filtering @Query using #Predicate",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-4-2.jpg",
     "imgAlt": "A brass sieve over a wooden tray catching only larger coins on a leather table",
     "refresh": "ios.4-2"
    },
    {
     "id": "4-3",
     "t": "Calling an API with async/await",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "why": "A client's phone app needs live data from their server: today's weather, a price, or a model response. That is a network call, and the app must keep working while it waits.",
     "learn": [
      {
       "h": "async and await",
       "p": [
        "A function marked <code>async</code> can wait without freezing the screen. You call it with <code>await</code>, which means \"pause here until it finishes, but let the app keep running\"."
       ],
       "ex": "func fetchJobs() async throws -> [Job] {\n  let url = URL(string: \"https://example.com/jobs\")!\n  let (data, _) = try await URLSession.shared.data(from: url)\n  return try JSONDecoder().decode([Job].self, from: data)\n}"
      },
      {
       "h": "Codable",
       "p": [
        "A type that conforms to <code>Codable</code> converts to and from JSON automatically, if its property names match the keys. <code>JSONDecoder().decode</code> turns JSON bytes into your struct."
       ]
      },
      {
       "h": "Calling from a view",
       "p": [
        "Use <code>.task { jobs = try? await fetchJobs() }</code> to start work when the view appears, or <code>Task { ... }</code> from a button. Always show a loading state and an error message."
       ]
      }
     ],
     "worked": {
      "setup": "Load a list.",
      "steps": [
       {
        "do": "Make the model <code>Codable</code>.",
        "why": "So JSON can fill it."
       },
       {
        "do": "Write the async function above.",
        "why": "It fetches and decodes."
       },
       {
        "do": "Call it with .task and show a loading state.",
        "why": "The screen stays alive while it waits."
       }
      ],
      "result": "Server data on the phone."
     },
     "turn": {
      "q": "What keyword do you write before a call to an async function to wait for its result? One word.",
      "a": [
       "await"
      ],
      "hint": "It means \"wait for it\".",
      "sol": "await"
     },
     "field": {
      "client": "Live data in the app",
      "ask": "The Phase 1 skill of calling an API shows up here on a phone screen."
     },
     "explain": "Explain in your own words what await does and why the screen does not freeze.",
     "quiz": [
      {
       "q": "What does await do?",
       "o": [
        "Waits for the result without freezing the app",
        "Deletes the data",
        "Starts a new project",
        "Draws a view"
       ],
       "a": 0,
       "why": "Other work continues."
      },
      {
       "q": "What is Codable for?",
       "o": [
        "Converting between your types and JSON",
        "Making sounds",
        "Drawing",
        "Passing a test"
       ],
       "a": 0,
       "why": "Matching names do the mapping."
      },
      {
       "q": "Which call fetches data from a URL?",
       "o": [
        "URLSession",
        "Spacer",
        "Picker",
        "Toggle"
       ],
       "a": 0,
       "why": "URLSession handles web requests."
      },
      {
       "q": "What must you show while loading?",
       "o": [
        "A loading state, and an error message if it fails",
        "Nothing",
        "A blank screen",
        "A crash"
       ],
       "a": 0,
       "why": "Networks are slow and unreliable."
      },
      {
       "q": "Where can you start async work when a view appears?",
       "o": [
        "The .task modifier",
        "The .padding modifier",
        "The Spacer",
        "The Color"
       ],
       "a": 0,
       "why": ".task runs when the view appears."
      }
     ],
     "best": {
      "t": "Apple · URLSession",
      "u": "https://developer.apple.com/documentation/foundation/urlsession",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "r_clm92NI1s",
       "t": "WWDC21: Meet async/await in Swift",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-4-3.jpg",
     "imgAlt": "A brass telegraph key with a coiled wire running off the edge of the desk",
     "refresh": "ios.4-3"
    },
    {
     "id": "4-4",
     "t": "Secrets and privacy on a phone",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client asks you to put their paid AI API key in the app so it can \"just work\". If it ships inside the app, anyone can extract it. Phones carry personal data too, so privacy is part of the job.",
     "learn": [
      {
       "h": "Never ship secrets in the app",
       "p": [
        "Anything inside the app file can be pulled out by a determined person. An API key hard-coded in the app is public.",
        "The safer pattern: the app talks to <b>your own server</b>, and the server holds the key and calls the AI service. The app only holds a short-lived login."
       ]
      },
      {
       "h": "Keychain",
       "p": [
        "For small secrets the app must keep (like a login token), use the <b>Keychain</b>, Apple's secure store, not UserDefaults or a plain file."
       ]
      },
      {
       "h": "Permissions and privacy",
       "p": [
        "For camera, location, contacts and photos, iOS asks the person for permission, and you write a short reason that is shown to them. Ask only for what you need, and say why in plain words."
       ]
      }
     ],
     "worked": {
      "setup": "Route a call safely.",
      "steps": [
       {
        "do": "The app calls <code>your-server/summary</code>.",
        "why": "No key in the app."
       },
       {
        "do": "The server adds the secret key and calls the AI service.",
        "why": "The key stays on the server."
       },
       {
        "do": "The server returns the result.",
        "why": "The app shows it."
       }
      ],
      "result": "No secret on the phone."
     },
     "turn": {
      "q": "Which Apple secure store should hold a small secret like a login token? One word.",
      "a": [
       "keychain"
      ],
      "hint": "Keys go on this ring.",
      "sol": "Keychain"
     },
     "field": {
      "client": "Client AI app",
      "ask": "Shipping a key in an app is a classic client mistake; moving it to a server is the standard fix."
     },
     "explain": "Describe in your own words why a hard-coded API key in an app is not secret.",
     "quiz": [
      {
       "q": "Why is an API key inside the app not secret?",
       "o": [
        "It can be extracted from the app",
        "Apple publishes it",
        "It expires",
        "It is too long"
       ],
       "a": 0,
       "why": "The app file is in users' hands."
      },
      {
       "q": "Where should the key live instead?",
       "o": [
        "On your own server",
        "In the README",
        "In a screenshot",
        "In the Simulator"
       ],
       "a": 0,
       "why": "The server calls the service."
      },
      {
       "q": "Where do you store a small secret token on the phone?",
       "o": [
        "Keychain",
        "A text file",
        "UserDefaults",
        "A variable name"
       ],
       "a": 0,
       "why": "Keychain is the secure store."
      },
      {
       "q": "How does iOS handle camera access?",
       "o": [
        "Asks the person, showing your reason",
        "Grants it silently",
        "Blocks it",
        "Emails you"
       ],
       "a": 0,
       "why": "Permission is the user's choice."
      },
      {
       "q": "What is a good rule for permissions?",
       "o": [
        "Ask only for what you need, and say why",
        "Ask for everything",
        "Never ask",
        "Ask twice daily"
       ],
       "a": 0,
       "why": "Less access means less risk."
      }
     ],
     "best": {
      "t": "Apple · Keychain services",
      "u": "https://developer.apple.com/documentation/security/keychain-services",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples."
     },
     "img": "media/lesson-ios-4-4.jpg",
     "imgAlt": "A brass padlock and a small iron key on a dark leather ledger",
     "refresh": "ios.4-4"
    }
   ],
   "quiz": [
    {
     "q": "What is @AppStorage best for?",
     "o": [
      "A single small setting",
      "Thousands of records",
      "Photos",
      "Passwords"
     ],
     "a": 0,
     "why": "Use models for real data."
    },
    {
     "q": "Why filter in the query?",
     "o": [
      "Less data loaded, faster app",
      "Prettier code",
      "It is required",
      "It avoids Swift"
     ],
     "a": 0,
     "why": "The store does the work."
    },
    {
     "q": "What must you show while loading?",
     "o": [
      "A loading state, and an error message if it fails",
      "Nothing",
      "A blank screen",
      "A crash"
     ],
     "a": 0,
     "why": "Networks are slow and unreliable."
    },
    {
     "q": "How does iOS handle camera access?",
     "o": [
      "Asks the person, showing your reason",
      "Grants it silently",
      "Blocks it",
      "Emails you"
     ],
     "a": 0,
     "why": "Permission is the user's choice."
    }
   ]
  },
  {
   "id": "plus",
   "title": "Bachelor's+: school-sheet topics in Swift (check syllabus)",
   "lanes": [
    "S"
   ],
   "sum": "MDC's competency sheets list object-oriented design, files and the pasteboard, and controls such as page control, activity indicators and custom controls. These three lessons teach those ideas in Swift and SwiftUI. Check syllabus before relying on them for class. Objective-C and Interface Builder are not taught here: ask an advisor.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "MDC's competency sheets list object-oriented design, files and the pasteboard, and controls such as page control, activity indicators and custom controls. These three lessons teach those ideas in Swift and SwiftUI.",
      "<b>Advisor check:</b> the sheets mention Objective-C and Interface Builder. This trainer does not teach them. Ask an advisor which language the class uses."
     ]
    }
   ],
   "terms": [
    [
     "Inheritance",
     "A class building on another class."
    ],
    [
     "Polymorphism",
     "Different subclasses answered through one shared type."
    ],
    [
     "Encapsulation",
     "Hiding the inside of a type."
    ],
    [
     "Sandbox",
     "The private folder area only your app can use."
    ],
    [
     "Codable",
     "Lets a type convert to and from JSON."
    ],
    [
     "Pasteboard",
     "The shared copy-and-paste area."
    ],
    [
     "Page control",
     "The dots under swipe-able pages."
    ],
    [
     "Activity indicator",
     "A spinner that shows work is happening."
    ]
   ],
   "fde": "These are the small pieces every client app needs: shared code, saved files and friendly controls.",
   "res": [
    {
     "t": "Apple · Choosing Between Structures and Classes",
     "u": "https://developer.apple.com/documentation/swift/choosing-between-structures-and-classes",
     "s": "Official Apple advice",
     "tag": "Free"
    },
    {
     "t": "Apple · FileManager",
     "u": "https://developer.apple.com/documentation/foundation/filemanager",
     "s": "Official reference",
     "tag": "Free"
    }
   ],
   "teach": "Explain inheritance and polymorphism with one example from a client report app.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Inheritance, polymorphism and object-oriented design",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client app has three kinds of report: daily, weekly and audit. They share a title and a date, but each prints differently. How you share the common parts without a copy-paste mess is what <b>object-oriented design</b> is about, and it is on the MDC competency sheet for this class.",
     "learn": [
      {
       "h": "Inheritance",
       "p": [
        "<b>Inheritance</b> lets one class build on another. The new class is a <b>subclass</b>. The one it builds on is the <b>superclass</b>. The subclass gets the superclass's properties and methods and can add its own.",
        "Only <b>classes</b> can inherit in Swift. Structs and enums cannot."
       ],
       "ex": "class Report { func title() -> String { \"Report\" } }\nclass AuditReport: Report { override func title() -> String { \"Audit\" } }"
      },
      {
       "h": "Polymorphism",
       "p": [
        "<b>Polymorphism</b> means \"many shapes\". You can keep a mixed list of reports typed as <code>Report</code>, call <code>title()</code> on each, and every object answers with its own version.",
        "The keyword <code>override</code> marks a method that replaces the superclass's version. Swift makes you write it so you never replace something by accident."
       ]
      },
      {
       "h": "Encapsulation, coupling and cohesion",
       "p": [
        "<b>Encapsulation</b> means hiding the inside of a type. Mark details <code>private</code> so other code cannot reach in and break them.",
        "<b>Coupling</b> is how much one piece depends on another. Aim for low. <b>Cohesion</b> is how well the parts of one type belong together. Aim for high.",
        "Swift's own advice is to start with a <b>struct</b> and a <b>protocol</b>, and use a class with inheritance only when you need it."
       ]
      }
     ],
     "worked": {
      "setup": "Three report types share a title and a date.",
      "steps": [
       {
        "do": "Put the shared parts (date, a title method) in one class called Report.",
        "why": "You write the shared code once."
       },
       {
        "do": "Make DailyReport and AuditReport subclasses and override title() in each.",
        "why": "Each type prints its own title, and the shared date code is untouched."
       },
       {
        "do": "Make the date property private and give a method to read it.",
        "why": "Hiding the inside keeps other code from breaking it."
       }
      ],
      "result": "One shared base, small differences in each subclass, and a protected inside."
     },
     "turn": {
      "q": "Which keyword marks a subclass method that replaces the superclass version? One word.",
      "a": [
       "override"
      ],
      "hint": "It means \"write over\".",
      "sol": "override"
     },
     "field": {
      "client": "A client app with several report or record types",
      "ask": "Sharing the common parts cleanly keeps your delivery small and easy for their team to change."
     },
     "explain": "In your own words: when would you pick a struct and a protocol over a class and inheritance?",
     "quiz": [
      {
       "q": "What is a subclass?",
       "o": [
        "A class that builds on another class",
        "A smaller screen",
        "A saved file",
        "A Swift error"
       ],
       "a": 0,
       "why": "A subclass inherits from a superclass and can add or change behavior."
      },
      {
       "q": "Which can inherit in Swift?",
       "o": [
        "Classes",
        "Structs",
        "Enums",
        "Tuples"
       ],
       "a": 0,
       "why": "Only classes support inheritance in Swift."
      },
      {
       "q": "What does polymorphism let you do?",
       "o": [
        "Treat different subclasses through one shared type",
        "Hide a file",
        "Speed up a build",
        "Run on an iPad only"
       ],
       "a": 0,
       "why": "Each object answers with its own version of the method."
      },
      {
       "q": "What does private do?",
       "o": [
        "Hides a detail from code outside the type",
        "Encrypts the disk",
        "Makes the app faster",
        "Deletes the property"
       ],
       "a": 0,
       "why": "This is encapsulation: other code cannot reach in."
      },
      {
       "q": "Which goal is good design?",
       "o": [
        "Low coupling and high cohesion",
        "High coupling and low cohesion",
        "No names at all",
        "Copy the same code everywhere"
       ],
       "a": 0,
       "why": "Pieces should depend on each other little and each stay focused."
      }
     ],
     "best": {
      "t": "Apple · Choosing Between Structures and Classes",
      "u": "https://developer.apple.com/documentation/swift/choosing-between-structures-and-classes",
      "by": "Apple",
      "tag": "Free",
      "s": "Apple's own advice on when a class (and inheritance) is the right tool.",
      "yt": {
       "id": "575cMa-XTX8",
       "t": "Introduction to Swift: Polymorphism and typecasting",
       "by": "Paul Hudson"
      }
     },
     "img": "media/lesson-ios-5-1.jpg",
     "imgAlt": "A brass family-tree frame on a leather desk with one trunk and three small branches",
     "refresh": "ios.5-1"
    },
    {
     "id": "5-2",
     "t": "Files, saving data and the pasteboard",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A field worker taps \"Export\", and the app must save a report file and let them copy a summary into a text message. Files and the <b>pasteboard</b> (the shared copy-and-paste area) are on MDC's competency sheets, and they are how a phone app talks to the rest of the phone.",
     "learn": [
      {
       "h": "Each app has its own sandbox",
       "p": [
        "iPhone apps live in a <b>sandbox</b>, a private folder area only that app can read. Your app writes files into its own <b>Documents</b> folder.",
        "<code>FileManager</code> is the Foundation tool for finding folders and reading, writing and deleting files."
       ],
       "ex": "let docs = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]"
      },
      {
       "h": "Codable turns data into a file",
       "p": [
        "A type marked <code>Codable</code> can be turned into <b>JSON</b> text and back. Use <code>JSONEncoder</code> to save and <code>JSONDecoder</code> to load.",
        "For records you search and sort, use SwiftData (lesson 4-1). For one small export or a settings file, a JSON file is simpler."
       ]
      },
      {
       "h": "The pasteboard",
       "p": [
        "The <b>pasteboard</b> is the shared copy-and-paste area. In UIKit it is <code>UIPasteboard.general</code>. Setting its <code>string</code> property copies text so the user can paste it in another app.",
        "Never put secrets on the pasteboard. Other apps can read it."
       ]
      }
     ],
     "worked": {
      "setup": "Export a small summary and offer a copy button.",
      "steps": [
       {
        "do": "Make the summary struct Codable.",
        "why": "That is all it takes to turn it into JSON."
       },
       {
        "do": "Find the Documents folder with FileManager and write the encoded JSON there.",
        "why": "This is your app's own safe place to save."
       },
       {
        "do": "Set UIPasteboard.general.string to a short text version.",
        "why": "The user can now paste it into a message."
       }
      ],
      "result": "A saved file in your sandbox plus a copyable summary."
     },
     "turn": {
      "q": "Which protocol makes a Swift type convertible to and from JSON? One word.",
      "a": [
       "codable"
      ],
      "hint": "Code plus able.",
      "sol": "Codable"
     },
     "field": {
      "client": "An app that exports a report",
      "ask": "Knowing where a file is allowed to live, and what not to copy, keeps a client's private data safe."
     },
     "explain": "In your own words: why should an app not put a password on the pasteboard?",
     "quiz": [
      {
       "q": "What is the app sandbox?",
       "o": [
        "A private folder area only your app can use",
        "A shared drive for all apps",
        "A paid plan",
        "A Mac setting"
       ],
       "a": 0,
       "why": "The sandbox keeps each app's files apart."
      },
      {
       "q": "Which tool finds folders and reads or writes files?",
       "o": [
        "FileManager",
        "Picker",
        "NavigationStack",
        "ScenePhase"
       ],
       "a": 0,
       "why": "FileManager is the Foundation file tool."
      },
      {
       "q": "What does Codable allow?",
       "o": [
        "Converting a type to and from JSON",
        "Drawing a shape",
        "Playing a sound",
        "Opening Xcode"
       ],
       "a": 0,
       "why": "Encoders and decoders use Codable types."
      },
      {
       "q": "What does setting UIPasteboard.general.string do?",
       "o": [
        "Copies text so it can be pasted elsewhere",
        "Deletes a file",
        "Locks the screen",
        "Starts the Simulator"
       ],
       "a": 0,
       "why": "It writes to the shared copy area."
      },
      {
       "q": "Is the pasteboard a safe place for a password?",
       "o": [
        "No, other apps can read it",
        "Yes, always",
        "Only on iPad",
        "Only offline"
       ],
       "a": 0,
       "why": "Treat the pasteboard as public."
      }
     ],
     "best": {
      "t": "Apple · FileManager",
      "u": "https://developer.apple.com/documentation/foundation/filemanager",
      "by": "Apple",
      "tag": "Free",
      "s": "Official reference for working with files and folders."
     },
     "img": "media/lesson-ios-5-2.jpg",
     "imgAlt": "A brass-cornered document box with one sheet being slid in beside a leather clipboard",
     "refresh": "ios.5-2"
    },
    {
     "id": "5-3",
     "t": "Page control, progress indicators and custom controls",
     "tags": [
      "BACHELOR'S"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client wants an onboarding flow with swipe pages, a spinner while data loads and a slider for a threshold. These small controls are on MDC's competency sheet, and in SwiftUI each one is only a few lines.",
     "learn": [
      {
       "h": "Pages you swipe",
       "p": [
        "<code>TabView</code> with the page style shows swipe-able pages with dots. The dots are the <b>page control</b>."
       ],
       "ex": "TabView { Text(\"One\"); Text(\"Two\") }\n  .tabViewStyle(.page)"
      },
      {
       "h": "Showing that work is happening",
       "p": [
        "<code>ProgressView()</code> draws a spinning <b>activity indicator</b>. Give it a value and it draws a bar. Show it while a network call is running, then hide it."
       ]
      },
      {
       "h": "Controls that change a value",
       "p": [
        "<code>Slider</code> picks a number in a range. <code>Picker</code> with the segmented style is a row of choices. Each one is bound to a <code>@State</code> value with <code>$</code>.",
        "A <b>custom control</b> is your own look on top of these. For a button you write your own <code>ButtonStyle</code> so every button in the app matches."
       ]
      }
     ],
     "worked": {
      "setup": "Add a threshold slider and a loading spinner to a screen.",
      "steps": [
       {
        "do": "Add a @State number and a Slider bound to it with $.",
        "why": "The slider writes into the state, and the screen updates."
       },
       {
        "do": "Add a @State Bool called isLoading and show ProgressView() only when it is true.",
        "why": "The spinner appears just while work runs."
       },
       {
        "do": "Add a segmented Picker for three modes.",
        "why": "A row of choices is quicker than a menu for three items."
       }
      ],
      "result": "A screen with a slider, a spinner and a mode chooser, all driven by state."
     },
     "turn": {
      "q": "Which SwiftUI view draws a spinning activity indicator? One word.",
      "a": [
       "progressview"
      ],
      "hint": "It shows progress.",
      "sol": "ProgressView"
     },
     "field": {
      "client": "A client onboarding or settings screen",
      "ask": "Small, consistent controls make a first delivery feel finished."
     },
     "explain": "In your own words: why bind a Slider to state instead of reading it once?",
     "quiz": [
      {
       "q": "What shows swipe-able pages with dots?",
       "o": [
        "TabView with the page style",
        "List",
        "Alert",
        "FileManager"
       ],
       "a": 0,
       "why": "The dots are the page control."
      },
      {
       "q": "What does ProgressView() draw by default?",
       "o": [
        "A spinning activity indicator",
        "A photo",
        "A table",
        "A keyboard"
       ],
       "a": 0,
       "why": "Give it a value for a bar."
      },
      {
       "q": "What does a Slider choose?",
       "o": [
        "A number in a range",
        "A file",
        "A font",
        "A user name"
       ],
       "a": 0,
       "why": "It writes the value into bound state."
      },
      {
       "q": "How do you bind a control to state?",
       "o": [
        "Pass $ before the state name",
        "Use a global",
        "Copy the value once",
        "Restart the app"
       ],
       "a": 0,
       "why": "The dollar sign makes a binding."
      },
      {
       "q": "What does a custom ButtonStyle do?",
       "o": [
        "Gives every button the same look",
        "Saves data",
        "Calls an API",
        "Hides the keyboard"
       ],
       "a": 0,
       "why": "One style is reused everywhere."
      }
     ],
     "best": {
      "t": "Apple · TabView",
      "u": "https://developer.apple.com/documentation/swiftui/tabview",
      "by": "Apple",
      "tag": "Free",
      "s": "Official reference, including the page style.",
      "yt": {
       "id": "tnNFoZ7CkP8",
       "t": "SwiftUI - TabView Tutorial",
       "by": "Sean Allen"
      }
     },
     "img": "media/lesson-ios-5-3.jpg",
     "imgAlt": "A row of brass dials, a small slider track and a leather page-turn card on a dark desk",
     "refresh": "ios.5-3"
    }
   ],
   "quiz": [
    {
     "q": "What does private do?",
     "o": [
      "Hides a detail from code outside the type",
      "Encrypts the disk",
      "Makes the app faster",
      "Deletes the property"
     ],
     "a": 0,
     "why": "This is encapsulation: other code cannot reach in."
    },
    {
     "q": "What does setting UIPasteboard.general.string do?",
     "o": [
      "Copies text so it can be pasted elsewhere",
      "Deletes a file",
      "Locks the screen",
      "Starts the Simulator"
     ],
     "a": 0,
     "why": "It writes to the shared copy area."
    },
    {
     "q": "How do you bind a control to state?",
     "o": [
      "Pass $ before the state name",
      "Use a global",
      "Copy the value once",
      "Restart the app"
     ],
     "a": 0,
     "why": "The dollar sign makes a binding."
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: Twin Capture Kit for iPhone",
   "lanes": [
    "L",
    "S"
   ],
   "sum": "Your FDE build: plan, build and test a small SwiftUI app with a list, an add form and a detail screen, saved on the device, with a README.",
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Your FDE build: plan, build and test a small SwiftUI app with a list, an add form and a detail screen, saved on the device, with a README. The app is Twin Capture Kit: capture client photos and voice recordings, with signed consent, to make AI twins. Pulse (credit-dispute and consumer credit law info) is a second idea only. Everything else about the app is for you to decide."
     ]
    }
   ],
   "terms": [
    [
     "Version 1",
     "The smallest app a client can use."
    ],
    [
     "Not-now list",
     "Things you decide not to build yet."
    ],
    [
     "Core screens",
     "List, add form and detail."
    ],
    [
     "Device test",
     "Running on a real iPhone, not just the Simulator."
    ],
    [
     "README",
     "A page that explains the project to someone else."
    ]
   ],
   "fde": "Bring the repo and the README to interviews. It shows planning, building, testing and writing.",
   "res": [
    {
     "t": "Apple · SwiftUI",
     "u": "https://developer.apple.com/documentation/swiftui",
     "s": "Official reference",
     "tag": "Free"
    },
    {
     "t": "Apple · Xcode",
     "u": "https://developer.apple.com/documentation/xcode",
     "s": "Official documentation",
     "tag": "Free"
    }
   ],
   "teach": "Explain your capstone app in two minutes to a client who has never seen it.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Capstone 1: plan the iPhone app",
     "tags": [
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "why": "A client asks for \"an app for the team\" and nothing else. Your first job is not code. It is a one-page plan that says who uses it, what they do on it, and what you will not build yet.",
     "learn": [
      {
       "h": "Write the plan first",
       "p": [
        "Write: <b>who</b> uses it, <b>one main task</b>, the <b>3 screens</b> it needs, the <b>data</b> it stores, and <b>what you will not build</b> in version 1.",
        "Keep it to a page. The \"not now\" list is as useful as the \"yes\" list."
       ]
      },
      {
       "h": "Sketch the screens",
       "p": [
        "Draw three boxes on paper: a list, a detail and an add-form. Draw arrows for how a person moves between them."
       ]
      },
      {
       "h": "Match to your skills",
       "p": [
        "For each screen, name the SwiftUI tool: List and NavigationStack, a detail view, and a form with sheet and bindings. For data: a @Model class. This is the map you build from."
       ]
      }
     ],
     "worked": {
      "setup": "Plan three screens.",
      "steps": [
       {
        "do": "Name the one main task in one sentence.",
        "why": "If you cannot, the app is too big."
       },
       {
        "do": "List 3 screens and the data they share.",
        "why": "This is your model."
       },
       {
        "do": "Write 3 things you will not build.",
        "why": "It protects your time."
       }
      ],
      "result": "A one-page plan you can show a client."
     },
     "turn": {
      "q": "How many screens does the version 1 plan have? Type the number.",
      "a": [
       "3",
       "three"
      ],
      "hint": "List, detail, add-form.",
      "sol": "3"
     },
     "field": {
      "client": "Scoping a client app",
      "ask": "Cutting scope on paper is how an FDE keeps a first delivery small and on time."
     },
     "explain": "Write the one-sentence main task of your capstone app in your own words.",
     "quiz": [
      {
       "q": "What do you write before any code?",
       "o": [
        "A one-page plan",
        "The App Store listing",
        "The icon",
        "The marketing copy"
       ],
       "a": 0,
       "why": "A plan keeps the app small."
      },
      {
       "q": "What goes on a not-now list?",
       "o": [
        "Things you will not build in version 1",
        "Bugs",
        "Icons",
        "Passwords"
       ],
       "a": 0,
       "why": "It protects the schedule."
      },
      {
       "q": "How many screens in this capstone's plan?",
       "o": [
        "Three",
        "Thirty",
        "One hundred",
        "Zero"
       ],
       "a": 0,
       "why": "List, detail, add-form."
      },
      {
       "q": "What does the data model hold?",
       "o": [
        "The records the screens share",
        "The colors",
        "The icons",
        "The Mac settings"
       ],
       "a": 0,
       "why": "One model, many screens."
      },
      {
       "q": "Why sketch on paper first?",
       "o": [
        "Changing a sketch costs seconds",
        "Xcode needs paper",
        "Paper compiles faster",
        "It is a rule of Swift"
       ],
       "a": 0,
       "why": "Cheap changes first."
      }
     ],
     "best": {
      "t": "Apple · SwiftUI",
      "u": "https://developer.apple.com/documentation/swiftui",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples."
     },
     "img": "media/lesson-ios-6-1.jpg",
     "imgAlt": "A hand sketching three boxes with arrows on graph paper beside a fountain pen",
     "refresh": "ios.6-1"
    },
    {
     "id": "6-2",
     "t": "Capstone 2: build the core screens",
     "tags": [
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "S"
     ],
     "mins": 40,
     "why": "You have a plan. Now you build the thinnest working version: the list, the add-form, the detail, with real saving. A working small app beats a perfect big one.",
     "learn": [
      {
       "h": "Build in this order",
       "p": [
        "1) The model (@Model class). 2) The list screen reading with @Query. 3) The add-form in a sheet that inserts a record. 4) The detail screen. Run it after each step.",
        "Do not add features until the main task works end to end."
       ]
      },
      {
       "h": "Use what you learned",
       "p": [
        "Stacks and padding for layout, @State and bindings for the form, NavigationStack for moving around, MVVM where logic grows, SwiftData for saving."
       ]
      },
      {
       "h": "Commit often",
       "p": [
        "Save a working step to git each time it runs. If something breaks, you can go back."
       ]
      }
     ],
     "worked": {
      "setup": "Thin slice first.",
      "steps": [
       {
        "do": "Make the model and show one hard-coded row.",
        "why": "The list works."
       },
       {
        "do": "Add the sheet form that saves a new row.",
        "why": "Data flows in."
       },
       {
        "do": "Open the detail from a row.",
        "why": "The loop is complete."
       }
      ],
      "result": "A small app that saves and shows data."
     },
     "turn": {
      "q": "What do you do after each step in the build order? Type one word.",
      "a": [
       "run"
      ],
      "hint": "You press the button in Xcode.",
      "sol": "run"
     },
     "field": {
      "client": "First delivery",
      "ask": "A thin working slice in a client's hands beats a polished idea."
     },
     "explain": "Write, in your own words, the smallest version of your app that still does the main task.",
     "quiz": [
      {
       "q": "What is built first?",
       "o": [
        "The model",
        "The icon",
        "The App Store page",
        "The splash screen"
       ],
       "a": 0,
       "why": "Everything reads the model."
      },
      {
       "q": "When do you add extra features?",
       "o": [
        "After the main task works end to end",
        "Before the model",
        "Never",
        "At the start"
       ],
       "a": 0,
       "why": "Finish the thin slice first."
      },
      {
       "q": "How often should you run the app?",
       "o": [
        "After every small step",
        "Once at the end",
        "Never",
        "Monthly"
       ],
       "a": 0,
       "why": "Small steps find bugs fast."
      },
      {
       "q": "Why commit to git often?",
       "o": [
        "So you can go back if something breaks",
        "Xcode demands it",
        "It speeds up the app",
        "It saves money"
       ],
       "a": 0,
       "why": "Commits are save points."
      },
      {
       "q": "Which tool saves records in your app?",
       "o": [
        "SwiftData",
        "Spacer",
        "Picker",
        "Animation"
       ],
       "a": 0,
       "why": "@Model plus the model context."
      }
     ],
     "best": {
      "t": "Apple · SwiftUI",
      "u": "https://developer.apple.com/documentation/swiftui",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "XapwQYZwmic",
       "t": "Code-along: Start building with Swift and SwiftUI",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-6-2.jpg",
     "imgAlt": "A half-built brass model of a house on a drafting table with tools laid out",
     "refresh": "ios.6-2"
    },
    {
     "id": "6-3",
     "t": "Capstone 3: test on a device and write the README",
     "tags": [
      "FDE"
     ],
     "skill": "iOS",
     "lanes": [
      "L"
     ],
     "mins": 35,
     "why": "A client does not read your code. They read your README and try your app on their phone. The last step is to prove it works on a real device and explain it plainly.",
     "learn": [
      {
       "h": "Test like a user",
       "p": [
        "Run on a real iPhone if you can (connect it to the Mac) and tap every path. Try a long name, an empty form, airplane mode and a large text size. Write down what breaks and fix it."
       ]
      },
      {
       "h": "Write the README",
       "p": [
        "A README says: <b>what it is</b> in one sentence, <b>how to run it</b> in 3 steps, <b>what it stores</b> and where, <b>what it does not do yet</b>, and one screenshot."
       ]
      },
      {
       "h": "Keep secrets out",
       "p": [
        "Check your repo for keys or passwords before you push. If you find one, remove it and change the key."
       ]
      }
     ],
     "worked": {
      "setup": "Ship check.",
      "steps": [
       {
        "do": "Run on a device and tap every path.",
        "why": "Real conditions find real bugs."
       },
       {
        "do": "Write a 5-part README.",
        "why": "The client can run it."
       },
       {
        "do": "Scan the repo for secrets.",
        "why": "No leaked keys."
       }
      ],
      "result": "A small app a client can try and trust."
     },
     "turn": {
      "q": "What file explains your project to a client? Type its name including the extension.",
      "a": [
       "readme.md",
       "readme"
      ],
      "hint": "It is in capital letters.",
      "sol": "README.md"
     },
     "field": {
      "client": "Client handoff",
      "ask": "A clean README and a tested app are what make a handoff painless."
     },
     "explain": "Write the first two sentences of your README in your own words.",
     "quiz": [
      {
       "q": "What does a README start with?",
       "o": [
        "What the app is in one sentence",
        "Your password",
        "A joke",
        "The error log"
       ],
       "a": 0,
       "why": "Clients need the point first."
      },
      {
       "q": "Which test is worth doing?",
       "o": [
        "Empty form, long name, no signal",
        "Only the happy path",
        "None",
        "Only the icon"
       ],
       "a": 0,
       "why": "Edge cases break apps."
      },
      {
       "q": "What must you check before pushing to GitHub?",
       "o": [
        "That no keys or passwords are in the repo",
        "The font",
        "The logo",
        "The Wi-Fi"
       ],
       "a": 0,
       "why": "Leaked keys must be changed."
      },
      {
       "q": "Why run on a real phone?",
       "o": [
        "Real devices show real problems",
        "The Simulator is banned",
        "It looks nicer",
        "It is cheaper"
       ],
       "a": 0,
       "why": "Hardware differs from the Simulator."
      },
      {
       "q": "What goes in the 'does not do yet' section?",
       "o": [
        "Honest limits of version 1",
        "Marketing claims",
        "Nothing",
        "The author's life story"
       ],
       "a": 0,
       "why": "It sets expectations."
      }
     ],
     "best": {
      "t": "Apple · Xcode",
      "u": "https://developer.apple.com/documentation/xcode",
      "by": "Apple",
      "tag": "Free",
      "s": "Official Apple documentation page. Skim the overview, then the examples.",
      "yt": {
       "id": "WFnkNcvLnCI",
       "t": "WWDC24: Meet Swift Testing",
       "by": "Apple Developer"
      }
     },
     "img": "media/lesson-ios-6-3.jpg",
     "imgAlt": "A leather folder with a brass clasp and a sealed envelope on a walnut desk",
     "refresh": "ios.6-3"
    }
   ],
   "quiz": [
    {
     "q": "What does the data model hold?",
     "o": [
      "The records the screens share",
      "The colors",
      "The icons",
      "The Mac settings"
     ],
     "a": 0,
     "why": "One model, many screens."
    },
    {
     "q": "Why commit to git often?",
     "o": [
      "So you can go back if something breaks",
      "Xcode demands it",
      "It speeds up the app",
      "It saves money"
     ],
     "a": 0,
     "why": "Commits are save points."
    },
    {
     "q": "Why run on a real phone?",
     "o": [
      "Real devices show real problems",
      "The Simulator is banned",
      "It looks nicer",
      "It is cheaper"
     ],
     "a": 0,
     "why": "Hardware differs from the Simulator."
    }
   ]
  }
 ],
 "learner": "Juelz",
 "crumb": "iPhone Apps"
};
