import type {
  NavItem,
  HeroFact,
  SocialLink,
  ServiceItem,
  TermItem,
  SkillCategory,
  ExperienceItem,
  EducationItem,
} from "./types";

// The reply time, the pricing model and the hours are the owner's own answers (2026-10-02), so
// change them only with the owner. The reply time and the scope and price line are repeated
// across the pages, so each is written once here and the site never promises two different things.
const REPLY_WINDOW = "within two working days";
const SCOPE_AND_PRICE = "a written scope and a fixed price before any work starts";

// The certificate a recruiter is most likely to check. Linked from the hero and from Education.
const FULL_STACK_OPEN_URL =
  "https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/fba3bdf793a076746b18088b82237aca";

// The page runs in the order a client reads it: the work, what they get, then who is behind it.
// "Discuss your project" sits in the bar as a button, so Contact is not listed. There is no About
// section: everything it said is in the hero and in Experience.
export const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
];

export const CONTACT_CTA = { label: "Discuss your project", href: "#contact" };

// The line beside the call to action under the project list and at the end of every case study.
export const PROJECT_CTA_BODY = `Tell me what you are building. You get ${SCOPE_AND_PRICE}.`;

export const HERO_DATA = {
  name: "Ganesh Chaudhary",
  title: "Full Stack Developer",
  status: "Open to freelance projects and full-time roles",
  // The line under the name types these out one after another (components/ui/TypedLine.tsx).
  // Each phrase names something built and the tools it was built with, and each one is backed
  // by a case study in lib/projects.ts. Keep them short: the longest sets the space reserved.
  typed: {
    prefix: "Full-stack developer building",
    phrases: [
      "web apps with React and TypeScript",
      "APIs with Node.js and PostgreSQL",
      "AI features with Gemini and RAG",
      "voice interfaces with Gemini Live",
      "Google Calendar and Tasks sync",
      "installable apps for iOS and Android",
    ],
  },
  description:
    "I own the whole job: the screens people use, the API and database behind them, and getting it live.",
  cta: {
    primary: CONTACT_CTA,
    secondary: { label: "See the work", href: "#work" },
  },
  // Opens in the browser's own PDF viewer. /resume (app/resume) forwards here, so a shared
  // /resume link keeps working when the file is renamed. scripts/verify-build.mjs checks both.
  // When you rename the file, add the old address to RETIRED_RESUME_PATHS below.
  resume: {
    label: "View Resume",
    href: "/Ganesh_Chaudhary_Resume2026Oct.pdf",
  } as { label: string; href: string } | null,
  // The facts a client or recruiter checks first. Two of them are links to the proof: the
  // production app I shipped, and the certificate's own verification page. The freelance hours and the
  // reply time sit beside the contact form, where the decision to write is made.
  facts: [
    {
      icon: "briefcase",
      label: "Role",
      value: "Software AI Engineer, Looma Education",
    },
    {
      icon: "appWindow",
      label: "Shipped",
      value: "UnTangler, a production app for students with ADHD",
      href: "/projects/untangler",
    },
    { icon: "mapPin", label: "Based in", value: "Kathmandu, Nepal (UTC+5:45)" },
    {
      icon: "badgeCheck",
      label: "Certified",
      value: "Full Stack Open, University of Helsinki (Grade 5)",
      href: FULL_STACK_OPEN_URL,
    },
    { icon: "user", label: "Also known as", value: "Ganesh Tharu" },
  ] satisfies HeroFact[],
} as const;

// Addresses the CV used to live at. They may already be in applications and messages, so the
// 404 page (app/not-found.tsx) sends them on to /resume instead of showing "not found".
export const RETIRED_RESUME_PATHS = ["/Ganesh_Chaudhary_CV_2026.pdf"];

// How many case studies use each core tool. Counted from lib/projects.ts when the page is built,
// so the number can never drift away from the case studies it summarises.
export const SKILL_USAGE = [
  { name: "React", match: /^React\b/ },
  { name: "Node.js and Express", match: /^(Node\.js|Express)\b/ },
  { name: "Tailwind CSS", match: /^Tailwind CSS\b/ },
  { name: "Gemini", match: /^Gemini\b/ },
  { name: "PostgreSQL", match: /Postgres/ },
  { name: "MongoDB", match: /^MongoDB\b/ },
  { name: "TypeScript", match: /^TypeScript\b/ },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "Python" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "React.js" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Next.js" },
      { name: "Django" },
      { name: "Flask" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Supabase" },
      { name: "Pinecone" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Kafka" },
      { name: "npm" },
      { name: "ESLint" },
      { name: "Prettier" },
      { name: "Figma" },
      { name: "Vercel" },
      { name: "GitHub Actions" },
      { name: "Vitest" },
      { name: "Jira" },
    ],
  },
  {
    title: "Architecture & Practice",
    skills: [
      { name: "RESTful APIs" },
      { name: "Microservices" },
      { name: "Event-Driven Architecture" },
      { name: "Agile" },
      { name: "Responsive Design" },
      { name: "UX/UI Design" },
      { name: "Progressive Web Apps" },
      { name: "Accessibility (WCAG AA)" },
    ],
  },
  {
    title: "AI / ML",
    skills: [
      { name: "Gemini API" },
      { name: "Gemini Live" },
      { name: "YOLO" },
      { name: "TrOCR" },
    ],
  },
];

