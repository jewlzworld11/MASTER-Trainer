/* VS Code + GitHub trainer (DRAFT). Built by vsg/build.js. */
window.CT = {
 "id": "vscode-github",
 "name": "VS Code + GitHub",
 "code": "FDE TOOLS",
 "term": "Self-study",
 "color": "#4DA3FF",
 "bg": "vscode-github",
 "title": [
  "VS Code",
  "+ GitHub"
 ],
 "lede": "Learn to move around VS Code and GitHub like a working developer. <b>39 lessons</b>: find your way, Python in VS Code, Git, pull requests, your public profile, a Gradebook-to-GitHub capstone and a hands-on Practice Lab.",
 "why": [
  {
   "b": "For you",
   "s": "You already have VS Code and Python. This teaches you to navigate, and to understand every word on GitHub."
  },
  {
   "b": "For the FDE job",
   "s": "Clients and employers see your GitHub. Every project and trainer you ship goes through it."
  },
  {
   "b": "Your edge",
   "s": "You merge real pull requests already. Now you can explain what each button does."
  }
 ],
 "fde": {
  "big": "An FDE who works cleanly in VS Code and GitHub ships faster, hands off safely and looks credible in the first five minutes.",
  "lanes": {
   "S": "Editing, running and debugging code.",
   "I": "Git, branches, pull requests and safe handoffs.",
   "L": "A public profile that sells you."
  }
 },
 "syllabus": {
  "loaded": true,
  "source": "https://code.visualstudio.com/docs",
  "info": [
   [
    "Type",
    "Self-study tools book (not a class)"
   ],
   [
    "Shortcuts",
    "Mac first, in this style: Cmd+Shift+P"
   ],
   [
    "Where",
    "Business book"
   ]
  ]
 },
 "path": [
  {
   "t": "VS Code docs · Get started",
   "u": "https://code.visualstudio.com/docs",
   "s": "Official VS Code documentation.",
   "tag": "Free",
   "start": {
    "u": "https://code.visualstudio.com/docs/getstarted/userinterface",
    "t": "Start with the User Interface ›"
   }
  },
  {
   "t": "GitHub Skills",
   "u": "https://skills.github.com/",
   "s": "Short hands-on courses that run inside a real repo.",
   "tag": "Free",
   "start": {
    "u": "https://github.com/skills/introduction-to-github",
    "t": "Start Introduction to GitHub ›"
   }
  }
 ],
 "units": [
  {
   "id": "tour",
   "title": "Part 1 · VS Code: find your way around",
   "lanes": [
    "S"
   ],
   "sum": "The layout, the Command Palette, folders, editing shortcuts and search. You already have VS Code, so you start by moving around.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "The layout, the Command Palette, folders, editing shortcuts and search. You already have VS Code, so you start by moving around."
     ]
    }
   ],
   "terms": [
    [
     "Activity Bar",
     "The thin icon strip on the far left that switches views: Explorer, Search, Source Control, Run, Extensions."
    ],
    [
     "Explorer",
     "The file tree for the folder you opened."
    ],
    [
     "Editor",
     "The big area where files open in tabs."
    ],
    [
     "Panel",
     "The bottom area for the terminal, problems and output."
    ],
    [
     "Status bar",
     "The blue strip at the bottom with the branch, interpreter and line number."
    ]
   ],
   "fde": "In a client meeting you open their code and find things in seconds. Speed in the editor reads as skill.",
   "res": [
    {
     "t": "VS Code docs · User Interface",
     "u": "https://code.visualstudio.com/docs/getstarted/userinterface",
     "s": "code.visualstudio.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which shortcut hides the sidebar on a Mac?",
     "o": [
      "Cmd+B",
      "Cmd+J",
      "Cmd+P",
      "Cmd+Q"
     ],
     "a": 0,
     "why": "Cmd+B toggles the sidebar."
    },
    {
     "q": "Where does the terminal live?",
     "o": [
      "Activity Bar",
      "Panel",
      "Status bar",
      "Explorer"
     ],
     "a": 1,
     "why": "The panel at the bottom holds the terminal."
    },
    {
     "q": "Cmd+P does what?",
     "o": [
      "Opens Quick Open for files",
      "Prints",
      "Opens the terminal",
      "Pauses"
     ],
     "a": 0,
     "why": "Quick Open jumps to a file by name."
    },
    {
     "q": "Typing :25 in Quick Open...",
     "o": [
      "Opens line 25",
      "Deletes line 25",
      "Opens file 25",
      "Does nothing"
     ],
     "a": 0,
     "why": "The colon jumps to a line number."
    }
   ],
   "teach": "Explain to a friend, in 5 sentences, what the five areas of the VS Code window are for.",
   "lessons": [
    {
     "id": "1-1",
     "t": "The layout: Activity Bar, Explorer, editor, panel, status bar",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Editor basics",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "A client sends you a zip of their project and says \"look at this before the call.\" If you cannot tell where the files, terminal and branch name live, you waste the first five minutes. Five areas run the whole window.",
     "learn": [
      {
       "h": "The five areas",
       "p": [
        "<b>Activity Bar</b> (the icon strip on the far left) switches what the side shows.",
        "<b>Explorer</b> (the file tree) lists your folder. <b>Editor</b> (the big middle area) shows open files as tabs.",
        "<b>Panel</b> (the bottom area) holds the terminal and problems. <b>Status bar</b> (the strip at the very bottom) shows your Git branch and Python version."
       ]
      },
      {
       "h": "Mac shortcuts",
       "p": [
        "Show or hide the sidebar: <b>Cmd+B</b>. Show or hide the panel: <b>Cmd+J</b>.",
        "Jump to Explorer: <b>Cmd+Shift+E</b>."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Open VS Code and press Cmd+B twice",
        "why": "You should see: The sidebar hides, then comes back."
       },
       {
        "do": "Press Cmd+J twice",
        "why": "You should see: The bottom panel hides, then comes back."
       },
       {
        "do": "Look at the far-left icons and hover each one",
        "why": "You should see: Each icon shows its name: Explorer, Search, Source Control, Run and Debug, Extensions."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I can name all five areas  [ ] Cmd+B hides and shows the sidebar  [ ] Cmd+J hides and shows the panel"
     },
     "turn": {
      "q": "Which area shows your Git branch name? Type two words.",
      "a": [
       "status bar"
      ],
      "hint": "It is the strip at the very bottom.",
      "sol": "The status bar."
     },
     "field": {
      "client": "Orientation",
      "ask": "On a screen share you say \"open the Explorer and look at the status bar\" and the client follows you without hunting."
     },
     "explain": "Say it out loud in your own words: The layout: Activity Bar, Explorer, editor, panel, status bar.",
     "quiz": [
      {
       "q": "Which shortcut hides the sidebar on a Mac?",
       "o": [
        "Cmd+B",
        "Cmd+J",
        "Cmd+P",
        "Cmd+Q"
       ],
       "a": 0,
       "why": "Cmd+B toggles the sidebar."
      },
      {
       "q": "Where does the terminal live?",
       "o": [
        "Activity Bar",
        "Panel",
        "Status bar",
        "Explorer"
       ],
       "a": 1,
       "why": "The panel at the bottom holds the terminal."
      },
      {
       "q": "The file tree is called the...",
       "o": [
        "Explorer",
        "Editor",
        "Panel",
        "Debugger"
       ],
       "a": 0,
       "why": "Explorer lists your folder."
      },
      {
       "q": "Which area has the icons on the far left?",
       "o": [
        "Status bar",
        "Panel",
        "Activity Bar",
        "Tab bar"
       ],
       "a": 2,
       "why": "The Activity Bar switches views."
      },
      {
       "q": "Cmd+J toggles the...",
       "o": [
        "Sidebar",
        "Panel",
        "Terminal font",
        "Minimap"
       ],
       "a": 1,
       "why": "It shows or hides the bottom panel."
      }
     ],
     "best": {
      "t": "VS Code docs · User Interface",
      "u": "https://code.visualstudio.com/docs/getstarted/userinterface",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "f8_uF_IDV50",
       "start": 28,
       "end": 218,
       "t": "Learn Visual Studio Code in 15 minutes: 2026 Official Beginner Tutorial",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.1_1",
     "cards": [
      [
       "Activity Bar",
       "Icon strip that switches views."
      ],
      [
       "Explorer",
       "File tree of your folder."
      ],
      [
       "Panel",
       "Bottom area with the terminal."
      ],
      [
       "Status bar",
       "Bottom strip with branch and interpreter."
      ]
     ]
    },
    {
     "id": "1-2",
     "t": "The Command Palette and Quick Open",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Editor basics",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "You cannot remember every menu. The Command Palette is one search box that runs any VS Code command. If you learn one shortcut, learn this one.",
     "learn": [
      {
       "h": "Two search boxes",
       "p": [
        "<b>Cmd+Shift+P</b> opens the <b>Command Palette</b> (a box where you type what you want to do, like \"Format Document\").",
        "<b>Cmd+P</b> opens <b>Quick Open</b> (type part of a file name and jump to it)."
       ]
      },
      {
       "h": "Tips",
       "p": [
        "Type <b>></b> in Quick Open to turn it into the Command Palette. Type <b>:42</b> to jump to line 42.",
        "The palette also shows the shortcut next to each command, so you learn them as you go."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Press Cmd+Shift+P, type \"word wrap\", and pick \"View: Toggle Word Wrap\"",
        "why": "You should see: Long lines wrap onto the next line."
       },
       {
        "do": "Press Cmd+P, type part of a file name, press Enter",
        "why": "You should see: That file opens in a tab."
       },
       {
        "do": "Open Quick Open again and type :10",
        "why": "You should see: The cursor jumps to line 10."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Palette opened with Cmd+Shift+P  [ ] I opened a file with Cmd+P  [ ] I jumped to a line with :number"
     },
     "turn": {
      "q": "What shortcut opens the Command Palette on a Mac? Type it like Cmd+Shift+P.",
      "a": [
       "cmd+shift+p",
       "command+shift+p"
      ],
      "hint": "It has Shift and the letter P.",
      "sol": "Cmd+Shift+P."
     },
     "field": {
      "client": "Speed",
      "ask": "Finding a file by name beats clicking through folders in a client repo with 200 files."
     },
     "explain": "Say it out loud in your own words: The Command Palette and Quick Open.",
     "quiz": [
      {
       "q": "Cmd+P does what?",
       "o": [
        "Opens Quick Open for files",
        "Prints",
        "Opens the terminal",
        "Pauses"
       ],
       "a": 0,
       "why": "Quick Open jumps to a file by name."
      },
      {
       "q": "Typing :25 in Quick Open...",
       "o": [
        "Opens line 25",
        "Deletes line 25",
        "Opens file 25",
        "Does nothing"
       ],
       "a": 0,
       "why": "The colon jumps to a line number."
      },
      {
       "q": "Why use the Command Palette?",
       "o": [
        "Run any command without menus",
        "Only to change colors",
        "To close VS Code",
        "To commit code"
       ],
       "a": 0,
       "why": "It is a search box for every command."
      },
      {
       "q": "Command Palette shortcut on Mac?",
       "o": [
        "Cmd+Shift+P",
        "Cmd+Z",
        "Cmd+S",
        "Cmd+Q"
       ],
       "a": 0,
       "why": "Cmd+Shift+P."
      },
      {
       "q": "A leading > in Quick Open turns it into...",
       "o": [
        "The Command Palette",
        "A terminal",
        "A debugger",
        "A search"
       ],
       "a": 0,
       "why": "Same box, command mode."
      }
     ],
     "best": {
      "t": "VS Code docs · Tips and Tricks",
      "u": "https://code.visualstudio.com/docs/getstarted/tips-and-tricks",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "nWIRJBCjls8",
       "start": 40,
       "end": 79,
       "t": "Master VS Code's keyboard shortcuts in 13 minutes",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.1_2",
     "cards": [
      [
       "Command Palette",
       "One box that runs any command."
      ],
      [
       "Quick Open",
       "Jump to a file by typing part of its name."
      ]
     ]
    },
    {
     "id": "1-3",
     "t": "Open a folder, workspaces and trust",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Project setup",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "VS Code works on a folder, not a single file. Opening the right folder is why the Explorer, search and Git all work. Opening a loose file is the usual beginner mistake.",
     "learn": [
      {
       "h": "Folders",
       "p": [
        "Use <b>File > Open Folder</b> (Cmd+O) and pick your project folder. The Explorer then shows everything inside.",
        "VS Code asks \"Do you trust the authors?\" (<b>Workspace Trust</b>). Say yes only for code you wrote or got from someone you trust."
       ]
      },
      {
       "h": "Workspaces",
       "p": [
        "A <b>workspace</b> is a saved setup. A <b>multi-root workspace</b> (one window with two or more folders, saved as a .code-workspace file) is handy when a client project has a front end and a back end."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Make a folder on your Mac called vsg-practice",
        "why": "You should see: The folder exists on your Mac (Desktop is fine)."
       },
       {
        "do": "In VS Code press Cmd+O and open it",
        "why": "You should see: The Explorer shows vsg-practice at the top."
       },
       {
        "do": "Click the new-file icon in the Explorer and name it hello.py",
        "why": "You should see: hello.py opens in the editor."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] The folder name shows in the Explorer  [ ] hello.py is open in a tab  [ ] I understand why I open a folder, not just a file"
     },
     "turn": {
      "q": "What do you open in VS Code so the Explorer shows your whole project: a file or a folder? One word.",
      "a": [
       "folder"
      ],
      "hint": "A folder holds many files.",
      "sol": "A folder."
     },
     "field": {
      "client": "Setup",
      "ask": "A clean project folder means any teammate can open it and run it the same way."
     },
     "explain": "Say it out loud in your own words: Open a folder, workspaces and trust.",
     "quiz": [
      {
       "q": "Cmd+O in VS Code...",
       "o": [
        "Opens a file or folder",
        "Opens options",
        "Orders food",
        "Opens the terminal"
       ],
       "a": 0,
       "why": "It opens the open dialog."
      },
      {
       "q": "Workspace Trust asks...",
       "o": [
        "Whether you trust the code authors",
        "Your password",
        "Your age",
        "Your Git name"
       ],
       "a": 0,
       "why": "It limits what untrusted code can run."
      },
      {
       "q": "A multi-root workspace holds...",
       "o": [
        "Several folders in one window",
        "Only one file",
        "Only Python",
        "A video"
       ],
       "a": 0,
       "why": "It lets you work on more than one folder at once."
      },
      {
       "q": "Where do you see all files of the folder?",
       "o": [
        "Explorer",
        "Status bar",
        "Output",
        "Minimap"
       ],
       "a": 0,
       "why": "The Explorer is the file tree."
      },
      {
       "q": "Who should you trust in the prompt?",
       "o": [
        "Code you wrote or trust",
        "Any download",
        "Any email attachment",
        "Anyone"
       ],
       "a": 0,
       "why": "Untrusted code can run tasks on your Mac."
      }
     ],
     "best": {
      "t": "VS Code docs · What is a VS Code workspace?",
      "u": "https://code.visualstudio.com/docs/editing/workspaces/workspaces",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "f8_uF_IDV50",
       "start": 218,
       "end": 478,
       "t": "Learn Visual Studio Code in 15 minutes: 2026 Official Beginner Tutorial",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.1_3",
     "cards": [
      [
       "Workspace",
       "A saved window setup."
      ],
      [
       "Workspace Trust",
       "The prompt that asks if you trust a folder."
      ],
      [
       "Multi-root",
       "More than one folder in one window."
      ]
     ]
    },
    {
     "id": "1-4",
     "t": "Editing shortcuts and multi-cursor",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Editing speed",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client asks you to rename a field that appears 14 times. Retyping it 14 times is slow and risky. Multi-cursor edits all of them at once.",
     "learn": [
      {
       "h": "Move and copy lines",
       "p": [
        "<b>Option+Up/Down</b> moves the line. <b>Shift+Option+Down</b> copies the line below. <b>Cmd+/</b> comments a line out."
       ]
      },
      {
       "h": "Multi-cursor",
       "p": [
        "<b>Cmd+D</b> selects the next match of the word. Press it again to add the next one, then type to change all.",
        "<b>Option+Click</b> adds a cursor wherever you click. <b>Cmd+Shift+L</b> selects every match in the file."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "In hello.py type: name = 1, then name2 = name + 1, then print(name)",
        "why": "You should see: Three lines with the word name."
       },
       {
        "do": "Double-click name on line 1, press Cmd+D twice, then type total",
        "why": "You should see: Every name changes to total together."
       },
       {
        "do": "Press Option+Up on a line",
        "why": "You should see: The line moves up one row."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I changed three words at once with Cmd+D  [ ] I moved a line with Option+Up  [ ] I commented a line with Cmd+/"
     },
     "turn": {
      "q": "Which shortcut adds the next match of the selected word to your selection? Type it.",
      "a": [
       "cmd+d",
       "command+d"
      ],
      "hint": "It is Cmd and one letter.",
      "sol": "Cmd+D."
     },
     "field": {
      "client": "Speed",
      "ask": "Safe bulk edits mean fewer typos in code a client will run."
     },
     "explain": "Say it out loud in your own words: Editing shortcuts and multi-cursor.",
     "quiz": [
      {
       "q": "Cmd+D does what?",
       "o": [
        "Selects the next match",
        "Deletes the line",
        "Duplicates the file",
        "Debugs"
       ],
       "a": 0,
       "why": "Each press adds the next match."
      },
      {
       "q": "Option+Click...",
       "o": [
        "Adds a cursor",
        "Opens a link",
        "Copies",
        "Saves"
       ],
       "a": 0,
       "why": "It places another cursor."
      },
      {
       "q": "Cmd+/ ...",
       "o": [
        "Toggles a comment",
        "Opens search",
        "Closes the tab",
        "Formats"
       ],
       "a": 0,
       "why": "It comments or uncomments the line."
      },
      {
       "q": "Select every match in the file:",
       "o": [
        "Cmd+Shift+L",
        "Cmd+B",
        "Cmd+J",
        "Cmd+Q"
       ],
       "a": 0,
       "why": "Cmd+Shift+L selects all matches."
      },
      {
       "q": "Why multi-cursor?",
       "o": [
        "Edit many places at once",
        "Look cool",
        "Run code",
        "Share files"
       ],
       "a": 0,
       "why": "Bulk edits are faster and safer."
      }
     ],
     "best": {
      "t": "VS Code docs · Basic editing",
      "u": "https://code.visualstudio.com/docs/editing/codebasics",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "nWIRJBCjls8",
       "start": 227,
       "end": 419,
       "t": "Master VS Code's keyboard shortcuts in 13 minutes",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.1_4",
     "cards": [
      [
       "Multi-cursor",
       "Several cursors that type the same thing."
      ],
      [
       "Cmd+D",
       "Add the next match."
      ]
     ]
    },
    {
     "id": "1-5",
     "t": "Search and find across a project",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Navigation",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "A client says \"the discount is wrong somewhere.\" You do not know the file. Project search finds every place the word 0.15 appears in seconds.",
     "learn": [
      {
       "h": "Find in a file and in a folder",
       "p": [
        "<b>Cmd+F</b> finds in the current file. <b>Cmd+Option+F</b> finds and replaces.",
        "<b>Cmd+Shift+F</b> searches the whole folder. Click a result to jump to it. <b>Cmd+Shift+H</b> replaces across files, so check each result first."
       ]
      },
      {
       "h": "Go to things",
       "p": [
        "<b>Cmd+Shift+O</b> lists the functions in a file. Hold <b>Cmd</b> and click a name to jump to where it is defined."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Open hello.py and press Cmd+F, type total",
        "why": "You should see: The matches highlight."
       },
       {
        "do": "Press Cmd+Shift+F and search print",
        "why": "You should see: The Search panel lists every file with print."
       },
       {
        "do": "Click one result",
        "why": "You should see: The file opens at that line."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I searched inside a file  [ ] I searched the whole folder  [ ] I jumped to a result"
     },
     "turn": {
      "q": "Which shortcut searches the whole folder? Type it like Cmd+Shift+F.",
      "a": [
       "cmd+shift+f",
       "command+shift+f"
      ],
      "hint": "F is for Find, with Shift.",
      "sol": "Cmd+Shift+F."
     },
     "field": {
      "client": "Debugging",
      "ask": "Project search is the fastest way to find where a number or message came from."
     },
     "explain": "Say it out loud in your own words: Search and find across a project.",
     "quiz": [
      {
       "q": "Search all files:",
       "o": [
        "Cmd+Shift+F",
        "Cmd+F",
        "Cmd+P",
        "Cmd+W"
       ],
       "a": 0,
       "why": "Shift makes it folder-wide."
      },
      {
       "q": "Before replacing across files you should...",
       "o": [
        "Check each result",
        "Hit replace blindly",
        "Close VS Code",
        "Delete the folder"
       ],
       "a": 0,
       "why": "Bulk replace can break things."
      },
      {
       "q": "Cmd+F searches...",
       "o": [
        "The current file",
        "The internet",
        "The whole Mac",
        "GitHub"
       ],
       "a": 0,
       "why": "It is in-file find."
      },
      {
       "q": "Cmd+click on a function name...",
       "o": [
        "Jumps to its definition",
        "Deletes it",
        "Runs it",
        "Copies it"
       ],
       "a": 0,
       "why": "Go to definition."
      },
      {
       "q": "Cmd+Shift+O lists...",
       "o": [
        "Symbols in the file",
        "Extensions",
        "Settings",
        "Commits"
       ],
       "a": 0,
       "why": "It is the symbol picker."
      }
     ],
     "best": {
      "t": "VS Code docs · Basic editing (search and replace)",
      "u": "https://code.visualstudio.com/docs/editing/codebasics",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "nWIRJBCjls8",
       "start": 79,
       "end": 227,
       "t": "Master VS Code's keyboard shortcuts in 13 minutes",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.1_5",
     "cards": [
      [
       "Find",
       "Search inside one file."
      ],
      [
       "Search panel",
       "Search across the whole folder."
      ]
     ]
    }
   ]
  },
  {
   "id": "py",
   "title": "Python in VS Code: interpreter, run, debug, terminal",
   "lanes": [
    "S"
   ],
   "sum": "Pick your Python interpreter, make a venv, run and debug a script and use the built-in terminal. You already have Python installed.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Pick your Python interpreter, make a venv, run and debug a script and use the built-in terminal. You already have Python installed."
     ]
    }
   ],
   "terms": [
    [
     "Interpreter",
     "The Python program VS Code uses to run your code."
    ],
    [
     "venv",
     "A virtual environment: a private Python and packages folder for one project."
    ],
    [
     "Breakpoint",
     "A red dot that pauses the program on a line so you can inspect it."
    ],
    [
     "Terminal",
     "A text window where you type commands."
    ]
   ],
   "fde": "A client demo that runs on your Mac must run the same way for them. Virtual environments and the terminal are how you make that true.",
   "res": [
    {
     "t": "VS Code docs · Python in VS Code",
     "u": "https://code.visualstudio.com/docs/python/python-tutorial",
     "s": "code.visualstudio.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A venv is...",
     "o": [
      "A private Python for one project",
      "A video",
      "A VS Code theme",
      "A GitHub branch"
     ],
     "a": 0,
     "why": "It isolates packages."
    },
    {
     "q": "The interpreter is shown in...",
     "o": [
      "The status bar",
      "The Activity Bar",
      "The minimap",
      "The tab title"
     ],
     "a": 0,
     "why": "Bottom bar."
    },
    {
     "q": "A breakpoint...",
     "o": [
      "Pauses on that line",
      "Deletes the line",
      "Saves the file",
      "Commits"
     ],
     "a": 0,
     "why": "It stops execution there."
    },
    {
     "q": "F10 does...",
     "o": [
      "Step over one line",
      "Run all",
      "Quit",
      "Open files"
     ],
     "a": 0,
     "why": "One line at a time."
    }
   ],
   "teach": "Explain to a client in 5 sentences why you use a virtual environment for each project.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Pick your interpreter and make a venv",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Environments",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A client says \"it works on my machine.\" The usual cause is two different Python versions or packages. A venv gives each project its own clean Python.",
     "learn": [
      {
       "h": "Interpreter",
       "p": [
        "The <b>interpreter</b> is the Python VS Code runs. The status bar shows which one. Pick it with Command Palette > <b>Python: Select Interpreter</b>."
       ]
      },
      {
       "h": "Make a venv",
       "p": [
        "In the terminal: <b>python3 -m venv .venv</b>. VS Code usually offers to use it. Then <b>source .venv/bin/activate</b> turns it on and the prompt shows (.venv).",
        "Add <b>.venv</b> to .gitignore later so it is never uploaded."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Open the terminal with Ctrl+` in vsg-practice and run python3 -m venv .venv",
        "why": "You should see: A .venv folder appears in the Explorer."
       },
       {
        "do": "Press Cmd+Shift+P, run Python: Select Interpreter, pick the .venv one",
        "why": "You should see: The status bar shows the .venv Python."
       },
       {
        "do": "Run source .venv/bin/activate",
        "why": "You should see: The prompt starts with (.venv)."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] A .venv folder exists  [ ] Status bar shows the .venv interpreter  [ ] Prompt shows (.venv)"
     },
     "turn": {
      "q": "What command makes a virtual environment? Type the full command with python3.",
      "a": [
       "python3 -m venv .venv",
       "python3 -m venv venv"
      ],
      "hint": "It uses -m venv.",
      "sol": "python3 -m venv .venv"
     },
     "field": {
      "client": "Reproducibility",
      "ask": "A venv plus a requirements file lets a client run your demo with two commands."
     },
     "explain": "Say it out loud in your own words: Pick your interpreter and make a venv.",
     "quiz": [
      {
       "q": "A venv is...",
       "o": [
        "A private Python for one project",
        "A video",
        "A VS Code theme",
        "A GitHub branch"
       ],
       "a": 0,
       "why": "It isolates packages."
      },
      {
       "q": "The interpreter is shown in...",
       "o": [
        "The status bar",
        "The Activity Bar",
        "The minimap",
        "The tab title"
       ],
       "a": 0,
       "why": "Bottom bar."
      },
      {
       "q": "Which command turns the venv on (Mac)?",
       "o": [
        "source .venv/bin/activate",
        "venv on",
        "python run",
        "git add"
       ],
       "a": 0,
       "why": "Activate script."
      },
      {
       "q": "Why keep .venv out of Git?",
       "o": [
        "It is big and rebuildable",
        "It is secret",
        "Git cannot read it",
        "It is illegal"
       ],
       "a": 0,
       "why": "You rebuild it from requirements."
      },
      {
       "q": "Select Interpreter lives in...",
       "o": [
        "Command Palette",
        "Terminal only",
        "GitHub",
        "Settings sync"
       ],
       "a": 0,
       "why": "Cmd+Shift+P."
      }
     ],
     "best": {
      "t": "VS Code docs · Python environments",
      "u": "https://code.visualstudio.com/docs/python/environments",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "D2cwvpJSBX4",
       "start": 149,
       "end": 290,
       "t": "Getting Started with Python in VS Code (Official Video)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.2_1",
     "cards": [
      [
       "Interpreter",
       "The Python that runs your code."
      ],
      [
       "venv",
       "Per-project Python."
      ]
     ]
    },
    {
     "id": "2-2",
     "t": "Run and debug a Python file",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Debugging",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "A program prints the wrong total. Printing everywhere is slow. The debugger lets you pause on a line and see every value.",
     "learn": [
      {
       "h": "Run",
       "p": [
        "Click the play button at the top right of the editor, or run python3 hello.py in the terminal."
       ]
      },
      {
       "h": "Debug",
       "p": [
        "Click left of a line number to set a <b>breakpoint</b> (a red dot). Press <b>F5</b> (on a MacBook you may need fn+F5) to start debugging.",
        "Use <b>Step Over</b> (F10) to run one line at a time. The Variables panel shows values."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "In hello.py write a loop that adds numbers 1 to 5 into total and prints total",
        "why": "You should see: The file has a loop and a print."
       },
       {
        "do": "Click left of the line inside the loop to set a breakpoint",
        "why": "You should see: A red dot appears."
       },
       {
        "do": "Press F5, then F10 a few times and watch Variables",
        "why": "You should see: total grows each step."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I ran the file  [ ] I set a breakpoint  [ ] I stepped and watched a variable change"
     },
     "turn": {
      "q": "What do you call the red dot that pauses your program? One word.",
      "a": [
       "breakpoint"
      ],
      "hint": "Break + point.",
      "sol": "A breakpoint."
     },
     "field": {
      "client": "Debugging",
      "ask": "Stepping through a client script beats guessing, and shows you know your tools."
     },
     "explain": "Say it out loud in your own words: Run and debug a Python file.",
     "quiz": [
      {
       "q": "A breakpoint...",
       "o": [
        "Pauses on that line",
        "Deletes the line",
        "Saves the file",
        "Commits"
       ],
       "a": 0,
       "why": "It stops execution there."
      },
      {
       "q": "F10 does...",
       "o": [
        "Step over one line",
        "Run all",
        "Quit",
        "Open files"
       ],
       "a": 0,
       "why": "One line at a time."
      },
      {
       "q": "Where do you see values?",
       "o": [
        "Variables panel",
        "Tab bar",
        "Status bar",
        "Minimap"
       ],
       "a": 0,
       "why": "Run and Debug view."
      },
      {
       "q": "Start debugging:",
       "o": [
        "F5",
        "Cmd+B",
        "Cmd+J",
        "Cmd+K"
       ],
       "a": 0,
       "why": "F5."
      },
      {
       "q": "Why debug instead of print?",
       "o": [
        "See state without editing code",
        "Printing is banned",
        "It is slower",
        "No reason"
       ],
       "a": 0,
       "why": "It keeps the code clean."
      }
     ],
     "best": {
      "t": "VS Code docs · Python debugging",
      "u": "https://code.visualstudio.com/docs/python/debugging",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "D2cwvpJSBX4",
       "start": 380,
       "end": 561,
       "t": "Getting Started with Python in VS Code (Official Video)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.2_2",
     "cards": [
      [
       "Breakpoint",
       "Pause marker."
      ],
      [
       "Step Over",
       "Run one line."
      ]
     ]
    },
    {
     "id": "2-3",
     "t": "The built-in terminal",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Terminal",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "Most developer work is a few commands: run, install, commit. The terminal lives inside VS Code, already in your project folder.",
     "learn": [
      {
       "h": "Open and split",
       "p": [
        "<b>Ctrl+`</b> (the key above Tab) toggles the terminal. The + icon adds a new one, the split icon shows two side by side."
       ]
      },
      {
       "h": "Useful commands",
       "p": [
        "<b>pwd</b> shows where you are. <b>ls</b> lists files. <b>cd folder</b> moves in. <b>clear</b> cleans the screen.",
        "<b>pip install requests</b> adds a package (with the venv on)."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Press Ctrl+` and run pwd",
        "why": "You should see: It prints the path of vsg-practice."
       },
       {
        "do": "Run ls",
        "why": "You should see: You see hello.py."
       },
       {
        "do": "Run python3 hello.py",
        "why": "You should see: It prints your total."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Terminal opened with Ctrl+`  [ ] pwd printed my folder  [ ] I ran my script from the terminal"
     },
     "turn": {
      "q": "Which command shows the folder you are in? Three letters.",
      "a": [
       "pwd"
      ],
      "hint": "Print working directory.",
      "sol": "pwd."
     },
     "field": {
      "client": "Terminal",
      "ask": "Clients email you a one-line command to run. You must be comfortable at the prompt."
     },
     "explain": "Say it out loud in your own words: The built-in terminal.",
     "quiz": [
      {
       "q": "Toggle terminal:",
       "o": [
        "Ctrl+`",
        "Cmd+Z",
        "Cmd+T",
        "Cmd+N"
       ],
       "a": 0,
       "why": "Control and backtick."
      },
      {
       "q": "ls does...",
       "o": [
        "Lists files",
        "Deletes",
        "Lists users",
        "Logs out"
       ],
       "a": 0,
       "why": "List."
      },
      {
       "q": "pip install adds...",
       "o": [
        "A Python package",
        "A VS Code theme",
        "A branch",
        "A tab"
       ],
       "a": 0,
       "why": "Package installer."
      },
      {
       "q": "cd moves you...",
       "o": [
        "Into a folder",
        "Out of Mac",
        "To GitHub",
        "To the bottom"
       ],
       "a": 0,
       "why": "Change directory."
      },
      {
       "q": "Why use the built-in terminal?",
       "o": [
        "Opens in your project folder",
        "It is the only terminal",
        "Free coins",
        "It is faster than Python"
       ],
       "a": 0,
       "why": "No hunting for the right folder."
      }
     ],
     "best": {
      "t": "VS Code docs · Integrated Terminal",
      "u": "https://code.visualstudio.com/docs/terminal/basics",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "Yn7JrZ1rb2w",
       "end": 200,
       "t": "Terminal Tips in VS Code",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.2_3",
     "cards": [
      [
       "Terminal",
       "Text window for commands."
      ],
      [
       "pip",
       "Python package installer."
      ]
     ]
    }
   ]
  },
  {
   "id": "custom",
   "title": "Make VS Code yours: extensions, settings, Claude Code",
   "lanes": [
    "S"
   ],
   "sum": "Useful extensions, settings and sync, and Claude Code inside VS Code.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Useful extensions, settings and sync, and Claude Code inside VS Code."
     ]
    }
   ],
   "terms": [
    [
     "Extension",
     "An add-on that gives VS Code new features."
    ],
    [
     "Settings Sync",
     "Saves your settings and extensions to your account so a new Mac matches."
    ],
    [
     "Claude Code",
     "Anthropic's coding agent, which has a VS Code extension."
    ]
   ],
   "fde": "Your editor setup is part of your toolkit. The same setup on every machine means you are never stuck.",
   "res": [
    {
     "t": "VS Code docs · Extensions",
     "u": "https://code.visualstudio.com/docs/configure/extensions/extension-marketplace",
     "s": "code.visualstudio.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Extensions view:",
     "o": [
      "Cmd+Shift+X",
      "Cmd+Shift+F",
      "Cmd+B",
      "Cmd+J"
     ],
     "a": 0,
     "why": "X."
    },
    {
     "q": "Check before installing:",
     "o": [
      "Publisher and installs",
      "Color",
      "Name length",
      "Icon"
     ],
     "a": 0,
     "why": "Trust signals."
    },
    {
     "q": "Open Settings:",
     "o": [
      "Cmd+,",
      "Cmd+.",
      "Cmd+;",
      "Cmd+'"
     ],
     "a": 0,
     "why": "Cmd and comma."
    },
    {
     "q": "Settings Sync saves...",
     "o": [
      "Settings and extensions",
      "Your Python files",
      "Passwords",
      "Photos"
     ],
     "a": 0,
     "why": "Config, not code."
    }
   ],
   "teach": "Explain in 5 sentences what an extension is and one you trust.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Extensions worth having",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Tooling",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "Extensions add features, but each one is code you let run on your Mac. Pick a few good ones, from verified publishers.",
     "learn": [
      {
       "h": "Install",
       "p": [
        "<b>Cmd+Shift+X</b> opens Extensions. Search, check the publisher shows a blue verified badge, read the install count, and click Install."
       ]
      },
      {
       "h": "Starter list",
       "p": [
        "<b>Python</b> and <b>Pylance</b> (Microsoft) for Python. <b>GitHub Pull Requests</b> (GitHub) to review PRs inside VS Code. <b>Claude Code</b> (Anthropic).",
        "Do not install ten extensions at once. Add one when you feel a need."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Press Cmd+Shift+X and search Python",
        "why": "You should see: The Microsoft Python extension shows."
       },
       {
        "do": "Check the publisher and install count, then install it if you have not",
        "why": "You should see: It says Installed."
       },
       {
        "do": "Search \"GitHub Pull Requests\" and read its page without installing",
        "why": "You should see: You can see publisher GitHub."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I opened Extensions  [ ] I checked a publisher  [ ] Python extension is installed"
     },
     "turn": {
      "q": "What shortcut opens Extensions? Type like Cmd+Shift+X.",
      "a": [
       "cmd+shift+x",
       "command+shift+x"
      ],
      "hint": "X for eXtensions.",
      "sol": "Cmd+Shift+X."
     },
     "field": {
      "client": "Security",
      "ask": "Clients care that your tools are trusted. Only verified publishers."
     },
     "explain": "Say it out loud in your own words: Extensions worth having.",
     "quiz": [
      {
       "q": "Extensions view:",
       "o": [
        "Cmd+Shift+X",
        "Cmd+Shift+F",
        "Cmd+B",
        "Cmd+J"
       ],
       "a": 0,
       "why": "X."
      },
      {
       "q": "Check before installing:",
       "o": [
        "Publisher and installs",
        "Color",
        "Name length",
        "Icon"
       ],
       "a": 0,
       "why": "Trust signals."
      },
      {
       "q": "Which is Microsoft's Python tool?",
       "o": [
        "Pylance",
        "Photoshop",
        "Docker",
        "Zoom"
       ],
       "a": 0,
       "why": "Pylance plus Python."
      },
      {
       "q": "Too many extensions can...",
       "o": [
        "Slow VS Code",
        "Fix bugs",
        "Save money",
        "Nothing"
       ],
       "a": 0,
       "why": "Keep it light."
      },
      {
       "q": "Extensions are...",
       "o": [
        "Code that runs on your Mac",
        "Just themes",
        "Videos",
        "Passwords"
       ],
       "a": 0,
       "why": "Treat with care."
      }
     ],
     "best": {
      "t": "VS Code docs · Extension Marketplace",
      "u": "https://code.visualstudio.com/docs/configure/extensions/extension-marketplace",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "D2cwvpJSBX4",
       "start": 91,
       "end": 149,
       "t": "Getting Started with Python in VS Code (Official Video)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.3_1",
     "cards": [
      [
       "Extension",
       "Add-on for VS Code."
      ],
      [
       "Verified publisher",
       "Blue check by a known company."
      ]
     ]
    },
    {
     "id": "3-2",
     "t": "Settings, shortcuts and Settings Sync",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Customizing",
     "lanes": [
      "S"
     ],
     "mins": 15,
     "why": "You will get a new laptop someday. Settings Sync means your VS Code looks and works the same in a minute.",
     "learn": [
      {
       "h": "Settings",
       "p": [
        "<b>Cmd+,</b> opens Settings. Search for \"font size\" or \"format on save\". Changes save by themselves.",
        "<b>Cmd+K Cmd+S</b> opens the Keyboard Shortcuts editor."
       ]
      },
      {
       "h": "Sync",
       "p": [
        "Command Palette > <b>Settings Sync: Turn On</b>, then sign in with GitHub. Your settings, shortcuts and extensions follow you."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Press Cmd+, and search format on save, turn it on",
        "why": "You should see: The checkbox is ticked."
       },
       {
        "do": "Press Cmd+K then Cmd+S",
        "why": "You should see: The Keyboard Shortcuts editor opens."
       },
       {
        "do": "Run Settings Sync: Turn On from the palette and sign in with GitHub",
        "why": "You should see: It says Settings Sync is on."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Format on save is on  [ ] I opened the shortcuts editor  [ ] Settings Sync is on"
     },
     "turn": {
      "q": "Which shortcut opens Settings on a Mac? Type it.",
      "a": [
       "cmd+,",
       "command+,"
      ],
      "hint": "Cmd and a comma.",
      "sol": "Cmd+,"
     },
     "field": {
      "client": "Efficiency",
      "ask": "Same setup on every machine means you can start on a client laptop fast."
     },
     "explain": "Say it out loud in your own words: Settings, shortcuts and Settings Sync.",
     "quiz": [
      {
       "q": "Open Settings:",
       "o": [
        "Cmd+,",
        "Cmd+.",
        "Cmd+;",
        "Cmd+'"
       ],
       "a": 0,
       "why": "Cmd and comma."
      },
      {
       "q": "Settings Sync saves...",
       "o": [
        "Settings and extensions",
        "Your Python files",
        "Passwords",
        "Photos"
       ],
       "a": 0,
       "why": "Config, not code."
      },
      {
       "q": "Sign in to Sync with...",
       "o": [
        "GitHub or Microsoft",
        "Gmail only",
        "Nothing",
        "Apple Music"
       ],
       "a": 0,
       "why": "Either account."
      },
      {
       "q": "Format on save...",
       "o": [
        "Cleans code when you save",
        "Deletes files",
        "Commits",
        "Syncs"
       ],
       "a": 0,
       "why": "Tidy code."
      },
      {
       "q": "Why sync?",
       "o": [
        "New Mac in minutes",
        "More storage",
        "Faster internet",
        "Free apps"
       ],
       "a": 0,
       "why": "Same setup."
      }
     ],
     "best": {
      "t": "VS Code docs · Settings Sync",
      "u": "https://code.visualstudio.com/docs/configure/settings-sync",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.3_2",
     "cards": [
      [
       "Settings Sync",
       "Keeps settings in your account."
      ]
     ]
    },
    {
     "id": "3-3",
     "t": "Claude Code in VS Code",
     "tags": [
      "FDE"
     ],
     "skill": "Working with Claude",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Claude Code can read your project, suggest changes and show them as a diff you approve. You stay in charge of what lands in the file.",
     "learn": [
      {
       "h": "Install",
       "p": [
        "Open Extensions (Cmd+Shift+X), search for Claude Code, check that the publisher is Anthropic, and install. Follow the sign-in it shows."
       ]
      },
      {
       "h": "Use it safely",
       "p": [
        "Ask for one small change at a time and read the <b>diff</b> (the before and after) before you accept.",
        "Never paste keys or client secrets into a prompt. Commit before a big change so you can undo it."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Install the Claude Code extension and sign in",
        "why": "You should see: Its icon shows in the editor or sidebar."
       },
       {
        "do": "Open vsg-practice and ask it to add a comment to hello.py explaining the loop",
        "why": "You should see: A diff appears."
       },
       {
        "do": "Read the diff before accepting",
        "why": "You should see: You can say what changed."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Extension is installed from Anthropic  [ ] I asked for a small change  [ ] I read the diff first"
     },
     "turn": {
      "q": "What do you call the before-and-after view of a change? One word.",
      "a": [
       "diff"
      ],
      "hint": "Short for difference.",
      "sol": "A diff."
     },
     "field": {
      "client": "AI work",
      "ask": "FDEs ship with Claude. Reading diffs before accepting is what separates safe from sloppy."
     },
     "explain": "Say it out loud in your own words: Claude Code in VS Code.",
     "quiz": [
      {
       "q": "Before accepting a change you...",
       "o": [
        "Read the diff",
        "Click blindly",
        "Delete it",
        "Share it"
       ],
       "a": 0,
       "why": "Review."
      },
      {
       "q": "Never paste into a prompt:",
       "o": [
        "Keys and secrets",
        "A question",
        "A file name",
        "A comment"
       ],
       "a": 0,
       "why": "Secrets leak."
      },
      {
       "q": "Who publishes Claude Code?",
       "o": [
        "Anthropic",
        "Google",
        "A stranger",
        "Apple"
       ],
       "a": 0,
       "why": "Check publisher."
      },
      {
       "q": "Commit before a big change so you can...",
       "o": [
        "Undo it",
        "Print it",
        "Delete Git",
        "Sync"
       ],
       "a": 0,
       "why": "Safety net."
      },
      {
       "q": "Best prompt size:",
       "o": [
        "One small change",
        "Whole rewrite",
        "Nothing",
        "Ten files"
       ],
       "a": 0,
       "why": "Small steps."
      }
     ],
     "best": {
      "t": "Claude Code docs · Use Claude Code in VS Code",
      "u": "https://code.claude.com/docs/en/vs-code",
      "by": "Anthropic",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.3_3",
     "cards": [
      [
       "Diff",
       "Before and after view."
      ],
      [
       "Claude Code",
       "Anthropic coding agent."
      ]
     ]
    }
   ]
  },
  {
   "id": "repo",
   "title": "Part 2 · GitHub: read a repo page",
   "lanes": [
    "I"
   ],
   "sum": "What everything on a GitHub repo page means: Code, commits, branches, Issues, pull requests, Actions, README, .gitignore, forks and stars.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "What everything on a GitHub repo page means: Code, commits, branches, Issues, pull requests, Actions, README, .gitignore, forks and stars."
     ]
    }
   ],
   "terms": [
    [
     "Repository",
     "A project folder with its full history, stored on GitHub."
    ],
    [
     "Commit",
     "A saved snapshot with a message."
    ],
    [
     "Branch",
     "A separate line of work."
    ],
    [
     "README",
     "The front page of a repo."
    ],
    [
     "Fork",
     "Your own copy of someone else's repo."
    ]
   ],
   "fde": "Clients and employers read your repo like a resume. Know every tab and what it says about you.",
   "res": [
    {
     "t": "GitHub Docs · About repositories",
     "u": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories",
     "s": "docs.github.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A commit is...",
     "o": [
      "A saved snapshot",
      "A branch",
      "A file",
      "A tab"
     ],
     "a": 0,
     "why": "Snapshot with a message."
    },
    {
     "q": "The default branch is usually...",
     "o": [
      "main",
      "top",
      "root",
      "first"
     ],
     "a": 0,
     "why": "main."
    },
    {
     "q": "A pull request is...",
     "o": [
      "A request to merge a branch",
      "A download",
      "A bug",
      "A fork"
     ],
     "a": 0,
     "why": "Review then merge."
    },
    {
     "q": "Actions run...",
     "o": [
      "Automatic checks",
      "Photos",
      "Emails",
      "Games"
     ],
     "a": 0,
     "why": "Workflows."
    }
   ],
   "teach": "Explain in 5 sentences what a repository is and what its README is for.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Your account and the repo page",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "GitHub basics",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "Everything you build will live on GitHub, including these trainers. The repo page is the front door. Learn what you are looking at.",
     "learn": [
      {
       "h": "The top of a repo",
       "p": [
        "You see <b>owner/name</b>, then tabs: <b>Code</b>, <b>Issues</b>, <b>Pull requests</b>, <b>Actions</b>, <b>Settings</b>.",
        "The green <b>Code</b> button gives the clone link. Below is the file list, and below that the <b>README</b> shows."
       ]
      },
      {
       "h": "Commits and branches",
       "p": [
        "A <b>commit</b> (a saved snapshot with a message) shows in the history. The <b>branch</b> dropdown (usually main) shows which line of work you are viewing."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Go to github.com/jewlzworld11 and open MASTER-Trainer",
        "why": "You should see: You see the file list."
       },
       {
        "do": "Click the branch dropdown and the commits link",
        "why": "You should see: You see main and a list of commits."
       },
       {
        "do": "Open any file and click History",
        "why": "You should see: You see who changed it and when."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I found the Code tab and the clone button  [ ] I saw the branch dropdown  [ ] I opened a file's History"
     },
     "turn": {
      "q": "What is the default branch usually called? One word.",
      "a": [
       "main"
      ],
      "hint": "Not master anymore.",
      "sol": "main."
     },
     "field": {
      "client": "Portfolio",
      "ask": "Hiring managers click your repos. A clear front page matters."
     },
     "explain": "Say it out loud in your own words: Your account and the repo page.",
     "quiz": [
      {
       "q": "A commit is...",
       "o": [
        "A saved snapshot",
        "A branch",
        "A file",
        "A tab"
       ],
       "a": 0,
       "why": "Snapshot with a message."
      },
      {
       "q": "The default branch is usually...",
       "o": [
        "main",
        "top",
        "root",
        "first"
       ],
       "a": 0,
       "why": "main."
      },
      {
       "q": "The green Code button gives...",
       "o": [
        "The clone link",
        "A video",
        "A theme",
        "A bill"
       ],
       "a": 0,
       "why": "Clone URL."
      },
      {
       "q": "README shows...",
       "o": [
        "Under the file list",
        "In Settings",
        "In Actions",
        "Nowhere"
       ],
       "a": 0,
       "why": "It renders on the front page."
      },
      {
       "q": "History shows...",
       "o": [
        "Who changed a file",
        "Your bank",
        "Your Python",
        "Your battery"
       ],
       "a": 0,
       "why": "Commits to that file."
      }
     ],
     "best": {
      "t": "GitHub Docs · About repositories",
      "u": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "-RZ03WHqkaY",
       "start": 56,
       "end": 169,
       "t": "How to create your first GitHub repository: A beginner's guide | Tutorial",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.4_1",
     "cards": [
      [
       "Repository",
       "Project plus history."
      ],
      [
       "Commit",
       "Snapshot."
      ],
      [
       "Branch",
       "Line of work."
      ]
     ]
    },
    {
     "id": "4-2",
     "t": "Issues, pull requests and Actions tabs",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "GitHub basics",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "The tabs after Code are how teams talk and check work. You will use all three on client projects.",
     "learn": [
      {
       "h": "Three tabs",
       "p": [
        "<b>Issues</b> are to-do items and bug reports. <b>Pull requests</b> (a request to merge one branch into another) are where code gets reviewed.",
        "<b>Actions</b> run automatic checks, like tests, whenever code is pushed."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Open the Pull requests tab on MASTER-Trainer and click Closed",
        "why": "You should see: You see your merged PRs."
       },
       {
        "do": "Open one PR and find the Files changed tab",
        "why": "You should see: You see green and red lines."
       },
       {
        "do": "Open the Actions tab",
        "why": "You should see: You see workflow runs or a note that none exist."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I found a merged PR  [ ] I saw Files changed  [ ] I opened Actions"
     },
     "turn": {
      "q": "Which tab lists to-dos and bug reports? One word.",
      "a": [
       "issues"
      ],
      "hint": "Plural.",
      "sol": "Issues."
     },
     "field": {
      "client": "Teamwork",
      "ask": "Issues and PRs are the paper trail clients ask for."
     },
     "explain": "Say it out loud in your own words: Issues, pull requests and Actions tabs.",
     "quiz": [
      {
       "q": "A pull request is...",
       "o": [
        "A request to merge a branch",
        "A download",
        "A bug",
        "A fork"
       ],
       "a": 0,
       "why": "Review then merge."
      },
      {
       "q": "Actions run...",
       "o": [
        "Automatic checks",
        "Photos",
        "Emails",
        "Games"
       ],
       "a": 0,
       "why": "Workflows."
      },
      {
       "q": "Files changed shows...",
       "o": [
        "The diff",
        "Settings",
        "Stars",
        "Forks"
       ],
       "a": 0,
       "why": "Green adds, red removes."
      },
      {
       "q": "Issues are used for...",
       "o": [
        "Bugs and to-dos",
        "Billing",
        "Music",
        "Themes"
       ],
       "a": 0,
       "why": "Tracking work."
      },
      {
       "q": "Closed PRs include...",
       "o": [
        "Merged ones",
        "Only deleted",
        "Only forks",
        "Nothing"
       ],
       "a": 0,
       "why": "Merged PRs are closed."
      }
     ],
     "best": {
      "t": "GitHub Docs · Quickstart for GitHub Issues",
      "u": "https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/quickstart",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "-RZ03WHqkaY",
       "start": 397,
       "end": 511,
       "t": "How to create your first GitHub repository: A beginner's guide | Tutorial",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.4_2",
     "cards": [
      [
       "Pull request",
       "Ask to merge."
      ],
      [
       "Actions",
       "Automatic checks."
      ]
     ]
    },
    {
     "id": "4-3",
     "t": "README, .gitignore, forks and stars",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "GitHub basics",
     "lanes": [
      "I"
     ],
     "mins": 15,
     "why": "These small things signal care. A README explains the project, .gitignore keeps junk and secrets out, forks copy others' work, stars bookmark it.",
     "learn": [
      {
       "h": "README and .gitignore",
       "p": [
        "The <b>README.md</b> is written in Markdown (simple text with # for headings). It says what the project is and how to run it.",
        "<b>.gitignore</b> lists files Git must never upload: .venv, .env (secrets), .DS_Store (a Mac junk file)."
       ]
      },
      {
       "h": "Fork and star",
       "p": [
        "A <b>fork</b> is your own copy of someone's repo, so you can change it freely. A <b>star</b> bookmarks a repo."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "In vsg-practice create README.md with a # heading and one sentence",
        "why": "You should see: The file shows in the Explorer."
       },
       {
        "do": "Create .gitignore with three lines: .venv, .env and .DS_Store",
        "why": "You should see: The file is saved."
       },
       {
        "do": "On github.com star one repo you like",
        "why": "You should see: The star is filled in."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] README.md exists  [ ] .gitignore lists .venv and .env  [ ] I starred a repo"
     },
     "turn": {
      "q": "Which file keeps secrets and .venv out of GitHub? Include the dot.",
      "a": [
       ".gitignore"
      ],
      "hint": "It starts with a dot.",
      "sol": ".gitignore."
     },
     "field": {
      "client": "Security",
      "ask": "A leaked key in a public repo is a client emergency. .gitignore prevents it."
     },
     "explain": "Say it out loud in your own words: README, .gitignore, forks and stars.",
     "quiz": [
      {
       "q": "Markdown headings use...",
       "o": [
        "#",
        "@",
        "$",
        "%"
       ],
       "a": 0,
       "why": "Hash."
      },
      {
       "q": ".env usually holds...",
       "o": [
        "Secrets",
        "Photos",
        "Fonts",
        "Videos"
       ],
       "a": 0,
       "why": "Never commit it."
      },
      {
       "q": "A fork is...",
       "o": [
        "Your copy of a repo",
        "A bug",
        "A tab",
        "A branch only"
       ],
       "a": 0,
       "why": "Copy under your account."
      },
      {
       "q": ".DS_Store is...",
       "o": [
        "Mac junk file",
        "A key",
        "A theme",
        "A repo"
       ],
       "a": 0,
       "why": "Ignore it."
      },
      {
       "q": "A star...",
       "o": [
        "Bookmarks a repo",
        "Deletes",
        "Merges",
        "Pays"
       ],
       "a": 0,
       "why": "Bookmark."
      }
     ],
     "best": {
      "t": "GitHub Docs · Ignoring files",
      "u": "https://docs.github.com/en/get-started/git-basics/ignoring-files",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "-RZ03WHqkaY",
       "start": 243,
       "end": 397,
       "t": "How to create your first GitHub repository: A beginner's guide | Tutorial",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.4_3",
     "cards": [
      [
       "README",
       "Front page of a repo."
      ],
      [
       ".gitignore",
       "Never upload list."
      ],
      [
       "Fork",
       "Your copy."
      ]
     ]
    }
   ]
  },
  {
   "id": "git",
   "title": "Git basics: commit, push, pull, branch, merge",
   "lanes": [
    "I"
   ],
   "sum": "The core loop of Git, and how to fix a merge conflict.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "The core loop of Git, and how to fix a merge conflict."
     ]
    }
   ],
   "terms": [
    [
     "Git",
     "The tool on your Mac that tracks changes."
    ],
    [
     "GitHub",
     "The website that stores Git repos."
    ],
    [
     "Push",
     "Send your commits to GitHub."
    ],
    [
     "Pull",
     "Bring GitHub's changes to your Mac."
    ],
    [
     "Merge conflict",
     "Two changes to the same lines that Git cannot combine alone."
    ]
   ],
   "fde": "Every client project lives in Git. This loop is daily work.",
   "res": [
    {
     "t": "GitHub Docs · About Git",
     "u": "https://docs.github.com/en/get-started/using-git/about-git",
     "s": "docs.github.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Git is...",
     "o": [
      "A tool on your Mac",
      "A website",
      "A browser",
      "A phone"
     ],
     "a": 0,
     "why": "GitHub is the website."
    },
    {
     "q": "git commit -m does...",
     "o": [
      "Saves with a message",
      "Uploads",
      "Deletes",
      "Pulls"
     ],
     "a": 0,
     "why": "Local save."
    },
    {
     "q": "Push...",
     "o": [
      "Uploads commits",
      "Downloads",
      "Deletes",
      "Hides"
     ],
     "a": 0,
     "why": "Up."
    },
    {
     "q": "Pull...",
     "o": [
      "Downloads changes",
      "Uploads",
      "Merges the world",
      "Deletes"
     ],
     "a": 0,
     "why": "Down."
    }
   ],
   "teach": "Explain in 5 sentences the difference between Git and GitHub.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Git vs GitHub, and your first commit",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Git",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Git is the tool, GitHub is the website. A commit is a save point you can return to. Commit small and often.",
     "learn": [
      {
       "h": "The loop",
       "p": [
        "<b>Stage</b> (pick which changes go in) then <b>commit</b> (save them with a message). Messages say what and why, like \"Add gradebook totals\"."
       ]
      },
      {
       "h": "In the terminal",
       "p": [
        "<b>git init</b> starts a repo. <b>git status</b> shows changes. <b>git add .</b> stages. <b>git commit -m \"message\"</b> saves."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "In vsg-practice terminal run git init",
        "why": "You should see: It says Initialized empty Git repository."
       },
       {
        "do": "Run git add . then git commit -m \"First commit\"",
        "why": "You should see: It lists the files committed."
       },
       {
        "do": "Run git log --oneline",
        "why": "You should see: You see your commit."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] git init worked  [ ] First commit is saved  [ ] git log shows it"
     },
     "turn": {
      "q": "Which command stages all changes? Type it.",
      "a": [
       "git add .",
       "git add -a",
       "git add --all"
      ],
      "hint": "git then add.",
      "sol": "git add ."
     },
     "field": {
      "client": "Version control",
      "ask": "Clients expect history. Small commits make mistakes easy to undo."
     },
     "explain": "Say it out loud in your own words: Git vs GitHub, and your first commit.",
     "quiz": [
      {
       "q": "Git is...",
       "o": [
        "A tool on your Mac",
        "A website",
        "A browser",
        "A phone"
       ],
       "a": 0,
       "why": "GitHub is the website."
      },
      {
       "q": "git commit -m does...",
       "o": [
        "Saves with a message",
        "Uploads",
        "Deletes",
        "Pulls"
       ],
       "a": 0,
       "why": "Local save."
      },
      {
       "q": "git status shows...",
       "o": [
        "What changed",
        "Weather",
        "Time",
        "Branches only"
       ],
       "a": 0,
       "why": "Changed files."
      },
      {
       "q": "Good message:",
       "o": [
        "Add gradebook totals",
        "stuff",
        "asdf",
        "fix"
       ],
       "a": 0,
       "why": "Say what."
      },
      {
       "q": "Staging means...",
       "o": [
        "Choose what goes in the commit",
        "Upload",
        "Delete",
        "Merge"
       ],
       "a": 0,
       "why": "Pick changes."
      }
     ],
     "best": {
      "t": "GitHub Docs · About Git",
      "u": "https://docs.github.com/en/get-started/using-git/about-git",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "i_23KUAEtUM",
       "start": 35,
       "end": 130,
       "t": "Using Git with Visual Studio Code (Official Beginner Tutorial)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.5_1",
     "cards": [
      [
       "Stage",
       "Pick changes."
      ],
      [
       "Commit",
       "Save with a message."
      ]
     ]
    },
    {
     "id": "5-2",
     "t": "Clone, push and pull",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Git",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Your work lives in two places: your Mac and GitHub. Push sends it up, pull brings it down, clone copies a whole repo.",
     "learn": [
      {
       "h": "Three verbs",
       "p": [
        "<b>clone</b> downloads a repo. <b>push</b> uploads your new commits. <b>pull</b> downloads others' new commits.",
        "The link between them is called the <b>remote</b>, usually named <b>origin</b>."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Make a new empty public repo on github.com named vsg-practice (no README)",
        "why": "You should see: The empty repo page shows setup commands."
       },
       {
        "do": "In the terminal run the two lines it shows: git remote add origin ... and git push -u origin main",
        "why": "You should see: Your files appear on GitHub."
       },
       {
        "do": "Edit README on github.com, then run git pull",
        "why": "You should see: Your Mac gets the change."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Repo exists on GitHub  [ ] Push worked  [ ] Pull brought the change"
     },
     "turn": {
      "q": "Which command uploads commits to GitHub? Type it with the word.",
      "a": [
       "git push",
       "push"
      ],
      "hint": "The opposite of pull.",
      "sol": "git push."
     },
     "field": {
      "client": "Sharing",
      "ask": "Clients and teammates only see what you pushed."
     },
     "explain": "Say it out loud in your own words: Clone, push and pull.",
     "quiz": [
      {
       "q": "Push...",
       "o": [
        "Uploads commits",
        "Downloads",
        "Deletes",
        "Hides"
       ],
       "a": 0,
       "why": "Up."
      },
      {
       "q": "Pull...",
       "o": [
        "Downloads changes",
        "Uploads",
        "Merges the world",
        "Deletes"
       ],
       "a": 0,
       "why": "Down."
      },
      {
       "q": "Clone...",
       "o": [
        "Copies a repo to your Mac",
        "Deletes",
        "Stars",
        "Forks"
       ],
       "a": 0,
       "why": "Download whole repo."
      },
      {
       "q": "origin is...",
       "o": [
        "The usual remote name",
        "A branch",
        "A file",
        "A tab"
       ],
       "a": 0,
       "why": "Default remote."
      },
      {
       "q": "Where does unpushed work live?",
       "o": [
        "Only on your Mac",
        "On GitHub",
        "Nowhere",
        "Everywhere"
       ],
       "a": 0,
       "why": "Push to back it up."
      }
     ],
     "best": {
      "t": "GitHub Docs · About remote repositories",
      "u": "https://docs.github.com/en/get-started/git-basics/about-remote-repositories",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "i_23KUAEtUM",
       "start": 300,
       "end": 380,
       "t": "Using Git with Visual Studio Code (Official Beginner Tutorial)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.5_2",
     "cards": [
      [
       "Remote",
       "Link to GitHub."
      ],
      [
       "origin",
       "Usual remote name."
      ]
     ]
    },
    {
     "id": "5-3",
     "t": "Branches and merging",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Git",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "You never test an idea on main. A branch is a safe side copy. When it works you merge it back.",
     "learn": [
      {
       "h": "Branch flow",
       "p": [
        "<b>git switch -c add-notes</b> makes and enters a branch. Commit there. <b>git switch main</b> goes back. <b>git merge add-notes</b> brings the work in."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Run git switch -c add-notes",
        "why": "You should see: Status bar shows add-notes."
       },
       {
        "do": "Edit README, commit it",
        "why": "You should see: The commit is on add-notes."
       },
       {
        "do": "Run git switch main then git merge add-notes",
        "why": "You should see: README on main has your change."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I made a branch  [ ] I committed on it  [ ] I merged it into main"
     },
     "turn": {
      "q": "Which command makes a new branch and switches to it? Type the whole start: git switch ...",
      "a": [
       "git switch -c",
       "git checkout -b"
      ],
      "hint": "Use -c.",
      "sol": "git switch -c name."
     },
     "field": {
      "client": "Safety",
      "ask": "Branches let you try ideas without risking the working version."
     },
     "explain": "Say it out loud in your own words: Branches and merging.",
     "quiz": [
      {
       "q": "A branch is...",
       "o": [
        "A side line of work",
        "A file",
        "A repo",
        "A tab"
       ],
       "a": 0,
       "why": "Safe copy."
      },
      {
       "q": "merge does...",
       "o": [
        "Combines branches",
        "Deletes",
        "Pushes",
        "Stars"
       ],
       "a": 0,
       "why": "Combine."
      },
      {
       "q": "Never test on...",
       "o": [
        "main",
        "a branch",
        "a fork",
        "a clone"
       ],
       "a": 0,
       "why": "Keep main working."
      },
      {
       "q": "git switch main...",
       "o": [
        "Returns to main",
        "Merges",
        "Deletes main",
        "Pushes"
       ],
       "a": 0,
       "why": "Change branch."
      },
      {
       "q": "Status bar shows...",
       "o": [
        "Current branch",
        "Weather",
        "Time",
        "Stars"
       ],
       "a": 0,
       "why": "Bottom left."
      }
     ],
     "best": {
      "t": "GitHub Docs · Creating and deleting branches",
      "u": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-and-deleting-branches-within-your-repository",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "i_23KUAEtUM",
       "start": 130,
       "end": 300,
       "t": "Using Git with Visual Studio Code (Official Beginner Tutorial)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.5_3",
     "cards": [
      [
       "Branch",
       "Side line."
      ],
      [
       "Merge",
       "Combine."
      ]
     ]
    },
    {
     "id": "5-4",
     "t": "Fix a merge conflict",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Git",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Two people changed the same line. Git cannot choose, so it asks you. It looks scary the first time, but it is just a choice.",
     "learn": [
      {
       "h": "What it looks like",
       "p": [
        "Git marks the file with <b>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</b> (your version), <b>=======</b> and <b>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</b> (the other version).",
        "VS Code shows buttons above it: <b>Accept Current</b>, <b>Accept Incoming</b>, <b>Accept Both</b>. Pick, save, stage and commit."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "On branch add-notes edit line 1 of README one way and commit; on main edit the same line another way and commit",
        "why": "You should see: Two different versions of line 1."
       },
       {
        "do": "Run git merge add-notes on main",
        "why": "You should see: Git says CONFLICT."
       },
       {
        "do": "In VS Code pick Accept Both, save, git add ., git commit",
        "why": "You should see: The conflict is gone."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I saw conflict markers  [ ] I chose a version  [ ] I committed the fix"
     },
     "turn": {
      "q": "Which button keeps both sets of changes? Type its name.",
      "a": [
       "accept both",
       "accept both changes"
      ],
      "hint": "It has both in the name.",
      "sol": "Accept Both Changes."
     },
     "field": {
      "client": "Teamwork",
      "ask": "Conflicts are normal on teams. Fixing them calmly is a skill."
     },
     "explain": "Say it out loud in your own words: Fix a merge conflict.",
     "quiz": [
      {
       "q": "A conflict happens when...",
       "o": [
        "Same lines changed twice",
        "Wi-Fi drops",
        "You commit",
        "You push"
       ],
       "a": 0,
       "why": "Git cannot choose."
      },
      {
       "q": "Markers start with...",
       "o": [
        "<<<<<<<",
        "#####",
        "$$$$",
        "@@@@"
       ],
       "a": 0,
       "why": "Seven less-than signs."
      },
      {
       "q": "After fixing you...",
       "o": [
        "Save, stage and commit",
        "Delete the repo",
        "Do nothing",
        "Fork"
       ],
       "a": 0,
       "why": "Finish the merge."
      },
      {
       "q": "Accept Incoming keeps...",
       "o": [
        "The other version",
        "Yours",
        "Neither",
        "Both"
       ],
       "a": 0,
       "why": "Their side."
      },
      {
       "q": "Conflicts are...",
       "o": [
        "Normal on teams",
        "A virus",
        "Rare",
        "Illegal"
       ],
       "a": 0,
       "why": "Everyone gets them."
      }
     ],
     "best": {
      "t": "GitHub Docs · About merge conflicts",
      "u": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "HosPml1qkrg",
       "start": 30,
       "end": 214,
       "t": "The EXTREMELY helpful guide to merge conflicts",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.5_4",
     "cards": [
      [
       "Merge conflict",
       "Two edits Git cannot combine."
      ]
     ]
    }
   ]
  },
  {
   "id": "vsgit",
   "title": "GitHub inside VS Code: Source Control and pull requests",
   "lanes": [
    "I"
   ],
   "sum": "Do Git from VS Code buttons, publish to GitHub, then review and merge a pull request like the ones you merge for your trainers.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Do Git from VS Code buttons, publish to GitHub, then review and merge a pull request like the ones you merge for your trainers."
     ]
    }
   ],
   "terms": [
    [
     "Source Control",
     "The VS Code view for Git changes."
    ],
    [
     "Pull request",
     "A proposal to merge a branch."
    ],
    [
     "Review",
     "Reading changes before merging."
    ]
   ],
   "fde": "You review and merge PRs for a living on teams. This is that skill.",
   "res": [
    {
     "t": "VS Code docs · Source Control",
     "u": "https://code.visualstudio.com/docs/sourcecontrol/overview",
     "s": "code.visualstudio.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Source Control shortcut:",
     "o": [
      "Cmd+Shift+G",
      "Cmd+Shift+F",
      "Cmd+Shift+X",
      "Cmd+Shift+D"
     ],
     "a": 0,
     "why": "G."
    },
    {
     "q": "+ does...",
     "o": [
      "Stages a file",
      "Deletes",
      "Pushes",
      "Merges"
     ],
     "a": 0,
     "why": "Stage."
    },
    {
     "q": "Publish Branch...",
     "o": [
      "Sends the branch to GitHub",
      "Deletes it",
      "Merges it",
      "Renames it"
     ],
     "a": 0,
     "why": "Upload."
    },
    {
     "q": "Choose private when...",
     "o": [
      "Unsure or client code",
      "You want stars",
      "Never",
      "Always public"
     ],
     "a": 0,
     "why": "Safe default."
    }
   ],
   "teach": "Explain in 5 sentences what happens between opening a PR and merging it.",
   "lessons": [
    {
     "id": "6-1",
     "t": "The Source Control panel",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "VS Code Git",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "You can do the whole Git loop with buttons. The panel shows what changed and lets you commit in two clicks.",
     "learn": [
      {
       "h": "The panel",
       "p": [
        "<b>Cmd+Shift+G</b> opens Source Control. Changed files are listed under Changes. Click one to see a diff.",
        "Click <b>+</b> to stage, type a message, click <b>Commit</b>. The colored bars in the margin (the gutter) show added and changed lines."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Edit hello.py and open Source Control with Cmd+Shift+G",
        "why": "You should see: hello.py shows under Changes."
       },
       {
        "do": "Click the file to see the diff",
        "why": "You should see: Green and red lines show."
       },
       {
        "do": "Stage with +, write a message, click Commit",
        "why": "You should see: The Changes list empties."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I saw a diff  [ ] I staged a file  [ ] I committed with the button"
     },
     "turn": {
      "q": "Which shortcut opens Source Control? Type it.",
      "a": [
       "cmd+shift+g",
       "command+shift+g"
      ],
      "hint": "G for Git.",
      "sol": "Cmd+Shift+G."
     },
     "field": {
      "client": "Workflow",
      "ask": "Buttons are faster once you know the loop under them."
     },
     "explain": "Say it out loud in your own words: The Source Control panel.",
     "quiz": [
      {
       "q": "Source Control shortcut:",
       "o": [
        "Cmd+Shift+G",
        "Cmd+Shift+F",
        "Cmd+Shift+X",
        "Cmd+Shift+D"
       ],
       "a": 0,
       "why": "G."
      },
      {
       "q": "+ does...",
       "o": [
        "Stages a file",
        "Deletes",
        "Pushes",
        "Merges"
       ],
       "a": 0,
       "why": "Stage."
      },
      {
       "q": "Gutter bars show...",
       "o": [
        "Changed lines",
        "Errors only",
        "Stars",
        "Time"
       ],
       "a": 0,
       "why": "Margin colors."
      },
      {
       "q": "Commit button needs...",
       "o": [
        "A message",
        "A password",
        "A star",
        "A fork"
       ],
       "a": 0,
       "why": "Write one."
      },
      {
       "q": "Clicking a changed file shows...",
       "o": [
        "A diff",
        "A video",
        "Settings",
        "Nothing"
       ],
       "a": 0,
       "why": "Side by side."
      }
     ],
     "best": {
      "t": "VS Code docs · Source Control",
      "u": "https://code.visualstudio.com/docs/sourcecontrol/overview",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "i_23KUAEtUM",
       "start": 160,
       "end": 270,
       "t": "Using Git with Visual Studio Code (Official Beginner Tutorial)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.6_1",
     "cards": [
      [
       "Source Control",
       "Git view."
      ],
      [
       "Gutter",
       "Margin next to numbers."
      ]
     ]
    },
    {
     "id": "6-2",
     "t": "Publish a project to GitHub from VS Code",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "VS Code Git",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "You can go from a folder to a GitHub repo without leaving the editor.",
     "learn": [
      {
       "h": "Publish",
       "p": [
        "In Source Control click <b>Publish Branch</b> (or Publish to GitHub if the folder has no remote). Sign in, choose <b>public</b> or <b>private</b>, and confirm the files.",
        "Check .gitignore first so .venv and .env do not go up."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Make a new folder, add a file, open it in VS Code",
        "why": "You should see: The folder is open."
       },
       {
        "do": "Run Git: Initialize Repository then Publish to GitHub; choose private for this practice",
        "why": "You should see: The repo exists on github.com."
       },
       {
        "do": "Open github.com and find it",
        "why": "You should see: Your files are there."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] .gitignore checked first  [ ] Repo is on GitHub  [ ] I picked public or private on purpose"
     },
     "turn": {
      "q": "Public or private: which hides your repo from everyone but you? One word.",
      "a": [
       "private"
      ],
      "hint": "Opposite of public.",
      "sol": "Private."
     },
     "field": {
      "client": "Judgment",
      "ask": "Never publish client code or keys. Private is the safe default."
     },
     "explain": "Say it out loud in your own words: Publish a project to GitHub from VS Code.",
     "quiz": [
      {
       "q": "Publish Branch...",
       "o": [
        "Sends the branch to GitHub",
        "Deletes it",
        "Merges it",
        "Renames it"
       ],
       "a": 0,
       "why": "Upload."
      },
      {
       "q": "Choose private when...",
       "o": [
        "Unsure or client code",
        "You want stars",
        "Never",
        "Always public"
       ],
       "a": 0,
       "why": "Safe default."
      },
      {
       "q": "Check before publishing:",
       "o": [
        ".gitignore",
        "Wallpaper",
        "Tab color",
        "Font"
       ],
       "a": 0,
       "why": "No secrets."
      },
      {
       "q": "Sign in uses...",
       "o": [
        "Your GitHub account",
        "Apple ID",
        "Gmail",
        "Nothing"
       ],
       "a": 0,
       "why": "OAuth."
      },
      {
       "q": "You can publish...",
       "o": [
        "From VS Code",
        "Only from Terminal",
        "Only from GitHub",
        "Never"
       ],
       "a": 0,
       "why": "Source Control."
      }
     ],
     "best": {
      "t": "VS Code docs · Working with GitHub",
      "u": "https://code.visualstudio.com/docs/sourcecontrol/github",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "i_23KUAEtUM",
       "start": 300,
       "end": 360,
       "t": "Using Git with Visual Studio Code (Official Beginner Tutorial)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.6_2",
     "cards": [
      [
       "Publish",
       "First upload to GitHub."
      ]
     ]
    },
    {
     "id": "6-3",
     "t": "Review and merge a pull request",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Pull requests",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "This is what you do with your trainer PRs. Read the changes, check the preview, then merge. On teams, someone else must review first.",
     "learn": [
      {
       "h": "The steps",
       "p": [
        "Push your branch, open the repo, click <b>Compare &amp; pull request</b>, write a title and description and create it.",
        "On the PR open <b>Files changed</b>, read the diff, then <b>Merge pull request</b> and <b>Confirm</b>. <b>Squash</b> turns many commits into one."
       ]
      },
      {
       "h": "After merging",
       "p": [
        "Delete the branch on GitHub. On your Mac run git switch main and git pull to get the merged result."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "In vsg-practice make a branch, edit README, commit and push it",
        "why": "You should see: The branch is on GitHub."
       },
       {
        "do": "Open a pull request and read Files changed",
        "why": "You should see: You see your lines."
       },
       {
        "do": "Merge it, delete the branch, then git switch main and git pull",
        "why": "You should see: README on main has your change."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] PR opened with a description  [ ] I read the diff  [ ] Merged and pulled"
     },
     "turn": {
      "q": "Which tab shows the diff on a PR? Two words.",
      "a": [
       "files changed"
      ],
      "hint": "The changed files.",
      "sol": "Files changed."
     },
     "field": {
      "client": "Review",
      "ask": "Merge only what you have read and previewed."
     },
     "explain": "Say it out loud in your own words: Review and merge a pull request.",
     "quiz": [
      {
       "q": "Merge a PR after...",
       "o": [
        "Reading the diff",
        "Never",
        "Deleting repo",
        "Starring"
       ],
       "a": 0,
       "why": "Review."
      },
      {
       "q": "Squash merge...",
       "o": [
        "Combines commits into one",
        "Deletes branch",
        "Forks",
        "Pulls"
       ],
       "a": 0,
       "why": "One commit."
      },
      {
       "q": "After merge you run...",
       "o": [
        "git pull on main",
        "git init",
        "rm",
        "nothing"
       ],
       "a": 0,
       "why": "Sync."
      },
      {
       "q": "PR description should say...",
       "o": [
        "What and why",
        "Nothing",
        "A joke",
        "Your age"
       ],
       "a": 0,
       "why": "Help reviewers."
      },
      {
       "q": "Delete the branch because...",
       "o": [
        "It is done",
        "It is secret",
        "Git requires it",
        "Money"
       ],
       "a": 0,
       "why": "Tidy."
      }
     ],
     "best": {
      "t": "GitHub Docs · Merging a pull request",
      "u": "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/merging-a-pull-request",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "FDXSgyDGmho",
       "end": 204,
       "t": "How to merge a pull request | Introduction to GitHub",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.6_3",
     "cards": [
      [
       "Pull request",
       "Proposal to merge."
      ],
      [
       "Squash",
       "Make one commit."
      ]
     ]
    }
   ]
  },
  {
   "id": "show",
   "title": "Show it off: Pages, profile and keeping secrets safe",
   "lanes": [
    "L"
   ],
   "sum": "Publish a page, build a profile clients see, and keep secrets out of Git.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Publish a page, build a profile clients see, and keep secrets out of Git."
     ]
    }
   ],
   "terms": [
    [
     "GitHub Pages",
     "Free hosting for a static site from a repo."
    ],
    [
     "Profile README",
     "A README on your profile page."
    ],
    [
     "Secret",
     "A password or key that must never be public."
    ]
   ],
   "fde": "Your GitHub is your portfolio and your risk. Make it clean and safe.",
   "res": [
    {
     "t": "GitHub Docs · Pages quickstart",
     "u": "https://docs.github.com/en/pages/quickstart",
     "s": "docs.github.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Pages hosts...",
     "o": [
      "Static sites",
      "Databases",
      "Phones",
      "Video calls"
     ],
     "a": 0,
     "why": "HTML, CSS, JS."
    },
    {
     "q": "Start file:",
     "o": [
      "index.html",
      "home.txt",
      "main.py",
      "start.doc"
     ],
     "a": 0,
     "why": "Standard."
    },
    {
     "q": "The profile repo name is...",
     "o": [
      "Your username",
      "profile",
      "readme",
      "main"
     ],
     "a": 0,
     "why": "Special repo."
    },
    {
     "q": "Pin up to...",
     "o": [
      "6 repos",
      "1 repo",
      "100 repos",
      "0"
     ],
     "a": 0,
     "why": "Six."
    }
   ],
   "teach": "Explain in 5 sentences what a client sees when they open your GitHub profile.",
   "lessons": [
    {
     "id": "7-1",
     "t": "GitHub Pages: a live page from a repo",
     "tags": [
      "FDE"
     ],
     "skill": "Publishing",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "Pages turns a repo into a live website for free. A client link beats a screenshot.",
     "learn": [
      {
       "h": "Steps",
       "p": [
        "Put an <b>index.html</b> in the repo. In the repo go to <b>Settings > Pages</b>, choose the main branch and Save. In about a minute you get a link."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Add index.html with a heading to vsg-practice, commit and push",
        "why": "You should see: The file is on GitHub."
       },
       {
        "do": "Settings > Pages: deploy from main, root",
        "why": "You should see: A green banner gives a link."
       },
       {
        "do": "Open the link",
        "why": "You should see: You see your heading."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] index.html is pushed  [ ] Pages is on  [ ] The link opens"
     },
     "turn": {
      "q": "What file name does a site start from? Include the extension.",
      "a": [
       "index.html"
      ],
      "hint": "Starts with index.",
      "sol": "index.html."
     },
     "field": {
      "client": "Demos",
      "ask": "A live link is how you show clients a demo."
     },
     "explain": "Say it out loud in your own words: GitHub Pages: a live page from a repo.",
     "quiz": [
      {
       "q": "Pages hosts...",
       "o": [
        "Static sites",
        "Databases",
        "Phones",
        "Video calls"
       ],
       "a": 0,
       "why": "HTML, CSS, JS."
      },
      {
       "q": "Start file:",
       "o": [
        "index.html",
        "home.txt",
        "main.py",
        "start.doc"
       ],
       "a": 0,
       "why": "Standard."
      },
      {
       "q": "Settings > Pages is where...",
       "o": [
        "You turn it on",
        "You delete",
        "You merge",
        "You star"
       ],
       "a": 0,
       "why": "Enable."
      },
      {
       "q": "Takes about...",
       "o": [
        "A minute",
        "A year",
        "A day",
        "Never"
       ],
       "a": 0,
       "why": "Quick."
      },
      {
       "q": "Public repos on free Pages are...",
       "o": [
        "Public",
        "Private",
        "Secret",
        "Paid"
       ],
       "a": 0,
       "why": "Anyone can open."
      }
     ],
     "best": {
      "t": "GitHub Docs · Pages quickstart",
      "u": "https://docs.github.com/en/pages/quickstart",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "b2r9Cdvssi0",
       "end": 241,
       "t": "Getting started with GitHub Pages for beginners | Tutorial",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.7_1",
     "cards": [
      [
       "Pages",
       "Free site hosting."
      ]
     ]
    },
    {
     "id": "7-2",
     "t": "Your profile and README for employers",
     "tags": [
      "FDE"
     ],
     "skill": "Portfolio",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "Recruiters check your GitHub. A profile README, pinned repos and clear project READMEs say you are careful.",
     "learn": [
      {
       "h": "Profile README",
       "p": [
        "Create a public repo named exactly <b>your username</b>. Its README.md shows at the top of your profile. Put who you are, what you build and links."
       ]
      },
      {
       "h": "Project READMEs",
       "p": [
        "Each project: one-line summary, a screenshot, how to run it, what you learned. Pin your best six repos."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create the repo named jewlzworld11 with a README (public)",
        "why": "You should see: It appears at the top of your profile."
       },
       {
        "do": "Write 4 lines: who you are, what you build, one link",
        "why": "You should see: The profile shows them."
       },
       {
        "do": "Pin 3 repos from your profile",
        "why": "You should see: They show at the top."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Profile README is live  [ ] Three repos pinned  [ ] Each pinned repo has a summary"
     },
     "turn": {
      "q": "What must the profile repo be named? Type the rule in a few words.",
      "a": [
       "your username",
       "username",
       "same as username"
      ],
      "hint": "Match your account.",
      "sol": "Exactly your GitHub username."
     },
     "field": {
      "client": "Job hunt",
      "ask": "This is the page a hiring manager reads in ten seconds."
     },
     "explain": "Say it out loud in your own words: Your profile and README for employers.",
     "quiz": [
      {
       "q": "The profile repo name is...",
       "o": [
        "Your username",
        "profile",
        "readme",
        "main"
       ],
       "a": 0,
       "why": "Special repo."
      },
      {
       "q": "Pin up to...",
       "o": [
        "6 repos",
        "1 repo",
        "100 repos",
        "0"
       ],
       "a": 0,
       "why": "Six."
      },
      {
       "q": "A project README includes...",
       "o": [
        "How to run it",
        "Your password",
        "Nothing",
        "A joke only"
       ],
       "a": 0,
       "why": "Useful."
      },
      {
       "q": "Keep the profile...",
       "o": [
        "Clean and honest",
        "Secret",
        "Empty",
        "Angry"
       ],
       "a": 0,
       "why": "Professional."
      },
      {
       "q": "Recruiters see...",
       "o": [
        "Public repos",
        "Private repos",
        "Your Mac",
        "Your texts"
       ],
       "a": 0,
       "why": "Public only."
      }
     ],
     "best": {
      "t": "GitHub Docs · Managing your profile README",
      "u": "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "zZuqjoLEYzo",
       "start": 1449,
       "end": 1786,
       "t": "A complete beginner's guide to mastering GitHub",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.7_2",
     "cards": [
      [
       "Profile README",
       "Top of your profile."
      ]
     ]
    },
    {
     "id": "7-3",
     "t": "Keep secrets out of Git",
     "tags": [
      "FDE"
     ],
     "skill": "Security",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "An API key pushed to a public repo gets stolen in minutes. Prevention is easy: .env plus .gitignore.",
     "learn": [
      {
       "h": "The rule",
       "p": [
        "Put keys in a <b>.env</b> file, add .env to .gitignore <b>before</b> the first commit, and read it in code. Share a .env.example with fake values.",
        "If a key leaks, <b>revoke it</b> at the provider first. Deleting the commit is not enough."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create .env with FAKE_KEY=abc123 and add .env to .gitignore",
        "why": "You should see: .env is greyed out in Explorer."
       },
       {
        "do": "Run git status",
        "why": "You should see: .env is not listed."
       },
       {
        "do": "Create .env.example with FAKE_KEY=your-key-here and commit it",
        "why": "You should see: Only the example is committed."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] .env is ignored  [ ] git status does not list it  [ ] .env.example is committed"
     },
     "turn": {
      "q": "If a key leaks, what do you do first: revoke it or delete the commit? One word.",
      "a": [
       "revoke"
      ],
      "hint": "Make the key useless.",
      "sol": "Revoke it."
     },
     "field": {
      "client": "Client trust",
      "ask": "One leaked key can cost a client money. This habit is non-negotiable."
     },
     "explain": "Say it out loud in your own words: Keep secrets out of Git.",
     "quiz": [
      {
       "q": "Keys go in...",
       "o": [
        ".env",
        "README",
        "index.html",
        "a commit message"
       ],
       "a": 0,
       "why": "Ignored file."
      },
      {
       "q": "Add .env to .gitignore...",
       "o": [
        "Before the first commit",
        "Never",
        "After a leak",
        "On Fridays"
       ],
       "a": 0,
       "why": "Early."
      },
      {
       "q": "First step after a leak:",
       "o": [
        "Revoke the key",
        "Rename repo",
        "Delete GitHub",
        "Wait"
       ],
       "a": 0,
       "why": "Make it useless."
      },
      {
       "q": ".env.example has...",
       "o": [
        "Fake values",
        "Real keys",
        "Nothing",
        "Passwords"
       ],
       "a": 0,
       "why": "A template."
      },
      {
       "q": "GitHub may...",
       "o": [
        "Warn about secrets",
        "Pay you",
        "Hide it",
        "Ignore"
       ],
       "a": 0,
       "why": "Secret scanning."
      }
     ],
     "best": {
      "t": "GitHub Docs · About secret scanning",
      "u": "https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "zZuqjoLEYzo",
       "start": 945,
       "end": 1228,
       "t": "A complete beginner's guide to mastering GitHub",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.7_3",
     "cards": [
      [
       "Secret",
       "Key that must stay private."
      ],
      [
       "Revoke",
       "Turn a key off."
      ]
     ]
    }
   ]
  },
  {
   "id": "lab-py",
   "title": "Practice Lab 1 · Python mini assignments",
   "lanes": [
    "S"
   ],
   "sum": "Six small Python assignments in VS Code. Each has a starter file, a goal, hints, a checklist and a push to GitHub. Do them in a repo called practice-lab.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Six small Python assignments in VS Code. Each has a starter file, a goal, hints, a checklist and a push to GitHub. Do them in a repo called practice-lab."
     ]
    }
   ],
   "terms": [
    [
     "Function",
     "A named block of code you can run again."
    ],
    [
     "List",
     "An ordered collection of values."
    ],
    [
     "Dictionary",
     "A collection of key and value pairs."
    ],
    [
     "Exception",
     "An error you can catch and handle."
    ]
   ],
   "fde": "Python is the glue language of FDE work: data in, rule applied, result out.",
   "res": [
    {
     "t": "Python docs · The Python Tutorial",
     "u": "https://docs.python.org/3/tutorial/index.html",
     "s": "docs.python.org",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "input() returns...",
     "o": [
      "Text",
      "A number",
      "A list",
      "Nothing"
     ],
     "a": 0,
     "why": "Always text, so convert with float()."
    },
    {
     "q": "float(\"2.5\") gives...",
     "o": [
      "2.5",
      "\"2.5\"",
      "Error",
      "25"
     ],
     "a": 0,
     "why": "Text to decimal."
    },
    {
     "q": "def makes...",
     "o": [
      "A function",
      "A list",
      "A loop",
      "A file"
     ],
     "a": 0,
     "why": "Define."
    },
    {
     "q": "return...",
     "o": [
      "Gives a value back",
      "Prints",
      "Stops Python",
      "Saves"
     ],
     "a": 0,
     "why": "Output of the function."
    }
   ],
   "teach": "Explain in 5 sentences what your Gradebook script does, as if to a client.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Variables, input and a tip calculator",
     "tags": [
      "SCHOOL",
      "FDE"
     ],
     "skill": "Python basics",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Ask for a bill and a tip percent and print the total. First practice: run a file, then push it.",
     "learn": [
      {
       "h": "Starter file: tip.py",
       "p": [
        "In your practice repo create <b>tip.py</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>bill = float(input(\"Bill amount: \"))\npercent = float(input(\"Tip percent: \"))\n# TODO: compute the tip and the total\n# TODO: print both with 2 decimals\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> tip = bill * percent / 100.",
        "<b>Hint 2:</b> an f-string like f\"{total:.2f}\" prints two decimals."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create tip.py with the starter and fill in the two TODO lines",
        "why": "You should see: The file has your code."
       },
       {
        "do": "Run it from the terminal with python3 tip.py and enter 50 and 20",
        "why": "You should see: It prints a tip of 10.00 and a total of 60.00."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add tip calculator\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] tip.py runs without errors  [ ] 50 and 20 gives total 60.00  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What function reads what the user types? Type its name.",
      "a": [
       "input",
       "input()"
      ],
      "hint": "Hint 1: tip = bill * percent / 100.",
      "sol": "input()."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Variables, input and a tip calculator.",
     "quiz": [
      {
       "q": "input() returns...",
       "o": [
        "Text",
        "A number",
        "A list",
        "Nothing"
       ],
       "a": 0,
       "why": "Always text, so convert with float()."
      },
      {
       "q": "float(\"2.5\") gives...",
       "o": [
        "2.5",
        "\"2.5\"",
        "Error",
        "25"
       ],
       "a": 0,
       "why": "Text to decimal."
      },
      {
       "q": "f\"{x:.2f}\" prints...",
       "o": [
        "2 decimals",
        "2 digits total",
        "x twice",
        "nothing"
       ],
       "a": 0,
       "why": "Format spec."
      },
      {
       "q": "Run a file with...",
       "o": [
        "python3 file.py",
        "run file.py",
        "git file.py",
        "open file"
       ],
       "a": 0,
       "why": "From the terminal."
      },
      {
       "q": "Push sends...",
       "o": [
        "Commits to GitHub",
        "Files to Python",
        "Tips to clients",
        "Nothing"
       ],
       "a": 0,
       "why": "Upload."
      }
     ],
     "best": {
      "t": "Python docs · An Informal Introduction",
      "u": "https://docs.python.org/3/tutorial/introduction.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "ylhcZZ7O3Tk",
       "end": 450,
       "t": "Variables - CS50P Shorts",
       "by": "CS50"
      }
     },
     "refresh": "vsg.8_1",
     "cards": []
    },
    {
     "id": "8-2",
     "t": "Functions: a letter-grade converter",
     "tags": [
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Write a function that turns a number score into a letter grade (A 90+, B 80+, C 70+, D 60+, else F).",
     "learn": [
      {
       "h": "Starter file: grade.py",
       "p": [
        "In your practice repo create <b>grade.py</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>def letter(score):\n    # TODO: return \"A\", \"B\", \"C\", \"D\" or \"F\"\n    pass\n\nfor s in [95, 84, 71, 62, 40]:\n    print(s, letter(s))\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> use if, elif and else from the top (90 first).",
        "<b>Hint 2:</b> return ends the function with a value."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create grade.py with the starter and finish letter()",
        "why": "You should see: Your function returns a letter."
       },
       {
        "do": "Run it",
        "why": "You should see: It prints 95 A, 84 B, 71 C, 62 D, 40 F."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add grade function\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Output matches the five lines  [ ] letter() returns the value, it does not print it  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What keyword gives a value back from a function? One word.",
      "a": [
       "return"
      ],
      "hint": "Hint 1: use if, elif and else from the top (90 first).",
      "sol": "return."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Functions: a letter-grade converter.",
     "quiz": [
      {
       "q": "def makes...",
       "o": [
        "A function",
        "A list",
        "A loop",
        "A file"
       ],
       "a": 0,
       "why": "Define."
      },
      {
       "q": "return...",
       "o": [
        "Gives a value back",
        "Prints",
        "Stops Python",
        "Saves"
       ],
       "a": 0,
       "why": "Output of the function."
      },
      {
       "q": "elif means...",
       "o": [
        "Else if",
        "Else for",
        "End if",
        "Each if"
       ],
       "a": 0,
       "why": "Another condition."
      },
      {
       "q": "Order of checks should start with...",
       "o": [
        "The highest grade",
        "The lowest",
        "Any",
        "F"
       ],
       "a": 0,
       "why": "Otherwise 95 matches D first."
      },
      {
       "q": "pass means...",
       "o": [
        "Do nothing for now",
        "Pass the test",
        "Skip file",
        "Quit"
       ],
       "a": 0,
       "why": "Placeholder."
      }
     ],
     "best": {
      "t": "Python docs · Defining Functions",
      "u": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "lGS6O47debI",
       "end": 380,
       "t": "Functions - CS50P Shorts",
       "by": "CS50"
      }
     },
     "refresh": "vsg.8_2",
     "cards": []
    },
    {
     "id": "8-3",
     "t": "Loops: average of a list of scores",
     "tags": [
      "FDE"
     ],
     "skill": "Loops",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Loop through scores, add them up and print the average and the highest.",
     "learn": [
      {
       "h": "Starter file: average.py",
       "p": [
        "In your practice repo create <b>average.py</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>scores = [88, 92, 79, 65, 100]\ntotal = 0\n# TODO: loop through scores and add each to total\n# TODO: print the average and the highest score\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> for s in scores: total += s.",
        "<b>Hint 2:</b> len(scores) is how many, max(scores) is the highest."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create average.py and fill in the loop",
        "why": "You should see: total grows each time."
       },
       {
        "do": "Run it",
        "why": "You should see: Average 84.8 and highest 100."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add average script\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Average prints 84.8  [ ] Highest prints 100  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What loop goes through each item of a list? Type the keyword.",
      "a": [
       "for"
      ],
      "hint": "Hint 1: for s in scores: total += s.",
      "sol": "for."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Loops: average of a list of scores.",
     "quiz": [
      {
       "q": "for s in scores means...",
       "o": [
        "Each item in turn",
        "Once",
        "Never",
        "Sorted"
       ],
       "a": 0,
       "why": "Loop."
      },
      {
       "q": "total += s...",
       "o": [
        "Adds s to total",
        "Sets total to s",
        "Prints",
        "Deletes"
       ],
       "a": 0,
       "why": "Shortcut."
      },
      {
       "q": "len(list) gives...",
       "o": [
        "Count",
        "Sum",
        "Max",
        "Last"
       ],
       "a": 0,
       "why": "Length."
      },
      {
       "q": "Average is...",
       "o": [
        "Sum divided by count",
        "Max",
        "Min",
        "Sum"
       ],
       "a": 0,
       "why": "Math."
      },
      {
       "q": "max([1,5,3]) is...",
       "o": [
        "5",
        "1",
        "3",
        "9"
       ],
       "a": 0,
       "why": "Highest."
      }
     ],
     "best": {
      "t": "Python docs · for Statements",
      "u": "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "CYobbeiGgp8",
       "end": 407,
       "t": "While Loops - CS50P Shorts",
       "by": "CS50"
      }
     },
     "refresh": "vsg.8_3",
     "cards": []
    },
    {
     "id": "8-4",
     "t": "Lists and dictionaries: a mini gradebook",
     "tags": [
      "FDE"
     ],
     "skill": "Data structures",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Store students and scores in a dictionary, then print each name with a letter grade and the class average.",
     "learn": [
      {
       "h": "Starter file: gradebook.py",
       "p": [
        "In your practice repo create <b>gradebook.py</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>students = {\"Ana\": 91, \"Ben\": 78, \"Cy\": 64}\n# TODO: add one more student\n# TODO: loop with .items() and print name, score\n# TODO: print the class average\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> students[\"Dee\"] = 85 adds a key.",
        "<b>Hint 2:</b> for name, score in students.items(): ...",
        "<b>Hint 3:</b> sum(students.values()) / len(students)."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create gradebook.py and fill in the TODOs (use sample names only)",
        "why": "You should see: Dictionary has four students."
       },
       {
        "do": "Run it",
        "why": "You should see: Each name and score prints, then the average."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add mini gradebook\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Four students shown  [ ] Average printed  [ ] Only sample data, no real names  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which dictionary method gives key and value pairs? Type it with dot.",
      "a": [
       ".items()",
       "items()",
       ".items",
       "items"
      ],
      "hint": "Hint 1: students[\"Dee\"] = 85 adds a key.",
      "sol": ".items()."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Lists and dictionaries: a mini gradebook.",
     "quiz": [
      {
       "q": "A dictionary stores...",
       "o": [
        "Key and value pairs",
        "Only numbers",
        "Only text",
        "Files"
       ],
       "a": 0,
       "why": "Lookup by key."
      },
      {
       "q": "d[\"x\"] = 1...",
       "o": [
        "Adds or sets x",
        "Deletes x",
        "Prints x",
        "Sorts d"
       ],
       "a": 0,
       "why": "Assignment."
      },
      {
       "q": ".values() gives...",
       "o": [
        "The values",
        "The keys",
        "Pairs",
        "Length"
       ],
       "a": 0,
       "why": "Just values."
      },
      {
       "q": "Why sample data?",
       "o": [
        "Privacy",
        "Speed",
        "Color",
        "Rules of Python"
       ],
       "a": 0,
       "why": "Never put real student data in a public repo."
      },
      {
       "q": "len(d) gives...",
       "o": [
        "Number of keys",
        "Sum",
        "Max",
        "Type"
       ],
       "a": 0,
       "why": "Count."
      }
     ],
     "best": {
      "t": "Python docs · Data Structures",
      "u": "https://docs.python.org/3/tutorial/datastructures.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "yPyFlO8G6rw",
       "end": 1168,
       "t": "Dictionaries - CS50P Shorts",
       "by": "CS50"
      }
     },
     "refresh": "vsg.8_4",
     "cards": []
    },
    {
     "id": "8-5",
     "t": "Files and errors: read scores from a CSV",
     "tags": [
      "FDE"
     ],
     "skill": "Files and exceptions",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Read scores from a file and handle a missing file with a friendly message.",
     "learn": [
      {
       "h": "Starter file: read_scores.py",
       "p": [
        "In your practice repo create <b>read_scores.py</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>try:\n    with open(\"scores.csv\") as f:\n        # TODO: skip the header, split each line on a comma\n        # TODO: print name and score\n        pass\nexcept FileNotFoundError:\n    print(\"scores.csv not found\")\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> next(f) skips the first line.",
        "<b>Hint 2:</b> line.strip().split(\",\") gives a list."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create scores.csv with the header name,score and three sample rows",
        "why": "You should see: The file exists next to read_scores.py."
       },
       {
        "do": "Fill in the TODOs and run it",
        "why": "You should see: Each name and score prints."
       },
       {
        "do": "Rename scores.csv and run again",
        "why": "You should see: You see the friendly message, not a crash."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add CSV reader\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Prints three rows  [ ] Missing file prints a message  [ ] scores.csv has sample data only  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What block catches an error so the program keeps going? One word (the keyword that starts it).",
      "a": [
       "try",
       "except",
       "try/except"
      ],
      "hint": "Hint 1: next(f) skips the first line.",
      "sol": "try and except."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Files and errors: read scores from a CSV.",
     "quiz": [
      {
       "q": "with open(...) as f...",
       "o": [
        "Opens and closes the file safely",
        "Deletes it",
        "Prints it",
        "Renames it"
       ],
       "a": 0,
       "why": "Context manager."
      },
      {
       "q": "except FileNotFoundError...",
       "o": [
        "Handles a missing file",
        "Creates a file",
        "Closes VS Code",
        "Imports"
       ],
       "a": 0,
       "why": "Specific error."
      },
      {
       "q": ".split(\",\")...",
       "o": [
        "Cuts text at commas",
        "Joins",
        "Sorts",
        "Deletes"
       ],
       "a": 0,
       "why": "Into a list."
      },
      {
       "q": ".strip() removes...",
       "o": [
        "Surrounding whitespace",
        "All letters",
        "Commas",
        "Numbers"
       ],
       "a": 0,
       "why": "Trim."
      },
      {
       "q": "CSV stands for...",
       "o": [
        "Comma-separated values",
        "Code style view",
        "Client secret value",
        "None"
       ],
       "a": 0,
       "why": "Plain table text."
      }
     ],
     "best": {
      "t": "Python docs · Errors and Exceptions",
      "u": "https://docs.python.org/3/tutorial/errors.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "wjWMOYLNK_E",
       "end": 626,
       "t": "Handling Exceptions - CS50P Shorts",
       "by": "CS50"
      }
     },
     "refresh": "vsg.8_5",
     "cards": []
    },
    {
     "id": "8-6",
     "t": "Capstone for the lab: one clean practice-lab repo",
     "tags": [
      "FDE"
     ],
     "skill": "Git + Python",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Turn the five scripts into one tidy public repo with a README that lists each script and how to run it.",
     "learn": [
      {
       "h": "Starter file: README.md",
       "p": [
        "In your practice repo create <b>README.md</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code># practice-lab\n\nSmall Python scripts I wrote while learning VS Code and GitHub.\n\n| Script | What it does | Run it |\n|---|---|---|\n| tip.py | Tip calculator | python3 tip.py |\n&lt;!-- TODO: add one row for each of the other four scripts --&gt;\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> One row per file in the table.",
        "<b>Hint 2:</b> Use the PR steps from lesson 6.3."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Put all five scripts in one folder, add README.md with a row per script",
        "why": "You should see: The README table has five rows."
       },
       {
        "do": "Add a .gitignore with .venv and .DS_Store",
        "why": "You should see: The file is saved."
       },
       {
        "do": "Make a branch tidy-readme, commit, push, open a PR and merge it",
        "why": "You should see: The PR shows as Merged on github.com."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] README lists five scripts  [ ] .gitignore present  [ ] One PR merged  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What do you open on GitHub to propose merging your branch? Type two words.",
      "a": [
       "pull request",
       "pr"
      ],
      "hint": "Hint 1: One row per file in the table.",
      "sol": "Pull request."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Capstone for the lab: one clean practice-lab repo.",
     "quiz": [
      {
       "q": "A tidy README has...",
       "o": [
        "What it does and how to run it",
        "Only a title",
        "Nothing",
        "Secrets"
       ],
       "a": 0,
       "why": "Be useful."
      },
      {
       "q": "Markdown tables use...",
       "o": [
        "| and -",
        "* only",
        "# only",
        "@ only"
       ],
       "a": 0,
       "why": "Pipes."
      },
      {
       "q": "Merge your PR after...",
       "o": [
        "Reading the diff",
        "Never",
        "Deleting repo",
        "Starring"
       ],
       "a": 0,
       "why": "Review."
      },
      {
       "q": ".gitignore keeps out...",
       "o": [
        ".venv and junk",
        "All code",
        "README",
        "Everything"
       ],
       "a": 0,
       "why": "Not uploaded."
      },
      {
       "q": "Why a branch?",
       "o": [
        "Safe change, then merge",
        "Faster Python",
        "Free storage",
        "Required by Python"
       ],
       "a": 0,
       "why": "Practice the flow."
      }
     ],
     "best": {
      "t": "GitHub Docs · About READMEs",
      "u": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "i_23KUAEtUM",
       "start": 300,
       "end": 360,
       "t": "Using Git with Visual Studio Code (Official Beginner Tutorial)",
       "by": "Visual Studio Code"
      }
     },
     "refresh": "vsg.8_6",
     "cards": []
    }
   ]
  },
  {
   "id": "lab-sql",
   "title": "Practice Lab 2 · SQL mini assignments",
   "lanes": [
    "S"
   ],
   "sum": "Two SQL assignments with SQLite (already on your Mac), written and run in VS Code.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Two SQL assignments with SQLite (already on your Mac), written and run in VS Code."
     ]
    }
   ],
   "terms": [
    [
     "SQL",
     "The language for asking questions of a database."
    ],
    [
     "Table",
     "Rows and columns of data."
    ],
    [
     "SELECT",
     "Choose which columns to read."
    ],
    [
     "GROUP BY",
     "Combine rows that share a value."
    ]
   ],
   "fde": "Clients keep their data in databases. SELECT and GROUP BY answer most questions.",
   "res": [
    {
     "t": "SQLite · SELECT",
     "u": "https://www.sqlite.org/lang_select.html",
     "s": "sqlite.org",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "SELECT chooses...",
     "o": [
      "Columns to read",
      "Rows to delete",
      "Files",
      "Branches"
     ],
     "a": 0,
     "why": "Read."
    },
    {
     "q": "WHERE filters...",
     "o": [
      "Rows",
      "Columns",
      "Files",
      "Tabs"
     ],
     "a": 0,
     "why": "Condition."
    },
    {
     "q": "GROUP BY...",
     "o": [
      "Combines rows with the same value",
      "Sorts",
      "Deletes",
      "Joins"
     ],
     "a": 0,
     "why": "Per group."
    },
    {
     "q": "COUNT(*) counts...",
     "o": [
      "Rows",
      "Columns",
      "Tables",
      "Files"
     ],
     "a": 0,
     "why": "Row count."
    }
   ],
   "teach": "Explain in 5 sentences what SELECT, WHERE and GROUP BY do.",
   "lessons": [
    {
     "id": "9-1",
     "t": "SELECT and WHERE on a students table",
     "tags": [
      "FDE"
     ],
     "skill": "SQL",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Create a small table, insert rows and query it.",
     "learn": [
      {
       "h": "Starter file: students.sql",
       "p": [
        "In your practice repo create <b>students.sql</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>CREATE TABLE students (name TEXT, score INTEGER);\nINSERT INTO students VALUES ('Ana', 91), ('Ben', 78), ('Cy', 64);\n-- TODO: select everyone with a score of 70 or more, highest first\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> SELECT * FROM students WHERE score >= 70.",
        "<b>Hint 2:</b> ORDER BY score DESC."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create students.sql with the starter and write the SELECT",
        "why": "You should see: The file has a query."
       },
       {
        "do": "In the terminal run sqlite3 :memory: < students.sql",
        "why": "You should see: It prints Ana then Ben."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add students query\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Output is Ana 91 then Ben 78  [ ] File saved and pushed  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which clause filters rows? One word.",
      "a": [
       "where"
      ],
      "hint": "Hint 1: SELECT * FROM students WHERE score >= 70.",
      "sol": "WHERE."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: SELECT and WHERE on a students table.",
     "quiz": [
      {
       "q": "SELECT chooses...",
       "o": [
        "Columns to read",
        "Rows to delete",
        "Files",
        "Branches"
       ],
       "a": 0,
       "why": "Read."
      },
      {
       "q": "WHERE filters...",
       "o": [
        "Rows",
        "Columns",
        "Files",
        "Tabs"
       ],
       "a": 0,
       "why": "Condition."
      },
      {
       "q": "ORDER BY score DESC...",
       "o": [
        "Highest first",
        "Lowest first",
        "Random",
        "None"
       ],
       "a": 0,
       "why": "Descending."
      },
      {
       "q": "INSERT adds...",
       "o": [
        "Rows",
        "Tables only",
        "Files",
        "Users"
       ],
       "a": 0,
       "why": "New data."
      },
      {
       "q": "-- starts...",
       "o": [
        "A comment",
        "A query",
        "A table",
        "A key"
       ],
       "a": 0,
       "why": "Ignored."
      }
     ],
     "best": {
      "t": "SQLite docs · SELECT",
      "u": "https://www.sqlite.org/lang_select.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.9_1",
     "cards": []
    },
    {
     "id": "9-2",
     "t": "GROUP BY: average score per class",
     "tags": [
      "FDE"
     ],
     "skill": "SQL",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Count and average scores per class with GROUP BY.",
     "learn": [
      {
       "h": "Starter file: classes.sql",
       "p": [
        "In your practice repo create <b>classes.sql</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>CREATE TABLE scores (class TEXT, student TEXT, score INTEGER);\nINSERT INTO scores VALUES ('Math','Ana',90),('Math','Ben',70),('Art','Ana',100),('Art','Cy',80);\n-- TODO: show each class with its student count and average score\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> SELECT class, COUNT(*), AVG(score) FROM scores GROUP BY class."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create classes.sql and write the GROUP BY query",
        "why": "You should see: The file has the query."
       },
       {
        "do": "Run sqlite3 :memory: < classes.sql",
        "why": "You should see: Math 2 80.0 and Art 2 90.0."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add GROUP BY query\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Two rows printed  [ ] Averages are 80.0 and 90.0  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which function averages a column? Three letters.",
      "a": [
       "avg"
      ],
      "hint": "Hint 1: SELECT class, COUNT(*), AVG(score) FROM scores GROUP BY class.",
      "sol": "AVG."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: GROUP BY: average score per class.",
     "quiz": [
      {
       "q": "GROUP BY...",
       "o": [
        "Combines rows with the same value",
        "Sorts",
        "Deletes",
        "Joins"
       ],
       "a": 0,
       "why": "Per group."
      },
      {
       "q": "COUNT(*) counts...",
       "o": [
        "Rows",
        "Columns",
        "Tables",
        "Files"
       ],
       "a": 0,
       "why": "Row count."
      },
      {
       "q": "AVG(score)...",
       "o": [
        "Average",
        "Sum",
        "Max",
        "Min"
       ],
       "a": 0,
       "why": "Mean."
      },
      {
       "q": "Why sqlite3 :memory:?",
       "o": [
        "Temporary database",
        "Fast Mac",
        "Cloud",
        "Paid"
       ],
       "a": 0,
       "why": "Nothing saved."
      },
      {
       "q": "SQL is for...",
       "o": [
        "Questions to data",
        "Photos",
        "Music",
        "Maps"
       ],
       "a": 0,
       "why": "Query language."
      }
     ],
     "best": {
      "t": "SQLite docs · Aggregate functions",
      "u": "https://www.sqlite.org/lang_aggfunc.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.9_2",
     "cards": []
    }
   ]
  },
  {
   "id": "lab-web",
   "title": "Practice Lab 3 · HTML and JavaScript mini assignments",
   "lanes": [
    "S"
   ],
   "sum": "Build a small page, then make it react to a click. Open it in the browser and publish it with GitHub Pages.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Build a small page, then make it react to a click. Open it in the browser and publish it with GitHub Pages."
     ]
    }
   ],
   "terms": [
    [
     "HTML",
     "Structure of a page."
    ],
    [
     "CSS",
     "Styling."
    ],
    [
     "JavaScript",
     "Behavior."
    ],
    [
     "DOM",
     "The page as objects JavaScript can change."
    ]
   ],
   "fde": "A clickable demo gets the client's yes faster than a document.",
   "res": [
    {
     "t": "MDN · Learn web development",
     "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development",
     "s": "MDN Web Docs",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "HTML is for...",
     "o": [
      "Structure",
      "Style",
      "Behavior",
      "Data"
     ],
     "a": 0,
     "why": "Skeleton."
    },
    {
     "q": "<a href> makes...",
     "o": [
      "A link",
      "A picture",
      "A heading",
      "A list"
     ],
     "a": 0,
     "why": "Anchor."
    },
    {
     "q": "JavaScript runs...",
     "o": [
      "In the browser",
      "Only on servers",
      "In Git",
      "In Markdown"
     ],
     "a": 0,
     "why": "Client side."
    },
    {
     "q": "let count = 0...",
     "o": [
      "Makes a variable",
      "Prints",
      "Loops",
      "Imports"
     ],
     "a": 0,
     "why": "Variable."
    }
   ],
   "teach": "Explain in 5 sentences what HTML, CSS and JavaScript each do.",
   "lessons": [
    {
     "id": "10-1",
     "t": "An HTML page about you",
     "tags": [
      "FDE"
     ],
     "skill": "HTML",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Make a one-page profile with a heading, a paragraph and a link.",
     "learn": [
      {
       "h": "Starter file: index.html",
       "p": [
        "In your practice repo create <b>index.html</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>&lt;!DOCTYPE html&gt;\n&lt;html lang=\"en\"&gt;\n&lt;head&gt;&lt;meta charset=\"utf-8\"&gt;&lt;title&gt;About me&lt;/title&gt;&lt;/head&gt;\n&lt;body&gt;\n  &lt;!-- TODO: an h1 with your name, a p about what you build, an a link to your GitHub --&gt;\n&lt;/body&gt;\n&lt;/html&gt;\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> <code>&lt;h1&gt;Your name&lt;/h1&gt;</code>.",
        "<b>Hint 2:</b> <code>&lt;a href=\"https://github.com/jewlzworld11\"&gt;GitHub&lt;/a&gt;</code>."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create index.html in a new repo about-me and fill in the TODO",
        "why": "You should see: The file has h1, p and a."
       },
       {
        "do": "Open it in Chrome (right-click, Reveal in Finder, double-click)",
        "why": "You should see: You see your heading and link."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add about page\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Page opens in the browser  [ ] The link works  [ ] Pushed to GitHub  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which tag makes the biggest heading? Type it without brackets.",
      "a": [
       "h1"
      ],
      "hint": "Hint 1: &lt;h1&gt;Your name&lt;/h1&gt;.",
      "sol": "h1."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: An HTML page about you.",
     "quiz": [
      {
       "q": "HTML is for...",
       "o": [
        "Structure",
        "Style",
        "Behavior",
        "Data"
       ],
       "a": 0,
       "why": "Skeleton."
      },
      {
       "q": "<a href> makes...",
       "o": [
        "A link",
        "A picture",
        "A heading",
        "A list"
       ],
       "a": 0,
       "why": "Anchor."
      },
      {
       "q": "<p> is...",
       "o": [
        "A paragraph",
        "A page",
        "A path",
        "A program"
       ],
       "a": 0,
       "why": "Text block."
      },
      {
       "q": "index.html is...",
       "o": [
        "The start page",
        "A style file",
        "A script",
        "A secret"
       ],
       "a": 0,
       "why": "Default."
      },
      {
       "q": "Open it with...",
       "o": [
        "A browser",
        "Python",
        "Git",
        "Terminal only"
       ],
       "a": 0,
       "why": "Browsers read HTML."
      }
     ],
     "best": {
      "t": "MDN · Basic HTML syntax",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.10_1",
     "cards": []
    },
    {
     "id": "10-2",
     "t": "JavaScript: a button that counts",
     "tags": [
      "FDE"
     ],
     "skill": "JavaScript",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Add a button that increases a number each time you click it, then publish with GitHub Pages.",
     "learn": [
      {
       "h": "Starter file: index.html",
       "p": [
        "In your practice repo create <b>index.html</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>&lt;button id=\"btn\"&gt;Clicked 0 times&lt;/button&gt;\n&lt;script&gt;\n  let count = 0;\n  const btn = document.getElementById(\"btn\");\n  // TODO: on click, add 1 to count and update btn.textContent\n&lt;/script&gt;\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> btn.addEventListener(\"click\", () => { ... }).",
        "<b>Hint 2:</b> btn.textContent = \"Clicked \" + count + \" times\"."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Add the starter to index.html and finish the click handler",
        "why": "You should see: Button text changes on click."
       },
       {
        "do": "Test it by clicking five times",
        "why": "You should see: It says Clicked 5 times."
       },
       {
        "do": "Commit, push, then turn on Settings > Pages (main, root)",
        "why": "You should see: Your live link opens and the button works."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Counter works locally  [ ] Live Pages link works  [ ] No keys or secrets in the page  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which method runs code when something is clicked? Type it.",
      "a": [
       "addeventlistener",
       "addEventListener"
      ],
      "hint": "Hint 1: btn.addEventListener(\"click\", () => { ... }).",
      "sol": "addEventListener."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: JavaScript: a button that counts.",
     "quiz": [
      {
       "q": "JavaScript runs...",
       "o": [
        "In the browser",
        "Only on servers",
        "In Git",
        "In Markdown"
       ],
       "a": 0,
       "why": "Client side."
      },
      {
       "q": "let count = 0...",
       "o": [
        "Makes a variable",
        "Prints",
        "Loops",
        "Imports"
       ],
       "a": 0,
       "why": "Variable."
      },
      {
       "q": "textContent changes...",
       "o": [
        "The text",
        "The color",
        "The file",
        "The URL"
       ],
       "a": 0,
       "why": "Visible text."
      },
      {
       "q": "getElementById finds...",
       "o": [
        "One element",
        "All elements",
        "Files",
        "Tabs"
       ],
       "a": 0,
       "why": "By id."
      },
      {
       "q": "Pages needs...",
       "o": [
        "A pushed repo",
        "A paid plan",
        "A server",
        "Python"
       ],
       "a": 0,
       "why": "Free hosting."
      }
     ],
     "best": {
      "t": "MDN · Introduction to events",
      "u": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.10_2",
     "cards": []
    }
   ]
  },
  {
   "id": "lab-sh",
   "title": "Practice Lab 4 · Bash mini assignments",
   "lanes": [
    "I"
   ],
   "sum": "Two short shell assignments in the VS Code terminal: move around files, then write a script.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Two short shell assignments in the VS Code terminal: move around files, then write a script."
     ]
    }
   ],
   "terms": [
    [
     "Shell",
     "The program that reads your commands."
    ],
    [
     "Script",
     "A file of commands you can rerun."
    ],
    [
     "Pipe",
     "Sends one command's output into another."
    ]
   ],
   "fde": "On client servers the shell is often all you get.",
   "res": [
    {
     "t": "GNU Bash reference manual",
     "u": "https://www.gnu.org/software/bash/manual/bash.html",
     "s": "gnu.org",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "mkdir...",
     "o": [
      "Makes a folder",
      "Deletes",
      "Moves",
      "Lists"
     ],
     "a": 0,
     "why": "Make directory."
    },
    {
     "q": "touch file...",
     "o": [
      "Creates an empty file",
      "Opens",
      "Edits",
      "Deletes"
     ],
     "a": 0,
     "why": "New file."
    },
    {
     "q": "#!/bin/bash is...",
     "o": [
      "The shebang",
      "A comment only",
      "A file",
      "A tag"
     ],
     "a": 0,
     "why": "Names the interpreter."
    },
    {
     "q": "for f in * loops over...",
     "o": [
      "Files here",
      "Numbers only",
      "Users",
      "Branches"
     ],
     "a": 0,
     "why": "Glob."
    }
   ],
   "teach": "Explain in 5 sentences what a shell script is and when you would write one.",
   "lessons": [
    {
     "id": "11-1",
     "t": "Move around and manage files",
     "tags": [
      "FDE"
     ],
     "skill": "Shell",
     "lanes": [
      "I"
     ],
     "mins": 20,
     "why": "Create folders and files from the terminal, then look inside them.",
     "learn": [
      {
       "h": "Starter file: notes.sh",
       "p": [
        "In your practice repo create <b>notes.sh</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code># Type these one at a time in the terminal, then save them in notes.sh as your cheat sheet\n# mkdir lab &amp;&amp; cd lab\n# touch a.txt b.txt\n# ls\n# echo \"hello\" &gt; a.txt\n# cat a.txt\n# cd ..\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> pwd tells you where you are if you get lost.",
        "<b>Hint 2:</b> ls -l lists details."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Run each command in the terminal and watch what it does",
        "why": "You should see: You created lab with two files and \"hello\" inside a.txt."
       },
       {
        "do": "Add one line of your own that lists files with details (ls -l)",
        "why": "You should see: Your sheet has it."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add shell cheat sheet\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] I ran every command  [ ] cat a.txt printed hello  [ ] Pushed to GitHub  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which command makes a folder? Type it.",
      "a": [
       "mkdir"
      ],
      "hint": "Hint 1: pwd tells you where you are if you get lost.",
      "sol": "mkdir."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: Move around and manage files.",
     "quiz": [
      {
       "q": "mkdir...",
       "o": [
        "Makes a folder",
        "Deletes",
        "Moves",
        "Lists"
       ],
       "a": 0,
       "why": "Make directory."
      },
      {
       "q": "touch file...",
       "o": [
        "Creates an empty file",
        "Opens",
        "Edits",
        "Deletes"
       ],
       "a": 0,
       "why": "New file."
      },
      {
       "q": "> sends output to...",
       "o": [
        "A file",
        "The screen",
        "The internet",
        "Git"
       ],
       "a": 0,
       "why": "Redirect."
      },
      {
       "q": "cat shows...",
       "o": [
        "File contents",
        "The cat",
        "A folder",
        "Branches"
       ],
       "a": 0,
       "why": "Print file."
      },
      {
       "q": "cd .. goes...",
       "o": [
        "Up one folder",
        "Home",
        "Down",
        "To root"
       ],
       "a": 0,
       "why": "Parent."
      }
     ],
     "best": {
      "t": "GNU Bash Reference Manual",
      "u": "https://www.gnu.org/software/bash/manual/bash.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.11_1",
     "cards": []
    },
    {
     "id": "11-2",
     "t": "A shell script with a loop",
     "tags": [
      "FDE"
     ],
     "skill": "Shell scripting",
     "lanes": [
      "I"
     ],
     "mins": 25,
     "why": "Write a script that prints a numbered list of the files in a folder.",
     "learn": [
      {
       "h": "Starter file: list.sh",
       "p": [
        "In your practice repo create <b>list.sh</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>#!/bin/bash\n# TODO: count from 1 and print \"1 filename\" for each file in the current folder\nn=1\nfor f in *; do\n  echo \"$n $f\"\n  # TODO: add 1 to n\ndone\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> n=$((n+1)).",
        "<b>Hint 2:</b> chmod +x makes it runnable."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create list.sh and finish the TODO",
        "why": "You should see: The loop increases n."
       },
       {
        "do": "Run chmod +x list.sh then ./list.sh",
        "why": "You should see: You see a numbered list of files."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add list script\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Script prints a numbered list  [ ] It runs with ./list.sh  [ ] Pushed  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What makes a script runnable? Type the command name.",
      "a": [
       "chmod",
       "chmod +x"
      ],
      "hint": "Hint 1: n=$((n+1)).",
      "sol": "chmod +x."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: A shell script with a loop.",
     "quiz": [
      {
       "q": "#!/bin/bash is...",
       "o": [
        "The shebang",
        "A comment only",
        "A file",
        "A tag"
       ],
       "a": 0,
       "why": "Names the interpreter."
      },
      {
       "q": "for f in * loops over...",
       "o": [
        "Files here",
        "Numbers only",
        "Users",
        "Branches"
       ],
       "a": 0,
       "why": "Glob."
      },
      {
       "q": "$n means...",
       "o": [
        "Value of n",
        "n",
        "Dollars",
        "Nothing"
       ],
       "a": 0,
       "why": "Variable value."
      },
      {
       "q": "chmod +x...",
       "o": [
        "Allows running",
        "Deletes",
        "Edits",
        "Copies"
       ],
       "a": 0,
       "why": "Executable."
      },
      {
       "q": "./list.sh runs...",
       "o": [
        "The script here",
        "Git",
        "Python",
        "A website"
       ],
       "a": 0,
       "why": "Path to file."
      }
     ],
     "best": {
      "t": "GNU Bash Reference Manual",
      "u": "https://www.gnu.org/software/bash/manual/bash.html",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.11_2",
     "cards": []
    }
   ]
  },
  {
   "id": "lab-swift",
   "title": "Practice Lab 5 · Swift mini assignments",
   "lanes": [
    "S"
   ],
   "sum": "Two Swift assignments for your iPhone apps class. Run them as a file in VS Code with the swift command, or in Xcode if you prefer.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Two Swift assignments for your iPhone apps class. Run them as a file in VS Code with the swift command, or in Xcode if you prefer."
     ]
    }
   ],
   "terms": [
    [
     "let",
     "A constant that cannot change."
    ],
    [
     "var",
     "A variable that can change."
    ],
    [
     "struct",
     "A bundle of related values and functions."
    ]
   ],
   "fde": "Swift is how you put an AI feature into a real iPhone app.",
   "res": [
    {
     "t": "The Swift Programming Language · A Swift Tour",
     "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/",
     "s": "swift.org",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "let is...",
     "o": [
      "Constant",
      "Variable",
      "Function",
      "Loop"
     ],
     "a": 0,
     "why": "Cannot change."
    },
    {
     "q": "var is...",
     "o": [
      "Changeable",
      "Fixed",
      "A type",
      "A comment"
     ],
     "a": 0,
     "why": "Can change."
    },
    {
     "q": "struct groups...",
     "o": [
      "Related values",
      "Only numbers",
      "Files",
      "Branches"
     ],
     "a": 0,
     "why": "Custom type."
    },
    {
     "q": "students.count is...",
     "o": [
      "Number of items",
      "Sum",
      "Max",
      "Last"
     ],
     "a": 0,
     "why": "Length."
    }
   ],
   "teach": "Explain in 5 sentences the difference between let and var in Swift.",
   "lessons": [
    {
     "id": "12-1",
     "t": "let, var and a function",
     "tags": [
      "FDE"
     ],
     "skill": "Swift basics",
     "lanes": [
      "S"
     ],
     "mins": 20,
     "why": "Declare values and write a function that builds a greeting.",
     "learn": [
      {
       "h": "Starter file: hello.swift",
       "p": [
        "In your practice repo create <b>hello.swift</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>let name = \"Juelz\"\nvar visits = 1\n// TODO: write func greeting(for person: String, visits: Int) -&gt; String\n// TODO: print the greeting, add 1 to visits, print again\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> func greeting(for person: String, visits: Int) -> String { return \"Hi \\(person), visit \\(visits)\" }",
        "<b>Hint 2:</b> visits += 1."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create hello.swift and finish the TODOs",
        "why": "You should see: File has a function."
       },
       {
        "do": "Run it with swift hello.swift (needs Xcode command line tools)",
        "why": "You should see: Two greeting lines print, the second with visits 2."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add Swift hello\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Output has two lines  [ ] visits changed with var  [ ] Pushed  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "Which keyword makes a constant in Swift? Three letters.",
      "a": [
       "let"
      ],
      "hint": "Hint 1: func greeting(for person: String, visits: Int) -> String { return \"Hi \\(person), visit \\(visits)\" }",
      "sol": "let."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: let, var and a function.",
     "quiz": [
      {
       "q": "let is...",
       "o": [
        "Constant",
        "Variable",
        "Function",
        "Loop"
       ],
       "a": 0,
       "why": "Cannot change."
      },
      {
       "q": "var is...",
       "o": [
        "Changeable",
        "Fixed",
        "A type",
        "A comment"
       ],
       "a": 0,
       "why": "Can change."
      },
      {
       "q": "-> String means...",
       "o": [
        "Returns a String",
        "Prints",
        "Imports",
        "Loops"
       ],
       "a": 0,
       "why": "Return type."
      },
      {
       "q": "\"\\(x)\" does...",
       "o": [
        "Inserts x in text",
        "Deletes x",
        "Comments",
        "Types x"
       ],
       "a": 0,
       "why": "Interpolation."
      },
      {
       "q": "func makes...",
       "o": [
        "A function",
        "A class",
        "A file",
        "A var"
       ],
       "a": 0,
       "why": "Define."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · A Swift Tour",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.12_1",
     "cards": []
    },
    {
     "id": "12-2",
     "t": "A struct and an array",
     "tags": [
      "FDE"
     ],
     "skill": "Swift data",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Model a student with a struct and compute an average from an array.",
     "learn": [
      {
       "h": "Starter file: students.swift",
       "p": [
        "In your practice repo create <b>students.swift</b> and paste this in:",
        "<pre style=\"white-space:pre-wrap;overflow-x:auto\"><code>struct Student {\n    let name: String\n    let score: Int\n}\nlet students = [Student(name: \"Ana\", score: 91), Student(name: \"Ben\", score: 78)]\n// TODO: loop and print each name and score\n// TODO: print the average score\n</code></pre>"
       ]
      },
      {
       "h": "Hints (only if stuck)",
       "p": [
        "<b>Hint 1:</b> for s in students { print(s.name, s.score) }.",
        "<b>Hint 2:</b> Double(total) / Double(students.count)."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Create students.swift and finish the TODOs",
        "why": "You should see: The loop prints both students."
       },
       {
        "do": "Run swift students.swift",
        "why": "You should see: You see both and the average 84.5."
       },
       {
        "do": "In the terminal run: git add . then git commit -m \"Add Swift struct\" then git push",
        "why": "You should see: Your new commit shows on github.com in the repo History."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] Both students print  [ ] Average 84.5  [ ] Pushed  [ ] Committed with a clear message and pushed to GitHub"
     },
     "turn": {
      "q": "What do you call the bundle of values like Student? One word.",
      "a": [
       "struct"
      ],
      "hint": "Hint 1: for s in students { print(s.name, s.score) }.",
      "sol": "struct."
     },
     "field": {
      "client": "Practice",
      "ask": "Small scripts like this are the daily bread of client work: read data, apply a rule, show a result, and push it to the repo."
     },
     "explain": "Say it out loud in your own words: A struct and an array.",
     "quiz": [
      {
       "q": "struct groups...",
       "o": [
        "Related values",
        "Only numbers",
        "Files",
        "Branches"
       ],
       "a": 0,
       "why": "Custom type."
      },
      {
       "q": "students.count is...",
       "o": [
        "Number of items",
        "Sum",
        "Max",
        "Last"
       ],
       "a": 0,
       "why": "Length."
      },
      {
       "q": "Double(x)...",
       "o": [
        "Converts to decimal",
        "Doubles x",
        "Prints",
        "Deletes"
       ],
       "a": 0,
       "why": "Type conversion."
      },
      {
       "q": "s.name reads...",
       "o": [
        "A property",
        "A file",
        "A branch",
        "A tab"
       ],
       "a": 0,
       "why": "Dot access."
      },
      {
       "q": "Array holds...",
       "o": [
        "Ordered items",
        "One item",
        "Keys only",
        "Files"
       ],
       "a": 0,
       "why": "List-like."
      }
     ],
     "best": {
      "t": "The Swift Programming Language · A Swift Tour",
      "u": "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/",
      "by": "Visual Studio Code docs",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "refresh": "vsg.12_2",
     "cards": []
    }
   ]
  },
  {
   "id": "cap",
   "title": "Capstone: Gradebook from your Mac to a public repo",
   "lanes": [
    "I",
    "L"
   ],
   "sum": "Take your Gradebook project from a folder on your Mac to a clean public repo with a README, a branch, a PR and a merge.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Take your Gradebook project from a folder on your Mac to a clean public repo with a README, a branch, a PR and a merge."
     ]
    }
   ],
   "terms": [
    [
     "Handoff",
     "Giving a client everything needed to use the work."
    ]
   ],
   "fde": "This is the exact path a client handoff takes, and a portfolio piece.",
   "res": [
    {
     "t": "GitHub Docs · Quickstart for repositories",
     "u": "https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories",
     "s": "docs.github.com",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Before going public check for...",
     "o": [
      "Personal data and keys",
      "Colors",
      "Fonts",
      "Names of branches"
     ],
     "a": 0,
     "why": "Safety first."
    },
    {
     "q": "Sample data means...",
     "o": [
      "Fake or demo records",
      "Real grades",
      "Passwords",
      "Photos"
     ],
     "a": 0,
     "why": "Safe to share."
    }
   ],
   "teach": "Walk a recruiter through your Gradebook repo in 5 sentences.",
   "lessons": [
    {
     "id": "cap",
     "t": "Capstone: Gradebook folder to public repo",
     "tags": [
      "FDE"
     ],
     "skill": "Capstone",
     "lanes": [
      "I",
      "L"
     ],
     "mins": 60,
     "why": "Your Gradebook project is a folder on your Mac. A recruiter cannot see it. By the end it is a clean public repo with a README, history, a branch, a PR and a merge.",
     "learn": [
      {
       "h": "The plan",
       "p": [
        "1) Open the folder. 2) Add .gitignore, README.md and requirements. 3) Commit. 4) Publish public. 5) Branch, improve README, PR. 6) Merge, pull, check the live page."
       ]
      },
      {
       "h": "Before it goes public",
       "p": [
        "Remove real student names, grades or any personal data. Use sample data only. No keys."
       ]
      }
     ],
     "worked": {
      "setup": "Do this now (real action on your Mac or on github.com):",
      "steps": [
       {
        "do": "Open the Gradebook folder in VS Code and add .gitignore, README.md (what it does, how to run it) and sample data only",
        "why": "You should see: The files show in the Explorer."
       },
       {
        "do": "Git init, commit, Publish to GitHub as public",
        "why": "You should see: The repo is live."
       },
       {
        "do": "Make a branch add-screenshot, add a screenshot to README, open a PR, merge it, then git switch main and git pull",
        "why": "You should see: README on main shows the screenshot."
       }
      ],
      "result": "Checklist to confirm it worked: [ ] No personal data or keys in the repo  [ ] README explains what it is and how to run it  [ ] One branch, one PR and one merge in History  [ ] Repo pinned on my profile"
     },
     "turn": {
      "q": "Type the one-line command to see your commits in a short list.",
      "a": [
       "git log --oneline"
      ],
      "hint": "git log with a short flag.",
      "sol": "git log --oneline."
     },
     "field": {
      "client": "Proof",
      "ask": "A real repo with history is proof you ship."
     },
     "explain": "Say it out loud in your own words: Capstone: Gradebook folder to public repo.",
     "quiz": [
      {
       "q": "Before going public check for...",
       "o": [
        "Personal data and keys",
        "Colors",
        "Fonts",
        "Names of branches"
       ],
       "a": 0,
       "why": "Safety first."
      },
      {
       "q": "Sample data means...",
       "o": [
        "Fake or demo records",
        "Real grades",
        "Passwords",
        "Photos"
       ],
       "a": 0,
       "why": "Safe to share."
      },
      {
       "q": "A good README has...",
       "o": [
        "Run steps",
        "Nothing",
        "Only a title",
        "A secret"
       ],
       "a": 0,
       "why": "Useful."
      },
      {
       "q": "The merge shows in...",
       "o": [
        "History",
        "Settings",
        "Stars",
        "Forks"
       ],
       "a": 0,
       "why": "Commits."
      },
      {
       "q": "Pin the repo to...",
       "o": [
        "Show it first",
        "Hide it",
        "Delete it",
        "Sell it"
       ],
       "a": 0,
       "why": "Profile."
      }
     ],
     "best": {
      "t": "GitHub Docs · Quickstart for repositories",
      "u": "https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories",
      "by": "GitHub Docs",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "zZuqjoLEYzo",
       "start": 2101,
       "end": 2622,
       "t": "A complete beginner's guide to mastering GitHub",
       "by": "GitHub"
      }
     },
     "refresh": "vsg.cap",
     "cards": [
      [
       "Handoff",
       "Everything the client needs."
      ]
     ]
    }
   ]
  }
 ],
 "mission": {
  "title": "Gradebook from your Mac to a public GitHub repo",
  "why": "Take your Gradebook project from a folder to a clean public repo.",
  "steps": [
   "Remove personal data and keys.",
   "Add .gitignore and README.",
   "Commit and publish.",
   "Branch, PR and merge.",
   "Pin it on your profile."
  ],
  "deliver": "A public repo a recruiter can read in a minute.",
  "stretch": "Add a GitHub Pages demo."
 },
 "learner": "Juelz",
 "crumb": "Tools"
};
