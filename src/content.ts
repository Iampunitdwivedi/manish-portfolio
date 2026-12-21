/**
 * ALL the words on the site live in this one file.
 * Edit text here; you never need to touch the design code.
 *
 * Rules (see README): no names other than mine, no pay figures, no internal
 * links, and NO COUNTS from Fireflies.ai (hires, headcount, offers):
 * percentages only. `npm run privacy` checks the rest.
 */

export const site = {
  name: "Manish Shekhawat",
  role: "Head of Recruiting & Culture",
  company: "Fireflies.ai",
  location: "Gurugram, India · working with a fully remote, global team",
  url: "https://manish-portfolio-sepia.vercel.app",
  city: "Gurugram",
  timeZone: "Asia/Kolkata",
  availability: "open to a chat",
  description:
    "Manish Shekhawat is a talent and people leader with 10+ years of experience. He built the people function at Fireflies.ai from its first hire and now leads recruiting, People Ops and culture for its fully remote team.",
};

/** Compact "Work" list (newest first), shown above the detailed timeline. */
export const work = [
  { org: "Fireflies.ai", role: "Head of Recruiting & Culture", years: "2020 – Now", color: "#7c3aed", icon: "mic", url: "https://fireflies.ai" },
  { org: "Pesto Tech", role: "Talent Acquisition Specialist", years: "2019 – 2020", color: "#0f766e", icon: "rocket", url: "https://pesto.tech" },
  { org: "OYO", role: "Senior HR, Tech Hiring", years: "2018 – 2019", color: "#e11d48", icon: "hotel", url: "https://www.oyorooms.com" },
  { org: "EdTech (stealth)", role: "Co-founder", years: "2018", color: "#d97706", icon: "lock", mark: "Ed" },
  { org: "Anzy Careers", role: "Senior Recruitment Specialist", years: "2017 – 2018", color: "#3b7bff", icon: "search", url: "https://anzyglobal.com" },
  { org: "Astra HR Services", role: "Technical Recruiter", years: "2016 – 2017", color: "#0d9488", icon: "briefcase", mark: "AH" },
] as { org: string; role: string; years: string; color: string; /** a key in the experience list's icon map */ icon: string; /** initials for a company with no logo on file */ mark?: string; /** the company's site, only where it is known */ url?: string }[];

/** Countries I have hired in (shown on the journey page). */
export const engine = {
  countries: [
    "India", "Brazil", "Philippines", "Nigeria", "Pakistan", "United States", "Indonesia",
    "Portugal", "Singapore", "Canada", "France", "Turkey", "Vietnam", "South Africa",
    "Bangladesh", "Argentina", "Australia", "Egypt", "Estonia", "Finland", "Germany",
    "Hungary", "Malaysia", "Taiwan", "Uruguay", "Spain",
  ],
};

/** Career timeline, newest first (from LinkedIn). */
export const journey = {
  title: "10+ years of hiring, one craft",
  lead: "From closing senior engineers for India's top tech companies to building a global people function from its first hire.",
  roles: [
    {
      years: "2025 – now",
      title: "Head of Recruiting & Culture",
      org: "Fireflies.ai",
      text: "Own hiring end to end for a fully remote, global team, holding the bar at A and A+. Oversee People & HR Ops: global payroll, equity education, onboarding, policy and governance.",
      tags: ["Talent", "People Ops", "Governance"],
      current: true,
    },
    {
      years: "2023 – 2025",
      title: "Global Lead, Talent, People Ops & Culture",
      org: "Fireflies.ai",
      text: "Scaled the people function 0→1 with no external recruiters. Ran a company offsite in Southeast Asia, fully in-house. 95% offer-to-join in 2023; 98% of candidates rated the experience 4.5+/5.",
      tags: ["Offsites", "Engagement", "Culture"],
    },
    {
      years: "2022 – 2023",
      title: "Recruiting & HR Manager",
      org: "Fireflies.ai",
      text: "Cut time-to-hire by a third, launched an HR playbook that cut coaching needs by 80%, and started async all-hands and happy hours across time zones.",
      tags: ["Employer brand", "Playbooks"],
    },
    {
      years: "2021 – 2022",
      title: "Lead Talent, Engineering & GTM",
      org: "Fireflies.ai",
      text: "Led a small talent team through a growth phase in which the company more than tripled. Automated the recruiting cycle and introduced fair pay mapping and a BYOD policy.",
      tags: ["Automation", "Scale"],
    },
    {
      years: "2020 – 2021",
      title: "Founding Recruiter, Tech & GTM",
      org: "Fireflies.ai",
      text: "First recruiter and first people hire. Built sourcing from scratch and hired across LATAM, Southeast Asia, South Asia and Africa, all by direct outreach.",
      tags: ["0 → 1", "Outbound"],
    },
    {
      years: "2019 – 2020",
      title: "Talent Acquisition Specialist",
      org: "Pesto Tech",
      text: "Connected Indian engineers with US startups. Helped grow cohorts 20× and revenue 10×, and set up the recruiting stack from scratch.",
      tags: ["EdTech", "Growth"],
    },
    {
      years: "2018 – 2019",
      title: "Senior HR, Tech & Non-Tech Hiring",
      org: "OYO",
      text: "Lateral and leadership tech hiring with no vendors. Closed OYO's first ML engineer for the consumer team in 15 days, with a 3× ROI on recruiting.",
      tags: ["Leadership hiring", "Tech"],
    },
    {
      years: "2018",
      title: "Co-founder, EdTech (stealth)",
      org: "Own venture",
      text: "Built an early learning platform for students preparing for armed-forces entrance exams: product, content and community.",
      tags: ["Founder", "Product"],
    },
    {
      years: "2016 – 2018",
      title: "Technical Recruiter → Senior Recruitment Specialist",
      org: "Astra HR Services · Anzy Careers",
      text: "Hired engineers for Amazon, Flipkart, Uber, Swiggy, Walmart Labs and more. Built founding teams for startups and beat targets by up to 400%.",
      tags: ["Agency", "Tech hiring"],
    },
  ],
  education: [
    { title: "Visvesvaraya Technological University", detail: "Bachelor of Engineering, First Class with Distinction · top 5% of the class · university athletics", years: "2011 – 2015" },
    { title: "Kendriya Vidyalaya", detail: "High school · School Captain · Student of the Year · Maths Olympiad and quiz winner", years: "2007 – 2010" },
  ],
  logoRowTitle: "Hired for and alongside teams at",
  companies: ["Fireflies.ai", "OYO", "Pesto Tech", "Amazon", "Flipkart", "Uber", "Swiggy", "Walmart Labs", "Myntra", "Visa"],
};

/**
 * Official logos for the home strip ("Hired for and alongside teams at"), taken from each company's own website or
 * brand assets. `full`: the logo is already an app icon, so it fills the tile edge to edge.
 */
