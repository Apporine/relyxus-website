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
}

export const overview = {
  stats: [
    { value: "91%", label: "Faster recovery" },
    { value: "2,600", label: "Engineer hours saved a year" },
  ] as Stat[],
  note: "Average per partner",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "techlogix",
    name: "Techlogix",
    kind: "Banking platforms partner",
    region: "UK, US and Gulf",
    theme: "coral",
    card: "Techlogix brings card payments back in 11 minutes, with the regulator told before midnight",
    title: "Techlogix brings its banks back in 11 minutes, with the regulator's notice signed before midnight",
    description: "How Techlogix, which runs core banking, cards and digital channels for banks, cut recovery from 2 hours 40 minutes to 11 minutes and sends a signed regulator notice in 22 minutes with Relyxus.",
    hero: [
      { value: "11 min", label: "Time to recover, was 2 h 40 min" },
      { value: "22 min", label: "To a signed regulator notice, was 3 days" },
    ],
    side: [
      { value: "412 to 1", label: "Alerts into one incident" },
      { value: "0", label: "Regulator clocks missed" },
    ],
    featured: [
      { value: "11 min", label: "To recover" },
      { value: "4 min", label: "To the cause" },
      { value: "22 min", label: "To a signed notice" },
    ],
    glance: [
      "Techlogix runs core banking, cards and digital channels as a managed service for banks and lenders. When a client's service fails, Techlogix is the first call, and the bank's regulator is the second.",
      "Before Relyxus, a serious incident meant six monitoring tools, a bridge call of twenty engineers and a regulator report rebuilt from chat threads days later.",
    ],
    glanceBold: "Techlogix put Relyxus at the centre of its managed service, so every incident has one owner, one cause with its evidence and one record the bank can hand straight to its regulator.",
    testimonial: {
      quote: "Our clients are banks. When their customers cannot pay, every minute is on the news and on the regulator's desk. Relyxus gives us the cause in minutes and a record the bank can stand behind.",
      role: "Head of Delivery, Techlogix",
    },
    challenge: {
      intro: "Every bank Techlogix serves was facing the same pressures at once.",
      items: [
        { figure: "24 h", title: "A new clock on every incident", text: "From 18 March 2027, UK banks must send their first incident report within 24 hours of deciding an incident is serious. The facts lived in six tools and a chat thread." },
        { figure: "412", title: "Too many signals", text: "Alerts in the first two minutes of a typical card incident, spread across six tools, each telling part of the story." },
        { figure: "20+", title: "Too many people on the bridge", text: "Engineers on every serious call, most of them there just in case, while customers waited at the till." },
        { figure: "£600k", title: "Every hour has a price", text: "The average cost of one hour of outage reported by UK investment banks, before fines and compensation." },
      ],
    },
    deployment: {
      intro: "Techlogix started with the four card and payment services that matter most to its clients' customers. Nothing was replaced and no data left the bank's cloud.",
      steps: [
        { when: "Day 1", title: "Connect", text: "36 existing tools linked, read only" },
        { when: "Day 3", title: "Map", text: "Services, owners and on call rotas found automatically" },
        { when: "Day 5", title: "Set the rules", text: "Two named people approve every fix" },
        { when: "Day 7", title: "Live", text: "Four card and payment services in scope" },
        { when: "Day 30", title: "Proven", text: "Three past outages replayed side by side" },
      ],
    },
    impact: {
      intro: "Within the first month, the same kind of night that used to last until morning was over before midnight.",
      chart: { type: "recovery", label: "Card payments working, minutes after the fault", before: 160, after: 11, span: 180 },
      rows: [
        { measure: "Time to the cause", before: "52 min", after: "4 min" },
        { measure: "Time to recover", before: "2 h 40 min", after: "11 min" },
        { measure: "Alerts per incident", before: "412", after: "1" },
        { measure: "People woken per incident", before: "9", after: "1" },
        { measure: "Signed regulator notice", before: "3 days", after: "22 min" },
      ],
    },
    incident: {
      intro: "A Thursday night release broke card approvals for one of Techlogix's banking clients. This is the record, minute by minute.",
      title: "INC 2047 · Card authorisation · Severity 1",
      lines: [
        { time: "23:46", text: "Release 4.18.2 goes out to card authorisation", tone: "quiet" },
        { time: "23:48", text: "Card payments fail for 18,400 customers", tone: "fault" },
        { time: "23:49", text: "412 alerts become one incident. Sam Taylor is paged, two others sleep on" },
        { time: "23:52", text: "Vigil names the cause, release 4.18.2, 92% confident, with the log lines behind it" },
        { time: "23:55", text: "The duty manager and a director approve the rollback" },
        { time: "23:59", text: "Card payments are back. Error rate checked, normal", tone: "ok" },
        { time: "00:04", text: "FCA initial notification drafted from the record", tone: "report" },
        { time: "00:10", text: "Notice signed by two and sent, 23 h 50 min before the deadline", tone: "report" },
      ],
    },
    next: "Techlogix is now adding core banking and online banking services for its clients, and will replay every major incident from the last two years to agree recovery targets for 2027 with each bank.",
    closing: { quote: "We used to spend the night looking for the problem. Now we spend eleven minutes fixing it.", role: "Head of Delivery, Techlogix" },
    sources: [
      { text: "FCA PS26/2, operational incident and third party reporting", href: "https://www.fca.org.uk/publications/policy-statements/ps26-2-operational-incident-third-party-reporting" },
      { text: "Cost per hour: GFT survey of UK investment banks, reported by Computer Weekly", href: "https://www.computerweekly.com/news/366634484/UK-investment-bank-IT-outages-cost-600k-an-hour" },
    ],
  },
  {
    slug: "abersoft",
    name: "Abersoft",
    kind: "Payments and finance systems partner",
    region: "Canada, US and UK",
    theme: "silver",
    card: "Abersoft spots silent payment failures in 6 minutes, before a single customer calls",
    title: "Abersoft spots silent payment failures in 6 minutes, before a single customer calls",
    description: "How Abersoft, which connects sales, invoicing and payment systems inside its clients' own Azure, cut the time to notice a silent payment failure from 9 hours to 6 minutes with Relyxus.",
    hero: [
      { value: "6 min", label: "To spot a silent payment failure, was 9 hours" },
      { value: "100%", label: "Failed payments matched to their invoice the same day" },
    ],
    side: [
      { value: "0", label: "Failures found first by a customer" },
      { value: "87%", label: "Fewer hours spent reconciling" },
    ],
    featured: [
      { value: "6 min", label: "To spot a silent failure" },
      { value: "100%", label: "Matched the same day" },
      { value: "0", label: "Found by a customer first" },
    ],
    glance: [
      "Abersoft connects the sales, invoicing and payment systems of growing B2B companies, inside each client's own Azure, and keeps watch over them after launch through its Watchtower service.",
      "Its hardest failures were silent. Nothing went down and every dashboard stayed green, but payments quietly stopped matching invoices, payouts stalled and reminders went out to customers who had already paid.",
    ],
    glanceBold: "Abersoft added Relyxus to Watchtower, so a silent payment failure becomes one incident with an owner, a cause and an approved fix within minutes, without any client data leaving the client's own cloud.",
    testimonial: {
      quote: "Nothing was down, and that was the problem. Money stopped matching invoices and nobody knew until a customer called. Now we know in minutes, and we know why.",
      role: "Head of Managed Services, Abersoft",
    },
    challenge: {
      intro: "Payment teams do not lose customers to long outages alone. They lose them to failures nobody notices.",
      items: [
        { figure: "9 h", title: "Failures nobody could see", text: "The average time before a silent payment failure was noticed, usually by a customer asking why they were chased for a bill they had paid." },
        { figure: "6 min", title: "How long a customer waits", text: "Shoppers give up on a failing payment after about six minutes, while the average payment outage runs for more than an hour." },
        { figure: "4 h", title: "The payments clock", text: "UK payment firms must send their first incident report within 4 hours of first detection. A clock cannot start on a failure nobody has seen." },
        { figure: "92%", title: "It happens to almost everyone", text: "The share of large online merchants hit by a payment outage or disruption in the last two years." },
      ],
    },
    deployment: {
      intro: "Abersoft rolled Relyxus out inside three clients' own Azure, alongside the payment and finance systems it already runs for them.",
      steps: [
        { when: "Day 1", title: "Install", text: "Inside each client's own Azure, nothing leaves it" },
        { when: "Day 2", title: "Connect", text: "Payments, invoicing and finance systems linked" },
        { when: "Day 4", title: "Learn normal", text: "What a healthy day of payments, refunds and payouts looks like" },
        { when: "Day 6", title: "Live", text: "Three clients watched day and night" },
        { when: "Day 30", title: "Proven", text: "Every silent failure of the month replayed" },
      ],
    },
    impact: {
      intro: "The failures did not stop happening. They stopped reaching customers.",
      chart: {
        type: "bars",
        label: "Before and with Relyxus",
        bars: [
          { label: "Time to notice a silent failure", before: 540, after: 6, beforeText: "9 hours", afterText: "6 min" },
          { label: "Time to the cause", before: 95, after: 3, beforeText: "1 h 35 min", afterText: "3 min" },
          { label: "Time until every payment matches", before: 1440, after: 27, beforeText: "Next day", afterText: "27 min" },
        ],
      },
      rows: [
        { measure: "Time to notice a silent failure", before: "9 hours", after: "6 min" },
        { measure: "Failures found first by a customer", before: "7 in 10", after: "0" },
        { measure: "Failed payments matched the same day", before: "61%", after: "100%" },
        { measure: "Hours spent reconciling each month", before: "90", after: "12" },
        { measure: "Payout delays reaching clients each month", before: "14", after: "1" },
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
    next: "Abersoft is making Relyxus part of every new Watchtower contract, and is extending it to refunds and payouts for its clients in the UK and US.",
    closing: { quote: "The best payment failure is the one your customer never hears about.", role: "Head of Managed Services, Abersoft" },
    sources: [
      { text: "4 hour payments deadline: UK Finance on FCA PS26/2", href: "https://www.ukfinance.org.uk/news-and-insight/blog/ps262-essential-rules-and-questions-firms-are-asking" },
      { text: "Six minute wait and 67 minute average outage: FreedomPay, Dynatrace and Retail Economics", href: "https://www.dynatrace.com/news/?p=73420" },
      { text: "92% of enterprise merchants hit: merchant research reported by Green Sheet, November 2025", href: "https://www.greensheet.com/newswire&article_id=62759" },
    ],
  },
];

export const bySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
