# Lesson standard (every class trainer)

Set by Jewlz on 2026-12-12. Every lesson in every trainer follows these 9 rules. The ct engine (`ct-engine.js`) renders them; a lesson's data lives in `ct-data/<class>.js`.

1. **Hook.** Open with a real scenario from FDE work: a client, trading, or one of the user's own apps. (`why`)
2. **Plain English.** Short chunks, most important point first, every new term defined right after it is used. (`learn`)
3. **One visual per lesson.** Photoreal, matching the class background, never reused. Set `img` (and `imgAlt`) on the lesson to a file in `media/`. The page hides the picture if the file is missing. Higgsfield prompts go in the drafts folder; the user generates them.
4. **Worked example, then "Your turn".** The trainer shows one worked example, then the learner types the answer or code (`turn`: `q`, accepted answers `a`, `hint`, `sol`). Hints only on request. The full solution unlocks after 2 wrong tries or a right answer. Never hand over the answer first, and never do graded assignments.
5. **Quiz of 5 with reasons.** Each question has a `why`. Missed questions come back in later lessons (spaced review, built into the engine).
6. **Go deeper.** One link to the exact lecture, week or chapter that matches the lesson, from an official source (`best`). Never a course homepage. Only links that were opened and checked; if a link cannot be verified, leave it out and say so. Where the course posts the lecture on its official YouTube channel, add `best.yt` (`id`, `t`, `by`): the lesson shows the video player (loads on tap, needs internet) with a "Watch on YouTube" link, and shows just the link when offline. Take the video id from the course's own page and confirm the title and channel before using it. Never download or re-upload a video.
7. **FDE tie-in.** One line on how this is used in client work. (`field`)
8. **Tags.** Every lesson carries `SCHOOL`, `BACHELOR'S` and/or `FDE` in `tags`.
9. **Progress survives a reload.** Quiz scores, "Your turn" progress, missed questions and notes save in the browser (`ct.<id>.v1`).

## Depth rules
- Each trainer covers every topic in its matching university syllabus, grouped into units, at least 20 lessons.
- The last unit is a capstone: the FDE build from `MY_FDE_CURRICULUM.md`.
- Topics that go past the syllabus go in a marked "Bachelor's+" unit instead of being cut.

## Link rule (added 2026-12-12)
Open every "Go deeper" link before it ships. Keep only links that load and come from the official source. List any that fail. Re-check them each term.

## Learning Path rule (added 2026-12-12)
Every Learning Path card (`path`) that is a course gets `start: { u, t }`, the first lecture or week with its video (for example CS50P Week 0, Missing Semester Lecture 1). The card shows **Start the course** and **Course page** buttons. Every button on screen must do something, and anything that does nothing must not look like a button.

## "Stuck? Refresh it" panel rule (added 2026-12-12)
Every lesson of every trainer gets a collapsed gold **Stuck? Refresh it** panel (also reachable from the "Stuck? Refresh it" button at the top of the lesson). Build it once, use it everywhere:
1. The lesson has `refresh: '<topic key>'` (for example `py.loops`). Everything else lives in the shared **`TOPIC_LINKS.json`** at the repo root. Every trainer reads that one file, so a broken link is fixed once for all of them. Add the file to `sw.js` so the recap works offline.
2. A topic holds `title`, `recap { p, ex }` (a 30-second plain-English summary in our own words plus one tiny code example, shown inside the app first) and 2 to 4 `options`. Each option has `src` (Harvard CS50P, MIT Missing Semester, official docs…), `type` (`video` / `reading` / `practice`), `mins` (rough; `null` plus `timeNote` when unknown), `title`, `link`, `section` (the `#anchor`), `yt {id,start}` for videos, and `verified` (date).
3. Deep links go to the exact spot: the heading `#anchor` on the page, and for official videos `&t=<seconds>` at the chapter the course itself lists in the video description. If a timestamp or section cannot be confirmed, link to the lecture start, set `partway: true` and the panel says "topic starts partway in". Never guess.
4. Official course sites, official course YouTube channels and official docs only. Never copy their text and never re-upload videos; link only.
5. The panel has a **Back to my lesson** button that returns to the same scroll spot. Opening any option saves `S.rf[lessonId]`, and one question from that lesson comes back in a later quiz ("Refresher review"), until it is answered right.
6. Offline: the recap shows and the links carry a "needs internet" note.
7. Open and confirm every link, anchor and timestamp before it goes into the file. Link health: every link in `TOPIC_LINKS.json` is re-checked each Sunday (see the weekly task) and any broken one is fixed or flagged.
8. Same look as the rest: leather and gold, readable labels, every tap works, no pink or neon.

