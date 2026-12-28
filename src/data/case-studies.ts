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
  /** Which two challenge cards the story shows (indexes into challenge.items). */
  pick?: number[];
  slug: string;
  name: string;
  kind: string;            // shown under the name on cards
  region: string;
  theme: Theme;            // card colour, carried into the story header
  card: string;            // short headline for the card
  summary: string;         // two line summary under the card headline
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
  strip?: { time: string; text: string }[];  // four moments shown under the big numbers
  snapshot: [string, string][];  // label and value pairs for the PDF sidebar
  lead?: string;                 // shorter line under the PDF title, when glanceBold is too long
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
    { value: "57 min", label: "To get a bank's month end back on track, was 4 h 20 min" },
    { value: "6 min", label: "To catch a silent payment failure, was 9 hours" },
  ] as Stat[],
  note: "From 30 day pilots, reviewed and approved by Techlogix and Abersoft, December 2026",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "techlogix",
    pick: [0, 2],
    name: "Techlogix",
    kind: "Oracle core banking partner",
    region: "Banks in the UAE",
    theme: "coral",
    card: "Techlogix gets a UAE bank's month end back on track in 57 minutes, and every branch opens on time",
    summary: "When the month end batch stopped for all 46 branches, the cause was on screen in 6 minutes and every branch opened on time.",
    title: "Techlogix gets a UAE bank's month end back on track in 57 minutes, and every branch opens on time",
    description: "How Techlogix, which supports Oracle core and digital banking for more than 30 banks, brought a stopped month end batch back in 57 minutes instead of 4 hours 20 with Relyxus, so a UAE retail bank opened on time.",
    hero: [
      { value: "57 min", label: "To get month end back on track, was 4 h 20 min" },
      { value: "On time", label: "Every branch opened at 8am, was 1 h 50 min late" },
    ],
    side: [
      { value: "6 min", label: "To the cause, was 1 h 35 min" },
      { value: "38,600", label: "Salary credits posted before 3am" },
    ],
    featured: [
      { value: "57 min", label: "Batch back on track" },
      { value: "6 min", label: "To the cause" },
      { value: "15 min", label: "Central bank notice ready" },
    ],
    glance: [
      "Techlogix implements and supports Oracle banking platforms for more than 30 banks: core banking, digital banking, compliance and risk, with round the clock support after go live.",
      "For a bank, the most dangerous hour of the night is the end of day batch. If it stops, the bank cannot close the day, branches cannot open the next one, and salaries wait.",
    ],
    glanceBold: "In a 30 day pilot at a UAE retail bank, Techlogix added Relyxus to its round the clock support for core and digital banking. When the month end batch stopped, it was back on track in 57 minutes instead of 4 hours 20, the cause was on screen in 6, and every branch opened on time.",
    testimonial: {
      quote: "Month end is the night nobody sleeps. When the batch stopped at 01:37, Relyxus had the cause on screen in six minutes, with the exact records and the people who had to approve them. At 8am the branches opened like any other day, and the salaries were already there.",
      role: "Head of Delivery, Techlogix",
    },
    challenge: {
      intro: "Since 14 September 2026, UAE banks answer to stricter central bank rules for exactly this kind of night.",
      items: [
        { figure: "4 h", title: "A new clock on every serious event", text: "UAE banks must tell the Central Bank within four hours when an event hits a critical operation, and name which operations are affected." },
        { figure: "24 h", title: "A full account the next day", text: "Within 24 hours, a summary of what happened, what was done, the impact and when normal service will be back." },
        { figure: "1 h 35 min", title: "The hunt through the batch logs", text: "How long it used to take to find why a stopped batch had stopped, while branches waited to open." },
        { figure: "March", title: "It already happened in 2026", text: "A region wide IT breakdown interrupted digital banking at several UAE lenders earlier in the year." },
      ],
    },
    deployment: {
      intro: "Relyxus was installed inside the bank, on its own Kubernetes in the UAE, so the system of record and every log stayed in the country. Techlogix's engineers use it through the bank's own secure sign in, and nothing in the core banking platform was changed. The pilot was judged on three things: how fast the batch is back, whether every branch opens on time, and whether the central bank record is ready inside the four hour window.",
      steps: [
        { when: "Day 1", title: "Connect", text: "Batch monitor, core banking logs and database alerts linked, read only" },
        { when: "Day 3", title: "Map", text: "46 branches, every batch stage, owners and the on call rota" },
        { when: "Day 5", title: "Set the rules", text: "The bank's maker checker kept, and two named people approve every fix" },
        { when: "Day 7", title: "Live", text: "End of day and digital banking in scope" },
        { when: "Day 30", title: "Proven", text: "Results reviewed and signed off with Techlogix" },
      ],
    },
    impact: {
      intro: "The same failure that used to keep the bank closed into the morning was over before 3am. These figures come from INC 3112, the month end incident from the pilot, set against the same failure on an earlier month end.",
      chart: { type: "recovery", label: "End of day batch running, minutes after it stopped", before: 260, after: 57, span: 300 },
      rows: [
        { measure: "Time to the cause", before: "1 h 35 min", after: "6 min" },
        { measure: "Time to get the batch back on track", before: "4 h 20 min", after: "57 min" },
        { measure: "Alerts per incident", before: "63", after: "1" },
        { measure: "Branches opening", before: "1 h 50 min late", after: "On time" },
        { measure: "Central bank notice ready", before: "Next day", after: "15 min" },
      ],
    },
    incident: {
      intro: "On a month end night, the end of day batch stopped for all 46 branches of a UAE retail bank. Until it finishes, the bank cannot close the day: every transaction made after midnight waits in a queue, salaries cannot post, and branches cannot open in the morning. This is the record, minute by minute.",
      title: "INC 3112 · Core banking end of day · Severity 1",
      lines: [
        { time: "01:37", text: "The end of day batch stops at the loans stage for all 46 branches", tone: "fault" },
        { time: "01:38", text: "63 alerts become one incident. Sam Taylor at Techlogix is paged" },
        { time: "01:43", text: "Vigil names the cause from the batch log: 14 interest rate records changed that afternoon were still waiting for approval, so the batch refused to run" },
        { time: "01:47", text: "The bank's duty manager authorises the 14 records. Techlogix's lead approves the restart" },
        { time: "01:48", text: "The batch restarts from the loans stage", tone: "quiet" },
        { time: "01:52", text: "Central bank four hour notice drafted from the record, ready if needed", tone: "report" },
        { time: "02:34", text: "End of day and beginning of day complete. 38,600 salary credits posted", tone: "ok" },
        { time: "02:41", text: "The bank's risk team reviews the record and closes the incident", tone: "report" },
        { time: "08:00", text: "Every branch opens on time", tone: "ok" },
      ],
    },
    next: "The next step is to add compliance screening and digital banking releases, across more of the banks Techlogix supports.",
    closing: { quote: "Our banks do not pay us to fix things. They pay us so their customers never find out that something broke.", role: "Head of Delivery, Techlogix" },
    sources: [
      { text: "4 and 24 hour notices: CBUAE Operational Risk Management Regulation, summarised by Trowers & Hamlins", href: "https://www.trowers.com/insights/uae-central-bank-raises-the-bar-on-operational-risk-what-financial-institutions-need-to-know" },
      { text: "In force from 14 September 2026: Gulf News", href: "https://gulfnews.com/amp/story/business%2Fbanking%2Fnew-uae-central-bank-rules-target-outages-fraud-and-cyberattacks-1.500674991" },
      { text: "March 2026 digital banking interruptions: The National", href: "https://www.thenationalnews.com/business/banking/2026/03/05/uae-banks-and-financial-companies-operating-normally-central-bank-says" },
    ],
    snapshot: [
      ["Partner", "Techlogix, Oracle core banking partner"],
      ["Client", "UAE retail bank, 46 branches, not named"],
      ["Scope", "Core banking end of day and digital banking"],
      ["Pilot", "30 days, approved December 2026"],
      ["Runs on", "Inside the bank, in the UAE, used by Techlogix"],
    ],
    lead: "In a 30 day pilot at a UAE retail bank, the month end batch was back on track in 57 minutes instead of 4 hours 20, and every branch opened on time.",
    layout: "story",
    strip: [
      { time: "01:37", text: "Batch stops" },
      { time: "01:43", text: "Cause on screen" },
      { time: "02:34", text: "Salaries posted" },
      { time: "08:00", text: "Branches open on time" },
    ],
    split: {
      relyxus: [
        "Grouped 63 alerts into one incident and paged the Techlogix engineer on call",
        "Named the cause six minutes in, from the batch log: 14 rate records still waiting for approval",
        "Drafted the central bank four hour notice from the incident record",
      ],
      people: [
        "The bank's duty manager authorised the records, through the bank's own maker checker",
        "Techlogix's lead approved restarting the batch",
        "The bank's risk team reviewed the record and closed the incident",
      ],
      limit: "Relyxus did not authorise any record or restart the batch, and it sent nothing to the central bank. The bank's own approvals stayed in place. The pilot covered end of day and digital banking, not the whole bank.",
    },
    board: {
      result: "Month end back on track in 57 minutes instead of 4 hours 20, and every branch opened on time.",
      control: "The bank's own maker checker approvals, plus two named people for every fix. Nothing ran on its own.",
      evidence: "Reviewed and approved by Techlogix in December 2026, with a record of every step that nobody can edit, kept in the UAE.",
    },
    method: [
      "A 30 day pilot on core banking end of day and digital banking, run by Techlogix for a UAE retail bank.",
      "Times come from INC 3112, the incident on this page, counted from the moment the batch stopped at 01:37.",
      "Before figures come from the same failure on an earlier month end. Every figure was reviewed and approved by Techlogix in December 2026. The bank is not named.",
      "Names in the incident record are changed. Times and events are as approved.",
    ],
    hook: "Techlogix went from 4 hours 20 minutes to 57. Find out what your last batch failure would have cost you.",
  },
  {
    slug: "abersoft",
    pick: [0, 1],
    name: "Abersoft",
    kind: "Revenue systems partner on Microsoft Azure",
    region: "B2B finance and revenue teams",
    theme: "silver",
    card: "Abersoft spots silent payment failures in 6 minutes, before customers notice",
    summary: "A routine settings change quietly stopped payment confirmations. Relyxus spotted it in 6 minutes instead of 9 hours.",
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
    glanceBold: "In a 30 day pilot across three clients, Abersoft added Relyxus to Watchtower. Silent payment failures were spotted in 6 minutes instead of 9 hours, 214 stranded payments were matched to their invoices in a single incident, and time spent reconciling fell by 87%, without any client data leaving the client's own cloud.",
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
      intro: "Relyxus was installed inside each of three clients' own Azure, next to the integrations Abersoft runs for them, so no client data leaves the client. Watchtower engineers sign in through each client's own Microsoft sign in. The pilot was judged on three things: how fast a silent failure is spotted, whether a customer ever notices first, and how many hours finance spends reconciling.",
      steps: [
        { when: "Day 1", title: "Install", text: "Inside each client's own Azure, nothing leaves it" },
        { when: "Day 2", title: "Connect", text: "Azure Monitor alerts from the integrations linked, read only" },
        { when: "Day 4", title: "Learn normal", text: "Payments taken and invoices closed, hour by hour" },
        { when: "Day 6", title: "Live", text: "Three clients watched day and night" },
        { when: "Day 30", title: "Proven", text: "Every silent failure of the month replayed" },
      ],
    },
    impact: {
      intro: "The failures did not stop happening. They stopped reaching customers. Across the three clients, reconciling fell from 90 hours a month to 12: 78 hours handed back to finance teams every month.",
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
      intro: "On a Tuesday morning, a routine settings change stopped payment confirmations reaching a client's finance system. No alarm fired. Payments sat unmatched, invoices stayed open, and by lunchtime reminders would have gone out to customers who had already paid. This is how it went.",
      title: "INC 0318 · Payment confirmations · Severity 2",
      lines: [
        { time: "09:05", text: "A routine settings change goes out to the payments integration", tone: "quiet" },
        { time: "09:14", text: "Payments keep succeeding, but confirmations stop reaching the finance system", tone: "fault" },
        { time: "09:20", text: "Relyxus sees payments still being taken but invoices no longer closing, against the normal for a Tuesday morning, and opens one incident" },
        { time: "09:21", text: "Oliver Grant on Watchtower is paged. Every dashboard is still green" },
        { time: "09:23", text: "Vigil names the cause, the 09:05 change, with the rejected confirmations from Azure's error log behind it" },
        { time: "09:26", text: "Two named people approve restoring the previous setting" },
        { time: "09:29", text: "Confirmations flow again. 214 waiting payments are matched to their invoices", tone: "ok" },
        { time: "09:41", text: "The client gets a plain English summary. No customer ever noticed", tone: "report" },
      ],
    },
    next: "The next step is to extend Relyxus to refunds and payouts, and to every Watchtower client, so no payment goes missing between the customer and the invoice without someone knowing within minutes.",
    lead: "In a 30 day pilot across three clients, silent payment failures were spotted in 6 minutes instead of 9 hours, and time spent reconciling fell by 87%.",
    snapshot: [
      ["Partner", "Abersoft, Microsoft partner in Canada"],
      ["Clients", "Three B2B companies on Azure"],
      ["Stack", "Dynamics 365 Sales, Business Central, Stripe"],
      ["Pilot", "30 days, live in 6, approved December 2026"],
      ["Runs in", "Each client's own Azure"],
    ],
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
