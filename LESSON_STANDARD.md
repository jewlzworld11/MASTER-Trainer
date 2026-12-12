# Lesson standard (every class trainer)

Set by Jewlz on 2026-12-12. Every lesson in every trainer follows these 9 rules. The ct engine (`ct-engine.js`) renders them; a lesson's data lives in `ct-data/<class>.js`.

1. **Hook.** Open with a real scenario from FDE work: a client, trading, or one of the user's own apps. (`why`)
2. **Plain English.** Short chunks, most important point first, every new term defined right after it is used. (`learn`)
3. **One visual per lesson.** Photoreal, matching the class background, never reused. Set `img` (and `imgAlt`) on the lesson to a file in `media/`. The page hides the picture if the file is missing. Higgsfield prompts go in the drafts folder; the user generates them.
4. **Worked example, then "Your turn".** The trainer shows one worked example, then the learner types the answer or code (`turn`: `q`, accepted answers `a`, `hint`, `sol`). Hints only on request. The full solution unlocks after 2 wrong tries or a right answer. Never hand over the answer first, and never do graded assignments.
5. **Quiz of 5 with reasons.** Each question has a `why`. Missed questions come back in later lessons (spaced review, built into the engine).
6. **Go deeper.** One link to the exact lecture or chapter from an official source (`best`). Only links that were opened and checked; if a link cannot be verified, leave it out and say so.
7. **FDE tie-in.** One line on how this is used in client work. (`field`)
8. **Tags.** Every lesson carries `SCHOOL`, `BACHELOR'S` and/or `FDE` in `tags`.
9. **Progress survives a reload.** Quiz scores, "Your turn" progress, missed questions and notes save in the browser (`ct.<id>.v1`).

## Depth rules
- Each trainer covers every topic in its matching university syllabus, grouped into units, at least 20 lessons.
- The last unit is a capstone: the FDE build from `MY_FDE_CURRICULUM.md`.
- Topics that go past the syllabus go in a marked "Bachelor's+" unit instead of being cut.

## Link rule (added 2026-12-12)
Open every "Go deeper" link before it ships. Keep only links that load and come from the official source. List any that fail. Re-check them each term.
