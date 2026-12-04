// #151: the free Scoping Call on Cal.com (free plan; events scoping-call,
// architecture-session and the hidden sesiune-arhitectura). Its `topic` field
// takes the offer prefill.
export const BOOKING_URL = "https://cal.com/adrian-rusan/scoping-call";

// D1 / A1 F1: the LinkedIn positioning, for titles, OG cards and schema.
export const SITE_TAGLINE = "AI Agents Ship It, I Review Every PR";
export const SITE_TITLE = `Adrian Rusan | ${SITE_TAGLINE}`;

// #125: the homepage title and description, aimed at "ai code review"
// (docs/plans/feat-114-redesign-research/keyword-research.md). Adi picked it.
export const HOME_TITLE = "AI Code Review and Delivery by a Senior Engineer";
// Spelled out: the layout's title template doesn't reach a page in its own
// folder, so / sets this absolute <title> (also its share card and JSON-LD).
export const HOME_SHARE_TITLE = `${HOME_TITLE} | Adrian Rusan`;
export const HOME_DESCRIPTION =
  "AI-generated code, reviewed line by line by a senior engineer before it reaches you. Fixed price, security first, 10+ years in production.";

// Async intake inbox for offers that don't require a call.
// ponytail: Gmail until contact@adrian-rusan.com has MX records (#145); switch back here.
export const CONTACT_EMAIL = "rusan.adrian.ionut@gmail.com";

// One LinkedIn URL for links and JSON-LD sameAs, in LinkedIn's own canonical form.
export const LINKEDIN_URL = "https://www.linkedin.com/in/adrian-rusan/";

// #149: the provider identity Law 365/2002 art. 5 asks for, copied from the
// PFA's registration certificate. No phone (decision 5). Feeds the footer,
// /contact (EN + RO) and the Organization JSON-LD.
export const LEGAL_ENTITY = {
  name: "RUSAN ADRIAN-IONUȚ PERSOANĂ FIZICĂ AUTORIZATĂ",
  cui: "49119790",
  registry: "F40/8516/2023",
  seat: "B-dul Bucureștii Noi 136, parter, ap. 5, Sector 1, București",
  email: CONTACT_EMAIL,
} as const;
export const legalEntityLine = `${LEGAL_ENTITY.name} · CUI ${LEGAL_ENTITY.cui} · Reg. Com. ${LEGAL_ENTITY.registry} · ${LEGAL_ENTITY.seat} · ${LEGAL_ENTITY.email}`;

// #149 R2: the one VAT sentence, true before and after VAT registration.
// No reverse-charge wording (D5).
export const VAT_LINE = "Prices exclude VAT; VAT is added where it applies.";

// Paid Architecture Session (€200, ends in a written build plan). Stripe takes
// the payment on Cal.com at booking.
export const STRATEGY_CALL_BOOKING_URL =
  "https://cal.com/adrian-rusan/architecture-session";
export const STRATEGY_CALL_URL = STRATEGY_CALL_BOOKING_URL;
export const STRATEGY_CALL_CTA = "Book the €200 session";

// Redacted sample of the sprint's Security Report (ADI-6), from my own 30-PR
// run. Set to null to hide every "See a sample report" link.
export const SAMPLE_REPORT_URL: string | null =
  "/sample-sprint-security-report.pdf";

// YouTube channel id (starts with "UC"). One value drives every YouTube
// surface: null hides the Bio and schema links.
export const YOUTUBE_CHANNEL_ID: string | null = null;
export const YOUTUBE_URL = YOUTUBE_CHANNEL_ID
  ? `https://www.youtube.com/channel/${YOUTUBE_CHANNEL_ID}`
  : null;

// Current client, named with consent (A2: listed as a client engagement under
// the PFA, LinkedIn-level detail only). Every mention on the site (EN, RO,
// Person JSON-LD) reads this one constant.
export const FINTECH_EMPLOYER = "Bono Fintech";

// Tier credit window (#43 follow-up: the credit had no window). Every credit
// mention derives from these two, so the page and FAQPage JSON-LD agree.
export const CREDIT_DAYS = 30;
export const CREDIT_TERMS = `Move up a tier within ${CREDIT_DAYS} days and what you already paid counts toward it.`;

