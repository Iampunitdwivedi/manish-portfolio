# manish-portfolio

Personal portfolio of Manish Shekhawat, Head of Recruiting & Culture at Fireflies.ai. It covers hiring, people ops and the tools I build for my team.

**Live site: [manish-portfolio-sepia.vercel.app](https://manish-portfolio-sepia.vercel.app)**

## What's new: deep, glowing and lively

The site is product-like and uncluttered, in the spirit of tools such as Superhuman, Grok and Raycast: a deep near-black canvas lit by soft colour glows, crisp white type, glassy cards and one vivid accent.

- **Dark first, light theme too.** It follows your system setting, or you can switch with the theme button or the ⌘K menu.
- **Deep canvas, faint glows.** A near-black page (a soft lavender white in light mode) lit by faint violet, coral and orange light, kept at about half the strength it once had so a busy reader sees the words first. A gentle wash stays behind the whole page as you scroll, and each home section gets one faint pool of colour on alternating sides.
- **Glass cards.** Cards, windows and buttons are frosted glass with a hairline edge and a lit top rim. They lift slightly and glow on hover. The glass only blurs what is behind it and never boosts its colour.
- **One vivid accent.** Coral running into orange, used for the hero's second line, the status dot, links, focus rings, hover glows and the site mark.
- **One spacing system.** A 1080px page width, calm section spacing and soft 12–16px corners everywhere.
- **One type system.** Inter for words, with big, tight, confident headings; a mono face only for keycaps.
- **A page menu on phones and tablets.** Below 1024px wide the page links move into a menu button at the top right. It opens a small sheet with Journey, Built, Approach, Praise and Say hello, each an easy 48px tap. It closes with Esc, a tap outside, or when you pick a page, and works with a keyboard and screen readers. On laptops and desktops the links sit in the top bar as before.
- **⌘K / Ctrl K command menu.** Jump to any page, section or action. Type `g` then a letter to go straight there: `g j` Journey, `g b` Built, `g a` Approach, `g p` Praise, `g s` Say hello, `g h` Home.
- **Company logos on a slow loop.** On the home page, the companies I've hired for glide past continuously as pills, each with the company's real logo on a small white tile and its name. The loop pauses under your pointer.
- **Less decoration.** No light fans, streaks, emoji badges, shimmer or glossy icons. Colour comes from the one accent, colour-coded icon tiles and faint background light.
- **One mascot: Ollie the owl, only where it helps.** As the corner companion, which hides on phones, where it would sit on top of text. More in [Mascots](#mascots) below.
- **Four product previews.** Candidate board, search-string builder, trial tracker and payroll checks. They're built in HTML with made-up data only.
- **A quiet click feel.** Buttons, filter chips, menu rows and link cards press in slightly when clicked, and phones show no grey tap flash. Only things you can click lift on hover; plain info cards, such as the Approach rules and the Built tool groups, stay still (the at-a-glance tiles on Journey and Approach are links, so they lift). Journey's year filter is a floating segmented control that scrolls in one row on phones, with a soft edge fade; Built filters with colour-coded category tiles.
- **Motion.** Content fades up once, pages fade in, and the company logos move as above. All of it, the click press included, switches off when you turn on "reduce motion", and the logos then sit in one still, wrapped row.

### Pages

| Page | What's on it |
|---|---|
| Home | Hero (headline, one line, three colour-coded quick facts, two buttons) and a moving row of company logos, three proof numbers each with its own icon and colour, every company on one even list (Fireflies.ai's five roles fold into a dropdown) with a green hiring-reach card (30+ countries), a built preview with two free tools, kind words, and a closing call to action. Search lives in the top bar (⌘K) |
| `/journey` | Colour-coded counts at a glance, every company on one list, a changelog that opens on the latest three years (one button shows the rest) with a year filter, off-sites with notes, teams built from scratch, and education. More in [Journey page](#journey-page) below |
| `/built` | Colour-coded category tiles that filter the page (with a count each), the free tools, four featured tools with product previews, then every other tool grouped into one card per category. More in [Built page](#built-page) below |
| `/approach` | Colour-coded counts at a glance, five rules I hire by (each with its own icon, colour and number), the automations behind rule three tagged by category, and how I work, each habit with its own icon |
| `/praise` | An at-a-glance row of counts, award cards, earlier wins in two panels, a spotlight recommendation and a quote wall, and certification tiles. More in [Praise page](#praise-page) below |
| `/hello` | Email as a big coral copy button (press C; the icon turns green when copied), LinkedIn (blue) and GitHub (slate) as cards with a one-line note, and Off the clock: each interest with its own icon and colour, plus languages |
| 404 | A short note, a button home, and links to every page |

`/impact` now redirects to the proof section on the home page. Earlier designs are kept on branches `archive/v1-single-page` and `archive/v2-pages`.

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

All colours are tokens at the top of `src/app/globals.css`, with one set for dark mode and one for light.

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--canvas` | `#060608` | `#f7f6fb` | Page background |
| `--card-bg` | white 5.5% to 1.8% glass | white glass | Cards and name pills |
| `--hairline` | white 8% | ink 8% | Borders and dividers |
| `--text` | `#fafafa` | `#0b0b10` | Body text |
| `--muted` | `#a3a3ad` | `#55555f` | Secondary text (passes AA) |
| `--ember` | `#ff6a55` | `#d2361f` | The one accent (light mode is deeper so it passes AA) |
| `--grad-accent` | coral to orange | deeper coral to amber | The hero's gradient line |
| `--glow-violet`, `--glow-coral`, `--glow-orange` | soft violet, coral and orange light | a faint 7–9% tint, so white stays clean | Background glows only, never text |
| `--ambient` | 0.75 | 1 | Strength of the page-long colour wash |

Home sections carry a `data-mood` attribute that picks their soft background light: `teal` and `violet` give violet, `green` gives orange, `plum` gives coral. The `.mood-wash` pool is drawn at 50% opacity in dark and 70% in light. For more colour, raise the `--glow-*` tokens rather than the pools. Cards use `backdrop-filter: blur(16px)` with no saturate, so they don't pick up the glow.

## Home page

- **Hero.** The headline and one line, then three colour-coded quick facts (`homeHero.facts`): at Fireflies.ai since 2020 (violet), 11 teams built from scratch (blue) and 30+ countries hired in (green). Then the two buttons and the moving logo row.
- **Proof.** Three numbers, each with its own icon and colour: offer acceptance (coral handshake), candidate rating (amber star) and time-to-hire (blue timer). The label takes the colour; the source stays muted.
- **Ten years, six companies.** The shared company list, with Fireflies.ai's roles in a dropdown, beside a green hiring-reach card.
- **Tools my team runs on.** The candidate board tints each stage (sourced teal, screened blue, interview violet, offer amber, joined green), and its initials take their stage's colour. The three tool cards use the Built category colours (search teal, payroll violet, bot amber), and the two free tools are teal and blue.

## Journey page

Built to be skimmed in seconds, newest first, and colour-coded like Built and Praise.

- **At a glance.** Five colour-coded tiles with counts taken from the content: companies, milestones, off-sites, teams built and countries hired in (30+). Each jumps to its section.
- **Where I've worked.** One list with every company, role and date (no tabs to click through). Each row has a thin bar and a date pill in the company's own colour. Fireflies.ai folds its five roles into a dropdown, so every row is the same height until you open it; inside, the climb shows as a small ladder with the current role lit. The same list sits on the home page (`src/components/ui/ExperienceList.tsx`). It uses native details and summary, so it works with a keyboard and without JavaScript.
- **Changelog.** Roles, wins, tools, hires and ops, grouped by year. Each type has its own colour and icon, shown on every entry and in a legend with counts above the list:

  | Type | Colour | Icon |
  |---|---|---|
  | Role | violet | briefcase |
  | Win | coral | trophy |
  | Tool | blue | wrench |
  | Hire | green | person with a plus |
  | Ops | amber | sliders |

  Titles are bold. The company is named only when it isn't Fireflies.ai. Off-sites are left out here because they have their own section.
- **Year filter.** A floating segmented control that stays under the top bar. Picking a year shows just that year and brings it into view. With **All**, the list opens on the latest three years and a **Show earlier years** button adds the rest.
- **Off-sites.** One card per off-site in its own colour, with a map-pin icon, the place in bold, the country, a year pill and a short note.
- **Teams and countries.** Each team built from scratch has its own icon and colour (code for Engineering, a wallet for Finance, a palette for Design, and so on). The countries hired in sit in one green card as flag pills in four region groups, each with its own icon, colour and count: Asia-Pacific (coral, 10), Americas (blue, 5), Europe (violet, 7) and Middle East & Africa (amber, 4). Static, no motion. Flags are emoji, so Windows shows the two-letter country code instead.
- **Education.** One card per school, with a cap or school icon, a year pill and the details.

### Change it

- **Companies:** `work` in `src/content.ts`. `color` sets each row's bar, icon tile and date pill; `icon` picks the tile's icon (`mic`, `rocket`, `hotel`, `cap`, `search` or `briefcase`, mapped in `src/components/ui/ExperienceList.tsx`); `url` adds a small link to the company's site, only where it is known. Any company with more than one row in `journey.roles` gets the dropdown (its site link sits inside the opened panel); mark the current one with `current: true`.
- **Countries:** `engine.countries`. Each one's flag code and region live in `src/components/ui/CountryFlags.tsx`; region names are `journeyPage.regionLabels`.
- **Changelog entries:** `journeyPage.entries`. `kind` is one of `role`, `win`, `tool`, `hire`, `ops` (`event` rows are hidden). Each type's colour and icon are `KINDS` in `src/components/pages/JourneyParts.tsx`.
- **Off-sites:** `journeyPage.offsites`, each with a `note`.
- **Team icons and colours:** `TEAM_ICONS` in `src/app/journey/page.tsx`. A team not listed there gets a neutral people icon.

## Approach page

Colour-coded like Journey, Built and Praise, so each idea is easy to pick out.

- **At a glance.** Three tiles with counts taken from the content: rules I hire by, automations in daily use and ways I work with my team. Each jumps to its section.
- **Rules.** One card per rule, each with its own icon and colour, a large faint number and the rule as a bold headline: search (teal), handshake (blue), bot (amber), message with a heart (coral) and target (violet).
- **Automation in practice.** One card per automation, with an icon and a category pill in the same colours as the Built page: amber Automation, blue Recruiting, violet People Ops.
- **How I work.** Nine habits in a three-column grid, each with its own icon and colour, such as an alarm clock for Flag early and an open door for Open door.

### Change it

- **Rules, automations and habits:** `approachPage` in `src/content.ts`. Each automation has a `category` (one of the Built categories).
- **Icons and colours:** `RULES`, `BOTS` and `HOW` in `src/app/approach/page.tsx`, in the same order as the content. Anything past the end of a list gets a neutral icon.

## Mascots

The site has one mascot, **Ollie the owl**. It only appears where it does a job, so the pages stay calm:

| Where | What Ollie does |
|---|---|
| Corner companion | Appears once the hero scrolls away. Its mood changes with the section in view or the page you're on. Its speech bubble only appears when you click or tap it, so it never covers the page, and each click gives a new reaction |

Ollie has 12 moods: happy, excited, wink, love, shocked, sleepy, thinking, proud, dizzy, curious, laughing and cool. Each changes the drawing, not an emoji badge.

All mascot motion stops when "reduce motion" is on.

**To change it:**

- **Lines, moods and click reactions:** `ollie` in `src/content.ts`.
- **The drawing:** `src/components/ui/Owl.tsx`.

## Companies

**Company list** ("Ten years, six companies", Home and Journey): every company is an icon tile in its own colour, the same style as the icons on every other page.

| Company | Icon | Colour | Link |
|---|---|---|---|
| Fireflies.ai | sound wave | violet | fireflies.ai (inside the roles dropdown) |
| Pesto Tech | rocket | teal | pesto.tech |
| OYO | hotel | rose | oyorooms.com |
| EdTech (stealth) | graduation cap | amber | none |
| Anzy Careers | person search | blue | anzyglobal.com (the firm now trades as Anzy Global) |
| Astra HR Services | briefcase | teal | none |

Links are added only where the company's site is known.

**Home strip** ("Hired for and alongside teams at"): `journey.companies`, each shown with its official logo from `public/logos/` (taken from the company's own site or brand assets; Amazon from Wikimedia Commons, Swiggy and Visa from Simple Icons). To add one, put a square PNG (112×112) or SVG in `public/logos/` and add a line to `companyLogos` in `src/content.ts`, keyed by the name exactly as written; add `full: true` if the logo is already a full app icon.

## Built page

Each category has one colour and one icon, and every tool's icon takes its category's colour, so the page reads by colour:

| Category | Colour | Icon |
|---|---|---|
| Recruiting | blue `#2f6fec` | briefcase |
| Sourcing | teal `#0d9488` | magnifier |
| People Ops | violet `#8b5cf6` | people |
| Automation | amber `#e0901a` | bolt |

- **Category tiles.** Five tiles at the top (All tools plus the four categories), each with its icon, how many tools it holds and one line about it. They are the filter: click one to show only that category. The chosen tile takes its colour's edge.
- **Free to try.** The two public tools, with Free and No sign-in pills, the category in its colour, and Try it and Code buttons.
- **Featured.** Four product previews, each captioned with its coloured category tag and a bold title.
- **Everything else.** One card per category with a tinted header (icon, name, one line and a tool count), then its tools, each with its own icon in the category colour and a bold title. The cards sit in two balanced columns.

**To change it:** tools are `builtPage.live`, `builtPage.featured` and `builtPage.more` in `src/content.ts`; the line under each category is `builtPage.categoryNotes`. Category colours and icons are `CATS` in `src/components/pages/BuiltParts.tsx`. Counts come from the lists, so they update themselves.

## Praise page

Three sections, each with its own shape, under an at-a-glance row:

- **At a glance.** Four colour-coded icon tiles with counts taken from the content: Fireflies.ai awards (amber trophy), recommendations (coral quote), certifications (indigo cap) and earlier wins (bronze medal). Each jumps to its section.
- **Awards.** The five Fireflies.ai awards are even cards, each with its own icon and colour (an orange flame for No Chill, a gold bolt, a violet rocket, a green trend line, a teal battery), a thin line of that colour along the top, a faint glow in the corner and a date pill. A sixth tile sums them up: 5 awards, one every year from 2021 to 2025, with the five coloured award icons in a row that pop in one by one. Earlier wins sit in two compact panels, **More wins at work** and **School and college**, each with its own coloured icon too.
- **Recommendations.** Each one has a theme tag with its own icon and colour (Trust, Leadership hiring, Beyond the basics, Interview prep, Empathy, Right fit, Communication, Grit, Follow-through, Humble, Easy process, Candidate care). Then the key sentence in bold, the full quote in grey, and the person with initials in the same colour, the year beside the name and the role below. The first is a spotlight in large type. Six cards show at first, and a **Show all 12 recommendations** button opens the rest. A link goes to all of them on LinkedIn.
- **Certifications.** Tiles in the issuer's brand colour: a topic icon (people for diversity, a megaphone for employer branding, a chart for Google Analytics, and so on), the course in bold, the issuer with a small brand mark and a green tick, and a year pill. The publication has its own card below.

Every icon sits on a soft tile of its own colour, readable in both themes, matching Home, Journey, Built and Approach. Dates are coloured pills in each card's colour. The earlier wins sit in two cards, More wins at work (blue) and School and college (indigo), each with a coloured header, an icon and a count. The awards summary has an amber top line and glow, and the publication card is teal.

**Motion:** cards fade up once as they scroll in, and the awards shelf fills in one icon at a time. Nothing shimmers or wiggles. Info cards don't lift on hover because they aren't links; the count tiles, which are, do. All of it is off with "reduce motion".

**To change it** (all in `src/content.ts`):

- **Awards:** `recognition.awards`. An award with `featured: true` becomes a card; the others go into the two panels. `icon` picks its icon.
- **School and college:** an award goes in this panel when its `org` is listed in `praisePage.schoolOrgs`.
- **Recommendations:** `recommendations.items`. The first one is the spotlight. `short` is the bold key line and `theme` picks the tag; the tag words are in `praisePage.quoteThemes`, and each theme's icon and colour are in `THEMES` in `src/components/pages/PraiseParts.tsx`.
- **Certifications:** `recognition.certifications`. `icon` picks its icon, `color` the issuer's brand colour and `mark` the letter in its brand mark.
- **Icons available:** flame, zap, rocket, trending, battery, handshake, bulb, star, run, medal, trophy, cap, users, megaphone, chart, code, badge, search, compass and book. Each award icon's colour is in `TONES` in `src/components/pages/PraiseParts.tsx`.
- **Summary tile, headings and buttons:** `praisePage` (`shelfStat`, `shelfStatLabel`, `shelfStatText`).

## Change the words

Every piece of text is in **`src/content.ts`**. Open it, change a sentence and save. You never need to touch the design files.

Colours, spacing, type and motion are the tokens at the top of `src/app/globals.css`, with one set for dark mode and one for light.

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