export const companyLogos: Record<string, { src: string; full?: boolean }> = {
  "Fireflies.ai": { src: "/logos/fireflies.png" },
  "Pesto Tech": { src: "/logos/pesto.png", full: true },
  OYO: { src: "/logos/oyo.png", full: true },
  Amazon: { src: "/logos/amazon.svg" },
  Flipkart: { src: "/logos/flipkart.png", full: true },
  Uber: { src: "/logos/uber.png", full: true },
  Swiggy: { src: "/logos/swiggy.svg" },
  "Walmart Labs": { src: "/logos/walmart.png" },
  Myntra: { src: "/logos/myntra.png", full: true },
  "Anzy Careers": { src: "/logos/anzy.png" },
  Visa: { src: "/logos/visa.svg" },
};

/** Honours & awards from LinkedIn, newest first. `featured` ones sit on the trophy shelf. */
export const recognition = {
  title: "Recognition",
  lead: "Five Fireflies.ai awards in five years, and a habit of raising the bar that goes back to school.",
  shelfTitle: "Fireflies.ai awards",
  awards: [
    { icon: "flame", title: "No Chill", date: "Aug 2025", org: "Fireflies.ai", text: "For raising the bar every single time. Annual Awards Meet, Mauritius 2025.", featured: true },
    { icon: "zap", title: "Hustle Hero", date: "Aug 2024", org: "Fireflies.ai", text: "Exceptional contribution to culture growth during the 2024 Vietnam Global Meet Up.", featured: true },
    { icon: "rocket", title: "Hustle Hero Award", date: "Dec 2023", org: "Fireflies.ai", text: "“Keep running the culture like a Swiss Army knife.”", featured: true },
    { icon: "trending", title: "Onwards Award", date: "Dec 2022", org: "Fireflies.ai", text: "Relentless focus on hiring goals and making Fireflies a great place to work for great candidates.", featured: true },
    { icon: "battery", title: "Energy Award", date: "Dec 2021", org: "Fireflies.ai", text: "“Keep scaling and bringing out great hustlers to join our mission.”", featured: true },
    { icon: "handshake", title: "Hustle on Closure", date: "Dec 2021", org: "Fireflies.ai", text: "Sourcing from scratch and closing remote engineers end to end, at a 77% offer-to-join ratio." },
    { icon: "bulb", title: "New Product Hackathon", date: "Dec 2021", org: "Fireflies.ai", text: "Designed and pitched a new B2B SaaS feature in two hours." },
    { icon: "star", title: "Super Star Performer", date: "2018", org: "Anzy Careers", text: "Three quarters in a row, hitting 150%, 250% and 400% of target." },
    { icon: "run", title: "Marathon Runner", date: "2015", org: "College", text: "Avid runner, keeping a tight hold on fitness." },
    { icon: "medal", title: "Overall Hustle", date: "College", org: "Visvesvaraya Technological University", text: "School captain and athletics team captain." },
    { icon: "trophy", title: "Sports Captain", date: "School", org: "Kendriya Vidyalaya", text: "Football and basketball captain, national-level cricket, and prizes in athletics, karate, quiz and debate." },
    { icon: "cap", title: "Student of the Year", date: "School", org: "Kendriya Vidyalaya", text: "Science topper, and best in extracurricular activities." },
  ],
  certifications: [
    { icon: "users", title: "Data-Driven Diversity Recruiting", issuer: "SeekOut", date: "2021", mark: "S", color: "#7a3fd1" },
    { icon: "megaphone", title: "Employer Branding Certification", issuer: "hirist", date: "2021", mark: "h", color: "#f05a28" },
    { icon: "target", title: "Frictionless Sales Certified", issuer: "HubSpot", date: "2020", mark: "H", color: "#ff5c35" },
    { icon: "chart", title: "Google Analytics for Beginners", issuer: "Google", date: "2020", mark: "G", color: "#4285f4" },
    { icon: "code", title: "Tech Recruiter Certification Program", issuer: "hirist", date: "2020", mark: "h", color: "#f05a28" },
    { icon: "badge", title: "Tech Recruitment Certified Professional", issuer: "SkillPanel", date: "2020", mark: "SP", color: "#7c3aed" },
    { icon: "search", title: "LinkedIn Recruiter Workshop", issuer: "OYO", date: "2019", mark: "O", color: "#ee2e24" },
    { icon: "compass", title: "Strategic Leadership", issuer: "Cavalier India", date: "2015", mark: "C", color: "#c81e1e" },
  ],
  publication: { title: "Engine downsizing: trend and technique", text: "Engineering publication" },
};

/**
 * Recommendations, quoted from LinkedIn (all set to public there). Quotes are
 * short excerpts of the full text. `short` is the one-liner for the scrolling strip.
 */
export const recommendations = {
  title: "What people say",
  lead: "Twelve recommendations on LinkedIn, from engineers and leaders I've hired along the way.",
  linkedin: "https://www.linkedin.com/in/manishshekhawatradar/details/recommendations/",
  items: [
    {
      theme: "trust", name: "Rakshit Garg", role: "Analytics Leader, Blinkit", year: "2019",
      quote: "The way he handled the entire hiring process end to end was excellent to say the least. Rest assured, if your profile is being handled by Manish you know that you're in good hands.",
      short: "If your profile is being handled by Manish, you know you're in good hands.",
    },
    {
      theme: "leadership", name: "Nagendra Prasad K S", role: "VP of Engineering, American Express", year: "2018",
      quote: "Thanks to Manish, I was able to make my career move from Amazon seamlessly. Manish has a matured head on young shoulders and that is needed when dealing with senior leadership hiring.",
      short: "A matured head on young shoulders: exactly what senior leadership hiring needs.",
    },
    {
      theme: "beyond", name: "Disha Venkataraman", role: "Hiring for creative roles, Country Delight", year: "2019",
      quote: "Manish is one of those rare HR professionals who go beyond the basics to make your employment shift a comfortable and informed one. He is approachable and diligent.",
      short: "One of those rare HR professionals who go beyond the basics.",
    },
    {
      theme: "prep", name: "Harsh Gandhi", role: "Full-Stack Engineer, ex-Hashnode, Gameskraft", year: "2018",
      quote: "He is very organized and prompt and provided me with many useful tips on interviewing. He is a true professional and an extremely talented recruiter.",
      short: "A true professional and an extremely talented recruiter.",
    },
    {
      theme: "empathy", name: "Raunak Kumar Agarwal", role: "Senior Engineering Manager, Microsoft", year: "2018",
      quote: "He took extra effort to understand what an individual needs and that is what makes the difference. Manish helped in my recruitment and the experience was very well handled.",
      short: "He took extra effort to understand what an individual needs.",
    },
    {
      theme: "fit", name: "Yaswanth Tavva", role: "Principal Software Engineer, Microsoft", year: "2018",
      quote: "Very much concerned to get the candidate the right job he/she deserves. Follow ups during the interview process are very well handled. Kudos to Manish!",
      short: "Very much concerned to get the candidate the right job they deserve.",
    },
    {
      theme: "communication", name: "Ekul Chugh", role: "Project Lead, QA, Metacube", year: "2019",
      quote: "Throughout my recruitment process there was never any communication gap. He always kept me updated about my profile status, which is a must quality for a recruiter to have.",
      short: "There was never any communication gap.",
    },
    {
      theme: "grit", name: "Debargho Chatterjee", role: "Engineering Leader", year: "2018",
      quote: "Manish is a highly professional, diligent and disciplined person. He has a never say die attitude. It's worth mentioning the awesome human being he is!",
      short: "A never-say-die attitude, and an awesome human being.",
    },
    {
      theme: "followThrough", name: "Abhay Kumar", role: "Staff Engineer, Walmart", year: "2018",
      quote: "He is the kind of person who will not rest till the task at hand is finished, always looking for challenges at work and a very fun loving person to work with.",
      short: "He will not rest till the task at hand is finished.",
    },
    {
      theme: "humble", name: "Ankit Jaiswal", role: "Lead Platform Engineer, Lowe's", year: "2018",
      quote: "He is a very humble and friendly person to coordinate with. It was a great experience working with Manish and getting to the right place in accordance with the skill set I carry.",
      short: "A very humble and friendly person to coordinate with.",
    },
    {
      theme: "easy", name: "Baidyanath Prasad", role: "Senior Engineering Manager", year: "2018",
      quote: "If you're looking for such opportunity then please send him your resume and sit back at home and start preparing for the interview. Best wishes!",
      short: "Send him your resume, sit back and start preparing for the interview.",
    },
    {
      theme: "care", name: "Jeevan Jyoti Sahoo", role: "Senior Software Engineer", year: "2018",
      quote: "I really liked the way he interacts with the candidate and does follow-ups.",
      short: "I really liked the way he interacts with candidates.",
    },
  ],
};

