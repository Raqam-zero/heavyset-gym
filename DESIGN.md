# HEAVYSET — Design System, Motion Inventory & Architecture (`DESIGN.md`)

Reference: `https://heavyset-gym.framer.website/`
Title: **Heavyset — Train heavy. Live loud.**
Tagline: *Coached strength, boxing and HIIT classes, 24/7 open gym and three locations. Book your first class free.*

---

## 1. Design Tokens

### Color Palette (`:root`)
| Semantic Token | Hex / Value | Usage |
| --- | --- | --- |
| `--bg-primary` | `#0a0a0a` | Primary page canvas, dark buttons, dark text on acid lime / bone white |
| `--bg-surface` | `#151515` | Elevated dark cards (Program 01, BMI wrapper, Review cards, Contact form, Basic/Elite pricing cards) |
| `--bg-surface-2` | `#202020` | Secondary dark surfaces, form inputs, hover states |
| `--fg-primary` | `#f5f5f0` | Primary off-white/bone foreground text, Membership section background, Program 04 card background |
| `--fg-muted` | `rgba(245, 245, 240, 0.62)` (`#f5f5f09e`) | Secondary body copy, captions, nav links, timestamps |
| `--fg-subtle` | `rgba(245, 245, 240, 0.24)` (`#f5f5f03d`) | Outlined pill borders, subtle dividers |
| `--border-hairline` | `rgba(245, 245, 240, 0.12)` (`#f5f5f01f`) | Card borders, section hairlines, table borders, header bottom border |
| `--accent-volt` | `#c6ff00` | Primary acid-lime/volt accent (brand badge, primary CTAs, headline highlights, tilted marquee, Program 02, Pro plan, CTA box, checkmarks, slider track) |
| `--accent-orange` | `#ff4f1a` | Signal-orange accent (Program 03 HIIT card, CTA buttons on volt backgrounds) |
| `--on-light-primary` | `#0a0a0a` | Primary ink on `#f5f5f0`, `#c6ff00`, `#ff4f1a` surfaces |
| `--on-light-muted` | `rgba(10, 10, 10, 0.64)` (`#0a0a0aa3`) | Secondary body copy on light/accent surfaces |
| `--on-light-border` | `rgba(10, 10, 10, 0.14)` (`#0a0a0a24`) | Hairline dividers on light/accent surfaces |
| `--nav-backdrop` | `rgba(10, 10, 11, 0.78)` | Sticky top navigation glass backdrop (`backdrop-filter: blur(12px)`) |

### Typography System
Loaded via `next/font/google`:
1. **Display**: `Unbounded` (weights `700`, `800`, `900`) — All uppercase display headings, numbers, prices, wordmark.
2. **Body / UI**: `Geist` (weights `400`, `500`, `600`, `700`) — Navigation, body copy, buttons, card descriptions, testimonials.
3. **Mono / Eyebrow**: `JetBrains Mono` (weights `500`, `700`) — Eyebrows (`[ 01 ] PROGRAMS`), badges (`OPEN 24/7`), schedule timestamps, years coaching, BMI labels.

### Type Scale (Desktop `1440px` / Responsive `clamp()`)
| Role | Font | Desktop Size | Line Height | Weight | Tracking | Fluid / Responsive Rule |
| --- | --- | --- | --- | --- | --- | --- |
| Footer Wordmark | Unbounded | `208px` | `0.85` (`176.8px`) | `800` | `-0.05em` | `clamp(52px, 14.5vw, 208px)` |
| Hero H1 | Unbounded | `124px` | `0.90` (`111.6px`) | `800` | `-0.04em` | `clamp(44px, 8.6vw, 124px)` |
| Section H2 / Price | Unbounded | `96px` | `0.95` (`91.2px`) | `800` | `-0.04em` | `clamp(38px, 6.6vw, 96px)` |
| Program Title / Stat | Unbounded | `76px` | `0.92` (`69.9px`) | `800` | `-0.04em` | `clamp(36px, 5.2vw, 76px)` |
| BMI / Sub-H2 | Unbounded | `64px` | `0.95` (`60.8px`) | `800` | `-0.04em` | `clamp(34px, 4.4vw, 64px)` |
| FAQ H2 | Unbounded | `50px` | `0.95` (`47.5px`) | `800` | `-0.04em` | `clamp(32px, 3.5vw, 50px)` |
| Ticker Item | Unbounded | `48px` | `0.92` (`44.2px`) | `800` | `-0.04em` | `clamp(28px, 3.3vw, 48px)` |
| Coach Name | Unbounded | `24px` | `1.10` (`26.4px`) | `800` | `-0.03em` | `24px` |
| Review Quote | Geist | `22px` | `1.25` (`27.5px`) | `600` | `-0.015em` | `clamp(18px, 1.5vw, 22px)` |
| Brand Logo Text | Unbounded | `20px` | `1.00` (`20px`) | `800` | `-0.03em` | `20px` |
| Lead Body Copy | Geist | `19px` | `1.55` (`29.45px`) | `400` | `-0.01em` | `clamp(16px, 1.3vw, 19px)` |
| UI Button / Feature | Geist | `15px` | `1.2` / `1.6` | `600` / `400` | `-0.01em` | `15px` |
| Mono Label / Eyebrow | JetBrains Mono | `12px` | `1.3` (`15.6px`) | `500` | `0.06em` (`0.72px`) | `12px`, uppercase |
| Caption / Role | Geist | `13px` | `1.5` (`19.5px`) | `400` | `0` | `13px` |

