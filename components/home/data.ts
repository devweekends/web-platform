/**
 * Homepage content and links. Keep every URL here so a link can be fixed in one place.
 * `null` means "no destination yet": the UI shows the item as not clickable.
 */

export const LINKS = {
  discord: "https://discord.gg/Cy7Rgkf4Up",
  github: "https://github.com/devweekends",
  linkedin: "https://www.linkedin.com/company/devweekends/",
  youtube: "https://www.youtube.com/@devweekends",
  instagram: "https://www.instagram.com/devweekends",
  facebook: "https://www.facebook.com/DevWeekends/",
  resources: "https://resources.devweekends.com",
  goalslot: "https://www.goalslot.io/",
  qantara: "https://empactus.org.uk/qantara-the-palestinian-ai-fellowship/",
  email: "info@devweekends.com",
  communities: "/links",
  fellowship: "/fellowship",
  dsoc: "/dsoc",
  dwosi: "/dwosi",
  fyp: "/fyp-roadshow",
  getInvolved: "/#get-involved",
  partners: "/partners",
  stories: "/testimonials",
  guides: "/guides",
  blog: "/blog",
  ourStory: "/team",
  impactNumbers: "/#impact",
  fellowshipReport: "/blog/fellowship-2026-by-the-numbers",
  gsocPost: "/blog/gsoc",
  lfxPost: "/blog/lfx-mentorship-2026-talha-amjad",
  sessions: "/sessions",
  mentorshipSeats: "/blog/500-mentorship-seats",
}

export type Platform = {
  /** Used as the card label on DWOSI */
  slug: string
  name: string
  tag: string
  text: string
  site: string
  demo: string
  /** Public repositories, listed on the DWOSI card */
  repos?: { label: string; href: string }[]
  /** The one platform whose home card also links its code */
  homeRepo?: string
  /** Part of the DSOC 2026 cohort */
  dsoc?: boolean
}

/**
 * The six platforms we launched in 2026, in display order. The home page cards,
 * the footer and the DWOSI project cards all read this list.
 */
export const platforms: Platform[] = [
  {
    slug: "edorax",
    name: "Edorax",
    tag: "PLATFORM",
    text: "Courses you read, play, hear and prove, plus visual, guided and terminal labs.",
    site: "https://edorax.com",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7544799066178658305/",
  },
  {
    slug: "meshly",
    name: "Meshly Cloud",
    tag: "FREE COMPUTE",
    text: "Deploy your apps on community hardware. Share yours and earn credits.",
    site: "https://meshlycloud.com",
    demo: "https://lnkd.in/p/db9TmYzz",
    repos: [
      { label: "Control plane", href: "https://github.com/devweekends/meshly-control-plane" },
      { label: "Agent", href: "https://github.com/devweekends/meshly-agent" },
      { label: "Frontend", href: "https://github.com/devweekends/meshly-frontend" },
    ],
    homeRepo: "https://github.com/devweekends/meshly-control-plane",
  },
  {
    slug: "introlee",
    name: "Introlee",
    tag: "CAREERS",
    text: "Paste your website. We find companies that need it now and help you write to them.",
    site: "https://introlee.com",
    demo: "https://www.linkedin.com/posts/introlee_jobsearch-founders-networking-activity-7544822161505583104-Hl61",
  },
  {
    slug: "codehands-ai",
    name: "Code Hands AI",
    tag: "AI AGENTS",
    text: "Build and run AI agents and workflows on your own computer. You approve risky steps.",
    site: "https://codehandsai.com",
    demo: "https://lnkd.in/p/dB5higGk",
    repos: [{ label: "Repository", href: "https://github.com/ZeeshanAdilButt/codehands-ai" }],
  },
  {
    slug: "khayrpath",
    name: "KhayrPath",
    tag: "LEARNING",
    text: "Hand-picked videos for Deen, Tech and Study, each one reviewed before it's added.",
    site: "https://khayrpath.com",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7544779544839344128/",
  },
  {
    slug: "pathment",
    name: "Pathment",
    tag: "PLATFORM",
    text: "One workspace for mentorship programs, from the application form to the certificate.",
    site: "https://pathment.me",
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7544829737945432064",
    repos: [{ label: "Repository", href: "https://github.com/pathment/pathment" }],
    dsoc: true,
  },
]

