// Registration fees (IEEE proposal, para 10).
// IEEE asks for at least a 15% discount for IEEE members and IEEE student members
// compared with the matching non-IEEE fee. `ieeeDiscount()` checks every category.

export const MIN_IEEE_DISCOUNT = 15;

export const REGISTRATION_FEES = {
  india: {
    label: 'Indian authors',
    currency: 'INR',
    categories: [
      {
        id: 'student',
        label: 'Student',
        items: [
          { id: 'student-ieee-society', name: 'IEEE Student Member + Society', amount: 7500, ieee: true },
          { id: 'student-ieee', name: 'IEEE Student Member', amount: 8000, ieee: true },
          { id: 'student-non-ieee', name: 'Non-IEEE Student', amount: 9500, ieee: false },
        ],
      },
      {
        id: 'professional',
        label: 'Academic / Industry Professional',
        items: [
          { id: 'pro-ieee-society', name: 'IEEE Member + Society', amount: 8500, ieee: true },
          { id: 'pro-ieee', name: 'IEEE Member', amount: 8900, ieee: true },
          { id: 'pro-non-ieee', name: 'Non-IEEE Professional', amount: 10500, ieee: false },
        ],
      },
      {
        id: 'attendee',
        label: 'Attendee (no paper)',
        items: [
          { id: 'attendee-ieee', name: 'IEEE Member Attendee', amount: 2900, ieee: true },
          { id: 'attendee-non-ieee', name: 'Non-IEEE Attendee', amount: 3500, ieee: false },
        ],
      },
    ],
    addOns: [
      { id: 'extra-page', name: 'Extra page (beyond 6 pages, max. 2)', amount: 500 },
      { id: 'extra-certificate', name: 'Additional certificate', amount: 500 },
    ],
  },
  international: {
    label: 'International authors',
    currency: 'USD',
    categories: [
      {
        id: 'student',
        label: 'Student',
        items: [
          { id: 'student-ieee-society', name: 'IEEE Student Member + Society', amount: 120, ieee: true },
          { id: 'student-ieee', name: 'IEEE Student Member', amount: 170, ieee: true },
          { id: 'student-non-ieee', name: 'Non-IEEE Student', amount: 220, ieee: false },
        ],
      },
      {
        id: 'professional',
        label: 'Academic / Industry Professional',
        items: [
          { id: 'pro-ieee-society', name: 'IEEE Member + Society', amount: 220, ieee: true },
          { id: 'pro-ieee', name: 'IEEE Member', amount: 250, ieee: true },
          { id: 'pro-non-ieee', name: 'Non-IEEE Professional', amount: 350, ieee: false },
        ],
      },
      {
        id: 'attendee',
        label: 'Attendee (no paper)',
        items: [
          { id: 'attendee-ieee', name: 'IEEE Member Attendee', amount: 100, ieee: true },
          { id: 'attendee-non-ieee', name: 'Non-IEEE Attendee', amount: 120, ieee: false },
        ],
      },
    ],
    addOns: [
      { id: 'extra-page', name: 'Extra page (beyond 6 pages, max. 2)', amount: 50 },
      { id: 'extra-certificate', name: 'Additional certificate', amount: 50 },
    ],
  },
};

/** "₹8,900" or "$250" — the string format the Payment page expects in `price`. */
export function formatFee(amount, currency) {
  if (currency === 'USD') return `$${amount.toLocaleString('en-US')}`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Whole-number % saving of an IEEE item against the non-IEEE item in the same category. */
export function ieeeDiscount(category, item) {
  const base = category.items.find((i) => !i.ieee);
  if (!item.ieee || !base) return 0;
  return Math.floor(((base.amount - item.amount) / base.amount) * 100);
}
