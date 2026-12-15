// Single source of truth for AIQSEC conference facts.
// Every page reads the title, dates, venue, organisers and review policy from here,
// so a change to the year or dates is made once, in this file.

export const CONFERENCE = {
  acronym: 'AIQSEC',
  year: 2027,
  edition: '1st',
  name: 'International Conference on Artificial Intelligence, Quantum Computing & Security',
  // The hero renders the title in these parts (see the reference site's title block).
  titleParts: {
    intro: 'International Conference on',
    lead: 'Artificial Intelligence,',
    accent: 'Quantum Computing',
    tail: 'Security',
  },
  theme: 'Trustworthy intelligence for the quantum era',
  tagline:
    'Research that makes intelligent systems trustworthy, quantum-ready and secure by design.',
  mode: 'In-person',
  modeNote:
    'AIQSEC is held in person. Every accepted paper must be presented on site by one of its authors.',
  venue: {
    name: 'KLH University, Bachupally–Bowrampet Campus',
    street: 'ALEAP Industrial Area, Gajularamaram',
    city: 'Hyderabad',
    state: 'Telangana',
    postcode: '500043',
    country: 'India',
  },
  contact: {
    email: 'aiqsec.connect@gmail.com',
  },
};

// Public address of the site, without a trailing slash. Used in robots.txt and sitemap.xml:
// update it here if the address changes.
export const SITE_URL = 'https://klefb-conference-inky.vercel.app';

// Paper-submission portal (for example the conference's Microsoft CMT or EasyChair page).
// TODO(organisers): set the full https:// URL. While it is null the site shows the opening date and no link.
export const SUBMISSION_URL = null;

// Bank account shown on the Payment page for transfers.
// TODO(organisers): replace null with the real account, e.g.
//   { accountName: '…', accountNumber: '…', ifsc: '…', bankName: '…' }
// While it is null the Payment page does not offer bank transfer. Never publish sample values here.
export const BANK_ACCOUNT = null;

export const CONFERENCE_SHORT = `${CONFERENCE.acronym} ${CONFERENCE.year}`;

export const VENUE_ADDRESS_LINES = [
  CONFERENCE.venue.name,
  CONFERENCE.venue.street,
  `${CONFERENCE.venue.city}, ${CONFERENCE.venue.state} ${CONFERENCE.venue.postcode}, ${CONFERENCE.venue.country}`,
];

// Organising, financially sponsoring and technically co-sponsoring bodies (IEEE proposal, para 4).
export const ORGANIZERS = {
  organizer: {
    role: 'Organising institute & financial sponsor',
    sponsorship: 'financial',
    name: 'Koneru Lakshmaiah Education Foundation (KL Deemed to be University)',
    unit: 'Hyderabad Campus (KLH), Bachupally–Bowrampet',
    address: VENUE_ADDRESS_LINES,
    detail: 'Hosts the conference and meets its full cost.',
  },
  parent: {
    role: 'Parent institution',
    sponsorship: 'financial',
    name: 'KL Deemed to be University — Main Campus',
    unit: 'Koneru Lakshmaiah Education Foundation',
    address: ['Green Fields, Vaddeswaram', 'Guntur District, Andhra Pradesh 522302, India'],
    detail: 'Deemed-to-be university under Section 3 of the UGC Act, 1956.',
  },
  technicalSponsor: {
    role: 'Technical co-sponsor (proposed)',
    sponsorship: 'technical',
    name: 'IEEE Hyderabad Section',
    unit: 'IEEE Region 10 (Asia-Pacific)',
    address: ['Hyderabad, Telangana, India'],
    detail: 'Technical co-sponsorship has been applied for and is under review by IEEE.',
    status: 'pending',
  },
  technicalSupport: {
    role: 'In technical association with',
    sponsorship: 'technical',
    name: 'IEEE KLEFB Student Branch',
    unit: 'IEEE CS, ComSoc, IAS and SMC student chapters and the WIE Affinity Group',
    address: VENUE_ADDRESS_LINES,
    detail: 'Supports the conference with student volunteers and technical sessions.',
  },
};

// Wording used wherever IEEE status is mentioned. Do not claim approval before IEEE confirms it.
export const IEEE_STATUS = {
  short: 'IEEE technical co-sponsorship applied for',
  long:
    'Technical co-sponsorship by the IEEE Hyderabad Section has been applied for. Approval is pending.',
  xplore:
    'Accepted and presented papers will be submitted for inclusion in IEEE Xplore®, subject to IEEE technical co-sponsorship approval and to meeting IEEE Xplore’s scope and quality requirements.',
  noShow:
    'IEEE reserves the right to exclude a paper from distribution after the conference (including removal from IEEE Xplore) if it is not presented in person at the conference.',
};