export const life = {
  title: "Off the clock",
  lead: "Wellness-first, endlessly curious, always up for a conversation about remote hiring.",
  items: [
    { icon: "run", label: "Endurance runner" },
    { icon: "bolt", label: "Calisthenics" },
    { icon: "ball", label: "Basketball & football" },
    { icon: "music", label: "Hobbyist musician" },
    { icon: "chef", label: "Home chef" },
    { icon: "book", label: "Avid reader" },
    { icon: "globe", label: "Curious about cultures" },
  ],
  languages: "Hindi (native) · English (full professional)",
};

/** Items still to confirm. `npm run privacy` prints these as reminders. */
export const needsConfirmation = [
  "Fireflies.ai percentages: confirm they can be public (most are already on LinkedIn)",
  "Offer acceptance 66% → 94% is from LinkedIn; check it matches the internal report before quoting it elsewhere",
  "Recommendation quotes are trimmed excerpts; check you're happy with each",
];

/* ======================================================================
 * REDESIGN (calm, product-style). The new home page reads from here.
 * Older exports above stay until the subpages are rebuilt, then go.
 * ====================================================================== */

export const ui = {
  skip: "Skip to content",
  homeLabel: "Manish Shekhawat, home",
  paletteLabel: "Search",
  paletteTitle: "Jump to a page or section",
  palettePlaceholder: "Jump to a page or section…",
  paletteEmpty: "Nothing matches. Try “built” or “email”.",
  paletteGroups: { pages: "Pages", sections: "On this page", actions: "Actions" },
  paletteFooter: { move: "to move", open: "to open", close: "to close" },
  themeToLight: "Switch to light theme",
  themeToDark: "Switch to dark theme",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  menuLabel: "Pages",
  newTab: "(opens in a new tab)",
  copied: "Copied",
  copyEmail: "Copy email address",
};

/** Top bar, in order. `key` is the shortcut after pressing g. */
/** The top bar: four plain links to the home page's sections. */
export const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
/** The deeper pages, for the command menu (g then the key) and the footer. */
export const pageLinks = [
  { label: "Journey", href: "/journey", key: "j" },
  { label: "Built", href: "/built", key: "b" },
  { label: "Approach", href: "/approach", key: "a" },
  { label: "Praise", href: "/praise", key: "p" },
  { label: "Say hello", href: "/hello", key: "s" },
];

/** Home sections, for the command menu. */
export const homeSections = [
  { id: "top", label: "Home", key: "h", hint: "Back to the top" },
  { id: "work", label: "Work", key: "w", hint: "Six tools my team runs on" },
  { id: "proof", label: "Proof", key: "i", hint: "Three numbers, kind words and companies" },
  { id: "about", label: "Experience", key: "o", hint: "Six companies, newest first" },
  { id: "stack", label: "Stack", key: "t", hint: "Claude, Devin, Vercel and the rest" },
  { id: "contact", label: "Contact", key: "c", hint: "Email, LinkedIn, GitHub" },
];

/**
 * The one-page home: hero, work, proof, about, notes, contact. Short and plain: no more than two lines per
 * description. Numbers, quotes and milestones are pulled from the rest of this file, so they stay in sync.
 */