### Spacing, Radii & Breakpoints
- **Max Container Width**: `1376px` (`padding-inline: 32px` desktop, `24px` tablet, `20px` mobile).
- **Section Vertical Padding**: `128px` standard (`112px` for Numbers and Reviews, `72px` top / `32px` bottom for Footer).
- **Border Radii**:
  - Pills & Primary Buttons: `9999px`
  - Large Feature Cards (Programs, BMI, Pricing, CTA Box, Contact Form/Card): `32px` (`24px` on mobile)
  - Coach Portrait Cards & Review Cards & Program Inner Photos: `20px`–`24px`
  - Form Inputs: `12px`
- **Breakpoints** (matching reference media queries):
  - Desktop: `>= 1200px`
  - Tablet: `810px – 1199px`
  - Mobile: `<= 809px`

---

## 2. Exact SVG Icon Inventory (Extracted from Reference)

All icons are extracted verbatim from the reference site's SVG symbol definitions (`viewBox="0 0 24 24"`, `stroke-width="1.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"`). Zero third-party icon libraries are used.

1. **Dumbbell Brand Mark** (`#2027172355`): 9-path symmetric barbell/dumbbell mark inside a `28px` `#c6ff00` circle in the header.
2. **Arrow Up-Right** (`#3642559178`): Triangular arrowhead (`M 0 0 L 9.75 0 L 9.75 9.75 Z` at `translate(8.25 6)`) + diagonal shaft (`M 0 7.125 L 7.125 0` at `translate(6 10.875)`), placed inside a `28px` circular badge on every pill button.
3. **Hamburger Menu** (`#3559153988`): Three horizontal lines (`M 0 0 L 16.5 0` at `y = 6, 12, 18`), used for the mobile navigation trigger.
4. **Asterisk / 6-Point Star** (`#2942266250`): Vertical line + two crossed diagonals (`M 0 0 L 0 16.5`, `M 0 0 L 15 9`, `M 0 9 L 15 0`), used as the separator between disciplines in the tilted acid-lime ticker.
5. **Checkmark** (`#4119102008`): Crisp angled check (`M 0 5.25 L 3.75 9 L 12.75 0` at `translate(6 7.5)`), used in Membership tier feature lists.
6. **Plus** (`#465907804`): Crossed horizontal and vertical strokes (`M 0 0 L 16.5 0` and `M 0 0 L 0 16.5`), rotated `45deg` when an FAQ accordion item is open.

---

## 3. Local Assets Inventory (`public/images/`)