// Named by what the client ends up with, not by layer of the stack. Each offer points at a
// project where the same work is already done, so nothing here is a promise without a precedent.
export const SERVICES_DATA = {
  heading: "What you get when we work together",
  items: [
    {
      icon: "globe",
      title: "Website development",
      description:
        "A company site, landing page or online store that loads fast and is set up to be found on Google.",
      includes: [
        "Works on every screen size, from your design or mine",
        "Titles, descriptions, a sitemap and structured data",
        "Accessibility checked against WCAG AA",
      ],
      proof: [
        {
          label: "This site, source on GitHub",
          href: "https://github.com/ganesh-786/Ganesh-Portfolio",
        },
        { label: "Trihutbaba store", href: "/projects/trihutbaba-store" },
      ],
    },
    {
      icon: "appWindow",
      title: "Web applications",
      description: "A product people sign in to and use every day.",
      includes: [
        "Sign-in, roles and permissions",
        "The database and the API behind the screens",
        "Installable on a phone, with notifications",
      ],
      proof: [
        { label: "UnTangler", href: "/projects/untangler" },
        { label: "GyanSathi", href: "/projects/gyansathi" },
      ],
    },
    {
      icon: "bot",
      title: "AI features",
      description: "AI added to a product where it earns its place.",
      includes: [
        "Assistants that answer from your own documents",
        "Voice input and spoken conversation",
        "API keys kept on the server, never in the browser",
      ],
      proof: [
        { label: "Shopify support agent", href: "/projects/shopify-support-agent" },
        { label: "UnTangler voice", href: "/projects/untangler" },
      ],
    },
    {
      icon: "plug",
      title: "Integrations and fixes",
      description: "Work on a product you already have.",
      includes: [
        "Google Calendar, Tasks and Classroom sync",
        "Push notifications and scheduled jobs",
        "Accessibility audits fixed to WCAG AA, tests and automated checks",
      ],
      proof: [
        { label: "UnTangler", href: "/projects/untangler" },
        { label: "Shopify agent speed-up", href: "/projects/shopify-support-agent" },
      ],
    },
  ] satisfies ServiceItem[],
  // The same plain terms as every other call to action, so the button always comes with them.
  cta: {
    heading: "Not sure which one you need?",
    body: PROJECT_CTA_BODY,
  },
};