// The one set of workflow numbers (brief #54 R1). Single source: the 66-day
// post (content/blog/66-days-of-claude-code-by-the-numbers.mdx), counted by a
// script over Adi's own session logs. Every page derives from this constant.
// PRs = `gh pr create` calls, an upper bound on PRs opened, not merges.
// No client or repo names (R1).
export const WORKFLOW_NUMBERS = {
  sessions: 463,
  hours: 335,
  commits: 4920,
  prsOpened: 928,
  days: 66,
} as const;

const n = (v: number) => v.toLocaleString("en-US");
export const LEDGER_PROOF = `${WORKFLOW_NUMBERS.sessions} sessions · ${WORKFLOW_NUMBERS.hours} hours · ${n(WORKFLOW_NUMBERS.commits)} commits · ${WORKFLOW_NUMBERS.prsOpened} PRs opened (upper bound, not all merged) — ${WORKFLOW_NUMBERS.days} days, 6 Aug–10 Oct 2026, counted from my own session logs.`;

// #125: /services title aimed at "ai implementation consultant" (KD 9) and its
// description; the €200 Architecture Session no longer leads the title.
export const SERVICES_TITLE = "AI Implementation Consultant, Fixed Prices";
export const SERVICES_DESCRIPTION =
  "Reviewed PRs from €1,000, delivery sprints, Agent Fleet Setup, audits and workshops. Agents write the code, I review every PR. Prices fixed up front.";

// #125: my own agent rules (CLAUDE.md + rules/*.md in ~/.claude), in words:
// 20 Jul 2026 (goals/2026-10-10-1-mining/config-size.txt) vs 14 Oct 2026.
export const RULES_WORDS = { from: 10667, to: 3382 } as const;

// #125: merged PRs from the engineering ledger, same-method window only
// (11 Sep–13 Oct 2026, complete days; days before 11 Sep use another method). PRs authored by
// Adi's GitHub identities and merged, client and own work together, no split.
// Active day = a day with session time. Approved at the #125 gate.
export const THROUGHPUT = { mergedPrs: 632, activeDays: 32 } as const;
export const THROUGHPUT_LINE = `${THROUGHPUT.mergedPrs} merged PRs in ${THROUGHPUT.activeDays} active days (11 Sep–13 Oct 2026), client and own work together, counted from my engineering ledger`;

// The one capacity line (Offers, the ladder, /about).
export const CAPACITY =
  "The review layer is one senior human, so I run one sprint or retainer at a time.";

// The harness proof (LinkedIn About, R5). Recounted 2026-10-14: 22 skills
// (dirs with a SKILL.md) and 22 hook scripts (tests and base.js excluded) in
// ~/.claude, so "20+" holds for both.
export const HARNESS_PROOF =
  "20+ skills and 20+ hooks that scan for secrets, block destructive commands and refuse a merge when a check can't run";

// D5 / A3 F3: the one outside market figure on the site. Source, fetched and
// checked 2026-10-12: Veracode, "2026 GenAI Code Security Report" (28 Jul 2026),
// https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk/
// ("roughly 44% of tested AI code generation tasks resulted in code with a
// known vulnerability"). RO twin: RO_VERACODE_LINE in data/ro-services.ts.
export const VERACODE_LINE =
  "Veracode's July 2026 test found a known vulnerability in about 44% of AI code-generation tasks.";

// Single risk-reversal guarantee, reused verbatim at every money CTA.
// How long the security guarantee runs after a PR's handoff (EN + RO, every surface).
export const SECURITY_GUARANTEE_DAYS = 90;

export const GUARANTEE =
  "If the first reviewed PR isn't merge-ready to your standard, you don't pay for it.";

// --- Ship / Verify homepage content ---

// #125: the hero panel is a review log from Adi's own repos (approved at the
// gate). figure = the PR, label = date · repo · what review caught · outcome.
// taco-console rows: goals/2026-10-11-30pr-canonical-facts.md (#109 is one of
// the 5 misses; never "1 missed"). #39: the TODO(adi) check moved into the
// build (lib/blog.ts). WORKFLOW_NUMBERS (usage) stay on /about only; the
// merged-PR count (THROUGHPUT) is an output, approved for the homepage at the
// #125 gate.
export const reviewLog = [
  {
    figure: "#112",
    label: "Mar 2026 · own dashboard · A job ID from the URL went into a shell command. Fixed before merge.",
  },
  {
    figure: "#111",
    label: "Mar 2026 · own dashboard · A search query from the request went into a shell command. Fixed before merge.",
  },
  {
    figure: "#121",
    label: "Mar 2026 · own dashboard · A memory-search query from the request went into a shell command. Fixed before merge.",
  },
  {
    figure: "#109",
    label: "Mar 2026 · own dashboard · Database values in a shell string. I missed it; my October re-audit found it and 4 more.",
  },
  {
    figure: "#39",
    label: "Oct 2026 · this site · The case-study placeholder check ran only in tests. Moved into the build.",
  },
];