export const mailto = (subject: string) => `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}`

/**
 * Root-relative so the same header works on every page of the site. Links follow
 * the homepage section order (Community links sits where the communities section
 * is, last); Team and Blog are pages of their own and come after.
 */
export const navItems = [
  { label: "Impact", href: "/#impact" },
  { label: "Programs", href: "/#get-involved" },
  { label: "Partners", href: "/#partners" },
  { label: "Resources", href: "/#resources" },
  { label: "Community links", href: "/links" },
  { label: "Team", href: LINKS.ourStory },
  { label: "Blog", href: "/blog" },
  { label: "Feed", href: "/feed" },
]

export type ApplyProgram = {
  name: string
  when: string
  status: "OPEN" | "CLOSED" | "GROUP" | "INVITE"
  cta: string
  href: string
}

export const applyPrograms: ApplyProgram[] = [
  {
    name: "Dev Weekends Mentorship",
    when: "500 free seats, open until they are filled",
    status: "OPEN",
    cta: "Learn more and apply",
    href: LINKS.mentorshipSeats,
  },
  {
    name: "Engineering Fellowship",
    when: "Seasonal cohort. 2026 closed, see what is next",
    status: "CLOSED",
    cta: "Learn more",
    href: LINKS.fellowship,
  },
  {
    name: "DSOC, Dev Weekends Summer of Code",
    when: "Seasonal. Opens next summer",
    status: "CLOSED",
    cta: "Learn more",
    href: LINKS.dsoc,
  },
  {
    name: "DWOSI, Open Source Initiative",
    when: "Contribute to our products any time",
    status: "OPEN",
    cta: "Start contributing",
    href: LINKS.dwosi,
  },
  {
    name: "Final year project (FYP) mentorship",
    when: "Closed for now. The next round is announced on Discord",
    status: "CLOSED",
    cta: "Learn more",
    href: LINKS.fyp,
  },
  {
    name: "Campus Ambassador Program",
    when: "Lead Dev Weekends on your university campus",
    status: "OPEN",
    cta: "Learn more",
    href: "/ambassador-program",
  },
  {
    name: "MindMaster",
    when: "Invite only. Ask your mentor, or email info@devweekends.com",
    status: "INVITE",
    cta: "Ask for an invite",
    href: mailto("Invitation to MindMaster"),
  },
  {
    name: "GSoC prep",
    when: "Join the prep group on WhatsApp and Discord",
    status: "GROUP",
    cta: "Join the group",
    href: "/links#open-source",
  },
]

/**
 * Only countries named in content/blog/fellowship-2026-by-the-numbers.md. The post
 * counts 30 countries but names 29, so the 30th is left out until we know it.
 */
export const countries = [
  "Pakistan", "India", "Nepal", "USA", "UK", "Nigeria", "Egypt", "Morocco", "Kenya", "Palestine",
  "Rwanda", "Russia", "Australia", "Singapore", "Spain", "Italy", "China", "Turkey", "Cameroon",
  "Ethiopia", "Sri Lanka", "Myanmar", "UAE", "Cyprus", "South Africa", "Algeria", "Indonesia",
  "Haiti", "DR Congo",
]

export const reach = [
  { value: "30", label: "Countries" },
  { value: "222", label: "Universities" },
  { value: "2,100+", label: "Fellows trained" },
  { value: "100%", label: "Free, always" },
]