// Short on purpose: one fact per line, the way the resume states them. A role with public proof
// shows it instead of describing it: Looma links my pull requests in the team's public repository,
// Compass shows what I built in UnTangler and its numbers, the fellowship shows the projects built
// in it. The last two come from lib/projects.ts.
//
// Looma: the title is the owner's own (2026-12-08), the start month is from the owner's GitHub
// profile README. Each line is one of my merged pull requests in ganesh-786/loomaai (#9 to #14 the
// ingestion, #22 the scoring, #25 the demo). The caption cleaning, the Qdrant storage and search and
// the first evaluation harness are a teammate's, so they are not claimed here.
export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Software AI Engineer",
    company: "Looma Education",
    period: "Oct 2026 – Present",
    bullets: [
      "Building offline semantic search for Looma's education device for schools in Nepal.",
      "Built the ingestion: textbook PDFs read page by page, cleaned, chunked and embedded with the video captions, so every result points to its page.",
      "Added rank metrics and Looma's current title search as a baseline to the evaluation, to choose an embedding model on evidence.",
      "Made the search demo one ranked list of textbook pages and videos, each showing the passage that matched.",
    ],
    proof: {
      label: "9 of the 17 merged pull requests in the team's public repository are mine (8 December 2026)",
      href: "https://github.com/ganesh-786/loomaai/pulls?q=is%3Apr+author%3Aganesh-786",
    },
  },
  {
    role: "Full-Stack Developer",
    company: "Compass Decisions Science LLC",
    period: "Jul 2026 – Nov 2026",
    bullets: [
      "Built UnTangler, a production voice-first PWA for students with ADHD.",
      "Two developers and a product owner, Jira, every change reviewed in a pull request.",
    ],
    showcase: "untangler",
  },
  {
    role: "Junior Software Developer",
    company: "TEJ Center Private Limited",
    period: "Jan 2026 – Jul 2026",
    bullets: [
      "Built responsive, cross-browser React interfaces for 2 enterprise client applications.",
      "Turned Figma mockups into modular Tailwind CSS components. Strict peer review helped reduce UI rendering bugs.",
      "Worked in Agile sprints with UI/UX designers and backend engineers, with disciplined Git workflows.",
    ],
  },
  {
    role: "Software Developer Fellow",
    company: "TEJ Center Private Limited",
    period: "Jul 2025 – Dec 2025",
    bullets: [
      "A project-driven program: full-stack development, distributed system design, code reviews and technical presentations.",
    ],
    projects: [
      "shopify-support-agent",
      "ecommerce-order-system",
      "gyansathi",
      "gyaan-tapari",
      "focusflow",
    ],
  },
  {
    role: "Web Design Intern",
    company: "Nobel PBC Learning",
    period: "May 2025 – Jul 2025",
    bullets: [
      "Designed user interfaces and page layouts in Figma, from wireframes to semantic web pages.",
      "Ran user flow research and accessibility audits on landing pages.",
    ],
  },
  {
    role: "Front-End Developer (Remote)",
    company: "Freelance",
    period: "2023 – 2025",
    bullets: ["Built interactive dashboards in vanilla JavaScript for training platforms."],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Claude Code in Action",
    institution: "Anthropic Academy",
    period: "2026",
    details: "A hands-on course in AI-assisted software engineering with Claude Code.",
    certificateUrl: "https://verify.skilljar.com/c/kw9drjq2b2d5",
    certificateImage: "/images/claude-code-certificate.png",
    note: "Issued under the name Ganesh Tharu.",
  },
  {
    degree: "Full Stack Open Certificate",
    institution: "University of Helsinki",
    period: "2025",
    details: "7 ECTS online course — Grade 5",
    certificateUrl: FULL_STACK_OPEN_URL,
    certificateImage: "/images/helsinki-certificate.webp",
  },
  {
    degree: "Bachelor of Computer Engineering",
    institution: "Institute of Engineering, Dharan",
    period: "2021 – 2025",
  },
];

// One place to change the address, for example when a mailbox on the site's own domain is ready.
const EMAIL = "ganesh98245.np@gmail.com";

export const CONTACT_DATA = {
  heading: "Discuss your project",
  description:
    "A few lines are enough: what you are building and when you need it. Hiring for a full-time role? Use the same form.",
  replyWindow: REPLY_WINDOW,
  // What a client can count on, beside the form where the decision to write is made: the next
  // steps and the terms of every project, in one list. The owner's answers of 2026-10-02.
  terms: [
    { icon: "mail", label: "Reply", value: `By email, ${REPLY_WINDOW}` },
    { icon: "phone", label: "Call", value: "A short call, if the project looks like a fit" },
    { icon: "fileText", label: "Price", value: "Fixed, for a written scope agreed before work starts" },
    { icon: "clock", label: "Hours", value: "Part-time, evenings and weekends, Nepal time (UTC+5:45)" },
    { icon: "messageSquare", label: "Updates", value: "Written, in plain language. You deal with me directly" },
  ] satisfies TermItem[],
  // What the message is about. It is sent with the form, so the subject line says it at a glance.
  topics: [
    "A website",
    "A web application",
    "An AI feature",
    "Work on an existing product",
    "A full-time role",
    "Something else",
  ],
  email: EMAIL,
  // Web3Forms access key (safe to expose by design). While empty, the section
  // falls back to the direct email button.
  formAccessKey: "83bf2e7b-a7b7-408a-a9a1-9a3e030c4f3e",
  formSubject: "New message from ganeshtharu.com.np",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/ganesh-786",
      icon: "github",
      handle: "github.com/ganesh-786",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ganesh-chaudhary",
      icon: "linkedin",
      handle: "Ganesh Chaudhary on LinkedIn",
    },
    {
      name: "Email",
      url: `mailto:${EMAIL}`,
      icon: "mail",
    },
  ] satisfies SocialLink[],
};

export const FOOTER_DATA = {
  text: `© ${new Date().getFullYear()} Ganesh Chaudhary`,
};
