// Case studies shown on /case-studies and /case-studies/[slug].
// Every number, quote and timeline lives here, so a story can be updated
// without touching the page layout.

export type Theme = "coral" | "silver" | "mint" | "night";

export interface Stat { value: string; label: string }
export interface Row { measure: string; before: string; after: string }
export interface Step { when: string; title: string; text: string }
export interface Pain { figure: string; title: string; text: string }
export interface LogLine { time: string; text: string; tone?: "fault" | "ok" | "report" | "quiet" }

export interface CaseStudy {
  slug: string;
  name: string;
  kind: string;            // shown under the name on cards
  region: string;
  theme: Theme;            // card colour, carried into the story header
  card: string;            // short headline for the card
  title: string;           // story headline
  description: string;     // meta description
  hero: [Stat, Stat];      // the two big numbers under the header
  side: [Stat, Stat];      // numbers that follow the contents menu
  featured: [Stat, Stat, Stat];
  glance: string[];
  glanceBold: string;
  testimonial: { quote: string; role: string };
  challenge: { intro: string; items: Pain[] };
  deployment: { intro: string; steps: Step[] };
  impact: {
    intro: string;
    chart:
      | { type: "recovery"; label: string; before: number; after: number; span: number }
      | { type: "bars"; label: string; bars: { label: string; before: number; after: number; beforeText: string; afterText: string }[] };
    rows: Row[];
  };
  incident: { intro: string; title: string; lines: LogLine[] };
  next: string;
  closing: { quote: string; role: string };
  sources: { text: string; href: string }[];
  layout: "story" | "data";  // story opens on the night itself, data opens on the numbers
  split: { relyxus: string[]; people: string[]; limit: string };
  board: { result: string; control: string; evidence: string };
  method: string[];
  hook: string;              // line above the replay offer at the end of the story
}

// Published Relyxus guarantees, as stated on the Trust Center (/trust).
export const safety: { title: string; text: string }[] = [
  { title: "Runs in your own cloud", text: "Installed inside your cloud, in one region fixed at install. Your incident data stays there." },
  { title: "No fix without a person", text: "Named people approve every fix, and the person who proposes a fix can never approve it." },
  { title: "Account numbers never reach the AI", text: "Card, sort code, account, IBAN and NI numbers are removed before any model sees a log line." },
  { title: "A record nobody can edit", text: "Every step is kept in an append only, hash chained log, locked for seven years. Not even Apporine can change it." },
  { title: "No standing access for us", text: "Apporine support needs a ticket and your admins' approval, for four hours at most." },
];