/** Our direct partners, in display order */
export const partners: Org[] = [
  { name: "Olostep", href: "https://www.olostep.com", logo: "/logos/olostep.svg" },
  { name: "MicroTechX", href: "https://www.microtechx.com", logo: "/logos/microtechx.png" },
  { name: "EmpactUs", href: "https://empactus.org.uk", logo: "/logos/empactus.png" },
  { name: "MAX Circles", href: "https://onemax.org", logo: "/logos/max.png", tall: true },
  { name: "Hoopo", href: "https://www.gohoopo.com", logo: "/logos/hoopo.svg" },
  { name: "Edorax", href: "https://www.edorax.com", logo: "/logos/edorax.svg" },
  { name: "Major League Hacking", href: "https://mlh.io", logo: "/logos/mlh.svg", tall: true },
]
export const communityPartners: Org[] = [
  { name: "MLSA COMSATS", href: "https://mvp.microsoft.com/studentambassadors", logo: null },
  { name: "AWS Cloud Club, UE Lahore", href: "https://builder.aws.com/community/student-builder-groups", logo: null },
  { name: "GDG on Campus, UE Lahore", href: "https://gdg.community.dev", logo: null },
]

/** Where alumni, mentors and fellows work and contribute. Not partners. */
export type Org = { name: string; href: string | null; logo: string | null; iconOnly?: boolean; tall?: boolean }

export const placesLike: Org[] = [
  { name: "Google Summer of Code", href: "https://summerofcode.withgoogle.com", logo: "/logos/google-summer-of-code.svg" },
  { name: "Linux Foundation", href: "https://www.linuxfoundation.org", logo: "/logos/linux-foundation.svg", tall: true },
  { name: "CNCF", href: "https://www.cncf.io", logo: "/logos/cncf.svg" },
  { name: "Apache", href: "https://www.apache.org", logo: "/logos/apache-software-foundation.svg", tall: true },
  { name: "Microsoft", href: "https://www.microsoft.com", logo: "/logos/microsoft.svg" },
  { name: "Turing", href: "https://www.turing.com", logo: "/logos/turing.svg" },
  { name: "Scale AI", href: "https://scale.com", logo: "/logos/scale-ai.svg" },
  { name: "Upwork", href: "https://www.upwork.com", logo: "/logos/upwork.svg", tall: true },
  { name: "Toptal", href: "https://www.toptal.com", logo: "/logos/toptal.png" },
  { name: "Calo", href: "https://calo.app/en", logo: "/logos/calo.svg", iconOnly: true, tall: true },
  { name: "Salla", href: "https://salla.sa", logo: "/logos/salla.png", iconOnly: true, tall: true },
  { name: "Nectar Social", href: "https://www.nectarsocial.com", logo: "/logos/nectar-social.svg" },
  { name: "Olostep", href: "https://www.olostep.com", logo: "/logos/olostep.svg" },
]

/** Every line is a conservative estimate from numbers members reported; `info` says how it is counted */
export const impactBreakdown = [
  {
    label: "Remote salaries, every year",
    value: "$1.3M+",
    info: "50+ members in remote jobs paying $20,000 to $90,000 a year. The median is about $20,000, and 10 of them earn $50,000 to $90,000. This one recurs every year.",
  },
  {
    label: "Earned on Upwork",
    value: "$1M+",
    info: "20 freelancers averaging about $50,000 in lifetime earnings each, with several past $100,000, $200,000 and $300,000.",
  },
  {
    label: "Earned at Turing and Scale AI",
    value: "$250K+",
    info: "20+ engineers on full-time Turing engagements of 3 to 4 months each, plus members paid by Scale AI for competitive programming challenges used to train and test top LLMs.",
  },
  {
    label: "Open source stipends",
    value: "$20K+",
    info: "11 Google Summer of Code stipends (9 in 2026, 2 in 2025) at about $1,500 each, plus the LFX Mentorship stipend.",
  },
]