export const onePage = {
  /** The thin status pill at the top of the home page; it cycles through these. */
  now: ["Hiring for Fireflies.ai"],
  /** Side rails on wide screens (1280px up). */
  rails: {
    status: "Open to a chat",
    basedIn: "Based in",
    place: "Gurugram, India",
    coords: "28.46° N · 77.03° E",
    localTime: "Local time",
    theme: "Theme",
    search: "Search",
    follow: "Follow me",
    email: "Email",
  },
  /** The photo card in the hero: my cartoon on the front, Ollie on the back. */
  photo: {
    alt: "Cartoon of Manish, smiling with his arms open",
    label: "My cartoon. Drag it to peel it off and carry it anywhere; tap it to turn it over.",
    back: "You found Ollie.",
  },
  intro: {
    im: "I'm the",
    at: "at",
    since: "since 2020. I build",
    key: "hiring engines",
    rest: ": lean, global teams from the first hire, with AI agents doing the busywork.",
    reach: "Want to work together? Reach me by",
    email: "email",
    or: "or on",
  },
  experience: { label: "Experience", more: { label: "Full journey", href: "/journey" } },
  kind: { label: "Kind words", more: { label: "All recommendations", href: "/praise" } },
  corner: {
    ollie: { label: "Mascot", title: "Ollie the owl", hint: "Tap for a new mood", moods: "12 moods" },
    life: { label: "Off the clock", title: "Runner, cook, musician" },
  },
  closing: {
    lines: ["Let's build", "your", "team?"],
    cta: "Say hello",
    note: "Building a lean, global team, or rethinking how you hire? I'm always up for a conversation.",
  },
  dock: { home: "Home", menu: "Menu" },
  /** Settings in the right rail (and the dock below 1280px). Both start off. */
  /** Four counts under the intro, taken from the content. */
  counts: { companies: "companies", teams: "teams built", countries: "countries", tools: "tools" },
  /** New sections further down Home. */
  /** A small hello beside my avatar on Home. */
  hello: "Hi, I'm Manish 👋",
  hired: { label: "Where I've hired", more: { label: "Full journey", href: "/journey#countries" } },
  settings: { label: "Settings", commands: "Commands", sound: "Sound", snow: "Snow", on: "On", off: "Off" },
  /** The second sticker in the hero: the full cartoon. */
  stickers: {
    fullLabel: "The full cartoon of me. Drag it to peel it off; tap it to turn it over.",
    fullAlt: "Cartoon of Manish in a doorway with his arms open",
    fullBack: "Door open, arms open. Come say hi.",
  },
  /** The tools behind the work. Only tools I actually use and name elsewhere on the site. */
  stack: {
    label: "Stack",
    idea: "What I build, ship and run things with.",
    /** The GitHub row's note. {n} is my public contribution count, read from GitHub at build time. */
    github: { count: "{n} contributions", period: "in the last year", href: "https://github.com/shekhawatm" },
    groups: [
      { title: "Build", items: [{ name: "Claude", note: "Tools, dashboards, playbooks" }, { name: "Devin", note: "People Ops bot" }] },
      { title: "Ship", items: [{ name: "Vercel", note: "Hosting and deploys" }, { name: "GitHub", note: "Code" }, { name: "Next.js", note: "This site" }, { name: "React", note: "Free tools" }, { name: "TypeScript", note: "Everything typed" }] },
      { title: "Run", items: [{ name: "Slack", note: "Bots and time off" }, { name: "Gem", note: "Screening agent" }, { name: "Wellfound", note: "Applicants" }, { name: "Calamari", note: "Leave" }] },
    ],
  },
  /** Handwritten notes around the page. */
  hand: {
    photo: "peel me!",
    pencil: "throw me!",
    work: "scroll sideways",
    thanks: "thanks, {name}!",
    sticky: "Press C anywhere to copy my email",
    signature: "Manish",
  },
  hero: {
    line: "I build hiring engines: lean, global teams from the first hire, with AI agents doing the busywork.",
    now: "Now: Head of Recruiting & Culture at Fireflies.ai, since 2020.",
    cta: "Get in touch",
  },
  work: {
    label: "Work",
    idea: "Tools my team runs on, built with Claude and Devin, shipped on Vercel.",
    /** Six image-led cards. `shot` picks the preview drawn in the card; `href` is where the card goes. */
    items: [
      { shot: "board", title: "Live candidate board", outcome: "A real-time board hiring managers check instead of asking for updates.", href: "/built" },
      { shot: "xray", title: "X-Ray Finder", outcome: "One precise Google X-ray search across LinkedIn, GitHub, Dribbble and 13 more networks. Free.", href: "https://xray-finder.vercel.app" },
      { shot: "sourcing", title: "Search-string builder", outcome: "A job description in, ready-to-use search strings for every network out.", href: "/built" },
      { shot: "boolean", title: "Boolean Search Stringer", outcome: "Every Boolean string for a role at once, ready to open in Google, LinkedIn and GitHub. Free.", href: "https://boolean-search-stringer.vercel.app" },
      { shot: "trial", title: "Trial tracker", outcome: "Every new-hire trial and its reviews, in one live view.", href: "/built" },
      { shot: "payroll", title: "Live payroll tracker", outcome: "Flags pay, contract and invoice issues before payday.", href: "/built" },
    ],
    seeAll: { label: "See all 22 tools", href: "/built" },
    openLabel: "Open",
  },
  proof: {
    label: "Proof",
    idea: "Measured, not claimed.",
    logosLabel: "Hired for and alongside teams at",
    more: { label: "More kind words and awards", href: "/praise" },
  },
  about: {
    label: "About",
    idea: "10+ years of hiring, one craft.",
    paragraphs: [
      "From closing senior engineers for India's top tech companies to building a global people function from its first hire.",
      "At Fireflies.ai I lead recruiting, People Ops and culture for a fully remote team. I add tools before headcount, so most of what my team uses is built with AI agents like Claude and Devin.",
    ],
    /** The one small personal detail. */
    detail: "Off the clock: endurance runner, home chef and hobbyist musician.",
    links: [
      { label: "Full journey", href: "/journey" },
      { label: "How I work", href: "/approach" },
    ],
  },
  notes: {
    label: "Notes",
    idea: "What I have built and shipped lately, newest first.",
    count: 5,
    more: { label: "Full changelog", href: "/journey#changelog" },
  },
  contact: {
    label: "Contact",
    line: "Building a lean, global team, or rethinking how you hire? I'm always up for a conversation.",
    copyHint: "to copy my email",
    copied: "Email copied",
  },
};

export const homeHero = {
  status: "Open to a chat",
  timeSuffix: "in India",
  headline: ["I build", "hiring engines."],
  sub: "Head of Recruiting & Culture at Fireflies.ai. 10+ years building lean, global teams from the first hire.",
  primary: { label: "Email me" },
  secondary: { label: "See the journey", href: "/journey" },
  factsLabel: "Quick facts",
  facts: [
    { key: "home", text: "At Fireflies.ai since 2020" },
    { key: "teams", text: "15 teams built from scratch" },
    { key: "reach", text: "30+ countries hired in" },
  ],
};

/** The shared company list on Home and Journey. */
export const experience = {
  rolesCount: "{n} roles",
  visit: "Visit {site}",
  toggleLabel: "Show or hide the roles",
};

/** Three numbers, each with where it comes from. */
export const proof = {
  label: "Proof",
  title: "Measured, not claimed.",
  lead: "Three rates from Fireflies.ai, each with its source.",
  /** Offer acceptance year by year (LinkedIn), shown once as a small chart under the numbers. */
  history: { label: "Offer acceptance by year", points: [{ year: "2021", value: 66 }, { year: "2022", value: 83 }, { year: "2024", value: 83 }, { year: "2025", value: 87 }, { year: "2026", value: 94 }] },
  items: [
    { value: 94, suffix: "%", label: "Offer acceptance", note: "2026 so far. Source: LinkedIn." },
    { value: 98, suffix: "%", label: "Candidate rating", note: "Candidate experience survey, out of 5." },
    { value: 33, suffix: "%", label: "Faster time-to-hire", note: "After rebuilding the hiring process end to end." },
  ],
};

export const journeyPreview = {
  label: "Journey",
  title: "Ten years, six companies.",
  lead: "Newest first. Open Fireflies.ai to see every role.",
  link: { label: "See the full journey", href: "/journey" },
  caption: "Hired across 30+ countries in LATAM, Southeast Asia, South Asia, Africa and beyond.",
  reachLabel: "Hiring reach",
  reachStat: "30+",
  reachStatLabel: "countries hired in, all by direct outreach",
  regions: ["LATAM", "Southeast Asia", "South Asia", "Africa"],
};

