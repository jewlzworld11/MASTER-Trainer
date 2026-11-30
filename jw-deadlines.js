/* Jewlz World · deadlines (one list for the whole Master Trainer).
   The Study desk shows these as sticky notes, and each trainer's gold "Up next" marker
   moves to the unit tied to the soonest open deadline.

   New semester? Paste the syllabus dates in here, one line per assignment:
     id     short unique name (never reuse one: it remembers "done")
     d      due date, 'YYYY-MM-DD'          end   last day, for a date range (optional)
     time   due time shown on the note (optional), e.g. '11:59 PM'
     c      who it's for: a class id (python, math, business, ethics, english, fde, or a
            new class id from jw-config.js) or a business project id (david, ai-svc, pcm, pulse)
     t      the assignment name           n   one line of detail (optional)
     units  trainer units that prepare you for it (optional). These ids pull "Up next".
     tba    true when the date isn't announced yet (d = latest possible date)
     nodate true for a business to-do with no date yet
   Tasks you add yourself on the desk are saved on this device (they don't go in here). */
window.JW_DEADLINES = [
  /* ---------- Semester 1 · Fall 2026 (from the Canvas calendar + class recordings) ---------- */
  { id: 'geb-ch7w', d: '2026-11-22', c: 'business', t: 'Chapter 7 Writing Assignment', time: '11:59 PM', n: 'Canvas · Ch 7 quiz already done', units: ['ch7'] },
  { id: 'py-rev9', d: '2026-11-23', c: 'python', t: 'Revel 9: Dictionaries and Sets', time: '2:59 AM', n: 'Canvas · finish it Sunday night', units: ['level-26', 'level-27', 'level-28', 'level-29', 'level-30'] },
  { id: 'eth-cc6', d: '2026-11-29', c: 'ethics', t: 'Critical Collaboration 6', n: 'Canvas · Module 6 · Ortega + Foucault', units: ['ortega', 'foucault'] },
  { id: 'eth-p6', d: '2026-11-30', c: 'ethics', t: 'Presentation 6', time: '5 PM', n: 'Canvas', units: ['ortega', 'foucault'] },
  { id: 'enc-rw', d: '2026-11-30', end: '2026-12-04', c: 'english', t: 'Research week: see Prof. Coro or a tutor', n: 'From class · first come, first served · counts for points', units: ['sources'] },
  { id: 'geb-mkt', d: '2026-12-01', c: 'business', t: 'Marketing AI Assignment', n: 'Canvas · the Generative AI Marketing Consultant', units: ['ch6'] },
  { id: 'py-p2', d: '2026-12-02', c: 'python', t: 'Project 2: Gradebook', n: 'Canvas · Numeric Gradebook + Performance Analytics', units: ['level-15', 'level-16', 'level-20', 'level-22'] },
  { id: 'enc-peer2', d: '2026-12-04', c: 'english', t: 'Peer-editing #2', n: 'Canvas', units: ['surgery', 'audience'] },
  { id: 'enc-bib', d: '2026-12-05', c: 'english', t: 'Annotated Bibliography', n: 'Canvas · MLA · 5–10 sources · heading date 5 December 2026', units: ['mla', 'sources'] },
  { id: 'xc-1205', d: '2026-12-05', c: 'ethics', t: 'Extra Credit: advice for next semester', time: '11:59 PM', n: 'Canvas discussion post · 5 points' },
  { id: 'enc-final', d: '2026-12-07', c: 'english', t: 'Final Essay', n: 'Canvas · no late work without paperwork', units: ['thesis'] },
  { id: 'geb-ex3', d: '2026-12-11', c: 'business', t: 'Exam III', n: 'Date not announced yet · term ends Fri 12/11 · check Canvas for the chapters', tba: true },

  /* ---------- Business · clients ---------- */
  { id: 'david-demo', d: '2026-12-01', c: 'david', t: 'Show David the gallery demo', n: 'Planned for Nov 30 – Dec 1 · his art front and center, marble floors, no floating effects' },
  { id: 'lead-injector', nodate: true, c: 'ai-svc', t: 'Pitch AI help to the aesthetic injector', n: 'Lead from the gym · figure out what would save her the most time' }

  /* ---------- Semester 2 · Spring 2027: paste the syllabus dates here ---------- */
];