| Filename | Intrinsic Dimensions | Usage |
| --- | --- | --- |
| `hero-ropes.jpg` | `1600 × 1068` | Full-bleed Hero background (athlete swinging battle ropes) |
| `program-strength.jpg` | `1600 × 1067` | Program 01 — Strength (barbell bumper plates & dumbbell rack) |
| `program-boxing.jpg` | `1600 × 1070` | Program 02 — Boxing & `/classes` Personal Training card |
| `program-hiit.jpg` | `1600 × 1067` | Program 03 — HIIT (group resistance bands in dark studio) |
| `program-opengym.jpg` | `1600 × 1067` | Program 04 — Open Gym (squat racks & turf floor) |
| `coach-marcus.jpg` | `900 × 1288` | Marcus Reid — Head Coach (`12 yrs`, Strength & Powerlifting) |
| `coach-nia.jpg` | `900 × 1350` | Nia Okafor — Boxing Coach (`9 yrs`, Boxing & Conditioning) |
| `coach-leo.jpg` | `900 × 1350` | Leo Brandt — Performance Coach (`8 yrs`, Speed & Athletic Training) |
| `coach-sara.jpg` | `900 × 1350` | Sara Vu — Combat Coach (`7 yrs`, Kickboxing & HIIT) |
| `coach-theo.jpg` | `900 × 1350` | Theo Marsh — Hypertrophy Coach (`10 yrs`, Bodybuilding & Nutrition) |
| `coach-ava.jpg` | `900 × 1350` | Ava Lindqvist — Mobility Coach (`6 yrs`, Mobility & Recovery) |

---

## 4. Section-by-Section Structure & Motion Inventory

### Global Chrome
- **Header (`72px` fixed/sticky)**: `rgba(10, 10, 11, 0.78)` with `backdrop-filter: blur(12px)` and `1px solid #f5f5f01f` bottom hairline. Left: acid-lime circle with Dumbbell SVG + `HEAVYSET` + `®`. Center: `Classes`, `Coaches`, `Membership`, `Contact`. Right: `OPEN 24/7 · 3 LOCATIONS` + acid-lime pill `Start free trial` with circular arrow badge. Mobile (`<= 809px`): Hamburger button opening a Radix UI Dialog navigation drawer.
- **Footer**: Dark `#0a0a0a`, top hairline. Top 4-column row (`STAY IN THE LOOP` with `Join the list` Radix Dialog modal, `TRAIN`, `INFO`, `FOLLOW`), massive full-width `HEAVYSET` wordmark (`208px`), bottom legal bar (`© 2026 Heavyset Training Co. All rights reserved.` | `OPEN 24/7 · BROOKLYN · AUSTIN · LA`).

### Home Page (`/`) — Top to Bottom
1. **Hero (`min-h-[900px]`, `100svh`)**: Full-bleed `hero-ropes.jpg` with dark top/bottom gradient shade. Badges: acid-lime pill `• OPEN 24/7` + outlined pill `FIRST CLASS FREE`. Giant `TRAIN HEAVY.` (bone white) + `LIVE LOUD.` (acid lime). Bottom split row: lead paragraph on left, `Book free trial` (volt pill) + `See classes` (dark outline pill) on right.
   - *Motion*: Staggered entrance fade-up (`opacity 0→1`, `translateY 24px→0`, `600ms cubic-bezier(0.22, 1, 0.36, 1)`).
2. **Disciplines Tilted Marquee**: Full-bleed `#c6ff00` ribbon (`height: 96px`, `transform: rotate(-2deg)` with `overflow-x: clip` wrapper so `overflowX === 0`), seamless infinite CSS marquee (`28s linear infinite`) of `STRENGTH * BOXING * HIIT * POWERLIFTING * KICKBOXING * MOBILITY * CONDITIONING * OPEN GYM`.
3. **Numbers / Stats Bar**: 4-column grid (`24/7 OPEN GYM, EVERY DAY`, `60+ COACHED CLASSES A WEEK`, `3 LOCATIONS, ONE MEMBERSHIP`, `4.9 AVERAGE MEMBER RATING`) separated by top hairline.
4. **Programs Sticky Stacking Deck (`[ 01 ] PROGRAMS` / `PICK YOUR POISON`)**: Header with `All classes` pill button, followed by 4 large rounded (`32px`) two-column cards (`position: sticky` with staggered offsets `top: 100px`, `128px`, `156px`, `184px`):
   - `PROGRAM 01 — STRENGTH` (`#151515` bg, bone text, `program-strength.jpg`)
   - `PROGRAM 02 — BOXING` (`#c6ff00` bg, dark text, orange `Try a class` CTA, `program-boxing.jpg`)
   - `PROGRAM 03 — HIIT` (`#ff4f1a` bg, dark text, volt `Try a class` CTA, `program-hiit.jpg`)
   - `PROGRAM 04 — OPEN GYM` (`#f5f5f0` bg, dark text, volt `Try a class` CTA, `program-opengym.jpg`)
