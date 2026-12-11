// AIQSEC committees (IEEE proposal, para 7 and point 10). The Committee page renders this file.
//
// TODO(organisers): IEEE requires email consent from every person listed here — set consent: 'received' once the email is on file.
// TODO(organisers): add Scopus author IDs (scopusId) for General, TPC and Publication chairs.
// TODO(organisers): IEEE suggests broader international and national representation — add confirmed members.
//
// Person fields:
//   name         exactly as the member wants it printed
//   designation  optional position, e.g. 'Associate Professor'
//   affiliation  'Institution, City' — the text before the first comma is counted as the institution
//   country      'India', 'USA', ... (anything other than the host country counts as international)
//   scopusId     Scopus author ID as a string, or null (the page then links a Scopus name search)
//   consent      'pending' | 'received' (not shown on the page; for the organisers' records)

import { CONFERENCE } from './conference';
import { TRACKS } from './tracks';

export const HOST_COUNTRY = CONFERENCE.venue.country;

const KLH = 'KLH University, Hyderabad';

export const COMMITTEES = [
  {
    id: 'honorary',
    title: 'Honorary Chairs',
    short: 'Honorary Chairs',
    kind: 'chairs',
    showScopus: true,
    people: [
      { name: 'Lydia Ray', designation: 'Professor, Computer Sciences School', affiliation: 'Columbus State University, Georgia, USA', country: 'USA', scopusId: null, consent: 'pending' },
      { name: 'Osvaldo Gervasi', designation: 'Professor', affiliation: 'University of Perugia, Italy', country: 'Italy', scopusId: null, consent: 'pending' },
    ],
  },
  {
    id: 'general',
    title: 'General Chairs',
    short: 'General Chairs',
    kind: 'chairs',
    showScopus: true,
    people: [
      { name: 'Dr. Obsagilo', designation: 'Assistant Professor', affiliation: 'Wollega University, Ethiopia', country: 'Ethiopia', scopusId: null, consent: 'pending' },
      { name: 'Dr. L. Kotewara Rao', designation: 'Organising Chair', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Sk. Khaja Shareef', designation: 'Organising Chair', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Yeluri Prasanna', designation: 'Professor', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
    ],
  },
  {
    id: 'tpc-publication',
    title: 'Technical Program & Publication Chairs',
    short: 'TPC & Publication Chairs',
    kind: 'chairs',
    showScopus: true,
    people: [
      { name: 'Dr. Ramesh Vatambeti', designation: 'Professor, Department of CSE', affiliation: 'Tezpur University, Assam, India', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Koteswararao CH', designation: 'Associate Professor, Department of IT', affiliation: 'Guru Ghasidas Vishwavidyalaya, Bilaspur', country: 'India', scopusId: null, consent: 'pending' },
    ],
  },
  {
    id: 'advisory',
    title: 'Advisory Committee',
    short: 'Advisory',
    kind: 'list',
    showScopus: false,
    people: [
      { name: 'Dr. Sreenath Itekala', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Srinivas Sunkara', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Mudulkar Raju', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Subbarayudu', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Rameshbabu', affiliation: 'Narsimha Reddy Engineering College, Hyderabad', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'P Sirisha', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Sri Ram Murthy', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
    ],
  },
  {
    id: 'tpc',
    title: 'Technical Program Committee',
    short: 'Technical Program',
    kind: 'list',
    showScopus: false,
    people: [
      { name: 'Dr. AnandaKumar', affiliation: 'NIT Karnataka, Surathkal', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Pranesh Das', affiliation: 'NIT Calicut', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Jayakumar Loganthan', affiliation: 'NIT Agartala', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Mrinal Kanti Debbarma', affiliation: 'NIT Agartala', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr Jagadeesh M S', designation: 'Associate Professor', affiliation: 'NITTTR Kolkata', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Vaibhav Soni', designation: 'Assistant Professor', affiliation: 'MANIT Bhopal', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Shridhar Sanshi', affiliation: 'NIT Karnataka, Surathkal', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. S. Ganapathy', designation: 'Associate Professor', affiliation: 'NITTTR Bhopal', country: 'India', scopusId: null, consent: 'pending' },
    ],
  },
  {
    id: 'organizing',
    title: 'Organising Committee',
    short: 'Organising',
    kind: 'list',
    showScopus: false,
    people: [
      { name: 'Dr. Shivayya', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Bedudoori Dwarakanth', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Haritha', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Jagan Mohan Reddy', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Venkateshwara Rao', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Gayathri', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Vadlamudi MuniRaju Naidu', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Anitha Cherukuri', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Dr. Prabhu Mohandass', affiliation: 'NIT Calicut', country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Vardhmaan', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
      { name: 'Chandusha', affiliation: KLH, country: 'India', scopusId: null, consent: 'pending' },
    ],
  },
];

/** True when a person's country is not the host country. */
export function isInternational(person) {
  return Boolean(person.country) && person.country !== HOST_COUNTRY;
}

/** Institution part of an affiliation: the text before the first comma. */
export function institutionOf(person) {
  return (person.affiliation ?? '').split(',')[0].trim();
}

/** Track chairs from TRACKS, each tagged with the track it chairs. */
export function trackChairs() {
  return TRACKS.flatMap((track) => track.chairs.map((chair) => ({ ...chair, trackId: track.id })));
}

/** Everyone on the website (committees + track chairs), each person once even if they sit on several bodies. */
export function allMembers() {
  const seen = new Map();
  for (const person of [...COMMITTEES.flatMap((c) => c.people), ...trackChairs()]) {
    const key = person.name.trim().toLowerCase();
    if (!seen.has(key)) seen.set(key, person);
  }
  return [...seen.values()];
}

/** Headline representation figures for the Committee page. */
export function committeeStats() {
  const members = allMembers();
  return {
    members: members.length,
    countries: new Set(members.map((p) => p.country).filter(Boolean)).size,
    institutions: new Set(members.map((p) => institutionOf(p).toLowerCase()).filter(Boolean)).size,
    international: members.filter(isInternational).length,
  };
}

/** [{ country, count }] for every country represented, largest first. */
export function countryBreakdown() {
  const counts = new Map();
  for (const person of allMembers()) {
    if (person.country) counts.set(person.country, (counts.get(person.country) ?? 0) + 1);
  }
  return [...counts]
    .map(([country, count]) => ({ country, count }))
    .sort((a, b) => b.count - a.count || a.country.localeCompare(b.country));
}