export const builtPreview = {
  label: "Built",
  title: "Tools my team runs on.",
  lead: "Built with Claude, Devin and other AI agents, shipped on Vercel, so we add tools before headcount.",
  board: {
    title: "Candidate board",
    columns: ["Sourced", "Screened", "Interview", "Offer", "Joined"],
    /** Initials only, all made up. */
    cards: [["AK", "RM", "JS", "TL"], ["PN", "DV"], ["SO", "EB"], ["HW"], ["MC"]],
    role: "Senior Backend Engineer",
    countLabel: "people",
    activityLabel: "Recent activity",
    activity: [
      { who: "MC", text: "moved to Joined", when: "2m" },
      { who: "HW", text: "moved to Offer", when: "1h" },
      { who: "EB", text: "moved to Interview", when: "3h" },
    ],
    /** The live board on Home: one card moves a stage every few seconds. */
    movedLabel: "moved to",
    justNow: "now",
    liveLabel: "Live demo: one card moves a stage every few seconds. Hover to pause.",
  },
  tools: [
    { title: "Search-string builder", text: "A job description in, search strings out.", icon: "search" },
    { title: "Live payroll tracker", text: "Flags issues before payday.", icon: "wallet" },
    { title: "Manish People Ops Bot", text: "A private Slack bot, built with Devin, that answers the team's people-ops questions.", icon: "bot" },
  ],
  botsLabel: "Bots",
  botsLead: "Bots that run in the background every day. They draft and I approve, so nothing sends on its own.",
  bots: [
    { title: "Gem screening agent", text: "Scores new applicants against each role's rubric every morning.", icon: "filter" },
    { title: "Inbox priority bot", text: "Sorts new mail into P1, P2 and P3 and drafts the replies.", icon: "inbox" },
    { title: "Referrals screening bot", text: "Replies in the Slack thread with fit, reason and next step.", icon: "message" },
    { title: "Time off in Slack", text: "Leave requests, approvals and balances with Calamari.", icon: "calendar" },
  ],
  liveLabel: "Free to try",
  link: { label: "See everything I've built", href: "/built" },
};

export const kindWords = {
  label: "Kind words",
  title: "From people I've hired.",
  lead: "Recommendations on LinkedIn, in their words.",
  /** Text exactly as on the current site. */
  items: [
    { text: "If your profile is being handled by Manish, you know you're in good hands.", name: "Rakshit Garg", role: "Analytics Leader, Blinkit" },
    { text: "A matured head on young shoulders: exactly what senior leadership hiring needs.", name: "Nagendra Prasad K S", role: "VP of Engineering, American Express" },
    { text: "One of those rare HR professionals who go beyond the basics.", name: "Disha Venkataraman", role: "Hiring for creative roles, Country Delight" },
  ],
  link: { label: "More on the praise page", href: "/praise" },
};

export const closing = {
  title: "Let's talk.",
  text: "Building a lean, global team, or rethinking how you hire? I'm always up for a conversation.",
  email: "shekhawatm57@gmail.com",
  links: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/manishshekhawatradar/" },
    { id: "github", label: "GitHub", href: "https://github.com/shekhawatm" },
  ],
};

/** My cartoon in the corner of each inner page, with a handwritten note. Keyed by the page crumb. */
export const pageAvatar = {
  notes: { Journey: "ten years in!", Built: "I made these!", Approach: "how I hire", Praise: "so kind ♥", "Say hello": "say hi!", "Not found": "oops!" } as Record<string, string>,
  fallback: "hi there!",
};

/** Arrows on the sideways rows (work and kind words). */
export const carousel = { prev: "Previous", next: "Next" };