export const outcomes = [
  {
    value: "9",
    title: "Google Summer of Code 2026",
    text: "Up from two in 2025, at Apache, NumFOCUS, FOSSASIA, Drupal and more.",
    link: { label: "Meet the 2026 class", href: LINKS.gsocPost },
  },
  {
    value: "1 + 1",
    title: "Linux Foundation LFX",
    text: "A mentee at CNCF on GPU scheduling in Volcano, and a fellow who became an LFX mentor.",
    link: { label: "Read Talha's story", href: LINKS.lfxPost },
  },
  {
    value: "100+",
    title: "Remote placements",
    text: "Engineers on international teams through Turing, Arc, Toptal and direct hires.",
  },
  {
    value: "20+",
    title: "At Turing and Scale AI",
    text: "Vetted for full-time remote work, or writing challenges that train leading AI models.",
  },
  {
    value: "50+",
    title: "Top-rated freelancers",
    text: "Top Rated on Upwork and similar platforms. 23 started in the last cohort alone.",
  },
  {
    value: "5",
    title: "Companies founded",
    text: "Startups built through the X-Team builder community and 2-Day Startup sprints.",
  },
]

export type Product = { name: string; tag: string; text: string; href: string; demo?: string; repo?: string; soon?: boolean }

/** The home page cards: our platforms first, then the other tools we give away */
export const products: Product[] = [
  ...platforms.map(({ name, tag, text, site, demo, homeRepo }) => ({ name, tag, text, href: site, demo, repo: homeRepo })),
  { name: "GoalSlot", tag: "PRODUCTIVITY", text: "Goals on your calendar, deep work on a timer, progress in reports.", href: LINKS.goalslot },
  { name: "SafeStream", tag: "LEARNING", text: "Ask a question and get the video moments that answer it, filtered by your own rules.", href: "/dwosi#projects", soon: true },
]

export type Circle = { name: string; text: string; href: string | null; note?: string }

export const circles: Circle[] = [
  { name: "LFX Mentorship", text: "Prepare for Linux Foundation (LFX) mentorships", href: "/links#open-source" },
  { name: "GSoC Prep", text: "Google Summer of Code proposals, organizations and practice", href: "/links#open-source" },
  { name: "DSOC", text: "Dev Weekends Summer of Code, mentored open source", href: LINKS.dsoc },
  { name: "DWOSI", text: "Dev Weekends Open Source Initiative", href: LINKS.dwosi },
  { name: "Open Source", text: "First contributions to real projects", href: "/links#open-source" },
  { name: "Weekend Deep-Dives", text: "Topic-focused intensive sessions", href: LINKS.sessions },
  { name: "2-Day Startup", text: "Onsite sprints to ship fast. Ask on Discord", href: LINKS.discord, note: "Invite only" },
  { name: "Remote Job Placement", text: "Landing international remote roles", href: "/links#placements" },
  { name: "Mock Interviews", text: "Practice with working engineers", href: "https://chat.whatsapp.com/J3iIn9tuoVtCD2sAPQyr9w" },
  { name: "ICPC Team", text: "Competitive programming for the ICPC contest", href: "/links#competitive-programming" },
  { name: "Hackathons", text: "Building well-engineered products together", href: "/links#events" },
  { name: "Co-Working", text: "Virtual sessions for focused work", href: LINKS.discord },
]

export type StartPath = {
  id: string
  label: string
  heading: string
  text: string
  /** Shown instead of the program list for paths that are not applications */
  detail?: string
  showPrograms?: boolean
  actions: { label: string; href: string }[]
}