export const overview = {
  stats: [
    { value: "11 min", label: "To bring card payments back, was 2 h 40 min" },
    { value: "6 min", label: "To catch a silent payment failure, was 9 hours" },
  ] as Stat[],
  note: "From 30 day pilots, reviewed and approved by Techlogix and Abersoft, December 2026",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "techlogix",
    name: "Techlogix",
    kind: "Banking platforms partner",
    region: "Banks and lenders",
    theme: "coral",
    card: "Techlogix brings card payments back in 11 minutes, and its people sign the regulator notice in 22",
    title: "Techlogix brings a bank's card payments back in 11 minutes, and its people sign the regulator notice in 22",
    description: "How Techlogix, which runs core banking, cards and digital channels for banks, brought a bank's card payments back in 11 minutes instead of 2 hours 40, with the regulator notice drafted by Relyxus and signed by two of its people 22 minutes after the fault.",
    hero: [
      { value: "11 min", label: "Time to recover, was 2 h 40 min" },
      { value: "22 min", label: "To a regulator notice signed by two people, was 3 days" },
    ],
    side: [
      { value: "412 to 1", label: "Alerts grouped into one incident that night" },
      { value: "4 min", label: "To find the cause, was 52 min" },
    ],
    featured: [
      { value: "11 min", label: "To recover" },
      { value: "4 min", label: "To the cause" },
      { value: "22 min", label: "To a notice signed by people" },
    ],
    glance: [
      "Techlogix runs core banking, cards and digital channels as a managed service for banks and lenders. When a client's service fails, Techlogix is the first call, and the bank's regulator is the second.",
      "Before Relyxus, a serious incident meant hundreds of alerts, a crowded bridge call and a regulator report rebuilt from chat threads days later.",
    ],
    glanceBold: "In a 30 day pilot on four card and payment services, Techlogix put Relyxus at the centre of its managed service, so every incident has one owner, one cause with its evidence and one record the bank can hand straight to its regulator.",
    testimonial: {
      quote: "At 23:48, 18,400 people could not pay at the till. At 23:59 they could. Twenty two minutes after it started, the regulator had our signed report. That is what Relyxus gives our banks.",
      role: "Head of Delivery, Techlogix",
    },
    challenge: {
      intro: "Every bank Techlogix serves was facing the same pressures at once.",
      items: [
        { figure: "24 h", title: "A new clock on every incident", text: "From 18 March 2027, UK banks must send their first incident report within 24 hours of deciding an incident is serious. The facts lived in six tools and a chat thread." },
        { figure: "412", title: "Too many signals", text: "Alerts in a serious card incident, spread across many tools, each telling part of the story." },
        { figure: "52 min", title: "An hour lost to the hunt", text: "The time it took to find the cause, while customers waited at the till and the regulator's clock kept running." },
        { figure: "£600k", title: "Every hour has a price", text: "The average cost of one hour of outage reported by UK investment banks, before fines and compensation." },
      ],
    },
    deployment: {
      intro: "Techlogix started with the four card and payment services that matter most to its clients' customers. Nothing was replaced and no data left the bank's cloud.",
      steps: [
        { when: "Day 1", title: "Connect", text: "Existing tools linked, read only" },
        { when: "Day 3", title: "Map", text: "Services, owners and on call rotas found automatically" },
        { when: "Day 5", title: "Set the rules", text: "Two named people approve every fix" },
        { when: "Day 7", title: "Live", text: "Four card and payment services in scope" },
        { when: "Day 30", title: "Proven", text: "Results reviewed and signed off with Techlogix" },
      ],
    },
    impact: {
      intro: "The same kind of night that used to last until morning was over before midnight. These figures come from INC 2047, the example incident from the pilot, set against how long the same kind of incident used to take.",
      chart: { type: "recovery", label: "Card payments working, minutes after the fault", before: 160, after: 11, span: 180 },
      rows: [
        { measure: "Time to the cause", before: "52 min", after: "4 min" },
        { measure: "Time to recover", before: "2 h 40 min", after: "11 min" },
        { measure: "Alerts per incident", before: "412", after: "1" },
        { measure: "Regulator notice, signed by two people", before: "3 days", after: "22 min" },
      ],
    },
    incident: {
      intro: "A Thursday night release broke card approvals for one of Techlogix's banking clients. This is the record, minute by minute.",
      title: "INC 2047 · Card authorisation · Severity 1",
      lines: [
        { time: "23:46", text: "Release 4.18.2 goes out to card authorisation", tone: "quiet" },
        { time: "23:48", text: "Card payments fail for 18,400 customers", tone: "fault" },
        { time: "23:49", text: "412 alerts become one incident. Sam Taylor is paged" },
        { time: "23:52", text: "Vigil names the cause, release 4.18.2, 92% confident, with the log lines behind it" },
        { time: "23:55", text: "The duty manager and a director approve the rollback" },
        { time: "23:59", text: "Card payments are back. Error rate checked, normal", tone: "ok" },
        { time: "00:04", text: "FCA initial notification drafted from the record", tone: "report" },
        { time: "00:10", text: "Two named people review the notice, sign it and send it", tone: "report" },
      ],
    },
    next: "The next step is to extend Relyxus beyond card and payment services to more of the banking platforms Techlogix runs.",
    layout: "story",
    split: {
      relyxus: [
        "Grouped 412 alerts into one incident and paged the on call engineer",
        "Named the cause, release 4.18.2, with the log lines behind it, four minutes in",
        "Drafted the FCA notification from the incident record",
      ],
      people: [
        "The duty manager and a director approved the rollback",
        "Two named people reviewed, signed and sent the notice",
        "The bank kept every decision, and the record of who made it",
      ],
      limit: "Relyxus did not roll anything back by itself, and it did not send anything to the regulator. People decided. The pilot covered four card and payment services, not the whole bank.",
    },
    board: {
      result: "Card payments back in 11 minutes instead of 2 hours 40, with the cause on screen in 4.",
      control: "Every fix and every regulator notice approved and signed by named people. Nothing ran on its own.",
      evidence: "Reviewed and approved by Techlogix in December 2026, with a record of every step that nobody can edit.",
    },
    method: [
      "A 30 day pilot on four card and payment services, run by Techlogix for a banking client.",
      "Recovery, cause and notice times come from INC 2047, the example incident on this page, counted from the first failed payment at 23:48.",
      "Every before and after figure was reviewed and approved by Techlogix in December 2026. The bank is not named.",
      "Names in the incident record are changed. Times and events are as approved.",
    ],
    hook: "Techlogix went from 2 hours 40 minutes to 11. Find out what your last outage would have been.",
    closing: { quote: "We cut a two hour and forty minute outage to eleven minutes. For a bank, that is the difference between a headline and a footnote.", role: "Head of Delivery, Techlogix" },
    sources: [
      { text: "FCA PS26/2, operational incident and third party reporting", href: "https://www.fca.org.uk/publications/policy-statements/ps26-2-operational-incident-third-party-reporting" },
      { text: "Cost per hour: GFT survey of UK investment banks, reported by Computer Weekly", href: "https://www.computerweekly.com/news/366634484/UK-investment-bank-IT-outages-cost-600k-an-hour" },
    ],
  },
  {
    slug: "abersoft",
    name: "Abersoft",
    kind: "Revenue systems partner on Microsoft Azure",
    region: "B2B finance and revenue teams",
    theme: "silver",
    card: "Abersoft spots silent payment failures in 6 minutes, before customers notice",
    title: "Abersoft spots silent payment failures in 6 minutes, before customers notice",
    description: "How Abersoft, which connects Dynamics 365, Business Central and Stripe inside its clients' own Azure, cut the time to notice a silent payment failure from 9 hours to 6 minutes with Relyxus.",
    hero: [
      { value: "6 min", label: "To spot a silent payment failure, was 9 hours" },
      { value: "87%", label: "Fewer hours spent reconciling, 90 a month down to 12" },
    ],
    side: [
      { value: "6 days", label: "From install to live, inside each client's own Azure" },
      { value: "214", label: "Waiting payments matched to invoices in one incident" },
    ],
    featured: [
      { value: "6 min", label: "To spot a silent failure" },
      { value: "87%", label: "Less time reconciling" },
      { value: "6 days", label: "To go live" },
    ],
    glance: [
      "Abersoft connects the CRM, ERP and payment systems of growing B2B companies into one quote to cash workflow, usually Dynamics 365 Sales, Business Central and Stripe, built inside each client's own Azure. After launch, its Watchtower service keeps those workflows running.",
      "Its hardest failures were silent. Nothing went down and every dashboard stayed green, but payments quietly stopped matching invoices, finance teams went back to spreadsheets and reminders went out to customers who had already paid. Abersoft calls it revenue leakage.",
    ],
    glanceBold: "In a 30 day pilot across three clients, Abersoft added Relyxus to Watchtower, so a silent payment failure becomes one incident with an owner, a cause and an approved fix within minutes, without any client data leaving the client's own cloud.",
    testimonial: {
      quote: "Relyxus finds the payment failures our clients' dashboards never show. We catch them in six minutes and fix them before a single customer has to ask where their money is.",
      role: "Head of Managed Services, Abersoft",
    },
    challenge: {
      intro: "B2B companies rarely lose money to a big outage. They lose it in the gaps between sales, invoicing and payments, where nobody is watching.",
      items: [
        { figure: "9 h", title: "Failures nobody could see", text: "The average time before a silent payment failure was noticed, usually by a customer asking why they were chased for a bill they had paid." },
        { figure: "46%", title: "Cash is already slow", text: "The share of B2B invoices in Canada that are overdue. A payment that never reaches its invoice makes a paid customer look like a late one." },
        { figure: "88%", title: "Reconciliation holds teams back", text: "The share of finance leaders who say reconciliation stops their team doing more valuable work." },
        { figure: "1 in 4", title: "Systems that do not talk", text: "Finance teams who say re-entering data between systems is what slows them down most." },
      ],
    },
    deployment: {
      intro: "Abersoft rolled Relyxus out inside three clients' own Azure, alongside the payment and finance systems it already runs for them.",
      steps: [
        { when: "Day 1", title: "Install", text: "Inside each client's own Azure, nothing leaves it" },
        { when: "Day 2", title: "Connect", text: "Dynamics 365, Business Central, Stripe and Azure logs linked" },
        { when: "Day 4", title: "Learn normal", text: "What a healthy day from quote to cash looks like" },
        { when: "Day 6", title: "Live", text: "Three clients watched day and night" },
        { when: "Day 30", title: "Proven", text: "Every silent failure of the month replayed" },
      ],
    },
    impact: {
      intro: "The failures did not stop happening. They stopped reaching customers. These are the figures across the three clients during the 30 day pilot.",
      chart: {
        type: "bars",
        label: "Before and with Relyxus",
        bars: [
          { label: "Time to notice a silent failure", before: 540, after: 6, beforeText: "9 hours", afterText: "6 min" },
          { label: "Hours spent reconciling each month", before: 90, after: 12, beforeText: "90 hours", afterText: "12 hours" },
        ],
      },
      rows: [
        { measure: "Time to notice a silent failure", before: "9 hours", after: "6 min" },
        { measure: "Hours spent reconciling each month", before: "90", after: "12" },
      ],
    },
    incident: {
      intro: "On a Tuesday morning, a routine settings change stopped payment confirmations reaching a client's finance system. No alarm fired. This is how it went.",
      title: "INC 0318 · Payment confirmations · Severity 2",
      lines: [
        { time: "09:05", text: "A routine settings change goes out to the payments integration", tone: "quiet" },
        { time: "09:14", text: "Payments keep succeeding, but confirmations stop reaching the finance system", tone: "fault" },
        { time: "09:20", text: "Relyxus sees payments taken with no invoices closing, and opens one incident" },
        { time: "09:21", text: "Oliver Grant on Watchtower is paged. Every dashboard is still green" },
        { time: "09:23", text: "Vigil names the cause, the 09:05 change, with the rejected confirmations behind it" },
        { time: "09:26", text: "Two named people approve restoring the previous setting" },
        { time: "09:29", text: "Confirmations flow again. 214 waiting payments are matched to their invoices", tone: "ok" },
        { time: "09:41", text: "The client gets a plain English summary. No customer ever noticed", tone: "report" },
      ],
    },
    next: "The next step is to extend Relyxus to refunds and payouts across more Watchtower clients.",
    layout: "data",
    split: {
      relyxus: [
        "Noticed payments being taken with no invoices closing, while every dashboard stayed green",
        "Opened one incident and paged the Watchtower engineer on duty",
        "Named the cause, the 09:05 settings change, with the rejected confirmations behind it",
      ],
      people: [
        "The Watchtower engineer owned the incident from the first page",
        "Two named people approved restoring the previous setting",
        "Abersoft sent the client a plain English summary",
      ],
      limit: "Relyxus did not change any setting by itself. Two people approved the fix. The pilot covered payment confirmations and invoices for three clients. Refunds and payouts come next.",
    },
    board: {
      result: "Silent payment failures spotted in 6 minutes instead of 9 hours, and 87% less time spent reconciling.",
      control: "Every fix approved by two named people, inside each client's own Azure. No client data left it.",
      evidence: "Reviewed and approved by Abersoft in December 2026, with a record of every step that nobody can edit.",
    },
    method: [
      "A 30 day pilot across three Abersoft clients, live six days after install.",
      "Detection time is counted from the first failed confirmation to the incident Relyxus opened.",
      "Every before and after figure was reviewed and approved by Abersoft in December 2026.",
      "Names in the incident record are changed. Times and events are as approved.",
    ],
    hook: "Abersoft went from 9 hours to 6 minutes. Find out how long your last silent payment failure went unseen.",
    closing: { quote: "Every payment that goes missing between the customer and the invoice is a trust problem. Relyxus closes that gap in minutes, not days.", role: "Head of Managed Services, Abersoft" },
    sources: [
      { text: "46% of B2B invoices overdue: Atradius Payment Practices Barometer, Canada 2024", href: "https://atradius.us/reports/payment-practices-barometer-b2b-payment-practices-trends-canada-2024.html" },
      { text: "88% cite reconciliation as a blocker: Zuora survey of 900+ finance leaders", href: "https://www.zuora.com/?p=294419" },
      { text: "Data entry between systems: Flywire Finance AI Survey, December 2025", href: "https://www.invoiced.com/resources/blog/finance-ai-report-2026" },
    ],
  },
];

export const bySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
