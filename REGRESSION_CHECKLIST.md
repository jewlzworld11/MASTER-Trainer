# REGRESSION_CHECKLIST.md

Every bug Jewlz has reported, with a one-line test. **Read this, COORDINATOR.md and LESSON_STANDARD.md before every build, including the nightly build. No publish if any line fails.**
Add every new bug the SAME DAY it is reported, with its test.

Automated = `node tools/prerepublish-check.js <publish dir>` (A) or `node tools/full-scan.js <publish dir>` (S). Both run on the exact folder that will be published, after `node tools/make-build-info.js <dir> <build>`. Manual lines are done on the S25 in the Claude app from the draft, using the phone check card.

| # | Bug reported | Test | How |
|---|---|---|---|
| 1 | Sticky note covers a book, or shows a stale date | On the home screen at 412x915, 412x700, 915x412: no note overlaps a book, the FDE chip, a button or the search bar; no note shows a date in the past or from an ended semester | Manual + home screenshot |
| 2 | FUTURE sign cut off | The FUTURE sign is fully on screen on the home screen at the sizes above | Manual |
| 3 | Empty strips on the left and right | Home desk at 412x700 and 915x412: no flat or blurred band at either side (mirror fill present). Mirror pictures are removed only while a book is open | Manual (screenshot compare) |
| 4 | "Up next" and unit cards not tappable | On every trainer: tap Up next opens a lesson; tap a unit card opens the unit | S (dead-button) |
| 5 | Blank or invisible button labels | No visible button without text or aria-label; gold buttons have dark readable text (contrast at least 3.5) | S (nolabel, contrast) |
| 6 | Learning Path links go to a homepage | Every Learning Path link goes to the exact first lesson (Start Week 0 / Lecture 1) plus the course page; no bare homepage URL | S (links) + manual spot check |
| 7 | Unit tap does not scroll or flash gold on mobile | Tap a unit: the panel scrolls under the breadcrumb and flashes gold | Manual |
| 8 | Course Map naming, breadcrumbs, back buttons | Breadcrumb reads Trainer > Course Map > Unit n > lesson; every Back button says where it goes; the SECTIONS screen is unchanged | Manual |
| 9 | Videos on phones | On a phone, a video is a tap card with the exact start time and opens YouTube at that second | A (video card tappable) + S |
| 10 | Broken image icon | No broken image icon anywhere; a missing picture shows the gold crest fallback, including the square picture box | S (img) |
| 11 | Go Deeper cards | Each Go Deeper card has a gold button and the whole card is tappable; the gold button never runs past the card on a 360px phone | S (over: GOLD outside card) |
| 12 | STUDY / PARTS / MENU bar | The bar is centered and never covers text | Manual |
| 13 | Capstone layout | Each trainer's Capstone unit has the same layout as the other units | Manual |
| 14 | Breadcrumb labels cut off | Breadcrumb labels end in a clean ellipsis (...) or the bar scrolls sideways to the current lesson | A/S (over) + manual |
| 15 | Counts do not match | Trainers, lessons, videos on the home stamp, Health check and `build.json` match what is in the ct-data files (now 21 / 699 / N) | A (build.json) + S (counts) + Health check |
| 16 | Tap highlights the whole page | Tapping a book or card glows only that item: no full-page flash, no text selection, no focus rectangle after a tap; `tap.css` is linked on every page | A (tap.css present) + manual |
| 17 | Book page swipe | In a semester book, swipe left goes to the next class and right goes back; arrows and dots still work; vertical scroll, code blocks, tables and quiz inputs never trigger it | A (book swipe) |
| 18 | Missing files | Every picture, video, script, style and page named in the published files exists in the published files | A (media + links) |
| 19 | Existing content removed | Nothing from the previous version is gone: Ethics philosophers, quizzes, lessons, units. Lesson counts per trainer never go down without Jewlz saying so | S (counts) + diff of `build.json` against the last one |
| 20 | Pinned link broke on the S25 | Candidate is published as a DRAFT first; Jewlz runs the 60-second phone check card; pinned is only replaced after his "swap it in"; the last 3 pinned versions are backed up | Manual (process) |
| 21 | Side gaps when opening a trainer | Open any trainer at 412x915 and 915x412: the study scene reaches both edges (no empty strips) | S (over) + manual |
| 22 | Progress wiped by an update | Health check > Progress backup: Copy progress, then Import progress restores it | Manual |
| 23 | Cannot tell which version is live (Jewlz 2026-12-14: the stamp does NOT belong on the home screen) | Build n, date, trainers, lessons, videos show in Health check (MENU > Health check) and build.json. The home screen shows NO build stamp | A (build-info.js present) + manual |
| 24 | A lesson with no video | Every lesson has a timestamped video or is listed in VIDEO_GAPS.md | S (gap-not-logged) |
| 25 | Text outside its box | No visible text or control wider than the screen or its card at 360px and 412px | S (over) |
| 26 | Page flip plays fully when opening a book or lesson, in Safari, Chrome and on the S25 | Run tools/flip-check.js (normal, speed-ignored like Safari, clip-never-starts): the flip clip stays on until it ends or a CSS flip runs; the page never jumps in. Also look at it by hand on the MacBook in Safari | S |
| 27 | Read-aloud has natural pauses and reads headings slowly | Run tools/voice-check.js: a short pause after each sentence, longer after paragraphs and headings, heading rate slower than body, buttons/emoji/symbols not read, code and tables described, speed (0.75, 0.9, 1, 1.25, 1.5) and voice saved | S |
| 28 | Read-aloud works in Safari, Chrome and the Claude app on the S25 | The page must DECLARE the tts capability (declare_capabilities {tts:{}}) on the pinned and draft artifacts or the Claude voice never loads; Health check shows "Claude voice: ready" (the device-voice line is info only); Speaker button on every heading; with no speech engine the player says so instead of vanishing; no-sound warning after 3.5 s; Health check shows speech engine and voice count. Check by hand on S25, Chrome and Safari | S |

## Standing rules (also in COORDINATOR.md)
Works on S25 Ultra and MacBook. Photoreal study-desk theme. Official links only; never copy or re-upload course material. Signed consent for faces and voices. Trading and client work stay out of this project. No keys or secrets in the repo. Add to Jewlz's content, never replace it.