/** "Start where you are": who the visitor is, and their way in */
export const startPaths: StartPath[] = [
  {
    id: "learner",
    label: "I want to learn",
    heading: "Join, then apply.",
    text: "Discord is home: sessions, circles and opportunities. We are 30,000+ people across all our channels. Free and open all year.",
    showPrograms: true,
    actions: [{ label: "Join on Discord", href: LINKS.discord }],
  },
  {
    id: "mentor",
    label: "I want to mentor",
    heading: "Make your experience useful to someone next.",
    text: "Tell us your background and why you want to help.",
    detail: "Mentors join sessions, review work and guide people through programs. Say hello and we will take it from there.",
    actions: [
      { label: "Become a mentor", href: mailto("Becoming a Dev Weekends mentor") },
      { label: "Join on Discord", href: LINKS.discord },
    ],
  },
  {
    id: "hiring",
    label: "I am hiring",
    heading: "Meet engineers through the work they have shipped.",
    text: "Talk to us about hiring from the Dev Weekends talent pool.",
    detail: "Our members build real projects, contribute to open source and mentor each other. Tell us what you are hiring for.",
    actions: [{ label: "Hire from the talent pool", href: mailto("Hiring from the Dev Weekends talent pool") }],
  },
  {
    id: "sponsor",
    label: "I want to sponsor",
    heading: "Keep people building.",
    text: "Fund stipends, equipment and the moments that keep people going.",
    detail: "Dev Weekends is free and nonprofit. Sponsorship goes to the people who cannot pay.",
    actions: [{ label: "Support the mission", href: mailto("Sponsoring Dev Weekends") }],
  },
  {
    id: "partner",
    label: "I represent an organization",
    heading: "Build a bridge with us.",
    text: "Universities, companies and communities running programs with us.",
    detail: "Tell us what you have in mind, or see how we already work with partners.",
    actions: [
      { label: "Reach out to us", href: mailto("Partnering with Dev Weekends") },
      { label: "See our partners", href: LINKS.partners },
    ],
  },
]

export const resourceGuides = [
  { title: "A grad's guide to growing as a person and cracking tech", href: "/guides/cracking-tech-roles" },
  { title: "Choosing the right project to build", href: "/guides/choosing-the-right-project" },
  { title: "Building better habits and a balanced schedule", href: "/guides/better-habits-balanced-schedule" },
]

export const resourcePosts = [
  { title: "Fellowship 2026 by the numbers: 3,000+ applied, 1,072 selected", href: LINKS.fellowshipReport },
  { title: "9 contributors in GSoC 2026, and 5 more in other programs", href: LINKS.gsocPost },
  { title: "What actually happens at a Tech Grind", href: "/blog/weekend-tech-grind-1" },
]

/**
 * Partners shown on the Qantara fellowship page (empactus.org.uk). They are
 * partners of Qantara, not necessarily direct Dev Weekends partners, so they
 * are only shown inside the Qantara section.
 */
export const qantaraPartners: Org[] = [
  { name: "EmpactUs", href: "https://empactus.org.uk", logo: "/logos/empactus.png" },
  { name: "Ruhcare", href: "https://www.ruhcare.com", logo: "/logos/ruhcare.png" },
  { name: "Hoopo", href: "https://www.gohoopo.com", logo: "/logos/hoopo.svg" },
  { name: "The CollectV", href: "https://www.thecollectv.ca", logo: "/logos/the-collectv.png" },
  { name: "iSource Professionals", href: "https://isourceprofessionals.com", logo: "/logos/isource-professionals.png" },
  { name: "Islamic Relief Canada", href: "https://www.islamicreliefcanada.org", logo: "/logos/islamic-relief.png", tall: true },
  { name: "Avatar", href: "https://www.facebook.com/share/19ddiWv76x/", logo: "/logos/avatar.png" },
]

export const partnerCards = [
  { label: "For universities", title: "Fellowship cohorts on your campus", text: "Final year project (FYP) mentorship, study groups called clans, and a certification your faculty can point to." },
  { label: "For companies", title: "Hire, or sponsor", text: "Hire remote-ready engineers and host mock interviews, or sponsor stipends and equipment." },
  { label: "For communities and organizations", title: "Run programs together", text: "Co-host sessions, hackathons and joint fellowship and open source tracks." },
]

/**
 * Video stories, shown first. Paste a YouTube, Google Drive or Loom link into
 * `url` and the card appears; entries with no url are not shown.
 */
