# manish-portfolio

Personal portfolio of Manish Shekhawat, Head of Recruiting & Culture at Fireflies.ai. It covers hiring, people ops and the tools I build for my team.

**Live site: [manish-portfolio-sepia.vercel.app](https://manish-portfolio-sepia.vercel.app)**

## Design: calm, clean, easy to scan

White space, plain type, one accent and quiet motion, so an executive can skim any page in seconds.

- **Colour.** A white page in light mode (near-black in dark), near-black text, one grey for secondary text and one accent: the coral red. Green is used only for status (the "Open to a chat" dot, Joined on the candidate board, Done on payroll checks). Company logos keep their own colours; nothing else is colour-coded.
- **Type.** Geist for text and Newsreader (a serif, regular weight) for titles. Body 15–16px, section titles 20–24px, page titles 36–52px, and a reading width of about 600px.
- **Spacing.** An 8px scale. Sections sit 72px apart on desktop and 48px on phones, with almost no divider lines.
- **Surfaces.** One card style: white (or near-black) fill, a 1px light border and a 12px radius. A shadow appears only on hover, on things you can click.
- **Icons.** One set (Lucide), one stroke width, the glyph always half its tile, in near-black (white in dark mode) on a white tile with a thin border.
- **Footer.** Ollie with my name and role on the left (the name appears once), the links in two labelled groups (Explore: Journey, Built, Approach, Praise; Connect: Say hello, LinkedIn, GitHub) so it never repeats the dock, then a bottom line with the year and city, a ⌘K hint and Back to top.
- **Site mark.** The "M" squircle is the favicon, home-screen icon and share-image mark, in the accent `#d2361f` with a white M. It no longer appears on the page itself.
- **Light first, dark too.** New visitors get the light theme (a near-white `#fcfcfc` page); the theme button or the ⌘K menu switches to dark, and the choice is remembered.
- **⌘K / Ctrl K command menu.** Jump to any page, section or action. Type `g` then a letter to go straight there: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- **A menu on phones.** Below 768px wide the four top-bar links move into a menu button. Each link is an easy 48px tap.
- **Inner pages start with content.** The count tiles at the top of Journey, Built, Approach and Praise are now one row of slim chips, so the real content starts on the first screen.
- **Motion.** One entrance: content fades up 8px once (350ms). Hovers take 150ms. The company logos glide past slowly and pause under your pointer. On the home page one card on the candidate board moves a stage every few seconds, and the board pauses while your pointer is on it or it's off screen. Content is hidden for its entrance only after the script has marked everything already on screen, so nothing can stay faded. All motion stops when "reduce motion" is on: the board stays still and the logos sit in one wrapped row.
- **Tap targets** are at least 44px tall, and text passes WCAG AA in both themes.

### Pages

| Page | What's on it |
|---|---|
| Home | One notebook-style page: hero with my cartoon, six picture cards, experience, proof (numbers, quotes, logos), notes, fun cards and a big closing line. More in [Home page](#home-page) below |
| `/journey` | Jump chips, the company timeline, a changelog with a year filter, off-sites, teams, countries and education |
| `/built` | Filter chips with counts, the free tools, four product previews and every other tool by category |
| `/approach` | Jump chips, five rules I hire by, the automations behind rule three and how I work |
| `/praise` | Jump chips, awards, earlier wins, recommendations and certifications |
| `/hello` | Email as a big copy button (press C), LinkedIn and GitHub, and Off the clock |
| 404 | A short note, a button home, and links to every page |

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
| `--sunk` | `#161618` | `#f4f4f5` | The soft tile behind the candidate board, and icon tiles |
| `--hairline` | white 9% | ink 9% | Borders |
| `--text` | `#f4f4f5` | `#111113` | Body text |
| `--muted` | `#a1a1aa` | `#5f5f68` | The one grey for secondary text (passes AA) |
| `--ember` | `#ff6a55` | `#d2361f` | The one accent: links, the Get in touch button and focus rings |
| `--ok` | `#4ade80` | `#16a34a` | Status only |

Older colour hooks still in the markup (`--c`, `tone-*`) are ignored by the stylesheet on purpose, so nothing turns colourful again by accident.

## Home page

A notebook-style page: one 592px column between dashed guide lines, small serif titles (Newsreader) over 15px body text (Geist), tight spacing and pastel picture tiles. A warm glow sits in the top corner.

- **Dock.** The site's navigation is a small dark dock floating at the bottom centre: Home, Journey, Built, Approach, Praise and Say hello, then search (⌘K) and the theme switch. Below 768px it shows the current page and a **Menu** that opens upwards.
- **Status pill.** A thin dark pill at the top cycles through what I'm doing now (still under reduced motion).
- **Side rails (1280px up).** Left: "Open to a chat", the three quick facts, Gurugram with its coordinates and my local time. Right: theme, search and Follow me links (LinkedIn, GitHub, email).
- **Hero.** My cartoon on a tilted card (tap to turn it over and find Ollie), my name, what I do with the Fireflies.ai logo inline, one line of background, and how to reach me.
- **Work.** A sideways row of six pastel picture cards, each with a live preview of the tool and a name label, and one line under it. The row runs past the column on wide screens. **See all 22 tools** links to Built.
- **Experience.** Logo, company, role, a dotted leader and the years, newest first, then one line on how I work.
- **Proof.** The three numbers with their sources in a dashed box, three quote cards with coloured initials, and the logo strip.
- **Notes.** The five latest things I built or shipped, each with a coloured icon, from the Journey changelog.
- **Stack.** The tools behind the work in three groups: Build (Claude, Devin), Ship (Vercel, GitHub, Next.js, React, TypeScript) and Run (Slack, Gem, Wellfound, Calamari), each with a small drawn mark and what I use it for. Edit `onePage.stack` in `src/content.ts`.
- **Fun cards.** Ollie (every tap shows the next of his 12 moods) and Off the clock (emoji chips for running, music, cooking and more).
- **Closing.** A big "Let's build your [cartoon] team? ↳ Say hello", then my email, a copy button and the press-**C** shortcut with its "Email copied" toast.
- **Footer.** Ollie with my name and role, the links in two groups, and a bottom line with the year, city and live local time.

**To change it:** all the words are `onePage` in `src/content.ts`; the six work cards are `onePage.work.items` (`shot` picks the preview). The sections are in `src/components/one/Sections.tsx`, the photo card, Ollie card, status pill and rails in `src/components/one/Client.tsx`, and the dock in `src/components/ui/Dock.tsx`.

## Journey page

- **Jump chips.** Companies, milestones, off-sites, teams built and countries hired in, each with its count. Each jumps to its section.
- **Where I've worked.** One list with every company, role and date, joined by a thin timeline line. Fireflies.ai folds its five roles into a dropdown with a small ladder; the current role is lit. The same list sits on the home page (`src/components/ui/ExperienceList.tsx`) and works without JavaScript.
- **Changelog.** Roles, wins, tools, hires and ops by year, each with its icon and a legend with counts. A floating year filter stays at the top of the screen; **All** opens on the latest three years and **Show earlier years** adds the rest.
- **Off-sites, teams, countries and education.** Plain cards and chips. The countries sit as flag pills in four region groups.

### Change it

- **Companies:** `work` in `src/content.ts`. `icon` picks the fallback icon (mapped in `ExperienceList.tsx`); a logo in `companyLogos` keyed by the same name replaces it. `url` adds a small link to the company's site. Any company with several rows in `journey.roles` gets the dropdown; mark the current role with `current: true`.
- **Countries:** `engine.countries`. Flag codes and regions live in `src/components/ui/CountryFlags.tsx`.
- **Changelog entries:** `journeyPage.entries`, with `kind` one of `role`, `win`, `tool`, `hire`, `ops`.
- **Off-sites:** `journeyPage.offsites`.

## Approach page

- **Jump chips** for rules, automations and ways I work.
- **Rules.** One card per rule with its number and the rule as a bold headline.
- **Automation in practice.** One card per automation with its category.
- **How I work.** Nine habits in a three-column grid.

**To change it:** `approachPage` in `src/content.ts`; icons are `RULES`, `BOTS` and `HOW` in `src/app/approach/page.tsx`.

## Mascots

The site has one mascot, **Ollie the owl**:

| Where | What Ollie does |
|---|---|
| Corner companion (1280px and wider) | Sits in the empty margin beside the content, so it never covers text or links. Appears once the hero scrolls away. Its mood follows the section in view; a click gives a reaction in a small bubble. Hover it and press × to minimise it to a small button; the site remembers that choice |
| Footer (every width) | Ollie is the footer's mark, beside my name and role, with the same click reactions shown under the role. The corner Ollie steps aside while the footer is on screen, so there are never two |

Ollie has 12 moods: happy, excited, wink, love, shocked, sleepy, thinking, proud, dizzy, curious, laughing and cool. All mascot motion stops when "reduce motion" is on.

**To change it:** lines, moods and labels are `ollie` in `src/content.ts`; the drawing is `src/components/ui/Owl.tsx`.

## Companies

**Company timeline** (Home and Journey): real logos for Fireflies.ai, Pesto Tech, OYO and Anzy Careers (the "A" mark from anzyglobal.com). EdTech (stealth) and Astra HR Services have no logo on file, so they show their initials (`mark` in `work`) on a solid tile the same size and shape as the logos. Links go to fireflies.ai, pesto.tech, oyorooms.com and anzyglobal.com (Anzy Careers now trades as Anzy Global).

**Home strip** ("Hired for and alongside teams at"): `journey.companies`, each with its official logo from `public/logos/`. To add one, put a square PNG (112×112) or SVG in `public/logos/` and add a line to `companyLogos` in `src/content.ts`, keyed by the name exactly as written; add `full: true` if the logo is already a full app icon.

## Built page

- **The board.** All 22 tools as tilted pastel cards on a dotted table. Drag them anywhere (or focus one and use the arrow keys; Shift moves further). Tap or press Enter to open a small card with what the tool does and, for the free tools, an Open link. Category tabs at the bottom dim the rest, a sticky note and a drawn pencil sit on the table, and **Tidy up** puts every card back. On phones the cards sit two across and drag sideways. Code: `src/components/pages/ToolBoard.tsx`; words: `builtPage.board`.
- **No repeats.** Each tool appears once. The detailed list below the board has every tool once.
- **Filter chips.** All tools plus Recruiting, Sourcing, People Ops and Automation, each with its count. Click one to show only that category.
- **Free to try.** The two public tools, with Free and No sign-in tags and Try it and Code buttons.
- **Featured.** Four product previews with made-up data, each captioned with its category and a bold title.
- **Everything else.** One card per category: its name, one line about it and a tool count, then its tools. The cards sit in two balanced columns.

**To change it:** tools are `builtPage.live`, `builtPage.featured` and `builtPage.more` in `src/content.ts`; each category's line is `builtPage.categoryNotes`. Counts update themselves.

## Praise page

- **Jump chips** for awards, recommendations, certifications and earlier wins.
- **Awards.** The five Fireflies.ai awards as even cards with a date pill, plus a tile that sums them up. Earlier wins sit in two compact panels, **More wins at work** and **School and college**.
- **Recommendations.** Each with a theme tag, the key sentence in bold, the full quote in grey, and the person, year and role. The first is a spotlight in large type. Six show at first; **Show all 12 recommendations** opens the rest, and a link goes to all of them on LinkedIn.
- **Certifications.** The course, the issuer with its small brand mark and a tick, and a year. The publication has its own card.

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
