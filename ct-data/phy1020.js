/* PHY 1020 · General Education Physics · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "phy1020",
 "name": "General Education Physics",
 "code": "PHY 1020",
 "term": "Spring 2028",
 "color": "#FF9E45",
 "bg": "math",
 "title": [
  "Physics",
  "Lab"
 ],
 "lede": "How the physical world works: the science behind sensors, chips, robots and the energy AI runs on. <b>36 lessons in 6 units</b>, concept-first with real numbers.",
 "why": [
  {
   "b": "For class",
   "s": "Scientific method, units, motion and forces, conservation laws, fluids, heat, electricity, magnetism, optics, modern physics."
  },
  {
   "b": "For the FDE job",
   "s": "Infrastructure intuition: power, heat and hardware limits behind AI, plus the scientific method."
  },
  {
   "b": "How to play",
   "s": "Learn the idea, then play with the matching PhET simulation."
  }
 ],
 "fde": {
  "big": "Data centers are a physics problem: power in, heat out. And the scientific method (hypothesis, test, measure) is exactly how you run a client pilot.",
  "lanes": {
   "I": "Power, heat and electricity behind compute.",
   "A": "Hypothesis → experiment → measure, the same loop as model evaluation."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/PHY1020%20General%20Education%20Physics.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Math level",
    "Simple calculations and unit conversions"
   ],
   [
    "Alternatives",
    "AST 1002, BSC 1005, CHM 1020, ESC 1000, EVR 1001, GLY 1010, OCE 1001"
   ]
  ]
 },
 "path": [
  {
   "t": "OpenStax · Physics",
   "u": "https://openstax.org/details/books/physics",
   "s": "Free, readable physics textbook with conceptual explanations.",
   "tag": "Free"
  },
  {
   "t": "PhET Interactive Simulations",
   "u": "https://phet.colorado.edu/",
   "s": "University of Colorado sims: forces, energy, circuits, waves. Play with each unit.",
   "tag": "Free"
  },
  {
   "t": "Khan Academy · Physics library",
   "u": "https://www.khanacademy.org/science/physics",
   "s": "Videos and practice for every topic.",
   "tag": "Free"
  },
  {
   "t": "Crash Course (YouTube)",
   "u": "https://www.youtube.com/@crashcourse",
   "s": "Search \"Crash Course Physics\" for short episodes per topic.",
   "tag": "Free video"
  }
 ],
 "units": [
  {
   "id": "method",
   "title": "Science, Units & Measurement",
   "lanes": [
    "A"
   ],
   "sum": "The scientific method, scientific notation, units and conversions.",
   "learn": [
    {
     "h": "The scientific method",
     "list": [
      "Observe → question → hypothesis → experiment → analyze → conclude → share.",
      "A good hypothesis can be proven wrong (it's testable)."
     ]
    },
    {
     "h": "Numbers and units",
     "p": [
      "<b>Scientific notation</b>: 3,000,000 = 3 × 10⁶.",
      "SI units: meters, kilograms, seconds. Always convert before you calculate."
     ]
    }
   ],
   "terms": [
    [
     "Hypothesis",
     "A testable explanation."
    ],
    [
     "Scientific notation",
     "Writing numbers as a × 10ⁿ."
    ],
    [
     "SI units",
     "The standard metric units."
    ],
    [
     "Variable",
     "Something you change or measure in an experiment."
    ]
   ],
   "fde": "A client pilot IS an experiment: hypothesis (\"the bot cuts response time 50%\"), test, measure, conclude.",
   "res": [
    {
     "t": "OpenStax · Ch. 1 What is Physics?",
     "u": "https://openstax.org/details/books/physics",
     "s": "Scientific method and measurement.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "3,000,000 in scientific notation is…",
     "o": [
      "3 × 10⁶",
      "3 × 10⁵",
      "30 × 10⁴",
      "3⁶"
     ],
     "a": 0,
     "why": "Six zeros."
    },
    {
     "q": "A good hypothesis must be…",
     "o": [
      "Testable",
      "Already proven",
      "Unfalsifiable",
      "Very long"
     ],
     "a": 0,
     "why": "It must be possible to prove wrong."
    },
    {
     "q": "The SI unit of mass is the…",
     "o": [
      "Kilogram",
      "Pound",
      "Newton",
      "Joule"
     ],
     "a": 0,
     "why": "kg."
    }
   ],
   "teach": "Frame a client AI pilot as a scientific experiment.",
   "lessons": [
    {
     "id": "1-1",
     "t": "How science works",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Units, measurement and the metric system",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Scientific notation and significant figures",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Graphs in physics",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Estimation and Fermi problems",
     "skill": "Discovery and scoping",
     "soon": true
    }
   ]
  },
  {
   "id": "motion",
   "title": "Motion & Newton's Laws",
   "lanes": [
    "A"
   ],
   "sum": "Speed, velocity, acceleration, force, mass vs. weight, Newton's three laws.",
   "learn": [
    {
     "h": "Describing motion",
     "p": [
      "<b>Speed</b> = distance / time. <b>Velocity</b> = speed with a direction. <b>Acceleration</b> = change in velocity over time."
     ]
    },
    {
     "h": "Newton's laws",
     "list": [
      "1st: objects keep doing what they're doing unless a force acts (inertia).",
      "2nd: F = m × a.",
      "3rd: every action has an equal and opposite reaction."
     ],
     "ex": "Momentum in markets is a metaphor. Momentum in physics is mass × velocity."
    }
   ],
   "terms": [
    [
     "Velocity",
     "Speed with direction."
    ],
    [
     "Acceleration",
     "How fast velocity changes."
    ],
    [
     "Inertia",
     "Resistance to changes in motion."
    ],
    [
     "Force",
     "A push or pull (newtons)."
    ],
    [
     "Weight",
     "The force of gravity on a mass."
    ]
   ],
   "fde": "F = ma is the cleanest example of a model: inputs, a rule, a prediction. Physics trained your model-thinking first.",
   "res": [
    {
     "t": "PhET · Forces and Motion: Basics",
     "u": "https://phet.colorado.edu/",
     "s": "Search the sims for \"Forces and Motion\".",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "F = m × a is Newton's…",
     "o": [
      "Second law",
      "First law",
      "Third law",
      "Law of gravity only"
     ],
     "a": 0,
     "why": "2nd law."
    },
    {
     "q": "Velocity differs from speed because it includes…",
     "o": [
      "Direction",
      "Mass",
      "Temperature",
      "Color"
     ],
     "a": 0,
     "why": "Velocity is a vector."
    },
    {
     "q": "A rocket pushing gas down to go up shows Newton's…",
     "o": [
      "Third law",
      "First law",
      "Second law only",
      "Ohm's law"
     ],
     "a": 0,
     "why": "Action and reaction."
    }
   ],
   "teach": "Explain Newton's three laws using examples from your day.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Position, velocity and acceleration",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Graphs of motion",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Newton's first law",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Newton's second law (F = ma)",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Newton's third law",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Gravity and orbits",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-7",
     "t": "Physics in self-driving cars and robots",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "energy",
   "title": "Energy, Momentum & Fluids",
   "lanes": [
    "I"
   ],
   "sum": "Conservation of energy and momentum, density, pressure, buoyancy, Bernoulli.",
   "learn": [
    {
     "h": "Conservation",
     "p": [
      "Energy is never created or destroyed, only changed in form (kinetic, potential, heat). Momentum is conserved in collisions."
     ]
    },
    {
     "h": "Fluids",
     "list": [
      "<b>Density</b> = mass / volume.",
      "<b>Archimedes</b>: buoyant force = weight of fluid displaced.",
      "<b>Bernoulli</b>: faster-moving fluid has lower pressure (helps lift airplane wings)."
     ]
    }
   ],
   "terms": [
    [
     "Kinetic energy",
     "Energy of motion."
    ],
    [
     "Potential energy",
     "Stored energy from position."
    ],
    [
     "Conservation of energy",
     "Energy changes form but the total stays the same."
    ],
    [
     "Density",
     "Mass per volume."
    ],
    [
     "Buoyancy",
     "Upward force from a fluid."
    ]
   ],
   "fde": "Every watt a GPU uses becomes heat that has to be removed. Energy conservation explains why AI compute costs so much to power and cool.",
   "res": [
    {
     "t": "PhET · Energy Skate Park",
     "u": "https://phet.colorado.edu/",
     "s": "Watch energy change form.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Energy can be…",
     "o": [
      "Changed in form, not created or destroyed",
      "Created from nothing",
      "Destroyed by friction",
      "Only stored as heat"
     ],
     "a": 0,
     "why": "Conservation of energy."
    },
    {
     "q": "An object floats when…",
     "o": [
      "Buoyant force equals its weight",
      "It is heavy",
      "It is cold",
      "It is metal"
     ],
     "a": 0,
     "why": "Archimedes."
    },
    {
     "q": "Density =",
     "o": [
      "mass / volume",
      "volume / mass",
      "force × time",
      "speed × mass"
     ],
     "a": 0,
     "why": "Definition."
    }
   ],
   "teach": "Explain why AI data centers need so much cooling, using conservation of energy.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Work and energy",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Conservation of energy",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Power",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Momentum and collisions",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Fluids and pressure",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Energy use of data centers and AI",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  },
  {
   "id": "heat",
   "title": "Heat & Thermodynamics",
   "lanes": [
    "I"
   ],
   "sum": "Temperature vs. heat, heat transfer, laws of thermodynamics, gas laws.",
   "learn": [
    {
     "h": "Heat vs. temperature",
     "p": [
      "<b>Temperature</b> measures average particle motion. <b>Heat</b> is energy moving from hot to cold."
     ]
    },
    {
     "h": "Moving heat",
     "list": [
      "<b>Conduction</b>: through touch (a laptop on your lap).",
      "<b>Convection</b>: through moving fluid (fans, Miami sea breeze).",
      "<b>Radiation</b>: through light/infrared (the sun)."
     ],
     "p": [
      "2nd law: heat flows from hot to cold on its own, and disorder (<b>entropy</b>) tends to increase."
     ]
    }
   ],
   "terms": [
    [
     "Temperature",
     "Average particle motion."
    ],
    [
     "Heat",
     "Energy flowing from hot to cold."
    ],
    [
     "Conduction",
     "Heat through direct contact."
    ],
    [
     "Convection",
     "Heat carried by moving fluid."
    ],
    [
     "Entropy",
     "A measure of disorder."
    ]
   ],
   "fde": "Your MacBook throttling during heavy local AI work is thermodynamics. Hardware limits are physics limits.",
   "res": [
    {
     "t": "Khan · Thermodynamics",
     "u": "https://www.khanacademy.org/science/physics",
     "s": "Heat and the laws of thermodynamics.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A computer fan cooling a CPU is mainly…",
     "o": [
      "Convection",
      "Conduction only",
      "Radiation",
      "Fusion"
     ],
     "a": 0,
     "why": "Moving air carries heat."
    },
    {
     "q": "Heat naturally flows from…",
     "o": [
      "Hot to cold",
      "Cold to hot",
      "Up to down",
      "Nowhere"
     ],
     "a": 0,
     "why": "2nd law."
    },
    {
     "q": "Temperature measures…",
     "o": [
      "Average particle motion",
      "Total energy",
      "Mass",
      "Pressure only"
     ],
     "a": 0,
     "why": "Kinetic energy of particles."
    }
   ],
   "teach": "Explain conduction, convection and radiation using your Miami day.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Temperature and heat",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Heat transfer: conduction, convection, radiation",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Laws of thermodynamics",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Engines, refrigerators and cooling",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Keeping chips cool",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  },
  {
   "id": "elec",
   "title": "Electricity & Magnetism",
   "lanes": [
    "I"
   ],
   "sum": "Charge, fields, Coulomb's and Ohm's laws, circuits, AC/DC, electromagnetism.",
   "learn": [
    {
     "h": "Circuits",
     "p": [
      "<b>Voltage</b> (V) pushes, <b>current</b> (I) flows, <b>resistance</b> (R) slows it. <b>Ohm's law</b>: V = I × R. Power = V × I (watts)."
     ]
    },
    {
     "h": "Magnetism",
     "p": [
      "Moving charges make magnetic fields, and changing magnetic fields make current (<b>induction</b>). That's how generators, motors and wireless chargers work.",
      "<b>DC</b> flows one way (batteries, chips); <b>AC</b> alternates (wall outlets)."
     ]
    }
   ],
   "terms": [
    [
     "Voltage",
     "Electrical push (volts)."
    ],
    [
     "Current",
     "Flow of charge (amps)."
    ],
    [
     "Resistance",
     "Opposition to current (ohms)."
    ],
    [
     "Ohm's law",
     "V = I × R."
    ],
    [
     "Induction",
     "Changing magnetic fields create current."
    ]
   ],
   "fde": "Every chip in a GPU is billions of tiny switches driven by voltage. Power math (watts) is how data centers price compute.",
   "res": [
    {
     "t": "PhET · Circuit Construction Kit: DC",
     "u": "https://phet.colorado.edu/",
     "s": "Build virtual circuits.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Ohm's law is…",
     "o": [
      "V = I × R",
      "F = m × a",
      "E = mc²",
      "P = V / R²"
     ],
     "a": 0,
     "why": "Voltage = current × resistance."
    },
    {
     "q": "Wall outlets supply…",
     "o": [
      "AC",
      "DC",
      "Static only",
      "Magnetism only"
     ],
     "a": 0,
     "why": "Alternating current."
    },
    {
     "q": "A wireless phone charger works by…",
     "o": [
      "Electromagnetic induction",
      "Conduction of heat",
      "Bernoulli's principle",
      "Radioactivity"
     ],
     "a": 0,
     "why": "Changing fields induce current."
    }
   ],
   "teach": "Explain voltage, current and resistance with a water-pipe analogy.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Electric charge and fields",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Current, voltage and resistance",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Circuits and Ohm's law",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Magnetism and motors",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Power grids and batteries",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Semiconductors and transistors",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "5-7",
     "t": "Sensors: how devices measure the world",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "light",
   "title": "Light, Relativity & the Atom",
   "lanes": [
    "A"
   ],
   "sum": "Reflection, refraction, interference, relativity basics, atoms and radioactivity.",
   "learn": [
    {
     "h": "Light",
     "list": [
      "<b>Reflection</b>: bounces (mirrors).",
      "<b>Refraction</b>: bends entering a new material (lenses, camera sensors).",
      "<b>Interference/diffraction</b>: light acts like a wave."
     ]
    },
    {
     "h": "Modern physics",
     "p": [
      "Relativity: nothing outruns light, and time runs differently at high speeds or near big masses (GPS satellites correct for this).",
      "Atoms: nucleus of protons and neutrons, with electrons around it. Unstable nuclei decay (radioactivity)."
     ]
    }
   ],
   "terms": [
    [
     "Refraction",
     "Light bending as it changes material."
    ],
    [
     "Diffraction",
     "Waves spreading around obstacles."
    ],
    [
     "Relativity",
     "Einstein's theories of space, time and gravity."
    ],
    [
     "Radioactivity",
     "Unstable nuclei releasing energy."
    ]
   ],
   "fde": "Camera lenses and sensors (optics) are where every computer vision pipeline starts. CAI 2840C's images begin here.",
   "res": [
    {
     "t": "PhET · Bending Light",
     "u": "https://phet.colorado.edu/",
     "s": "Reflection and refraction sim.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A lens focusing light uses…",
     "o": [
      "Refraction",
      "Reflection only",
      "Radioactivity",
      "Induction"
     ],
     "a": 0,
     "why": "Light bends through the lens."
    },
    {
     "q": "GPS satellites must correct for…",
     "o": [
      "Relativity",
      "Bernoulli's principle",
      "Ohm's law",
      "Buoyancy"
     ],
     "a": 0,
     "why": "Time runs differently for them."
    },
    {
     "q": "The nucleus contains…",
     "o": [
      "Protons and neutrons",
      "Only electrons",
      "Photons",
      "Nothing"
     ],
     "a": 0,
     "why": "Electrons orbit outside."
    }
   ],
   "teach": "Explain how a camera lens and sensor turn light into the pixels a vision model reads.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Waves and sound",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Light and color",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Lenses, cameras and how computer vision sees",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Electromagnetic spectrum: radio to X-rays",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Relativity in plain English",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Atoms, quantum ideas and the future of computing",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Compute Energy Check",
  "why": "Connect physics to real AI costs: estimate the power and heat of running AI, yours and a client's.",
  "steps": [
   "Find the wattage of your Mac under load and of one data-center GPU.",
   "Calculate kWh for 1 hour and 1 month of use (watts × hours ÷ 1000).",
   "Multiply by Miami's electric rate to estimate the cost.",
   "Explain where the heat goes and how it's removed.",
   "Write a 3-sentence note on local vs. cloud AI for a client."
  ],
  "deliver": "A one-page energy comparison (local vs. cloud) in plain English.",
  "stretch": "Add the cost of the same workload on a cloud GPU from a pricing calculator."
 },
 "learner": "Juelz"
};
