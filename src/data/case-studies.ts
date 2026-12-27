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
    name: "Techlogix",
    kind: "Oracle core banking partner",
    region: "Banks in the UAE",
    theme: "coral",
    card: "Techlogix gets a UAE bank's month end back on track in 57 minutes, and every branch opens on time",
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
    glanceBold: "In a 30 day pilot at a UAE retail bank, Techlogix added Relyxus to its round the clock support for core and digital banking, so a stopped batch becomes one incident with its cause, the right approvers and a central bank record, within minutes.",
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
      intro: "Relyxus was installed on the bank's own Kubernetes in the UAE, so the system of record and every log stayed in the country. Nothing in the core banking platform was changed.",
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
      intro: "On a month end night, the end of day batch stopped for all 46 branches of a UAE retail bank. This is the record, minute by minute.",
      title: "INC 3112 · Core banking end of day · Severity 1",
      lines: [
        { time: "01:37", text: "The end of day batch stops at the loans stage for all 46 branches", tone: "fault" },
        { time: "01:38", text: "63 alerts become one incident. Sam Taylor at Techlogix is paged" },
        { time: "01:43", text: "Vigil names the cause: 14 interest rate records changed that afternoon were never authorised, with the records and who changed them" },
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
      ["Runs on", "The bank's own Kubernetes in the UAE"],
    ],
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
        "Named the cause six minutes in, with the 14 records and who had changed them",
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
    slug: "adalfi",
    name: "AdalFi",
    kind: "Lending platform for banks",
    region: "Banks and fintechs",
    theme: "mint",
    card: "AdalFi finds a broken bank connection in 4 minutes and keeps instant loans flowing across 14 banks",
    title: "AdalFi finds a broken bank connection in 4 minutes and keeps instant loans flowing across 14 banks",
    description: "How AdalFi, a Techlogix company that runs instant lending for 14 banks, found a broken bank connection in 4 minutes instead of 2 hours 10, had loans paying out again in 12, and sent the bank its incident report before the bank had asked.",
    hero: [
      { value: "4 min", label: "To find which bank broke, and why, was 2 h 10 min" },
      { value: "12 min", label: "To get loans paying out again, was 3 h 40 min" },
    ],
    side: [
      { value: "8 of 9", label: "Broken connections caught before the bank noticed" },
      { value: "318", label: "Held loans paid out the same morning" },
    ],
    featured: [
      { value: "4 min", label: "To the broken bank" },
      { value: "12 min", label: "Loans paying out again" },
      { value: "27 min", label: "Bank report ready" },
    ],
    glance: [
      "AdalFi, a Techlogix company, runs the lending rails behind instant loans for banks: more than $400 million disbursed to over 150,000 borrowers, with loan journeys built straight into each bank's core systems and app.",
      "Every one of those rails is a live connection into a different bank. Before Relyxus, 7 in 10 broken connections were spotted first by the bank's own team, and a borrower promised a loan in about a minute waited hours instead.",
    ],
    glanceBold: "In a 30 day pilot on 4 bank connections, AdalFi put Relyxus on watch over its lending rails. Relyxus found which bank broke and why in 4 minutes, caught 8 of 9 failures before the bank noticed, and gave back more than 20 engineer hours in the first month. AdalFi has approved roll out to all 14 banks.",
    testimonial: {
      quote: "We promise our banks a loan in about a minute. When a bank's connection breaks, that promise breaks with it. Relyxus now tells us which bank, which call and why in four minutes, long before the bank picks up the phone.",
      role: "Head of Engineering, AdalFi",
    },
    challenge: {
      intro: "When you lend on a bank's behalf, every minute of a broken connection is a promise broken twice: to the borrower, and to the bank.",
      items: [
        { figure: "14", title: "Fourteen banks, fourteen ways to break", text: "Each bank changes its own systems on its own schedule. One renewed certificate or moved address on their side, and loans stop on ours." },
        { figure: "40%", title: "Borrowers do not wait", text: "The share of people who abandon a financial application after 10 minutes. A loan promised in a minute cannot sit stuck for hours." },
        { figure: "2 h 10 min", title: "Found by the bank, not by us", text: "How long it used to take to see that one bank's payouts had stopped, usually when that bank's operations team called." },
        { figure: "Shared", title: "We only earn when loans pay out", text: "AdalFi shares revenue and losses with its banks. A stalled payout costs both sides, and the trust costs more than the money." },
      ],
    },
    deployment: {
      intro: "AdalFi started where a failure hurts most: the payout rails of 4 partner banks. Relyxus runs inside AdalFi's own cloud and reads only AdalFi's own systems, so no bank had to install anything or open its network. The pilot was judged on three things: how fast the broken bank is found, how fast loans pay out again, and whether the bank hears it from AdalFi first.",
      steps: [
        { when: "Day 1", title: "Connect", text: "AdalFi's cloud, payout gateway logs and existing alerts linked, read only" },
        { when: "Day 3", title: "Map", text: "4 bank connections, every payout call and the on call rota" },
        { when: "Day 5", title: "Set the rules", text: "Two named people approve every fix" },
        { when: "Day 7", title: "Live", text: "Payouts to 4 partner banks in scope" },
        { when: "Day 30", title: "Proven", text: "Results signed off, and roll out to all 14 banks approved" },
      ],
    },
    impact: {
      intro: "In the pilot, Relyxus caught 8 of 9 connection failures before the bank did. Each one used to cost about 3 hours of searching across logs, the gateway and the bank's help desk. That is more than 20 engineer hours back in one month, on just 4 of 14 banks.",
      chart: { type: "recovery", label: "Loan payouts to the bank working, minutes after the fault", before: 220, after: 12, span: 240 },
      rows: [
        { measure: "Time to find the broken bank", before: "2 h 10 min", after: "4 min" },
        { measure: "Time to get loans paying out", before: "3 h 40 min", after: "12 min" },
        { measure: "Caught before the bank noticed", before: "3 in 10", after: "8 of 9" },
        { measure: "Alerts per incident", before: "41", after: "1" },
        { measure: "Report the bank is owed", before: "2 days", after: "27 min" },
      ],
    },
    incident: {
      intro: "1 December 2026 was salary day, and thousands of borrowers opened their banking apps for a salary advance. At 10:12, one partner bank's payouts quietly stopped. Borrowers saw their loan approved, but no money arrived. Every minute meant more calls to the bank, and more borrowers giving up. This is the record, minute by minute.",
      title: "INC 0412 · Loan payouts · Severity 1",
      lines: [
        { time: "10:12", text: "Loan payouts to one partner bank start failing. Approvals still look green", tone: "fault" },
        { time: "10:13", text: "41 alerts from the gateway, the queue and the bank connection become one incident. James Hall is paged" },
        { time: "10:16", text: "Vigil names the cause: the bank renewed its security certificate overnight, and every payout call is being rejected, with the log lines behind it" },
        { time: "10:21", text: "Two named people approve trusting the bank's new certificate" },
        { time: "10:24", text: "Payouts flow again", tone: "ok" },
        { time: "10:31", text: "All 318 held loans are paid out", tone: "ok" },
        { time: "10:39", text: "The incident report AdalFi owes the bank is drafted from the record", tone: "report" },
        { time: "11:05", text: "AdalFi sends the bank its report, before the bank has asked", tone: "report" },
      ],
    },
    next: "With the pilot proven, AdalFi is rolling Relyxus out across all 14 bank connections, so every bank it lends through gets the same watch, and the same report, within the hour.",
    closing: { quote: "We run live lending rails into 14 banks, and each of them changes things on its side without telling us. Before Relyxus, the bank usually found the problem first. Now we find it, fix it and send the report before they ask. For a business that earns only when loans are paid out and paid back, that is not a nice extra. It is the business.", role: "Head of Engineering, AdalFi" },
    sources: [
      { text: "40% abandon after 10 minutes: Signicat, The Battle to Onboard", href: "https://www.biometricupdate.com/201909/a-third-of-european-consumers-want-biometrics-to-speed-up-financial-service-onboarding" },
      { text: "$400M+ disbursed, 150,000+ borrowers, shared revenue and risk: adalfi.com", href: "https://www.adalfi.com" },
    ],
    snapshot: [
      ["Company", "AdalFi, a Techlogix company"],
      ["Business", "Instant lending rails for banks and fintechs"],
      ["Scale", "$400M+ disbursed, 150,000+ borrowers"],
      ["Pilot", "30 days on 4 of 14 bank connections, approved December 2026"],
      ["Runs in", "AdalFi's own cloud, read only"],
    ],
    lead: "In a 30 day pilot on 4 bank connections, Relyxus found which bank broke and why in 4 minutes, and caught 8 of 9 failures before the bank noticed.",
    layout: "story",
    strip: [
      { time: "10:12", text: "Payouts stop" },
      { time: "10:16", text: "Cause on screen" },
      { time: "10:24", text: "Loans flowing again" },
      { time: "10:39", text: "Bank report ready" },
    ],
    split: {
      relyxus: [
        "Turned 41 alerts into one incident and paged the engineer on call",
        "Named the cause in 4 minutes: the bank's renewed certificate, with the rejected calls behind it",
        "Drafted the report AdalFi owes the bank, straight from the record",
      ],
      people: [
        "Two named people approved trusting the new certificate",
        "AdalFi's engineers released the 318 held loans",
        "AdalFi sent the bank its report, before the bank had asked",
      ],
      limit: "Relyxus changed nothing on its own and never touched a bank's systems. It reads AdalFi's own systems, read only. The pilot covered payouts for 4 of AdalFi's 14 partner banks.",
    },
    board: {
      result: "Broken bank connections found in 4 minutes instead of 2 hours 10, and loans paying out again in 12.",
      control: "Every fix approved by two named people. Relyxus reads AdalFi's own systems only, never a bank's.",
      evidence: "Reviewed and approved by AdalFi and Techlogix in December 2026, with a record of every step that nobody can edit.",
    },
    method: [
      "A 30 day pilot on loan payouts to 4 of AdalFi's 14 partner banks.",
      "Times come from INC 0412, the incident on this page, counted from the first failed payout at 10:12.",
      "Before figures come from the same kind of failure before the pilot. Every figure was reviewed and approved by AdalFi. No bank is named.",
      "Names in the incident record are changed. Times and events are as approved.",
    ],
    hook: "AdalFi went from 3 hours 40 minutes to 12. Find out what your last broken connection would have cost you.",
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
