// Scopus links for committee members (IEEE proposal, para 7).
// With a confirmed `scopusId` we link the author profile; without one we link a Scopus
// author search by name, labelled as a search so it is never presented as a verified profile.

const HONORIFICS = /^(prof\.?|dr\.?|mr\.?|ms\.?|mrs\.?|er\.?)\s+/i;

export function scopusProfileUrl(scopusId) {
  return `https://www.scopus.com/authid/detail.uri?authorId=${encodeURIComponent(scopusId)}`;
}

export function scopusSearchUrl(name) {
  let clean = name.trim();
  while (HONORIFICS.test(clean)) clean = clean.replace(HONORIFICS, '');
  const words = clean.split(/\s+/).filter(Boolean);
  const last = words.at(-1) ?? clean;
  // First name only when it is spelt out; initials such as "Sk." or "L." would narrow the search wrongly.
  const first = words.slice(0, -1).find((w) => !w.endsWith('.') && w.length > 2) ?? '';
  const params = new URLSearchParams({ st1: last, st2: first, origin: 'searchauthorlookup' });
  return `https://www.scopus.com/results/authorNamesList.uri?${params}`;
}

/** { href, label, verified } for a person `{ name, scopusId? }`. */
export function scopusLink(person) {
  if (person.scopusId) {
    return { href: scopusProfileUrl(person.scopusId), label: 'Scopus profile', verified: true };
  }
  return { href: scopusSearchUrl(person.name), label: 'Find on Scopus', verified: false };
}