export const footer = {
  copyright: "Manish Shekhawat",
  /** Under the name in the footer. */
  tagline: "Head of Recruiting & Culture at Fireflies.ai",
  /** The footer's links, in two labelled groups so the footer doesn't repeat the top bar. */
  groups: [
    {
      title: "Explore",
      links: [
        { label: "Journey", href: "/journey" },
        { label: "Built", href: "/built" },
        { label: "Approach", href: "/approach" },
        { label: "Praise", href: "/praise" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "Say hello", href: "/hello" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/manishshekhawatradar/" },
        { label: "GitHub", href: "https://github.com/shekhawatm" },
      ],
    },
  ],
  backToTop: "Back to top",
  /** The bottom line names the city instead of repeating the name shown above it. */
  place: "Gurugram, India",
  /** After the live clock in the footer. */
  timeSuffix: "IST",
  searchHint: "to search",
};

export const paletteActions = [
  { id: "email", label: "Email me", hint: "shekhawatm57@gmail.com" },
  { id: "copy", label: "Copy email address", hint: "To your clipboard" },
  { id: "linkedin", label: "Open LinkedIn", hint: "manishshekhawatradar" },
  { id: "github", label: "Open GitHub", hint: "shekhawatm" },
  { id: "theme", label: "Switch theme", hint: "Dark or light" },
];

export const seo = {
  title: "Manish Shekhawat · Head of Recruiting & Culture, Fireflies.ai",
  description:
    "Manish Shekhawat builds hiring engines. Head of Recruiting & Culture at Fireflies.ai: 94% offer acceptance in 2026, 98% of candidates rating the experience 4.5+/5, 33% faster time-to-hire.",
  ogTagline: "I build hiring engines.",
};

/* ---------- Subpages (redesign) ---------- */

/** Each subpage ends with one "Up next" card. */
export const upNext = {
  label: "Up next",
  map: {
    "/journey": { href: "/built", title: "Built", text: "Tools my team runs on, with product previews." },
    "/built": { href: "/approach", title: "Approach", text: "Five rules I hire by, and how I work." },
    "/approach": { href: "/praise", title: "Praise", text: "Awards, certifications and recommendations." },
    "/praise": { href: "/hello", title: "Say hello", text: "Email, LinkedIn and GitHub." },
    "/hello": { href: "/journey", title: "Journey", text: "2016 to now, newest first." },
  } as Record<string, { href: string; title: string; text: string }>,
};

export const crumbs = { home: "Home" };

export type JourneyKind = "role" | "win" | "hire" | "tool" | "ops" | "event";

export const journeyPage = {
  crumb: "Journey",
  title: "A decade of hiring, one craft.",
  lead: "From technical recruiter to head of recruiting and culture, newest first.",
  companiesTitle: "Where I've worked",
  companiesLead: "At Fireflies.ai since its first people hire.",
  sharedRole: "Agency years at",
  rolesLabel: "Roles",
  nowLabel: "Now",
  timelineTitle: "Changelog",
  timelineLead: "Launches and firsts, year by year.",
  filterLabel: "Filter by year",
  allYears: "All",
  showEarlier: "Show earlier years",
  statsLabel: "At a glance",
  statCompanies: "Companies",
  statMilestones: "Milestones",
  statOffsites: "Off-sites",
  statTeams: "Teams built",
  statCountries: "Countries hired in",
  legendLabel: "What the colours mean",
  kindLabels: { role: "Role", win: "Win", hire: "Hire", tool: "Tool", ops: "Ops", event: "Event" } as Record<JourneyKind, string>,
  entries: [
    { year: "2026", kind: "event", title: "Off-site in Chiang Mai, Thailand", org: "Fireflies.ai", text: "Planned in-house, with a design hackathon." },
    { year: "2025", kind: "role", title: "Head of Recruiting & Culture", org: "Fireflies.ai", text: "Own hiring end to end for a fully remote, global team, holding the bar at A and A+. Oversee People & HR Ops: global payroll, equity education, onboarding, policy and governance." },
    { year: "2025", kind: "event", title: "Off-site in Mauritius", org: "Fireflies.ai", text: "With a hackathon and a feedback round." },
    { year: "2024", kind: "ops", title: "First-day onboarding program", org: "Fireflies.ai", text: "A welcome call and a first-day plan for every new hire." },
    { year: "2024", kind: "event", title: "Off-site in Dalat, Vietnam", org: "Fireflies.ai", text: "Visas sorted for a team spread across continents." },
    { year: "2023", kind: "role", title: "Global Lead, Talent, People Ops & Culture", org: "Fireflies.ai", text: "Scaled the people function 0→1 with no external recruiters. Ran a company offsite in Southeast Asia, fully in-house. 95% offer-to-join in 2023; 98% of candidates rated the experience 4.5+/5." },
    { year: "2023", kind: "event", title: "Off-site in Kuala Lumpur, Malaysia", org: "Fireflies.ai", text: "The first company-wide in-person retreat." },
    { year: "2022", kind: "role", title: "Recruiting & HR Manager", org: "Fireflies.ai", text: "Cut time-to-hire by a third, launched an HR playbook that cut coaching needs by 80%, and started async all-hands and happy hours across time zones." },
    { year: "2022", kind: "hire", title: "The first hiring team", org: "Fireflies.ai", text: "Grew recruiting from one person to a coordinator, a technical sourcer and recruiters." },
    { year: "2021", kind: "role", title: "Lead Talent, Engineering & GTM", org: "Fireflies.ai", text: "Led a small talent team through a growth phase in which the company more than tripled. Automated the recruiting cycle and introduced fair pay mapping and a BYOD policy." },
    { year: "2021", kind: "tool", title: "The first hiring workflow and team guide", org: "Fireflies.ai", text: "The workflow and guide the hiring team still builds on." },
    { year: "2020", kind: "role", title: "Founding Recruiter, Tech & GTM", org: "Fireflies.ai", text: "First recruiter and first people hire. Built sourcing from scratch and hired across LATAM, Southeast Asia, South Asia and Africa, all by direct outreach." },
    { year: "2019", kind: "role", title: "Talent Acquisition Specialist", org: "Pesto Tech", text: "Connected Indian engineers with US startups. Helped grow cohorts 20× and revenue 10×, and set up the recruiting stack from scratch." },
    { year: "2018", kind: "role", title: "Senior HR, Tech & Non-Tech Hiring", org: "OYO", text: "Lateral and leadership tech hiring with no vendors. Closed OYO's first ML engineer for the consumer team in 15 days, with a 3× ROI on recruiting." },
    { year: "2018", kind: "role", title: "Co-founder, EdTech (stealth)", org: "Own venture", text: "Built an early learning platform for students preparing for armed-forces entrance exams: product, content and community." },
    { year: "2016", kind: "role", title: "Technical Recruiter → Senior Recruitment Specialist", org: "Astra HR Services · Anzy Careers", text: "Hired engineers for Amazon, Flipkart, Uber, Swiggy, Walmart Labs and more. Built founding teams for startups and beat targets by up to 400%." },
  ] as { year: string; kind: JourneyKind; title: string; org: string; text: string }[],
  offsitesTitle: "International off-sites, planned and run in-house",
  offsites: [
    { place: "Kuala Lumpur", country: "Malaysia", year: "2023", note: "The first company-wide in-person retreat." },
    { place: "Dalat", country: "Vietnam", year: "2024", note: "Visas sorted for a team spread across continents." },
    { place: "Mauritius", country: "Mauritius", year: "2025", note: "With a hackathon and a feedback round." },
    { place: "Chiang Mai", country: "Thailand", year: "2026", note: "Planned in-house, with a design hackathon." },
  ],
  teamsTitle: "Teams I built from scratch",
  teamsLead: "Each one starting with its first hire.",
  teams: ["Engineering", "Partnerships & GTM", "Finance", "Customer Success", "Customer Onboarding", "Product", "Design", "Marketing", "Support", "Business Ops", "People & TA", "Legal", "Security", "Automation", "Mobile"],
  countriesTitle: "Hired across 30+ countries, including",
  regionLabels: { apac: "Asia-Pacific", americas: "Americas", europe: "Europe", mea: "Middle East & Africa" } as Record<string, string>,
  educationTitle: "Education",
};

export type BuiltCategory = "Recruiting" | "Sourcing" | "People Ops" | "Automation";
export type PanelKey = "board" | "sourcing" | "trial" | "payroll";

export const builtPage = {
  crumb: "Built",
  title: "Tools my team runs on.",
  lead: "Built with Claude, Devin and other AI agents, shipped on Vercel, so we add tools before headcount.",
  filterLabel: "Filter tools",
  all: "All",
  allTools: "All tools",
  toolsWord: "tools",
  /** One line under each category's name, on its filter tile. */
  categoryNotes: {
    Recruiting: "Roles, candidates and next steps",
    Sourcing: "Finding people and reaching out",
    "People Ops": "Trials, payroll, time off and onboarding",
    Automation: "Agents, reports and handovers",
  } as Record<BuiltCategory, string>,
  /** The draggable board at the top of the page. */
  board: {
    label: "Tools board",
    title: "The board",
    hint: "All 22 tools on one table. Drag them around, tap one to read about it.",
    keys: "Focus a card and use the arrow keys to move it.",
    sticky: "drag me around!",
    tidy: "Tidy up",
    play: "Play with the board",
    hide: "Hide the board",
    empty: "Tap a card to read about it.",
    open: "Open",
    readMore: "More below",
  },
  showPreview: "Preview",
  hidePreview: "Hide preview",
  stackTitle: "Built with",
  freeBadge: "Free",
  noSignIn: "No sign-in",
  categories: ["Recruiting", "Sourcing", "People Ops", "Automation"] as BuiltCategory[],
  featuredTitle: "Featured",
  moreTitle: "Everything else",
  liveTitle: "Free to try",
  liveLead: "Two of my sourcing tools are open to everyone, and nothing leaves your browser. Built with React and TypeScript.",
  tryIt: "Try it",
  code: "Code",
  live: [
    { category: "Sourcing", title: "X-Ray Finder", text: "One precise Google X-ray search for LinkedIn, GitHub, Dribbble and 13 more networks.", icon: "xray", href: "https://xray-finder.vercel.app", repo: "https://github.com/shekhawatm/xray-finder" },
    { category: "Sourcing", title: "Boolean Search Stringer", text: "Every Boolean search string for a role, built at once and ready to open in Google, LinkedIn and GitHub.", icon: "braces", href: "https://boolean-search-stringer.vercel.app", repo: "https://github.com/shekhawatm/boolean-search-stringer" },
  ] as { category: BuiltCategory; title: string; text: string; icon: string; href: string; repo: string }[],
  featured: [
    { panel: "board", category: "Recruiting", title: "Live candidate board", text: "A real-time board hiring managers check instead of asking for updates." },
    { panel: "sourcing", category: "Sourcing", title: "Search-string builder", text: "Turns a job description into ready-to-use search strings for every network, explained in plain English." },
    { panel: "trial", category: "People Ops", title: "Trial tracker", text: "Every new-hire trial and its reviews, in one live view." },
    { panel: "payroll", category: "People Ops", title: "Live payroll tracker", text: "One view of pay, contracts and invoices that flags issues before payday." },
  ] as { panel: PanelKey; category: BuiltCategory; title: string; text: string }[],
  more: [
    { category: "Recruiting", title: "Hiring pipeline tracker", text: "Every open role ranked by priority, refreshed each morning by a Claude agent.", icon: "kanban" },
    { category: "People Ops", title: "Manish People Ops Bot", text: "A private Slack bot, built with Devin, that answers the team's people-ops questions.", icon: "bot" },
    { category: "People Ops", title: "Team performance tracker", text: "Private and encrypted, with a Slack sign-in for leadership.", icon: "chart" },
    { category: "Automation", title: "Daily screening report", text: "Built each weekday from Gem, Wellfound and the calendar, then saved as a Slack draft for review.", icon: "file" },
    { category: "Automation", title: "Gem screening agent", text: "Scores new applicants against each role's rubric every morning and drafts intro or decline emails. Rejects wait for my approval.", icon: "filter" },
    { category: "Automation", title: "Inbox priority bot", text: "Sorts new mail into P1, P2 and P3 every two hours, drafts replies and pings me only for P1. It never sends on its own.", icon: "inbox" },
    { category: "Recruiting", title: "Referrals screening bot", text: "Replies to each new application or referral in its Slack thread with fit, reason and next step.", icon: "message" },
    { category: "Recruiting", title: "Candidate assignment tracker", text: "Every take-home assignment, its due date and reminders, refreshed each weekday.", icon: "clipboard" },
    { category: "People Ops", title: "Time off in Slack", text: "Compared Slack-first time-off tools to replace the old PTO bot, then rolled out Calamari: people request leave, managers approve and everyone sees balances without leaving Slack.", icon: "calendar" },
    { category: "Recruiting", title: "Playbooks in minutes", text: "Role kits and hiring guides generated with Claude.", icon: "book" },
    { category: "Sourcing", title: "Sourcing hub and calculator", text: "A sourcing hub, plus a compensation calculator anyone can use, no tech skills needed.", icon: "compass" },
    { category: "Sourcing", title: "Personal outreach at scale", text: "Notes written from each person's own work, with automatic reminders on quiet threads.", icon: "send" },
    { category: "People Ops", title: "Performance and bonus tool", text: "Enter appraisals and bonuses directly, no spreadsheet reconciling.", icon: "gauge" },
    { category: "People Ops", title: "Self-updating org chart", text: "Joiners, leavers and managers kept in sync from one master sheet.", icon: "network" },
    { category: "People Ops", title: "Warm-start onboarding kit", text: "Welcome messages before day one, then check-ins at week one and month one.", icon: "sparkles" },
    { category: "Automation", title: "Handover playbook", text: "Everything the team needs to keep hiring and payroll moving while I'm away.", icon: "handover" },
  ] as { category: BuiltCategory; title: string; text: string; icon: string }[],
};

/** Fake, generic data for the product panels. */
export const panels = {
  xray: {
    title: "X-Ray Finder",
    queryLabel: "Google X-ray",
    query: "site:linkedin.com/in (\"backend engineer\") (go OR rust) -jobs",
    networksLabel: "Networks",
    networks: ["LinkedIn", "GitHub", "Dribbble", "+13 more"],
  },
  boolean: {
    title: "Boolean Search Stringer",
    role: "Senior Backend Engineer",
    strings: [
      { target: "Google", text: "(\"backend\" OR \"platform\") AND (go OR golang)" },
      { target: "LinkedIn", text: "\"software engineer\" AND (\"distributed systems\")" },
      { target: "GitHub", text: "language:go followers:>50 location:remote" },
    ],
  },
  sourcing: {
    title: "Search-string builder",
    inLabel: "Job description",
    jd: "Senior Backend Engineer. Go or Rust, distributed systems, remote across time zones.",
    outLabel: "Search strings",
    strings: [
      { network: "LinkedIn", text: "(\"backend engineer\" OR \"software engineer\") AND (Go OR Golang OR Rust) AND \"distributed systems\"" },
      { network: "GitHub", text: "language:go followers:>50 \"distributed\"" },
      { network: "X-ray", text: "site:linkedin.com/in (\"backend\" AND (golang OR rust)) -recruiter" },
    ],
  },
  trial: {
    title: "Trial tracker",
    rows: [
      { who: "AK", day: 12, total: 60, status: "On track" },
      { who: "RM", day: 31, total: 60, status: "Review due" },
      { who: "JS", day: 48, total: 60, status: "On track" },
      { who: "PN", day: 5, total: 60, status: "On track" },
      { who: "TL", day: 57, total: 60, status: "Wrapping up" },
    ],
    dayLabel: "Trial day",
    ofLabel: "of",
  },
  payroll: {
    title: "Payroll checks",
    caption: "Before this month's run",
    items: [
      { text: "Bank details verified", ok: true },
      { text: "New joiners added", ok: true },
      { text: "Leave adjustments applied", ok: true },
      { text: "Reimbursements attached", ok: false },
      { text: "Contract dates match", ok: true },
      { text: "Exits processed", ok: false },
    ],
    okLabel: "Done",
    flagLabel: "Check",
  },
};

export const approachPage = {
  crumb: "Approach",
  title: "Five rules I hire by.",
  lead: "The process changes with every role. These don't.",
  statsLabel: "At a glance",
  statRules: "Rules I hire by",
  statBots: "Automations in daily use",
  statHow: "Ways I work with my team",
  rules: [
    { title: "Source, don't outsource.", text: "GitHub, X-ray, niche communities and outbound. 50%+ accept rate on targeted outreach, vs under 1% from volume screening." },
    { title: "Close without the founders.", text: "Leadership stays on product; candidates still get a real conversation." },
    { title: "Automate before you add headcount.", text: "Offsites, reimbursements, data and first-pass screening run on systems and bots, not people." },
    { title: "Feedback to every candidate, even the no.", text: "An open role costs less than a bad hire, and less than a bad reputation." },
    { title: "The process flexes. The bar doesn't.", text: "Every market brings different norms; the standard stays the same." },
  ],
  botsTitle: "Automation in practice",
  botsLead: "Rule three, day to day. The bots draft and I approve, so nothing sends on its own.",
  botsLink: { label: "See every automation on Built", href: "/built#automation" },
  bots: [
    { title: "Gem screening agent", category: "Automation", text: "Scores new applicants each morning. Rejects wait for my approval." },
    { title: "Inbox priority bot", category: "Automation", text: "Sorts mail into P1, P2 and P3 every two hours, with draft replies." },
    { title: "Referrals screening bot", category: "Recruiting", text: "Fit, reason and next step, posted in the Slack thread." },
    { title: "Daily screening report", category: "Automation", text: "A morning Slack draft built from Gem, Wellfound and the calendar." },
    { title: "Candidate assignment tracker", category: "Recruiting", text: "Take-home due dates and reminders, refreshed each weekday." },
    { title: "Time off in Slack", category: "People Ops", text: "Calamari handles leave requests, approvals and balances." },
  ] as { title: string; category: BuiltCategory; text: string }[],
  howTitle: "How I work",
  howLead: "What working with me looks like, day to day.",
  how: [
    { title: "Over-communicate", text: "Ask questions and never hesitate to clarify." },
    { title: "Clear, honest, disciplined", text: "Stay transparent in every task and interaction." },
    { title: "Grounded and empathetic", text: "Humility and empathy, towards yourself and others." },
    { title: "Results and numbers", text: "Clear goals, KPIs and timelines, especially in recruiting." },
    { title: "Ownership", text: "I guide and support; you own the outcome." },
    { title: "No micromanagement", text: "Trust goes both ways." },
    { title: "No task is small", text: "Improve the process so it's seamless next time." },
    { title: "Flag early", text: "Can't make a deadline? Say so early." },
    { title: "Open door", text: "Ping me for a quick 1:1 any time." },
  ],
};

export const praisePage = {
  crumb: "Praise",
  title: "Recognition.",
  lead: "Awards, certifications and recommendations from people I've hired.",
  awardsTitle: "Awards",
  awardsLead: "Five Fireflies.ai awards in five years.",
  shelfStat: "5",
  shelfStatLabel: "Fireflies.ai awards",
  shelfStatText: "One every year, from 2021 to 2025.",
  awardsWorkTitle: "More wins at work",
  awardsSchoolTitle: "School and college",
  schoolOrgs: ["College", "Visvesvaraya Technological University", "Kendriya Vidyalaya"],
  showAll: "Show all {n} recommendations",
  showFewer: "Show fewer",
  certsLead: "Courses and programmes, newest first.",
  certsTitle: "Certifications",
  quotesTitle: "Recommendations",
  quotesLead: "From engineers and leaders I've hired, on LinkedIn.",
  publicationLabel: "Publication",
  readAll: "Read them all on LinkedIn",
  statsLabel: "At a glance",
  statAwards: "Fireflies.ai awards",
  statQuotes: "Recommendations",
  statCerts: "Certifications",
  statWins: "Earlier wins",
  shelfRowLabel: "One a year",
  verified: "Issued by",
  /** The one quality each recommendation is about, shown as a coloured tag on its card. */
  quoteThemes: {
    trust: "Trust",
    leadership: "Leadership hiring",
    beyond: "Beyond the basics",
    prep: "Interview prep",
    empathy: "Empathy",
    fit: "Right fit",
    communication: "Communication",
    grit: "Grit",
    followThrough: "Follow-through",
    humble: "Humble",
    easy: "Easy process",
    care: "Candidate care",
  } as Record<string, string>,
};

export const helloPage = {
  crumb: "Say hello",
  title: "Let's talk.",
  lead: "Email is the best way to reach me.",
  copyHint: "to copy",
  copied: "Copied to your clipboard",
  elsewhere: "Elsewhere",
  emailLabel: "Email",
  linkNotes: { linkedin: "Recommendations and updates", github: "Code for the free sourcing tools" } as Record<string, string>,
  offTitle: "Off the clock",
  languagesLabel: "Languages",
};

export const notFoundPage = {
  crumb: "Not found",
  title: "This page isn't here.",
  lead: "The link may be old. Everything lives on the main pages now.",
  cta: "Go to the home page",
  orLabel: "Or try one of these",
};

/** Ollie, the owl: what it says and how it feels in each part of the site. */
export const ollie = {
  buttonLabel: "Ollie the owl. Click for a reaction",
  minimiseLabel: "Minimise Ollie",
  restoreLabel: "Show Ollie",
  sections: {
    work: { mood: "excited", line: "Claude, Devin, Vercel. Hoo!" },
    proof: { mood: "shocked", line: "94% say yes. Hoo!" },
    about: { mood: "proud", line: "Ten years, six companies." },
    notes: { mood: "curious", line: "Fresh from the changelog." },
    contact: { mood: "wink", line: "Email is the quickest way." },
  } as Record<string, { mood: string; line: string }>,
  pages: {
    "/journey": { mood: "curious", line: "Filter by year. I'll wait." },
    "/built": { mood: "cool", line: "Have a look around the tools." },
    "/approach": { mood: "thinking", line: "Five rules. No shortcuts." },
    "/praise": { mood: "proud", line: "Quite the trophy shelf." },
    "/hello": { mood: "happy", line: "Press C and the email is yours." },
  } as Record<string, { mood: string; line: string }>,
  reactions: [
    { mood: "happy", line: "Hoo-hoo!" },
    { mood: "excited", line: "Ooh, a click!" },
    { mood: "love", line: "People like working with him." },
    { mood: "wink", line: "Psst… try ⌘K." },
    { mood: "love", line: "Aww, thank you." },
    { mood: "shocked", line: "Whoa!" },
    { mood: "sleepy", line: "Five more minutes…" },
    { mood: "thinking", line: "Who should we hire next?" },
    { mood: "proud", line: "Proud owl moment." },
    { mood: "dizzy", line: "Wheee… I'm dizzy." },
    { mood: "curious", line: "What are you looking for?" },
    { mood: "laughing", line: "Ha! Again?" },
    { mood: "cool", line: "Too cool for agencies." },
  ],
};


/** One emoji per mood. No longer shown on the site; kept for reference. */
export const moodEmoji: Record<string, string> = {
  happy: "😊",
  excited: "🤩",
  wink: "😉",
  love: "😍",
  shocked: "😮",
  sleepy: "😴",
  thinking: "🤔",
  proud: "🥳",
  dizzy: "😵‍💫",
  curious: "🧐",
  laughing: "😂",
  cool: "😎",
};

