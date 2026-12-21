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

One page template for every page, so the site reads as one place, and each thing is said once.

### At a glance

| | |
|---|---|
| **Layout** | A 640px column (about 592px of content) between dashed side lines, with the same side rails, dashed dividers, bottom bar and footer on every page. |
| **Template** | Page title (Newsreader 36px), one grey line, then sections: a Newsreader 20px heading and simple rows in one or two columns. No boxed card grids, breadcrumbs or count chips. |
| **Type** | Body Geist 16px (1.6 line height), secondary 14px, row titles 15px medium, Geist Mono only for small labels. |
| **Colour** | One warm colour on every page: background `#FFF5F1`, main colour `#D2361F` (links, active tab, hover and top pill), with a soft wash of a few light colours behind. Cards stay white and text stays dark. Icon tiles cycle through six bright colours. |
| **Icons** | Real marks on white 32px tiles: official company logo files from `public/logos/`, tool logos from the open simple-icons set (Claude, Vercel, GitHub, Next.js, React, TypeScript, Wellfound), and flags for places. Slack, Devin, Gem and Calamari, EdTech (stealth) and Astra HR Services use an icon on a tile in their colour. Other icons are white on solid colour tiles; quote initials sit on coloured avatars. |
| **Spacing** | An 8px scale: 48px per section, 24px between a heading and its rows. |
| **Motion** | Sections fade in and rise 8px; numbers count up once; icon tiles bounce on row hover; experience rows appear one after another; the avatar gives one small tilt on load; the candidate board moves a card at a time; pages fade softly. Only the company and country strips loop. Reduced motion keeps everything still. |
| **Access** | Tap targets of at least 40px, WCAG AA text in both themes, no sideways scroll at 375px. |

### Little touches