export const shipVerify = [
  {
    tag: "SHIP",
    label: "Ship",
    heading: "The agents write the volume",
    body: `Several Claude Code agents run in parallel git worktrees, one ticket each, following your CLAUDE.md. That's where the 2–3x comes from. For scale: ${THROUGHPUT_LINE}.`,
  },
  {
    // tag is the styling key; label is what the page shows (RO overrides it).
    tag: "VERIFY",
    label: "Verify",
    heading: "I review every PR",
    body: "Every agent PR gets a line-by-line adversarial review before it reaches you. Security comes first: injection, auth, secrets and access control. Then correctness and scope. I assume the agent got it wrong until the code shows otherwise. On my 30-PR run my review missed 5 security bugs; in October my three-agent AI review panel, run blind on those commits, flagged all 5.",
  },
];

// "How a call works": what happens after someone clicks a booking CTA.
export const callSteps = [
  {
    heading: "Pick a 30-minute slot",
    body: "Book a slot and add one line on what you want built or shipped. That line is all the prep.",
  },
  {
    heading: "We look at the real work",
    body: "We look at your backlog, your repo or your AI question. I tell you which tier fits and what it costs, or that it isn't a fit.",
  },
  {
    heading: "You get it in writing",
    body: "Within one working day: the scope, the fixed price and a start date, by email. The decision is yours, and I don't follow up unless you ask.",
  },
];

// Objection-handling FAQ. One source for the visible FAQ (/ and /services) and
// the /services FAQPage JSON-LD, so the schema can't drift from the page.
export const faqs: { question: string; answer: string }[] = [
  {
    question: "How is the quality any good if AI agents wrote it?",
    answer:
      "The agent writes a draft. I decide what merges. Every PR goes through a line-by-line senior review that assumes the agent got it wrong until it's proven right. Agents give you 2–3x throughput, not 100x, and they get specific things wrong. The review is where those get caught, and every sprint ships you a log of what got caught in your codebase.",
  },
  {
    question: "What if the agents get it wrong, or can't do the ticket?",
    answer:
      "Then I fix it or write it myself. The agents are how the draft gets written; the price covers the reviewed result. A failed agent run costs me time, not you money, and nothing reaches you until it passes review.",
  },
  {
    question:
      "Unsupervised agents ship vulnerabilities. How do you handle security?",
    answer:
      `Correct, they do. ${VERACODE_LINE} Security is the first pass of every review: injection, auth, secrets, access control. On my own 30-PR run, a repo with no test suite, the review caught 3 shell-injection paths from request input before merge. The guarantee is in writing: if, within ${SECURITY_GUARANTEE_DAYS} days of handoff, an in-scope vulnerability turns up in a PR I marked reviewed, I fix it free.`,
  },
  {
    question: "Who owns the code? Will you sign an NDA?",
    answer:
      "You own everything from the first commit: your repo, your branches, your IP. I sign your NDA or DPA before I get repo access, work happens in your repository under your access controls, and access is revoked at handoff unless you're on a retainer.",
  },
  {
    question: "What happens to our data and code with the AI tools?",
    answer:
      "Which AI tools touch your code is agreed in writing before access. If your policy rules a tool or provider out, it doesn't run on your repo. Your code is never reused in another client's work or published anywhere.",
  },
  {
    question: "What timezone do you work in?",
    answer:
      "Romania (EET/EEST, UTC+2/+3). That's a full overlap with European working hours and the morning of US East Coast teams. Day to day runs async in writing: you get the PRs, the review notes and a short written update, so nobody waits on a meeting.",
  },
  {
    question: "How do payment terms work?",
    answer: `Every price is fixed in EUR before work starts. ${VAT_LINE} The Architecture Session is paid up front. Sprints are 50% to book the slot and 50% on handoff. The Reviewed PR is paid only if it's merge-ready to your standard. Retainers bill monthly. ${CREDIT_TERMS}`,
  },
  {
    question: "What if it doesn't work out?",
    answer:
      "If the first reviewed PR isn't merge-ready to your standard, you don't pay for it. Your risk is highest before I've shipped anything, so the guarantee sits there. Scope is fixed on day 0, so there's no runaway bill. On a retainer, if month 1 misses the pace we agreed, you can stop there.",
  },
  {
    question: "Can you work as a normal contractor by the day?",
    answer:
      "Ongoing capacity is the retainer, from €4,000/month. It isn't the recommended way in: a sprint sells a reviewed outcome at a price agreed up front, which is a better deal than buying time. Start with one Reviewed PR if you want to test the working relationship first.",
  },
  {
    question: "Why not an agency, more engineers, or an AI review bot?",
    answer:
      "An agency sells a team's hours with a markup, and new headcount takes months to hire and ramp. An AI review bot is cheap and worth running, but it can't be held accountable for a merge. Here one senior engineer runs several Claude Code agents, and every PR still gets my line-by-line review. The first reviewed PR lands within days.",
  },
  // C16 (F12): the four objections the call kept raising. Appended, so the
  // homepage picks by index (HOME_FAQ_PICKS) stay the same.
  {
    question: "Which stacks and languages do you review?",
    answer:
      "TypeScript and JavaScript end to end: Node, Nest.js, React, Next.js, Tailwind, SQL and MongoDB. That's where 10+ years of production work went. The security pass (injection, auth, secrets, access control) applies to any language, but if your stack is outside that list I say so on the call instead of learning on your money.",
  },
  {
    question: "Who pays for the LLM and API usage?",
    answer:
      "I do. LLM/API usage is included in the fixed price for sprints and reviewed PRs. No token bill arrives on top. Agent Fleet Setup is the exception: it runs on your team's own Claude Code licences, because the harness stays with you.",
  },
  {
    question: "What counts as one PR?",
    answer:
      "One ticket from your backlog, shipped as one reviewable pull request: a bug fix, a small feature or a slice of a bigger one. A ticket too big to review well in one pass gets split on the scope call, before the price is fixed, so you know the PR count up front.",
  },
  {
    question: "Who invoices, and in which currency?",
    answer:
      "Invoiced in EUR by my Romanian-registered business (PFA); USD on request. The price on the invoice is the fixed price agreed before work started.",
  },
];

