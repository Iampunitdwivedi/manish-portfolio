# manish-portfolio

Personal portfolio of Manish Shekhawat, Head of Recruiting & Culture at Fireflies.ai. It covers hiring, people ops and the tools I build for my team.

**Live site: [manish-portfolio-sepia.vercel.app](https://manish-portfolio-sepia.vercel.app)**

## Design: calm, clean, easy to scan

One site, built from the home page: a single reading column, quiet colour and very little motion, so anyone can skim any page in seconds.

- **One layout everywhere.** Every page (Home, Journey, Built, Approach, Praise, Say hello and the 404) uses the same 640px column (about 592px of content) between dashed side lines, the same side rails, dashed dividers between sections, the same dock and the same footer. Inner grids are one or two columns, never more.
- **Type.** Page titles in Newsreader 36px, section headings in Newsreader 20px, card titles in Geist 15px medium, body in Geist 16px with 1.6 line height, secondary text 14px, and nothing under 12px. Geist Mono only for small labels. Headings in sentence case.
- **Colour.** Background `#FCFCFC`, text `#111113`, secondary `#5F5F68` and one accent, `#D2361F`. Green is used only for the "Open to a chat" dot. No pastel gradients or glows: a single soft off-white tile sits behind visuals.
- **Spacing and cards.** An 8px scale: 48px above and below every section, 24px between a heading and its content. One card style: a 1px light border, 12px radius, 16px padding and no resting shadow. Cards in the same row are the same height.
- **Company icons.** Every company mark sits in the same 32px white container with a 1px border and 8px radius, the official logo file centred at about 20px. EdTech (stealth) shows a lock and Astra HR Services a briefcase, never letters. On phones the role drops onto a second line under the company.
- **Quiet chrome.** The status pill at the top stays still and slides away once you scroll. The dock never covers the end of a page. From 1280px, theme and search live in the right rail and the dock shows page links only. Below that they stay in the dock.
- **Less noise.** At most one handwritten note per screen, and "Open to a chat" shows once per screen. The Work and Kind words rows show a clean partial next card with visible arrows and a soft fade instead of a cut word.
- **Site mark.** The "M" squircle is the favicon, home-screen icon and share-image mark, in the accent `#d2361f` with a white M.
- **Light first, dark too.** New visitors get the light theme; the theme button or the ⌘K menu switches to dark, and the choice is remembered.
- **⌘K / Ctrl K command menu.** Jump to any page, section or action. Type `g` then a letter to go straight there: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- **Motion.** Content fades in once with an 8px rise over 300ms and never stays faded. Nothing loops except Pebble's breathing. The candidate board moves one card the first time you see it, then rests. With "reduce motion" on, every animation is off.
- **Signature: the paper plane.** Click an email link or copy my email (the button or **C**) and a line-style paper plane in the accent flies a short curve from the button and fades in about 700ms. If Pebble is on screen, Pebble watches it go. In the closing "Say hello", a light dashed trail draws itself once as it scrolls into view.
- **Tap targets** are at least 40px, text passes WCAG AA in both themes, and nothing scrolls sideways at 375px.

### Pages

| Page | What's on it |
|---|---|
| Home | Hero with my cartoon, six work cards, experience, proof (numbers, quotes, logos), notes, stack, Ollie and Off the clock, and the closing "Let's build your team? Say hello". More in [Home page](#home-page) below |
| `/journey` | Jump chips, the company list with expandable roles, a changelog with one compact filter row, off-sites, teams, countries and education |
| `/built` | One filter bar, a "Play with the board" toggle, the free tools, four product previews and a clean two-column list of every other tool |
| `/approach` | Jump chips, five rules as a numbered list, automations in two columns and how I work as a numbered list |
| `/praise` | Jump chips, awards and recommendations in two columns, earlier wins and certifications as compact rows |
| `/hello` | The email card first (press C to copy), LinkedIn and GitHub below, and Off the clock as small chips |
| 404 | A short note, a button home and links to every page |

`/impact` redirects to the proof section on the home page. Earlier designs are kept on branches `archive/v1-single-page` and `archive/v2-pages`.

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

## Home page

The base for every page: one column between dashed guide lines, Newsreader titles over Geist body text, neutral tiles and no glow.

- **Dock.** The site's navigation floats at the bottom centre: Home, Journey, Built, Approach, Praise and Say hello. Below 1280px it also holds search (⌘K) and the theme switch, and below 768px it shows the current page and a **Menu** that opens upwards.
- **Status pill.** A thin pill at the top that reads "Hiring for Fireflies.ai". It stays still and slides away once you scroll, so it never covers text.
- **Side rails (1280px up, every page).** Left: "Open to a chat", what I'm doing now, the quick facts, Gurugram with its coordinates and my local time. Right: theme, search and Follow me links (LinkedIn, GitHub, email).
- **Hero.** My cartoon on a card that tilts gently on hover (tap to turn it over and find Ollie), my name, what I do with the Fireflies.ai logo inline, one line of background, and how to reach me.
- **Work.** A sideways row of six cards, each with a live preview on a soft off-white tile, with arrows and a partial next card. **See all 22 tools** links to Built.
- **Experience.** Company icon, company, role, a dotted leader and the years, newest first. On phones the role sits under the company.
- **Proof.** The three numbers with their sources, the Kind words row with arrows (a handwritten thank-you appears on the card under your pointer), and the company logos in one still, wrapped row.
- **Notes.** The five latest things I built or shipped, from the Journey changelog.
- **Stack.** Build (Claude, Devin), Ship (Vercel, GitHub, Next.js, React, TypeScript) and Run (Slack, Gem, Wellfound, Calamari), each on the same neutral tile. Edit `onePage.stack` in `src/content.ts`.
- **Ollie and Off the clock.** Ollie (every tap shows the next of his 12 moods) and my interests as small neutral chips.
- **Closing.** "Let's build your [cartoon] team? ↳ Say hello" in Newsreader 32px, a dashed paper-plane trail, my email with a copy button, the press-**C** hint and my signature.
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
| **Ollie the owl** | Lives only in the Ollie card on the home page (and behind my cartoon when you flip it). Every tap shows the next of his 12 moods: happy, excited, wink, love, shocked, sleepy, thinking, proud, dizzy, curious, laughing and cool. Drawing: `src/components/ui/Owl.tsx` |

My illustrated avatar is the face of the site: in the hero, the closing line and the footer. All mascot motion stops when "reduce motion" is on.

## Companies

**One container everywhere** (`src/components/ui/CompanyIcon.tsx`): 32px, white, a 1px light border and an 8px radius, with the official logo file centred at about 20px. A logo with its own background keeps it inside the same container. Companies with no logo on file get a neutral icon: a lock for EdTech (stealth) and a briefcase for Astra HR Services. Links go to fireflies.ai, pesto.tech, oyorooms.com and anzyglobal.com (Anzy Careers now trades as Anzy Global).

**Home strip** ("Hired for and alongside teams at"): `journey.companies`, each with its official logo from `public/logos/`, in one still, wrapped row. To add one, put a square PNG or SVG in `public/logos/` and add a line to `companyLogos` in `src/content.ts`, keyed by the name exactly as written.

## Built page

- **One filter bar.** All tools plus Recruiting, Sourcing, People Ops and Automation, each with its count. It filters the list and the board.
- **Play with the board.** A toggle opens the draggable board: all 22 tools as straight, neutral cards on a dotted table. Drag them anywhere (or focus one and use the arrow keys; Shift moves further). Tap or press Enter for a small card with what the tool does and, for the free tools, an Open link. **Tidy up** puts every card back. It loads only when opened. Code: `src/components/pages/ToolBoard.tsx`; words: `builtPage.board`.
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