export const videoStories: { name: string; role: string; url: string | null }[] = [
  {
    name: "14 contributors, one community",
    role: "How Dev Weekends members cracked GSoC, ESoC and more",
    url: "https://www.youtube.com/watch?v=eP25H9HX8D8",
  },
  { name: "Muhammad Saqlain", role: "GSoC 2026, NumFOCUS", url: "https://youtu.be/7mtCxDtcYvA" },
  { name: "Mateeb Haider", role: "GSoC 2026, FOSSASIA", url: "https://youtu.be/VQHqeFUKvF8" },
  { name: "Muhammad Junaid Shaukat", role: "GSoC 2026, Apache Beam", url: "https://youtu.be/6SfzvbiRspg" },
  { name: "Aqib Nawab", role: "GSoC 2026, C2SI", url: "https://youtu.be/N_PP62MsaEE" },
  { name: "Kamran ul Haq", role: "GSoC 2026, FLARE", url: "https://youtu.be/v01zfRuV9Vw" },
]

export const voices = [
  { name: "Muhammad Saqlain", role: "GSoC @ Chromium, instructor", quote: "With the guidance of the amazing mentors at Dev Weekends, I was able to crack Google Summer of Code." },
  { name: "Henry Anomah Yeboah", role: "Fellow", quote: "I gained proficiency in React, Node.js and the MERN stack, and have now solved over 100 DSA problems." },
  { name: "M Salman", role: "GSoC @ FOSSology", quote: "The mentorship, mentors, fellow members, resources and support helped me a lot in cracking GSoC." },
  { name: "Alisha Fatima", role: "Fellow", quote: "Real growth means understanding concepts, applying them by building projects, and moving on to new challenges." },
  { name: "M Shehroz", role: "Software Engineer @ Olostep", quote: "Thanks to Dev Weekends, I have landed my dream job and am now enjoying it." },
  { name: "Saqlain Nawaz", role: "Open source contributor", quote: "From unknown to contributing to the world's most used browser. Open source is the gateway to global opportunities." },
]

export const footerColumns = [
  {
    title: "Get involved",
    links: [
      { label: "Join the community", href: LINKS.discord },
      { label: "All community links", href: LINKS.communities },
      { label: "Apply to a program", href: "/#get-involved" },
      { label: "Become a mentor", href: mailto("Becoming a Dev Weekends mentor") },
      { label: "Hire talent", href: mailto("Hiring from the Dev Weekends talent pool") },
      { label: "Sponsor or partner", href: LINKS.partners },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Engineering Fellowship", href: LINKS.fellowship },
      { label: "DSOC", href: LINKS.dsoc },
      { label: "DWOSI", href: LINKS.dwosi },
      { label: "FYP mentorship", href: LINKS.fyp },
      { label: "Campus ambassadors", href: "/ambassador-program" },
      { label: "Qantara fellowship", href: "/qantara" },
    ],
  },
  {
    title: "Platforms",
    links: [
      ...platforms.map((platform) => ({ label: platform.name, href: platform.site })),
      { label: "All products", href: LINKS.dwosi },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Guides", href: LINKS.guides },
      { label: "Blog", href: LINKS.blog },
      { label: "Free docs and courses", href: LINKS.resources },
      { label: "YouTube videos", href: LINKS.youtube },
      { label: "Presentations", href: "/presentation" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Team and story", href: LINKS.ourStory },
      { label: "Impact", href: LINKS.impactNumbers },
      { label: "Stories", href: LINKS.stories },
      { label: "Community feed", href: "/feed" },
      { label: "Partners", href: LINKS.partners },
      { label: "Brand kit", href: "/brand" },
      { label: LINKS.email, href: `mailto:${LINKS.email}` },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "Discord", href: LINKS.discord },
      { label: "LinkedIn", href: LINKS.linkedin },
      { label: "YouTube", href: LINKS.youtube },
      { label: "Instagram", href: LINKS.instagram },
      { label: "GitHub", href: LINKS.github },
    ],
  },
]