// Homepage FAQ (#54 R3): five /services questions picked by index, so RO
// (same order, data/ro-services.ts) picks the same ones, plus the call steps
// folded into one answer, last because the closing CTA follows. P2: the
// "doesn't work out" answer (7) repeats the hero guarantee, so 9 replaces it.
// A3 F6: the LLM-usage answer (11) replaces payment terms (6), which /services
// already covers; a fixed price with tokens included is the 2026 cost answer.
const HOME_FAQ_PICKS = [0, 2, 3, 11, 9];
export const homeFaq = (
  items: { question: string; answer: string }[],
  call: { question: string; steps: { body: string }[] },
) => [
  ...HOME_FAQ_PICKS.map((i) => items[i]!),
  { question: call.question, answer: call.steps.map((s) => s.body).join(" ") },
];
export const HOME_FAQ_HEADING = "Questions CTOs ask";
export const homeFaqs = homeFaq(faqs, {
  question: "What happens after I book a call?",
  steps: callSteps,
});

export const faqPageJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

export const whoFor = {
  forList: [
    "You lead engineering, founded the company or own delivery at a funded startup or scaleup, especially where security review is non-negotiable: fintech, health, payments, anything handling money or PII.",
    "You're drowning in backlog and can't hire your way out fast enough.",
    "You want agent-speed throughput but need a senior human accountable for what merges.",
  ],
  notForList: [
    "You're shopping purely on hourly rate. The review layer is the value you'd be pricing out.",
    'You want to hear "100x" and don\'t care who reviews the code.',
    "You need a staff-aug seat with a badge and standups. I sell reviewed PRs at a fixed price.",
  ],
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  // Set when the quote stays in its original language on a page in another.
  lang?: string;
};