## Navigation rule (added 2026-12-12)
Every trainer has the same navigation. The SECTIONS screen (the unit list, Parts sheet and class bar) stays exactly as it is; this sits on top of it.
1. **Breadcrumb at the top of every screen**, sticky, each step tappable: `Python › Unit 4 › 4.2 Dictionaries and sets › Drill Lab`. In the engine it is `#crumbs` (built by `crumbs()` from `trail()`); set `crumb:'Python'` in the class data for the first step. The last step is the current screen (gold pill).
2. **Drill Lab return.** A class with a Drill Lab sets `drill:{u,t}` in its data, which adds a Drill Lab button to each lesson. Tapping it (or any same-tab trainer link marked `data-ret`) saves where you were (`sessionStorage 'mt.ret'`). The Drill Lab page loads `mt-crumbs.js` (`data-home`, `data-name`), which shows the breadcrumb and a **Back to 4.2 Dictionaries and sets** button that returns to the same lesson and scroll spot.
3. **Back gesture = one step at a time.** Every unit, lesson, mixed test and practice final is its own history entry (`#u-…`, `#l-…`, `#mixed`, `#final`) pushed with `setHash()`, and the scroll spot is stored in `history.state.y`, so the phone back gesture and the browser back button walk back one screen at a time and land where you left. The first screen of a visit is the floor: back from there leaves the trainer as normal, so the gesture can always exit.
4. New trainers get all of this from the engine. Test it: crumbs at each level, Drill Lab and Back, back/forward through three steps, on S25 portrait and landscape plus desktop.

### Refresher sources for non-coding classes (Writing, Ethics, AI Business, Government, Philosophy…)
Allowed: university lecture videos and open courses, the Stanford Encyclopedia of Philosophy, public-domain original texts (the philosopher's own writing), official reports from government or standards bodies, and well-known podcasts or talks from credible universities, journalists or experts. For each philosopher or business concept try to give one of each: a short video, a deeper read, and a podcast or talk. Label every option with source and type and link to the exact episode, chapter or timestamp. No random blogs, no unlicensed uploads. A paywalled link is only allowed if the option says "paywalled". Same rule as everywhere: open and confirm each link before it goes into `TOPIC_LINKS.json`.

## Naming and scroll rule (added 2026-12-12, applies to every trainer)
1. **Course Map** is the name of the first screen that lists all the units (heading "Course Map"). Never call it "Back to Python" or "Pick your unit": you are still inside the class the whole time.
2. **Breadcrumbs use the same names**: `Python › Course Map › Unit 4 › 4.2 Dictionaries and sets › Drill Lab`. `Python` scrolls to the top, `Course Map` scrolls to the map (`#map`), the rest open that unit or lesson.
3. **Back buttons name the exact place you came from**: `‹ Back to 4.2 Dictionaries and sets` (from a lesson, including from the Drill Lab), `‹ Back to Unit 4` (from a lesson or checkpoint, to its unit), `‹ Back to Course Map` (from a unit page, or from the Drill Lab when you left from the Course Map or Learning Path). A button that could mean two places is a bug.
4. **Tapping a unit scrolls to its lesson list.** `scrollToEl()` runs our own ~0.6 s animation that re-measures the target every frame and re-checks for about 1.5 s afterwards, so late layout shifts can never leave you short (native smooth scroll did, on the S25). The unit title lands just under the sticky breadcrumb bar (`crumbOffset()`), the unit head and the tile you tapped flash gold (`.hl-flash`), a touch or wheel cancels the animation, and reduced-motion users jump with an outline instead. Desktop uses the same code.
5. Breadcrumb and back buttons are at least 44 px tall with 1 rem text on phones.
6. Test by measuring the real scroll position (title below the bar, lessons visible) in a screenshot at S25 portrait, S25 landscape and desktop, including a late layout shift, not just that the tap fired.

## AI-limit note rule (added 2026-12-12)
A class with an AI limit keeps the tutor buttons and shows a small note beside them instead of hiding them, unless the owner says otherwise after reading that class's syllabus. Set `aiNote` in the class data (ENC 1101: "Practice only. If a class limits AI, follow its policy for graded work."). The engine shows it under "Check it with the tutor" and inside the tutor panel.
