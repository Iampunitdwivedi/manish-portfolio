<div align="center">

# manish-portfolio

**Manish Shekhawat** · Head of Recruiting & Culture at Fireflies.ai<br>
Hiring, people ops and the tools I build for my team, in one calm site.

[![Live site](https://img.shields.io/badge/Live%20site-Open-D2361F?style=flat-square&logo=vercel&logoColor=white)](https://manish-portfolio-sepia.vercel.app)
![Next.js](https://img.shields.io/badge/Next.js-15-111113?style=flat-square&logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-111113?style=flat-square&logo=tailwindcss&logoColor=white)
![Privacy check](https://img.shields.io/badge/Privacy%20check-in%20every%20build-111113?style=flat-square)

[Design](#design) · [Pages](#pages) · [Home](#home-page) · [Journey](#journey-page) · [Built](#built-page) · [Approach](#approach-page) · [Praise](#praise-page) · [Mascots](#mascots) · [Editing](#change-the-words) · [Privacy](#privacy-check)

</div>

---

## Design

One site, built from the home page: a single reading column that is easy to skim, with pastel pictures, coloured icons, cartoons and small, friendly animations on top.

### At a glance

| | |
|---|---|
| **Layout** | Every page uses one 640px column (about 592px of content) between dashed side lines, with the same rails, dividers, dock and footer. Inner grids are one or two columns. |
| **Type** | Newsreader 36px page titles and 20px section headings. Geist 15px medium card titles, 16px body (1.6 line height) and 14px secondary text. Geist Mono for small labels only. Nothing under 12px, headings in sentence case. |
| **Colour** | Background `#FCFCFC`, text `#111113`, secondary `#5F5F68`, accent `#D2361F`. Pastel tiles sit behind pictures, and each icon wears its own colour on a soft tint. |
| **Spacing** | An 8px scale: 48px above and below every section, 24px between a heading and its content. |
| **Cards** | 1px light border and 12px radius, equal heights in a row, and a small lift on hover. |
| **Motion** | Content fades in once with an 8px rise. The status pill cycles, the candidate board moves a card every few seconds, company logos glide past, icons tilt and emoji wiggle on hover, and Pebble breathes. Reduced motion turns everything off. |
| **Access** | Tap targets of at least 40px, WCAG AA text in both themes, and no sideways scroll at 375px. |

### Little touches

- 🛩️ **The paper plane.** Click an email link or copy my email (the button or **C**) and a line-style plane flies a short curve from the button and fades in about 700ms. In the closing "Say hello", a light dashed trail draws itself once.
- 🧑‍🎨 **My cartoon everywhere.** It flips over on Home and sits as a tilted sticker with a handwritten note in every inner page header.
- 🪨 **Pebble and Ollie.** See [Mascots](#mascots).
- ⌘ **Command menu.** ⌘K or Ctrl K jumps to any page, section or action. Type `g` then a letter: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- 🌗 **Light first, dark too.** The theme button or the ⌘K menu switches, and the choice is remembered.
- ✍️ **Handwriting.** "tap me!", "scroll sideways", a thank-you on each quote, a taped sticky note and my signature. Sideways rows end in a partial card with arrows, never a cut word.
- 🅼 **Site mark.** The "M" squircle in the accent is the favicon, home-screen icon and share-image mark.

### Pages

| Page | In one line |
|---|---|
| [Home](#home-page) | Who I am, the work, proof, notes, stack and "Let's build your team?" |
| [`/journey`](#journey-page) | Companies, a filterable changelog, off-sites, teams, countries and education |
| [`/built`](#built-page) | Every tool I've built, on a drag-around board and a clean list |
| [`/approach`](#approach-page) | Five rules I hire by, the automations behind them and how I work |
| [`/praise`](#praise-page) | Awards, recommendations, earlier wins and certifications |
| `/hello` | Email first (press C to copy), then LinkedIn, GitHub and Off the clock |
| 404 | A short note, a button home and links to every page |

`/impact` redirects to the proof section on the home page. Earlier designs are kept on branches `archive/v1-single-page` and `archive/v2-pages`.

---

## Bots I've built

These are the people-ops and hiring automations I built for my team. They're listed here for reference only. **Nothing below is deployed from this repo**, and none of them stores candidate or employee data here. Most run as Claude scheduled tasks under my own account. They draft emails and messages and never send them on their own.

| Bot | What it does | Status |
|---|---|---|
| **Calamari (Time Off ⚡)** | Slack-native leave and attendance: people request PTO, managers approve and everyone sees balances without leaving Slack. I ran the vendor evaluation and rollout. | Live (vendor tool) |
| **PTO bots** | The evaluation that replaced the old PTO bot. Compared Slack-first PTO and time-tracking tools on requests, approvals, balances and reporting, and picked Calamari. | Done |
| **Gem screening agent** | Every morning, scores new Gem applicants against a rubric for each role, moves strong ones forward, notes the maybes and drafts intro or decline emails. Rejects wait for my approval. A weekly pipeline audit checks pipeline hygiene. | Running daily |
| **Daily screening update** | Each weekday, builds the daily screening update from Gem, Wellfound and Google Calendar and saves it as a Slack draft for me to review. | Running weekdays |
| **Hiring apps** | A live hiring pipeline tracker, a sourcing hub, a candidate assignment tracker and a referrals screening bot that replies in the thread with fit, reason and next step. | Running (Slack app version drafted, not deployed) |
| **Gmail priority bots** | Every two hours on weekdays, labels new mail P1, P2 or P3 and tags candidate fit. It drafts replies for P1 and P2 mail and pings me on Slack only for P1. Auto-send is off. | Running weekdays |

**Planned:** a proper architecture for these, starting with a standalone Slack app for referrals screening. It won't be deployed until that architecture is designed and built.

---

## Colours

All colours are tokens at the top of `src/app/globals.css`, one set for dark and one for light.

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--canvas` | `#0b0b0c` | `#fcfcfc` | Page background |
| `--surface` | `#111113` | `#ffffff` | Cards |
| `--sunk` | `#161618` | `#f4f4f5` | The one soft tile behind visuals |
| `--hairline` | white 9% | ink 9% | Borders |
| `--text` | `#f4f4f5` | `#111113` | Body text |
| `--muted` | `#a1a1aa` | `#5f5f68` | The one grey for secondary text (passes AA) |
| `--ember` | `#ff6a55` | `#d2361f` | The one accent: links, focus rings, the paper plane and handwriting |
| `--ok` | `#4ade80` | `#16a34a` | The "Open to a chat" dot only |

Older colour hooks still in the markup (`--c`, `tone-*`) are ignored by the stylesheet on purpose, so nothing turns colourful again by accident.

---

## Home page

The base for every page: one column between dashed guide lines, Newsreader titles over Geist body text, pastel picture tiles and coloured icons.

- **Dock.** The site's navigation floats at the bottom centre: Home, Journey, Built, Approach, Praise and Say hello. Below 1280px it also holds search (⌘K) and the theme switch, and below 768px it shows the current page and a **Menu** that opens upwards.
- **Status pill.** A thin pill at the top cycles through what I am doing now, and slides away once you scroll, so it never covers text.
- **Side rails (1280px up, every page).** Left: "Open to a chat", what I'm doing now, the quick facts, Gurugram with its coordinates and my local time. Right: theme, search and Follow me links (LinkedIn, GitHub, email).
- **Hero.** My cartoon on a card that tilts gently on hover (tap to turn it over and find Ollie), my name, what I do with the Fireflies.ai logo inline, one line of background, and how to reach me.
- **Work.** A sideways row of six pastel picture cards, each with a live preview of the tool, arrows and a handwritten "scroll sideways". **See all 22 tools** links to Built.
- **Experience.** Company icon, company, role, a dotted leader and the years, newest first. On phones the role sits under the company.
- **Proof.** The three numbers with their sources, the Kind words row with coloured initials and a handwritten thank-you on each card, and the company logos gliding past on a slow strip that pauses under your pointer.
- **Notes.** The five latest things I built or shipped, from the Journey changelog.
- **Stack.** Build (Claude, Devin), Ship (Vercel, GitHub, Next.js, React, TypeScript) and Run (Slack, Gem, Wellfound, Calamari), each with its own coloured mark that tilts on hover. Edit `onePage.stack` in `src/content.ts`.
- **Ollie and Off the clock.** On a dotted backdrop: Ollie (every tap shows the next of his 12 moods) and my interests as emoji chips that wiggle on hover.
- **Closing.** A taped sticky note, a big "LET'S BUILD YOUR [cartoon] TEAM? ↳ SAY HELLO", a dashed paper-plane trail, my email with a copy button and my signature.
- **Footer.** Pebble sitting on the dashed line, my avatar with my name and role, the links in two groups, and a bottom line with the year, city and live local time.

**To change it:** all the words are `onePage` in `src/content.ts`; the six work cards are `onePage.work.items` (`shot` picks the preview). The sections and the shared chrome (`SiteChrome`) are in `src/components/one/Sections.tsx`; the photo card, Ollie card, status pill and rails are in `src/components/one/Client.tsx`; the arrow rows are in `src/components/one/Carousel.tsx`; and the dock is in `src/components/ui/Dock.tsx`.

## Journey page

- **Jump chips.** Companies, milestones, off-sites, teams built and countries hired in, each with its count. Each jumps to its section.
- **Where I've worked.** One list with every company, role and date, joined by a thin timeline line. Fireflies.ai folds its five roles into a dropdown with a small ladder; the current role is lit. The same list sits on the home page (`src/components/ui/ExperienceList.tsx`) and works without JavaScript.
- **Changelog.** Roles, wins, tools, hires and ops by year. One compact filter row holds the year switcher and the key with counts, and stays at the top on a solid background. **All** opens on the latest three years and **Show earlier years** adds the rest.
- **Off-sites, teams, countries and education.** Off-sites and teams in two columns; countries as flag pills in four region groups.

### Change it

- **Companies:** `work` in `src/content.ts`. `icon` picks the fallback icon (`lock` or `briefcase`, mapped in `CompanyIcon.tsx`); a logo in `companyLogos` keyed by the same name replaces it. `url` adds a small link to the company's site. Any company with several rows in `journey.roles` gets the dropdown; mark the current role with `current: true`.
- **Countries:** `engine.countries`. Flag codes and regions live in `src/components/ui/CountryFlags.tsx`.
- **Changelog entries:** `journeyPage.entries`, with `kind` one of `role`, `win`, `tool`, `hire`, `ops`.
- **Off-sites:** `journeyPage.offsites`.

## Approach page

- **Jump chips** for rules, automations and ways I work.
- **Rules.** The five rules as one numbered list: number, icon, rule and one line.
- **Automation in practice.** One card per automation with its category, in two columns.
- **How I work.** The nine habits in the same numbered-list style.

**To change it:** `approachPage` in `src/content.ts`; icons are `RULES`, `BOTS` and `HOW` in `src/app/approach/page.tsx`.

## Mascots

| Who | Where and what |
|---|---|
| **Pebble** | A small, smooth, rounded grey stone with two half-closed eyes, a tiny mouth and one leaf. Calm and patient. Sits once per page on the dashed line above the footer and never floats over content. It breathes slowly (a 4-second cycle) and blinks now and then. Hover it and its eyes open with a small nod. When the paper plane flies, Pebble watches it go. Drawing: `src/components/ui/Pebble.tsx` |
| **Ollie the owl** | Keeps you company in the corner on wide screens (stepping aside near the footer), lives in the Ollie card on Home and hides behind my cartoon when you flip it. Every tap shows the next of his 12 moods: happy, excited, wink, love, shocked, sleepy, thinking, proud, dizzy, curious, laughing and cool. Drawing: `src/components/ui/Owl.tsx` |

My illustrated avatar is the face of the site: in the hero, the closing line and the footer. All mascot motion stops when "reduce motion" is on.

## Companies

**One container everywhere** (`src/components/ui/CompanyIcon.tsx`): 32px, white, a 1px light border and an 8px radius, with the official logo file centred at about 20px. A logo with its own background keeps it inside the same container. Companies with no logo on file get a neutral icon: a lock for EdTech (stealth) and a briefcase for Astra HR Services. Links go to fireflies.ai, pesto.tech, oyorooms.com and anzyglobal.com (Anzy Careers now trades as Anzy Global).

**Home strip** ("Hired for and alongside teams at"): `journey.companies`, each with its official logo from `public/logos/`, on a slow strip that pauses under your pointer (a still, wrapped row with reduced motion). To add one, put a square PNG or SVG in `public/logos/` and add a line to `companyLogos` in `src/content.ts`, keyed by the name exactly as written.

## Built page

- **One filter bar.** All tools plus Recruiting, Sourcing, People Ops and Automation, each with its count. It filters the list and the board.
- **The board.** Open by default: all 22 tools as tilted pastel cards on a dotted table, with a sticky note and a pencil. Drag them anywhere (or focus one and use the arrow keys; Shift moves further). Tap or press Enter for a small card with what the tool does and, for the free tools, an Open link. **Tidy up** puts every card back, and **Hide the board** tucks it away. Code: `src/components/pages/ToolBoard.tsx`; words: `builtPage.board`.
- **Free to try.** The two public tools, with Free and No sign-in tags and Try it and Code buttons.
- **Featured.** Four product previews with made-up data, each with its category and title.
- **Everything else.** A clean two-column list: one card per category with its name, one line and a count, then its tools.

**To change it:** tools are `builtPage.live`, `builtPage.featured` and `builtPage.more` in `src/content.ts`; each category's line is `builtPage.categoryNotes`. Counts update themselves.

## Praise page

- **Jump chips** for awards, recommendations, certifications and earlier wins.
- **Awards.** The five Fireflies.ai awards and a summary tile, in two columns of equal-height cards. Earlier wins follow as compact rows in **More wins at work** and **School and college**.
- **Recommendations.** A spotlight quote, then two columns, each with a theme tag, the key sentence, the full quote and the person, year and role. Six show at first; **Show all 12 recommendations** opens the rest, and a link goes to all of them on LinkedIn.
- **Certifications.** Compact rows: the course, the issuer and a tick, and the year. The publication has its own card.

Headings line up with the column edge.

**To change it** (all in `src/content.ts`): awards are `recognition.awards` (`featured: true` makes a card; school ones are those whose `org` is in `praisePage.schoolOrgs`); recommendations are `recommendations.items` (the first is the spotlight); certifications are `recognition.certifications`.

---

## Change the words

Every piece of text is in **`src/content.ts`**. Open it, change a sentence and save. You never need to touch the design files.

Colours, spacing, type and motion are the tokens at the top of `src/app/globals.css`, one set for dark and one for light.

## Edit safely in the browser (no install needed)

1. Open `src/content.ts` on GitHub and click the **pencil** icon.
2. Change only the words **inside the quotes**. Keep every `"`, `,`, `{`, `}`, `[` and `]` exactly where it is.
3. Click **Commit changes…**, choose **Create a new branch**, then **Propose changes**, then **Create pull request**.
4. Wait about a minute. Vercel comments on the pull request with a **Preview** link and a ✅ or ❌.
   - ✅ Open the preview, check it, then click **Merge pull request**. The live site updates in a minute or two.
   - ❌ Click **Details** next to the Vercel check to read the error. It's usually a missing quote or comma near the line you edited. Fix it on the same branch, and the check reruns.
5. Never upload `node_modules`, `.next`, `out`, `.env` files or `.privacy-terms.txt`.

## Run it on your computer

```bash
npm install      # once
npm run dev      # then open http://localhost:3000
```

---

## Privacy check

`npm run privacy` also runs inside `npm run build`. It fails if any file contains:

- internal links, a work email address, or token-looking strings
- pay, hiring-decision or performance-process words (the full list is in `scripts/privacy-check.mjs`), except the two approved tool descriptions
- any name or internal tool name in your private **`.privacy-terms.txt`** file

`.privacy-terms.txt` is git-ignored, so the names themselves never reach GitHub. On a new computer, copy `.privacy-terms.example.txt` to `.privacy-terms.txt` and add names, one per line.

**House rules:**
- Only aggregate numbers, each with its source.
- No names except mine.
- Product previews use made-up data only.
- No screenshots of real tools.
