// Estimated conference budget (IEEE proposal, paras 8 and 9).
// IEEE asked for a detailed budget whose expenses include the IEEE CEE TCS fee (US$1,450),
// the IEEE Hyderabad Section TCS processing fee (₹25,000) and the IEEE Xplore fee (US$22 per paper).
// Every amount below is an input: subtotals, totals and the sponsor's balancing figure are
// computed by computeBudget(), so changing one assumption updates the whole page.

import { REGISTRATION_FEES, formatFee } from './registrationFees';

/* ---------------------------------------------------------------- Assumptions */

const USD_TO_INR = 85;
const EXPECTED_SUBMISSIONS = 400;
const ACCEPTED_PAPERS = 120; // 30% acceptance; every accepted paper is presented in person
const NON_AUTHOR_ATTENDEES = 60;
const DELEGATES = ACCEPTED_PAPERS + NON_AUTHOR_ATTENDEES; // 180
const ORGANISERS_AND_VOLUNTEERS = 20;
const CATERING_PERSONS = DELEGATES + ORGANISERS_AND_VOLUNTEERS; // 200
const CONFERENCE_DAYS = 2;
const CONTINGENCY_RATE = 0.05;
const CONTINGENCY_ROUNDING = 1000;

export const ASSUMPTIONS = {
  usdToInr: USD_TO_INR,
  expectedSubmissions: EXPECTED_SUBMISSIONS,
  acceptedPapers: ACCEPTED_PAPERS,
  acceptanceRate: ACCEPTED_PAPERS / EXPECTED_SUBMISSIONS,
  nonAuthorAttendees: NON_AUTHOR_ATTENDEES,
  delegates: DELEGATES,
  organisersAndVolunteers: ORGANISERS_AND_VOLUNTEERS,
  cateringPersons: CATERING_PERSONS,
  conferenceDays: CONFERENCE_DAYS,
  contingencyRate: CONTINGENCY_RATE,
};

/* ---------------------------------------------------------------- Expenses */
// A line is either flat (`rate` with a written `basis`) or unit-priced (`rate` × each `per` count).
// `currency` is the currency the cost is charged in; USD is converted at ASSUMPTIONS.usdToInr.

export const EXPENSE_GROUPS = [
  {
    id: 'ieee',
    label: 'IEEE fees',
    tag: 'Payable to IEEE',
    highlight: true,
    lines: [
      {
        id: 'ieee-cee-tcs',
        item: 'IEEE CEE technical co-sponsorship (TCS) fee',
        currency: 'USD',
        rate: 1450,
        basis: 'Flat fee per conference, payable to IEEE Conferences, Events & Experiences',
      },
      {
        id: 'ieee-hyd-tcs',
        item: 'IEEE Hyderabad Section TCS processing fee',
        currency: 'INR',
        rate: 25000,
        basis: 'Flat processing fee, payable to the IEEE Hyderabad Section',
      },
      {
        id: 'ieee-xplore',
        item: 'IEEE Xplore content fee',
        currency: 'USD',
        rate: 22,
        per: [{ count: ACCEPTED_PAPERS, unit: 'papers' }],
      },
    ],
  },
  {
    id: 'review',
    label: 'Review & publication',
    lines: [
      {
        id: 'similarity-screening',
        item: 'Plagiarism and AI-content screening (iThenticate)',
        currency: 'INR',
        rate: 60000,
        basis: `Lump sum for ~${EXPECTED_SUBMISSIONS} submissions`,
      },
      {
        id: 'paper-management',
        item: 'Paper management system (Microsoft CMT)',
        currency: 'INR',
        rate: 0,
        basis: 'Free for academic conferences',
      },
    ],
  },
  {
    id: 'programme',
    label: 'Programme',
    lines: [
      {
        id: 'speakers',
        item: 'Keynote and invited speakers — honorarium, travel, stay',
        currency: 'INR',
        rate: 500000,
        basis: 'Lump-sum estimate',
      },
      {
        id: 'awards',
        item: 'Best paper awards and session-chair mementos',
        currency: 'INR',
        rate: 75000,
        basis: 'Lump-sum estimate',
      },
    ],
  },
  {
    id: 'venue',
    label: 'Venue & logistics',
    lines: [
      {
        id: 'venue',
        item: 'Venue — KLH campus auditorium and session halls',
        currency: 'INR',
        rate: 0,
        basis: 'Provided in kind by KLEF',
      },
      {
        id: 'av-it',
        item: 'Audio-visual, IT and technical support',
        currency: 'INR',
        rate: 100000,
        basis: `Lump sum for ${CONFERENCE_DAYS} days`,
      },
      {
        id: 'kits',
        item: 'Conference kits, badges, certificates, printing',
        currency: 'INR',
        rate: 800,
        per: [{ count: DELEGATES, unit: 'delegates' }],
      },
      {
        id: 'catering',
        item: 'Food and refreshments',
        currency: 'INR',
        rate: 900,
        per: [
          { count: CATERING_PERSONS, unit: 'persons' },
          { count: CONFERENCE_DAYS, unit: 'days' },
        ],
      },
      {
        id: 'transport',
        item: 'Local transport and logistics',
        currency: 'INR',
        rate: 60000,
        basis: 'Lump-sum estimate',
      },
      {
        id: 'dinner',
        item: 'Conference dinner and cultural evening',
        currency: 'INR',
        rate: 100000,
        basis: 'Lump sum for one evening',
      },
      {
        id: 'website',
        item: 'Website, hosting and publicity',
        currency: 'INR',
        rate: 50000,
        basis: 'Lump-sum estimate',
      },
    ],
  },
];

