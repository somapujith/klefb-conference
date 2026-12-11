// Host institute facts for the About page (IEEE proposal, paras 4 and 13).
//
// Only verifiable facts belong here. Do not add rankings, accreditation grades, labs, centres,
// publication or patent counts, or funding figures unless the organisers can document them.

import { CONFERENCE, ORGANIZERS, VENUE_ADDRESS_LINES } from './conference';

export const HOST = {
  name: 'Koneru Lakshmaiah Education Foundation',
  shortName: 'KL Deemed to be University',
  established: 1980,
  origin: 'Founded as KL College of Engineering',
  // Same wording as the parent-institution card, so the two never disagree.
  status: ORGANIZERS.parent.detail,
  campus: {
    name: CONFERENCE.venue.name,
    short: 'KLH',
    address: VENUE_ADDRESS_LINES,
    image: {
      src: '/images/klh-bachupally-campus.webp',
      width: 1672,
      height: 941,
      alt: 'KLH Bachupally–Bowrampet campus building in Hyderabad',
    },
    logo: {
      src: '/images/klh-logo.png',
      width: 335,
      height: 159,
      alt: 'KLH logo',
    },
  },
  summary: [
    `Koneru Lakshmaiah Education Foundation began in 1980 as KL College of Engineering and is today a deemed-to-be university under Section 3 of the UGC Act, 1956. Its Hyderabad campus at Bachupally–Bowrampet (KLH) hosts ${CONFERENCE.acronym}.`,
    'Faculty at KLH teach and carry out research in artificial intelligence and machine learning, cyber security and digital forensics, networks and IoT, and data science. The Department of Computer Science & Information Technology is organising AICSDF 2027, an international conference on artificial intelligence, cyber security and digital forensics, on the same campus.',
  ],
  // TODO(organisers): confirm this wording against faculty profiles before submission.
  // `tracks` maps each area to the AIQSEC track codes in src/data/tracks.js.
  focusAreas: [
    {
      title: 'Artificial intelligence & machine learning',
      detail:
        'Machine learning, deep learning and data science, in teaching and in faculty and student research, including AI applied to security problems.',
      tracks: ['T1', 'T5'],
    },
    {
      title: 'Cryptography & quantum-safe security',
      detail:
        `Applied cryptography and the move to post-quantum standards: an emerging area that extends the campus’s security work and that ${CONFERENCE.acronym} is intended to strengthen.`,
      tracks: ['T2', 'T4'],
    },
    {
      title: 'Cyber security & digital forensics',
      detail:
        'Network and system security, threat analysis and digital forensics, the subject of the department’s AICSDF 2027 conference.',
      tracks: ['T3', 'T5'],
    },
    {
      title: 'Networks & IoT',
      detail:
        'Computer networks, the Internet of Things and cyber-physical systems, and how to build and secure them.',
      tracks: ['T6'],
    },
  ],
  ieeeBranch: 'IEEE KLEFB Student Branch',
  ieeeUnits: [
    {
      name: 'IEEE Computer Society',
      short: 'CS',
      kind: 'Student chapter',
      logo: '/IEEE_Computer.png',
      detail: 'Computing technology and systems.',
    },
    {
      name: 'IEEE Communications Society',
      short: 'ComSoc',
      kind: 'Student chapter',
      logo: '/comsoc.png',
      detail: 'Communications and networking technologies.',
    },
    {
      name: 'IEEE Industry Applications Society',
      short: 'IAS',
      kind: 'Student chapter',
      logo: '/IEEE-IAS-Logo.webp',
      detail: 'Engineering applied to industrial practice.',
    },
    {
      name: 'IEEE Systems, Man & Cybernetics Society',
      short: 'SMC',
      kind: 'Student chapter',
      logo: '/SMC.jpg',
      detail: 'Systems science, human–machine systems and cybernetics.',
    },
    {
      name: 'IEEE Women in Engineering',
      short: 'WIE',
      kind: 'Affinity group',
      logo: '/WIE.webp',
      detail: 'Supports women engineers and scientists in IEEE.',
    },
  ],
};

// Academic events at the host institute in the AIQSEC subject areas (IEEE proposal, para 13).
// Fields: type is 'Conference' | 'Workshop' | 'Tutorial' | 'Symposium' | 'FDP';
// dates are ISO strings (IST); relevance lists AIQSEC track codes; status is 'conducted' | 'upcoming'.
//
// TODO(organisers): IEEE (para 13) asks for tutorials, workshops and symposiums already conducted. Add each with date, organising department and track relevance.
//   Example shape (do not publish until the event is confirmed):
//   { id: 'fdp-pqc-2026', title: '…', type: 'FDP', date: '2026-07-14', endDate: '2026-07-18',
//     organiser: 'Department of …, KLH', relevance: ['T4'], url: 'https://…', status: 'conducted' }
export const EVENTS = [
  {
    id: 'aicsdf-2027',
    title: 'International Conference on Artificial Intelligence, Cyber Security & Digital Forensics (AICSDF 2027)',
    type: 'Conference',
    date: '2027-03-23',
    endDate: '2027-03-24',
    organiser: 'Department of Computer Science & Information Technology, KLH',
    venue: CONFERENCE.venue.name,
    relevance: ['T1', 'T3', 'T5'],
    url: 'https://aicsdf.klhcsit.in',
    status: 'upcoming',
  },
];
