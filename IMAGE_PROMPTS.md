# IMAGE_PROMPTS.md

Audit of trainer hero pictures (2026-12-13) and prompts for only the gaps.

Each trainer has two hero pictures on its page: a **study scene** (`media/study-<id>.jpg`, 16:9 night-library desk behind the page) and a **hologram** (`media/holo-<id>.webp`, glowing object in the banner). Checked by file hash and by eye.

## Audit

| Sem | Trainer | Study scene | Hologram | Status |
|---|---|---|---|---|
| 1 | Python | study-python | holo-python | done, custom |
| 1 | Math Placement | study-math | holo-math | done, custom |
| 1 | AI Business | study-business | holo-business | done, custom |
| 1 | Ethics Octagon | study-ethics | holo-ethics | done, custom |
| 1 | Writing Room | study-english | holo-english | done, custom |
| 2 | AI Thinking | study-cai1001c | holo-cai1001c | done, custom |
| 2 | Databases | study-cgs1540c | holo-cgs1540c | done, custom |
| 2 | Cloud Essentials | study-cts1145 | holo-cts1145 | done, custom |
| 2 | Government | study-pos2041 | holo-pos2041 | done, custom |
| 2 | iPhone Apps | study-ios (new) | holo-ios-hero (new; old holo-ios was a copy of the padlock) | done in this PR |
| 3 | ML Foundations, College Algebra, Intro Computer Tech | own | own | done, custom |
| 4 | NLP, Computer Vision, Statistics, Web Dev | own | own | done, custom |
| 5 | Capstone, Discrete Math, Philosophy, Physics | own | own | done, custom |
| Lab | FDE Lab | study-fde | holo-fde | done |
| Later (Summer 2028) | Cybersecurity (CTS 1120) | study-cts1120 (new) | holo-cts1120 | done in this PR |
| Later (Summer 2028) | Public Speaking (SPC 2608) | study-spc2608 (new) | holo-spc2608 | done in this PR |

No other duplicates or shared pictures among the 21 trainers. All four gap pictures were generated 2026-12-13 (4 credits, 1 more for background removal) from the prompts below. If any trainer picture is ever missing, the page shows the gold crest with the trainer name instead of a broken icon (cc-skin.js).

## Prompts used for the gap pictures

Shared style, same as the existing scenes: photoreal study desk, night library, leather and gold, warm brass lamp from the right, moonlit window far back, dark polished wood desk with reflections, 35mm f/2.8, no text, no people, no logos, no watermark.

### 1. iPhone Apps scene -> `media/study-ios.jpg` (16:9, JPG, under ~350 KB like the others)

```
Photoreal still life on a dark polished wooden study desk in a night library. Subject on the right half of the desk: a modern smartphone standing upright, its screen glowing warm gold with a simple app interface, beside an open leather sketchbook of hand-drawn app wireframes, a brass pen and a small brass key. Warm amber brass desk lamp on the far right as the main light, tufted leather chair edge and shelves of gold-spined leather books blurred in the background, moonlit window deep blue far back, soft reflections on the desk. 35mm, f/2.8, shallow depth of field, subject sits low and right with empty desk on the left, fine film grain. 16:9. No text, no letters, no logos, no people, no neon on black.
```

### 2. iPhone Apps hologram -> `media/holo-ios-hero.webp` (1:1, transparent background, WebP under 200 KB)

```
Glowing translucent crystal hologram of a smartphone at the center, its screen showing a tiny app grid, wrapped in a gold-and-coral light bloom shaped like a lotus of glass petals, small floating glass orbs around it holding a swift bird icon, a code bracket, a tap gesture and a cloud, thin gold orbit lines linking the orbs, a glowing ring at the base. Same luminous glass-and-gold style as the other class holograms (warm coral and gold light, sparkles). Square 1:1, isolated on a plain black background, no text.
```
Then run Higgsfield "remove background" on it to get the transparent WebP.

### 3 (optional, Summer 2028). Cybersecurity scene -> `media/study-cts1120.jpg`

```
Photoreal still life on a dark polished wooden study desk in a night library: a heavy brass padlock and an antique key on a leather folder, a magnifying glass over a printed network diagram, a laptop with a gold-lit shield icon. Warm amber brass lamp on the right, leather books blurred behind, moonlit window far back, 35mm f/2.8, subject low and right, 16:9. No text, no people, no logos.
```

### 4 (optional, Summer 2028). Public Speaking scene -> `media/study-spc2608.jpg`

```
Photoreal still life on a dark polished wooden study desk in a night library: a vintage brass microphone on a small stand, an index-card speech outline fanned beside it, a brass hourglass timer, a small lectern model. Warm amber brass lamp on the right, leather books blurred behind, moonlit window far back, 35mm f/2.8, subject low and right, 16:9. No text, no people, no logos.
```

## Compress

`python3 tools/compress_hero.py ~/Downloads/new-images media/` converts to WebP (heroes, 1024 max) or JPG (study scenes) under the size limit.