/* ---------------------------------------------------------------- Income */
// Registration lines are priced from REGISTRATION_FEES (region + item id), so a fee change
// there flows into this budget. One registration is required per accepted paper.

const REGION_LABEL = { india: 'India', international: 'International' };

export const INCOME_GROUPS = [
  {
    id: 'authors',
    label: 'Author registrations',
    tag: `${ACCEPTED_PAPERS} accepted papers`,
    // 30 + 20 + 25 + 25 + 10 + 10 = 120 = ACCEPTED_PAPERS (checked below).
    lines: [
      { id: 'in-student-ieee', kind: 'registration', region: 'india', itemId: 'student-ieee', count: 30 },
      { id: 'in-student-non-ieee', kind: 'registration', region: 'india', itemId: 'student-non-ieee', count: 20 },
      { id: 'in-pro-ieee', kind: 'registration', region: 'india', itemId: 'pro-ieee', count: 25 },
      { id: 'in-pro-non-ieee', kind: 'registration', region: 'india', itemId: 'pro-non-ieee', count: 25 },
      { id: 'intl-pro-ieee', kind: 'registration', region: 'international', itemId: 'pro-ieee', count: 10 },
      { id: 'intl-pro-non-ieee', kind: 'registration', region: 'international', itemId: 'pro-non-ieee', count: 10 },
    ],
  },
  {
    id: 'attendees',
    label: 'Attendee registrations (no paper)',
    tag: `${NON_AUTHOR_ATTENDEES} attendees`,
    // 30 + 30 = 60 = NON_AUTHOR_ATTENDEES (checked below).
    lines: [
      { id: 'in-attendee-ieee', kind: 'registration', region: 'india', itemId: 'attendee-ieee', count: 30 },
      { id: 'in-attendee-non-ieee', kind: 'registration', region: 'india', itemId: 'attendee-non-ieee', count: 30 },
    ],
  },
  {
    id: 'add-ons',
    label: 'Add-ons',
    lines: [{ id: 'in-extra-page', kind: 'addOn', region: 'india', itemId: 'extra-page', count: 20 }],
  },
  {
    id: 'sponsorship',
    label: 'Sponsorship',
    lines: [
      {
        id: 'industry',
        kind: 'flat',
        source: 'Industry sponsorship (target)',
        amountInr: 200000,
        basis: 'Target from industry partners',
      },
      {
        id: 'klef',
        kind: 'balancing',
        source: 'Financial sponsor commitment — Koneru Lakshmaiah Education Foundation',
      },
    ],
  },
];

/* ---------------------------------------------------------------- Helpers */

export function formatInr(amount) {
  return formatFee(Math.round(amount), 'INR');
}

export function formatUsd(amount) {
  return formatFee(amount, 'USD');
}

/** "19.5%" from 0.1948. */
export function formatPercent(share, digits = 1) {
  return `${(share * 100).toFixed(digits)}%`;
}

const toInr = (amount, currency) => (currency === 'USD' ? amount * USD_TO_INR : amount);
const sum = (values) => values.reduce((total, value) => total + value, 0);
const countOf = (groupId) =>
  sum(INCOME_GROUPS.find((g) => g.id === groupId).lines.map((line) => line.count));

function feeItem(region, kind, itemId) {
  const table = REGISTRATION_FEES[region];
  const pool = kind === 'addOn' ? table.addOns : table.categories.flatMap((c) => c.items);
  const item = pool.find((i) => i.id === itemId);
  if (!item) throw new Error(`budget: no ${region} fee with id "${itemId}"`);
  return { item, currency: table.currency };
}

// Headcount checks: the author lines must equal the accepted papers, the attendee lines the
// non-author attendees. A mismatch means the income no longer matches the assumptions.
console.assert(
  countOf('authors') === ACCEPTED_PAPERS,
  `budget: author registrations (${countOf('authors')}) must equal accepted papers (${ACCEPTED_PAPERS})`,
);
console.assert(
  countOf('attendees') === NON_AUTHOR_ATTENDEES,
  `budget: attendee registrations (${countOf('attendees')}) must equal non-author attendees (${NON_AUTHOR_ATTENDEES})`,
);