// #76: client quotes, approved word for word. No photos or logos (calm proof).
export const testimonials = {
  tufeanu: {
    quote: "Meticulous, smart and proactive. A true craftsman. Rock solid work.",
    name: "Bogdan Tufeanu",
    role: "CEO",
    company: "DentStore",
  },
  stroe: {
    quote:
      "Adrian was reliable at every step. He ran two product builds in parallel, kept us informed every time, and told us up front when an estimate was too optimistic. He takes problems over and drives them forward without anyone having to push.",
    name: "Alexandra Stroe",
    role: "Co-founder & COO",
    company: FINTECH_EMPLOYER,
  },
  doros: {
    quote:
      "A careful analysis. He caught the contradictions in the handoff before any code was written, and his corrections were genuinely useful.",
    name: "Paul Doros",
    role: "Lead Developer",
    company: "partner agency",
  },
  iojiban: {
    quote:
      "Whatever I flagged, he handled right away. Tasks disappeared as fast as I could add them.",
    name: "Teodora Iojiban",
    role: "Project Manager",
    company: FINTECH_EMPLOYER,
  },
} satisfies Record<string, Testimonial>;

// The 2022 quote, kept on /about and /ro/despre as earlier client work (#76).
export const earlierTestimonial: Testimonial = {
  quote:
    "I am very pleased with Adrian's efforts and progress on my project. I was informed on a daily basis about progress, and Adrian is very keen on delivering quality work. He made sure I was happy with the end result, I definitely recommend contacting Adrian if you are in need of any web related projects!",
  name: "Tim Claes",
  role: "Freelance mobile & web engineer",
  lang: "en",
};

// P2 (A2): the PFA is the umbrella; Bono is a client engagement under it, at
// LinkedIn level and no further (memory bono-contract-nda: no product detail
// or numbers).
export const workExperience: {
  id: number;
  title: string;
  company: string;
  period: string;
  desc: string;
  client?: string;
}[] = [
  {
    id: 1,
    title: "Independent engineer",
    company: "Rusan Adrian-Ionuț PFA",
    period: "Dec 2022 – Present",
    client: `Client: ${FINTECH_EMPLOYER}, founding engineer (contract), Sep 2024 – present. Built the core platform and AI internal tools; led a two-engineer squad.`,
    desc: "AI builds end to end: an LLM presentation platform and an agent-built SaaS run by a multi-session agent org.",
  },
  {
    id: 2,
    title: "Full-stack engineer",
    company: "GoSocial Development SRL",
    period: "Sep 2023 – Sep 2024",
    desc: "Built data parsers for multiple sources (-70% processing time), a Next.js/Nest.js Facebook Ads dashboard that removed 10 h/week of manual reporting, and Playwright E2E tests with GitHub Actions CI.",
  },
  {
    id: 3,
    title: "Full-stack engineer",
    company: "PGL Esports SRL",
    period: "Oct 2020 – Oct 2022",
    desc: "Built live overlay graphics and visualizations for PGL Major CS:GO streams with 2M+ concurrent viewers.",
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "Ipsos Interactive Services SRL",
    period: "Jun 2016 – Sep 2020",
    desc: "Delivered 300+ survey projects on time for global brands, and mentored three junior developers.",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "https://23x7w9tiht.ufs.sh/f/d0acc209-f51b-4737-bf8b-ea1e2d6c55a9-26z6.svg",
    url: "https://github.com/AdrianRusan",
    alt: "Adrian Rusan GitHub Profile",
  },
  {
    id: 2,
    img: "https://23x7w9tiht.ufs.sh/f/53382907-a497-4b6e-b3b9-92ce21e0be2b-24lbi.svg",
    url: "https://x.com/adrian_rusan",
    alt: "Adrian Rusan on X",
  },
  {
    id: 3,
    img: "https://23x7w9tiht.ufs.sh/f/5d83e728-2f46-4c99-b364-c7fc0ecefe77-1z75m.svg",
    url: LINKEDIN_URL,
    alt: "Adrian Rusan LinkedIn Profile",
  },
];

// #125: the /blog title aimed at "claude code best practices"; the H1 and
// intro moved here from the page so the Markdown twin uses the same heading.
export const BLOG_TITLE = "Claude Code Best Practices From Real Runs";
export const BLOG_HEADING = "Notes from shipping with Claude Code agents";
export const BLOG_INTRO =
  "What my agents get wrong, what my review catches, and the numbers from my own logs. I'm a senior full-stack engineer, 10+ years in production, and I review every PR my agents write.";

// #125: my own status board (now-board, private repo), counted 14 Oct 2026:
// git rev-list, commit dates 2–14 Oct, *.test.*/*.spec.* files, gh PR states.
export const NOW_BOARD = { commits: 438, activeDays: 12, testFiles: 175, prs: 21 } as const;

// The /blog index description: page meta and its Markdown (#64).
export const BLOG_DESCRIPTION =
  "What my Claude Code agents get wrong, what review catches, and the numbers from my own logs.";