5. **Coaches Grid (`[ 02 ] THE CREW` / `COACHES WHO LIFT WITH YOU`)**: Header + `Meet the team` pill, followed by 3×2 grid of portrait cards (`aspect-[443/540]`, `rounded-[24px]`, top-left `#c6ff00` specialty pill, image hover scale `1.04` over `500ms`), below photo: uppercase name + role on left, `{years} yrs` in mono with volt number on right. Each card links to `/coaches/[slug]`.
6. **Interactive BMI Calculator (`[ 03 ] KNOW YOUR NUMBERS` / `START WHERE YOU ARE`)**: Rounded `#151515` container (`padding: 48px`, `rounded-[32px]`), 2-column split: left copy, right interactive `#0a0a0a` calculator panel with Radix UI Sliders (`HEIGHT` `140–220 cm`, default `178 cm`; `WEIGHT` `40–160 kg`, default `78 kg`), live computed BMI (`24.6`), dynamic category badge (`UNDERWEIGHT` / `HEALTHY` / `OVERWEIGHT` / `OBESE`), and gradient spectrum bar with live positioned indicator thumb.
7. **Membership Section (`[ 04 ] MEMBERSHIP` / `NO CONTRACTS. NO EXCUSES.`)**: Full-bleed `#f5f5f0` light section. 3 pricing cards:
   - `BASIC` (`$39/mo`, `#151515` dark card)
   - `PRO` (`$79/mo`, `#c6ff00` acid-lime featured card, taller/emphasized)
   - `ELITE` (`$149/mo`, `#151515` dark card)
   Each with mono label, `per month`, huge Unbounded price, description, CTA pill button, divider, and checkmark feature list.
8. **Member Reviews Marquee (`[ 05 ] MEMBERS SAY`)**: Centered mono eyebrow + continuous horizontal scrolling ticker (`36s linear infinite`, pauses on hover) of 5 dark `#151515` review cards (`★★★★★` in `#c6ff00`, quote in Geist `22px`, member attribution).
9. **FAQ Accordion (`[ 06 ] GOOD TO KNOW` / `QUESTIONS, ANSWERED`)**: 2-column split (left sticky heading + `hello@heavyset.fit` link; right Radix UI Accordion with 5 collapsible rows and rotating Plus SVG icon).
10. **Final CTA Box**: Full-width rounded (`32px`) `#c6ff00` card (`padding: 104px 40px`), centered `FIRST CLASS IS ON US`, `NO EXCUSES. JUST REPS.`, subtitle, and dark `#0a0a0a` `Book free trial` pill button.

### Subpages
- **`/classes`**: Hero (`[ 60+ CLASSES EVERY WEEK ]` / `FIND YOUR CLASS`), Radix UI Tabs for the 3 day groups (`MON · WED · FRI Power days`, `TUE · THU Speed days`, `SAT · SUN Weekend`) with full schedule rows + interactive `@dnd-kit` **My Trial Lineup** drag-and-drop workout planner allowing visitors to add classes and drag to reorder their weekly training queue, plus the `PERSONAL TRAINING / ONE ON ONE` split card (`program-boxing.jpg` + acid-lime card).
- **`/coaches`**: Hero (`[ 6 COACHES · 3 LOCATIONS ]` / `THE CREW`), full 3×2 coaches grid, and `NOW HIRING / COACH WITH US` banner.
- **`/coaches/[slug]`**: Back link (`All coaches`), 2-column hero with portrait, specialty badge, name, role, years coaching, `COACHING PHILOSOPHY` pull-quote, bio paragraphs, `Train with this coach` CTA, and `MORE COACHES` 3-card row.
- **`/membership`**: Hero (`[ MONTH TO MONTH · CANCEL ANYTIME ]` / `PICK YOUR PLAN`), 3 pricing cards, `SIDE BY SIDE / WHAT'S INCLUDED` comparison matrix table, and `BEFORE YOU JOIN / MEMBER QUESTIONS` FAQ accordion.
- **`/contact`**: Hero (`[ FIRST CLASS IS ON US ]` / `BOOK A FREE TRIAL`), 2-column grid with dark interactive trial booking form (Name, Email, Phone, Radix UI Select for Location `Brooklyn` / `Austin` / `Los Angeles`, Goal textarea, `Book my free trial` submit with confirmation state) + acid-lime `FIND US / THREE GYMS. ONE CREW.` card with all 3 addresses and `hello@heavyset.fit`.
- **`/privacy`**: Hero (`[ LAST UPDATED 1 OCTOBER 2026 ]` / `PRIVACY POLICY`) and all 5 policy sections.