- 🛩️ **The paper plane.** Click an email link or copy my email (the button or **C**) and a line-style plane flies a short curve from the button and fades in about 700ms.
- ⚙️ **Dock settings.** The dock shows page links and a gear: Commands (⌘K), Theme, and optional Sound (soft clicks) and Snow, both off until switched on. The right rail has the same switches on wide screens.
- 🦉 **Ollie.** See [Mascots](#mascots).
- ⌘ **Command menu.** ⌘K or Ctrl K jumps to any page, section or action. Type `g` then a letter: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- 🌗 **Light first, dark too.** The theme button or the ⌘K menu switches, and the choice is remembered.
- 🅼 **Site mark.** The "M" squircle in the accent is the favicon, home-screen icon and share-image mark.

### Pages

| Page | What lives there |
|---|---|
| [Home](#home-page) | Short previews: who I am, 3 tools, the experience list, 3 numbers, 3 quotes, and how to reach me |
| [`/journey`](#journey-page) | Companies and roles, a short changelog of firsts told nowhere else, off-sites, teams, countries and education |
| [`/built`](#built-page) | The only place tools are described: one list grouped by category, plus the stack behind them |
| [`/approach`](#approach-page) | Five rules I hire by and how I work |
| [`/praise`](#praise-page) | Awards, recommendations (one quote each) and certifications |
| `/hello` | Email, LinkedIn, GitHub, and Off the clock with Ollie |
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
| `--ember` | `#ff6a55` | `#d2361f` | The one accent: links, focus rings and the paper plane |
| `--ok` | `#4ade80` | `#16a34a` | The "Open to a chat" dot only |

Older colour hooks still in the markup (`--c`, `tone-*`) are ignored by the stylesheet on purpose, so nothing turns colourful again by accident.

---

## Home page

Short previews only; each links to the page that has the full story.

- **Status pill.** "Hiring for Fireflies.ai" at the top; it slides away once you scroll.
- **Side rails (1280px up, every page).** Left: "Open to a chat", Gurugram with its coordinates and my local time. Right: theme, search, Sound, Snow and Follow me links (LinkedIn, GitHub, email).
- **Hero.** My cartoon, my name, what I do, one line of background, and four counts: 6 companies, 15 teams built, 30+ countries, 22 tools.
- **Work.** Three tools as previews: a picture, the name and its category. **See all 22 tools** goes to Built.
- **Experience.** Company icon, company, role and years, newest first.
- **Proof.** The three numbers with their sources in three even boxes, a small chart of offer acceptance by year (66% in 2021 to 94% in 2026), three quotes, and and nothing else.
- **Teams at.** All ten companies as icon + name chips on a slow loop that pauses on hover.
- **Where I've hired.** Two rows of country flags moving in opposite directions, with a link to Journey.
- **Teams I built from scratch.** Fifteen colourful chips that pop in one by one.
- **Off-sites.** Four small cards that lift on hover.
- **Closing.** "Let's build your [cartoon] team? Say hello", my email with a copy button and the press-C hint.
- **Footer.** One quiet line: ©, the ⌘K hint and Back to top. Pages are in the dock, and my profiles in the rail (or the phone menu).

**To change it:** the words are `onePage` in `src/content.ts`; the sections are in `src/components/one/Sections.tsx`, and the status pill and rails in `src/components/one/Client.tsx`.

## Journey page

- **Where I've worked.** Every company as a row with its icon, role and years. Open a row to see each role, its years and what I did there, plus a link to the company's site.
- **Changelog.** Firsts told nowhere else (first-day onboarding, the first hiring team, the first hiring workflow and guide), with one filter row for the year and a key.
- **Off-sites, teams, countries and education.** Simple rows in two columns; countries as flag pills in four regions.

### Change it

- **Companies:** `work` in `src/content.ts`. Each company's icon is set by name in `src/components/ui/CompanyIcon.tsx`; `url` adds a small link to the company's site. Any company with several rows in `journey.roles` gets the dropdown; mark the current role with `current: true`.
- **Countries:** `engine.countries`. Flag codes and regions live in `src/components/ui/CountryFlags.tsx`.
- **Changelog entries:** `journeyPage.entries`, with `kind` one of `role`, `win`, `tool`, `hire`, `ops` (roles show under Where I've worked, not in the changelog).
- **Off-sites:** `journeyPage.offsites`.

## Approach page

- **The rules.** Five rules as a numbered list, straight under the page title.
- **Automation in practice.** One line and a link to the automations on Built.
- **How I work.** Nine habits in the same numbered style.

**To change it:** `approachPage` in `src/content.ts`; icons are `RULES` and `HOW` in `src/app/approach/page.tsx`.

## Mascots

| Who | Where and what |
|---|---|
| **Ollie the owl** | Lives only in the Off the clock card on Say hello. Every tap shows the next of his 12 moods. Drawing: `src/components/ui/Owl.tsx` |

## Companies

**Real logos.** Each company shows its official logo file from `public/logos/` in a 32px white tile (`src/components/ui/CompanyIcon.tsx`); EdTech (stealth) and Astra HR Services have no logo, so they get an outline icon in their colour. The "Hired for and alongside teams at" line on Home is plain text names from `journey.companies`.

## Built page

- **One filter bar.** All tools plus Recruiting, Sourcing, People Ops and Automation, with counts.
- **One list.** Every tool once, grouped by category, with its icon and what it does. Free tools carry a **Free** tag and Try it and Code links; tools with a product preview open it with **Preview**.
- **Play with the board.** An optional drag-around board of all 22 tools, behind a toggle.
- **Built with.** The stack in three groups (Build, Ship, Run), each tool with what I use it for. The GitHub row shows my public contribution count for the last year, which `scripts/github-count.mjs` reads from GitHub on every build (if GitHub can't be reached, the last saved count in `src/data/github.json` is used).

**To change it:** tools are `builtPage.live`, `builtPage.featured` and `builtPage.more` in `src/content.ts`; the stack is `onePage.stack`.

## Praise page

- **Awards.** The five Fireflies.ai awards, then **More wins at work** and **School and college**, as rows in two columns.
- **Recommendations.** Each one once, as its full quote with its theme, the person, role and year. Six show at first; **Show all 12 recommendations** opens the rest.
- **Certifications.** Compact rows: course, issuer and year, then the publication.

**To change it** (all in `src/content.ts`): `recognition.awards`, `recommendations.items` and `recognition.certifications`.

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