function expenseLine(line) {
  const native = line.rate * (line.per ?? []).reduce((product, p) => product * p.count, 1);
  const rateText = line.currency === 'USD' ? `US${formatUsd(line.rate)}` : formatInr(line.rate);
  const basis = line.per
    ? [rateText, ...line.per.map((p) => `${p.count.toLocaleString('en-IN')} ${p.unit}`)].join(' × ')
    : line.basis;
  return {
    id: line.id,
    item: line.item,
    basis,
    currency: line.currency,
    amountUsd: line.currency === 'USD' ? native : null,
    amountInr: toInr(native, line.currency),
  };
}

function incomeLine(line) {
  if (line.kind === 'flat') {
    return { id: line.id, source: line.source, basis: line.basis, amountInr: line.amountInr };
  }
  const { item, currency } = feeItem(line.region, line.kind, line.itemId);
  const native = item.amount * line.count;
  const basis =
    currency === 'USD'
      ? `${line.count} × ${formatFee(item.amount, currency)} = ${formatFee(native, currency)}`
      : `${line.count} × ${formatFee(item.amount, currency)}`;
  return {
    id: line.id,
    source: `${item.name} — ${REGION_LABEL[line.region]}`,
    basis,
    currency,
    count: line.count,
    amountInr: toInr(native, currency),
  };
}

/* ---------------------------------------------------------------- Budget */

/**
 * Every figure on the Budget page, in INR. The financial sponsor's commitment is the balancing
 * figure (total expenses − all other income); if other income already covers the expenses it is
 * zero and the difference is reported as a surplus.
 */
export function computeBudget() {
  const expenseGroups = EXPENSE_GROUPS.map((group) => {
    const lines = group.lines.map(expenseLine);
    return {
      id: group.id,
      label: group.label,
      tag: group.tag ?? null,
      highlight: Boolean(group.highlight),
      lines,
      subtotalInr: sum(lines.map((l) => l.amountInr)),
    };
  });

  const expenseSubtotalInr = sum(expenseGroups.map((g) => g.subtotalInr));
  const contingencyInr =
    Math.round((expenseSubtotalInr * CONTINGENCY_RATE) / CONTINGENCY_ROUNDING) * CONTINGENCY_ROUNDING;
  const contingency = {
    id: 'contingency',
    item: 'Contingency',
    basis: `${formatPercent(CONTINGENCY_RATE, 0)} of ${formatInr(expenseSubtotalInr)}, rounded to the nearest ${formatInr(CONTINGENCY_ROUNDING)}`,
    amountInr: contingencyInr,
  };
  const totalExpensesInr = expenseSubtotalInr + contingencyInr;

  // Income before the balancing line.
  const pricedGroups = INCOME_GROUPS.map((group) => ({
    group,
    lines: group.lines.filter((l) => l.kind !== 'balancing').map(incomeLine),
  }));
  const otherIncomeInr = sum(pricedGroups.flatMap(({ lines }) => lines.map((l) => l.amountInr)));
  const sponsorCommitmentInr = Math.max(0, totalExpensesInr - otherIncomeInr);

  const incomeGroups = pricedGroups.map(({ group, lines }) => {
    const all = group.lines.map((line) =>
      line.kind === 'balancing'
        ? {
            id: line.id,
            source: line.source,
            basis: `Balancing figure: total expenses ${formatInr(totalExpensesInr)} − other income ${formatInr(otherIncomeInr)}`,
            amountInr: sponsorCommitmentInr,
            balancing: true,
          }
        : lines.find((l) => l.id === line.id),
    );
    return {
      id: group.id,
      label: group.label,
      tag: group.tag ?? null,
      lines: all,
      subtotalInr: sum(all.map((l) => l.amountInr)),
    };
  });
  const totalIncomeInr = otherIncomeInr + sponsorCommitmentInr;

  const ieeeGroup = expenseGroups.find((g) => g.id === 'ieee');
  const net = totalIncomeInr - totalExpensesInr;

  return {
    assumptions: ASSUMPTIONS,
    expenses: {
      groups: expenseGroups,
      subtotalInr: expenseSubtotalInr,
      contingency,
      totalInr: totalExpensesInr,
    },
    income: {
      groups: incomeGroups,
      otherIncomeInr,
      sponsorCommitmentInr,
      totalInr: totalIncomeInr,
    },
    ieeeFees: {
      lines: ieeeGroup.lines,
      totalInr: ieeeGroup.subtotalInr,
      shareOfExpenses: ieeeGroup.subtotalInr / totalExpensesInr,
    },
    balance: {
      netInr: net,
      surplusInr: Math.max(0, net),
      deficitInr: Math.max(0, -net),
      shortfallBeforeSponsorInr: Math.max(0, totalExpensesInr - otherIncomeInr),
      status: net > 0 ? 'surplus' : net < 0 ? 'deficit' : 'balanced',
    },
  };
}
