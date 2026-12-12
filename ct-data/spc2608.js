/* SPC 2608 · Intro to Public Speaking · Summer 2028 (optional extra, not required for the AS). */
window.CT = {
  id: 'spc2608', name: 'Public Speaking', code: 'SPC 2608', term: 'Summer 2028', color: '#FF6B6B', bg: 'english',
  title: ['The', 'Podium'],
  lede: 'An optional Summer 2028 extra, and a <b>top pick for FDE work</b>: half the job is pitching, demoing and presenting to clients. You\'ll learn delivery, structure, slides, reading an audience and active listening. (Not required for the AS; check whether financial aid covers it after graduation.)',
  why: [
    { b: 'For class', s: 'Delivery, outlining and presentation aids, audience analysis, speech prep with sources, active listening.' },
    { b: 'For the FDE job', s: 'Liaison lane: demos, pitches, standups, and executive readouts.' },
    { b: 'Practice', s: 'Record yourself on your phone for every unit. Watch it once, fix one thing.' }
  ],
  fde: {
    big: 'The best build loses if the demo falls flat. FDEs present constantly: kickoffs, demos, readouts to executives. Clear speaking is a multiplier on every technical skill you have.',
    lanes: { L: 'Pitching, demoing, presenting results and handling Q&A.' }
  },
  syllabus: { loaded: false, source: 'https://www.mdc.edu/asa/documents/competencies/pdf/SPC2608%20Introduction%20to%20Public%20Speaking.pdf',
    info: [['Status', 'Optional extra for Summer 2028'], ['Cost note', 'Ask financial aid before registering'], ['Writing', 'Gordon Rule (writing-intensive)']] },
  path: [
    { t: 'MIT · How to Speak (Patrick Winston)', u: 'https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/', s: 'The best single hour on speaking. Rules for openings, slides, and closings.', tag: 'Free video' },
    { t: 'Stand up, Speak out (open textbook)', u: 'https://open.lib.umn.edu/publicspeaking', s: 'Free full public-speaking textbook: practice and ethics.', tag: 'Free' },
    { t: 'Toastmasters · Find a club', u: 'https://www.toastmasters.org/find-a-club', s: 'Weekly low-stakes practice. There are clubs in Miami and Brickell.', tag: 'Membership fee' },
    { t: 'Your Writing Room', u: 'english-writing.html', s: 'Claim, Evidence, So What and Audience Switch apply to speeches too.', tag: 'Your trainer' }
  ],
  units: [
    { id: 'delivery', title: 'Clear Delivery', lanes: ['L'], sum: 'Vocabulary, sentence structure, pitch, intonation, projection, pace.',
      learn: [
        { h: 'Voice', list: ['<b>Projection</b>: speak to the back row.', '<b>Pace</b>: slower than feels normal. Pause after key points.', '<b>Pitch and intonation</b>: vary it; flat voices lose rooms.'] },
        { h: 'Words', p: ['Short sentences. Concrete words. Define every term the first time (your own rule for learning works for audiences too).'] }
      ],
      terms: [['Projection', 'Speaking loud and clear enough for the whole room.'], ['Intonation', 'The rise and fall of your voice.'], ['Filler words', '"Um," "like," "you know."'], ['Pause', 'A deliberate silence that lets a point land.']],
      fde: 'In a demo, pause right after the "wow" moment. Let the client react before you keep talking.',
      res: [{ t: 'Stand up, Speak out · Delivery', u: 'https://open.lib.umn.edu/publicspeaking', s: 'Vocal and physical delivery.', tag: 'Free' }],
      quiz: [
        { q: 'Best fix for filler words?', o: ['Pause silently instead', 'Talk faster', 'Read the slides word for word', 'Avoid eye contact'], a: 0, why: 'A pause beats "um."' },
        { q: 'Projection means…', o: ['Speaking so the back row hears clearly', 'Using a projector', 'Talking fast', 'Whispering'], a: 0, why: 'Voice reach.' },
        { q: 'A flat, monotone voice usually…', o: ['Loses the audience', 'Sounds more expert', 'Saves time', 'Helps Q&A'], a: 0, why: 'Variety holds attention.' }
      ],
      teach: 'Record a 60-second explanation of your FDE goal. List 2 delivery fixes.' },
    { id: 'outline', title: 'Structure & Slides', lanes: ['L'], sum: 'Outlining, openings and closings, and presentation aids including digital media.',
      learn: [
        { h: 'Structure', list: ['<b>Open</b> with a promise: what they\'ll get in the next X minutes.', '<b>Body</b>: 3 main points max.', '<b>Close</b> with a recap and one clear ask.'] },
        { h: 'Slides that help', list: ['One idea per slide.', 'Big text, few words. You are the presentation; slides are support.', 'Show the demo live when you can.'] }
      ],
      terms: [['Outline', 'The skeleton of your talk.'], ['Hook', 'An opening that grabs attention.'], ['Presentation aid', 'Slides, demos, props or video.'], ['Call to action', 'The one thing you want them to do next.']],
      fde: 'Client readout formula: problem → what we built (demo) → results → next step. Five slides is usually enough.',
      res: [{ t: 'MIT · How to Speak', u: 'https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/', s: 'Winston on openings, slides and closings.', tag: 'Free video' }],
      quiz: [
        { q: 'A strong opening usually…', o: ['Promises what the audience will get', 'Apologizes for being nervous', 'Starts with a joke always', 'Reads the agenda slowly'], a: 0, why: 'Winston\'s "empowerment promise."' },
        { q: 'How many main points should a short talk have?', o: ['About 3', '10+', '1 sentence', 'As many as possible'], a: 0, why: 'People remember about three.' },
        { q: 'Slides should…', o: ['Support you with few words', 'Contain your full script', 'Be read aloud word for word', 'Use tiny fonts'], a: 0, why: 'You\'re the talk.' }
      ],
      teach: 'Outline a 5-minute client readout for a project you\'ve done.' },
    { id: 'audience', title: 'Audience Analysis', lanes: ['L'], sum: 'Adapting language, nonverbal communication, and ethical appeals.',
      learn: [
        { h: 'Know the room', list: ['Who are they? What do they already know? What do they care about?', 'Executives want results and cost. Engineers want how. Users want "does it make my day easier?"'] },
        { h: 'Appeals', list: ['<b>Ethos</b>: credibility.', '<b>Pathos</b>: emotion.', '<b>Logos</b>: logic and evidence.'], p: ['Nonverbal: eye contact, open posture, purposeful movement.'] }
      ],
      terms: [['Audience analysis', 'Learning who you\'re speaking to before you speak.'], ['Ethos', 'Appeal through credibility.'], ['Pathos', 'Appeal through emotion.'], ['Logos', 'Appeal through logic.'], ['Nonverbal', 'Body language, eye contact, gestures.']],
      fde: 'Same project, three versions: the CEO hears ROI, the team lead hears workflow, IT hears security. That\'s FDE liaison work.',
      res: [{ t: 'Your Writing Room · Audience Switch', u: 'english-writing.html', s: 'Practice rewriting for different readers.', tag: 'Your trainer' }],
      quiz: [
        { q: 'A CEO mostly wants to hear…', o: ['Results, cost and risk', 'Every line of code', 'Model architecture', 'Your college schedule'], a: 0, why: 'Executives decide on outcomes.' },
        { q: 'Citing data and evidence is an appeal to…', o: ['Logos', 'Pathos', 'Ethos', 'Kairos'], a: 0, why: 'Logic.' },
        { q: 'Credibility as a speaker is…', o: ['Ethos', 'Logos', 'Pathos', 'Volume'], a: 0, why: 'Ethos.' }
      ],
      teach: 'Explain your capstone to a CEO, then to an engineer. What changed?' },
    { id: 'prep', title: 'Research & Ethical Speaking', lanes: ['L'], sum: 'Credible sources, APA citation, and avoiding plagiarism.',
      learn: [
        { h: 'Credible sources', p: ['Prefer primary sources, official data and recognized experts. Check the date: AI facts go stale fast.', 'Cite sources out loud: "According to MDC\'s course outline…"'] },
        { h: 'Ethics', p: ['Don\'t overstate results, don\'t hide limits, and give credit to others\' work. The same rules you follow in client proposals.'] }
      ],
      terms: [['Primary source', 'Original data or firsthand evidence.'], ['APA style', 'A citation format common in social sciences.'], ['Oral citation', 'Naming your source while speaking.'], ['Plagiarism', 'Presenting others\' work as your own.']],
      fde: 'Overpromising AI results is the fastest way to lose a client. Ethical speaking = honest numbers with limits.',
      res: [{ t: 'Stand up, Speak out · Ethics', u: 'https://open.lib.umn.edu/publicspeaking', s: 'Ethics in public speaking.', tag: 'Free' }],
      quiz: [
        { q: 'Saying "According to the 2027 company report…" while speaking is an…', o: ['Oral citation', 'Ad hominem', 'Outline', 'Hook'], a: 0, why: 'Citing out loud.' },
        { q: 'Best source for a model\'s accuracy claim?', o: ['Your own evaluation results', 'A random tweet', 'A guess', 'An ad'], a: 0, why: 'Primary evidence.' },
        { q: 'Hiding a model\'s known limits in a pitch is…', o: ['Unethical overpromising', 'Good sales', 'Required', 'Neutral'], a: 0, why: 'Be honest about limits.' }
      ],
      teach: 'Give a 1-minute pitch for an AI tool that includes one honest limitation and one source.' },
    { id: 'listen', title: 'Active Listening & Q&A', lanes: ['L'], sum: 'Separating fact from opinion, finding main ideas, critiquing appeals, handling questions.',
      learn: [
        { h: 'Active listening', list: ['Listen for the main idea and the real concern underneath.', 'Separate fact from opinion.', 'Repeat it back: "So the worry is cost at scale. Is that right?"'] },
        { h: 'Handling Q&A', list: ['Pause, restate the question, answer briefly.', '"I don\'t know, I\'ll find out by Friday" beats guessing.', 'Bridge back to your key message.'] }
      ],
      terms: [['Active listening', 'Fully focusing, understanding and responding.'], ['Paraphrasing', 'Restating someone\'s point in your words.'], ['Bridging', 'Linking an answer back to your main message.'], ['Discovery call', 'An early client meeting to learn their needs.']],
      fde: 'Discovery calls are 80% listening. The client tells you the real problem if you let them talk.',
      res: [{ t: 'MIT · How to Speak', u: 'https://ocw.mit.edu/courses/res-tll-005-how-to-speak-january-iap-2018/', s: 'Handling questions and closing.', tag: 'Free video' }],
      quiz: [
        { q: 'Best response to a question you can\'t answer?', o: ['"I don\'t know yet; I\'ll follow up by Friday."', 'Make something up', 'Ignore it', 'Change the subject'], a: 0, why: 'Honesty plus a commitment.' },
        { q: 'Restating a client\'s concern in your own words is…', o: ['Paraphrasing', 'Interrupting', 'Bridging', 'Pitching'], a: 0, why: 'Shows you understood.' },
        { q: 'In a discovery call, you should mostly…', o: ['Listen', 'Demo', 'Talk about yourself', 'Quote prices'], a: 0, why: 'Learn the real problem.' }
      ],
      teach: 'Role-play a client objection ("AI is too risky for us") and write how you\'d respond.' }
  ],
  mission: {
    title: '5-Minute Client Demo',
    why: 'The talk you\'ll give over and over as an FDE. Build it once, polish it forever.',
    steps: ['Pick your best build (capstone or a client project).', 'Write the opening promise and a 3-point outline.', 'Make 5 slides max with a live demo in the middle.', 'Record it on your phone, watch it once, fix two things.', 'Deliver it to a real person and take 3 questions.'],
    deliver: 'A recorded 5-minute demo you can send to prospects.',
    stretch: 'Present it at a Brickell meetup or a Toastmasters club.'
  }
};