// Dates are ISO strings (IST).
// IEEE expects at least 12 months between IEEE CEE approval of the application and the conference.
export const IMPORTANT_DATES = [
  {
    id: 'cfp',
    label: 'Call for papers opens',
    detail: 'Submissions open for all six tracks.',
    date: '2027-09-01',
  },
  {
    id: 'submission',
    label: 'Full paper submission deadline',
    detail: 'Anonymised manuscripts in the IEEE conference template.',
    date: '2027-09-30',
  },
  {
    id: 'notification',
    label: 'Notification of acceptance',
    detail: 'Decisions with the three-tier review comments.',
    date: '2027-10-20',
  },
  {
    id: 'camera-ready',
    label: 'Camera-ready paper & author registration',
    detail: 'IEEE PDF eXpress-checked final paper and registration fee.',
    date: '2027-10-31',
  },
  {
    id: 'conference',
    label: 'Conference (in person)',
    detail: 'KLH University, Bachupally–Bowrampet Campus, Hyderabad.',
    date: '2027-12-20',
    endDate: '2027-12-21',
  },
];

export const CONFERENCE_DATES = IMPORTANT_DATES.find((d) => d.id === 'conference');

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function parts(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return { y, m, d };
}

/** "March 9–10, 2028", "October 31, 2027" or "December 30, 2027 – January 2, 2028". */
export function formatDateRange(item) {
  const a = parts(item.date);
  if (!item.endDate) return `${MONTHS[a.m - 1]} ${a.d}, ${a.y}`;
  const b = parts(item.endDate);
  if (a.y === b.y && a.m === b.m) return `${MONTHS[a.m - 1]} ${a.d}–${b.d}, ${a.y}`;
  if (a.y === b.y) return `${MONTHS[a.m - 1]} ${a.d} – ${MONTHS[b.m - 1]} ${b.d}, ${a.y}`;
  return `${MONTHS[a.m - 1]} ${a.d}, ${a.y} – ${MONTHS[b.m - 1]} ${b.d}, ${b.y}`;
}

/** Whole days from `now` until the start of a dated item (IST), never negative. */
export function daysUntil(item, now = new Date()) {
  const start = new Date(`${item.date}T00:00:00+05:30`).getTime();
  return Math.max(0, Math.ceil((start - now.getTime()) / 86_400_000));
}

/** 'past' | 'current' | 'upcoming' for a dated item. */
export function dateStatus(item, now = new Date()) {
  const start = new Date(`${item.date}T00:00:00+05:30`);
  const end = new Date(`${item.endDate ?? item.date}T23:59:59+05:30`);
  if (now > end) return 'past';
  if (now >= start) return 'current';
  return 'upcoming';
}

// Review policy (IEEE proposal, para 15): double-blind, three tiers, plus plagiarism and AI checks.
export const REVIEW_PROCESS = {
  model: 'Double-blind',
  minReviewers: 3,
  similarityTool: 'iThenticate (Crossref Similarity Check)',
  similarityLimits: { overall: '15%', singleSource: '3%' },
  steps: [
    {
      id: 'plagiarism',
      kind: 'check',
      label: 'Check',
      title: 'Plagiarism check',
      detail:
        'Every submission is screened with iThenticate. Papers above 15% overall similarity (references excluded) or 3% from any single source are returned without review.',
    },
    {
      id: 'ai',
      kind: 'check',
      label: 'Check',
      title: 'AI-generated content check',
      detail:
        'Manuscripts are screened for AI-generated text. As IEEE policy requires, any use of AI-generated text, figures, images or code must be disclosed in the acknowledgments; undisclosed use leads to rejection.',
    },
    {
      id: 'tier-1',
      kind: 'tier',
      label: 'Tier 1',
      title: 'Desk review by track chairs',
      detail:
        'Track chairs check scope, originality, anonymisation and IEEE formatting. Out-of-scope or non-compliant papers are desk-rejected.',
    },
    {
      id: 'tier-2',
      kind: 'tier',
      label: 'Tier 2',
      title: 'Double-blind peer review',
      detail:
        'At least three independent experts from the Technical Program Committee and external reviewers assess each paper. Authors and reviewers do not know each other’s identity.',
    },
    {
      id: 'tier-3',
      kind: 'tier',
      label: 'Tier 3',
      title: 'Meta-review & TPC decision',
      detail:
        'Track chairs write a meta-review that reconciles the reports, and the TPC chairs make the final decision. Required revisions are verified at camera-ready.',
    },
  ],
  cameraReadyNote:
    'Camera-ready papers are checked again for similarity and validated with IEEE PDF eXpress before they are accepted for the proceedings.',
};
