import {
  CONFERENCE,
  CONFERENCE_DATES,
  CONFERENCE_SHORT,
  IEEE_STATUS,
  REVIEW_PROCESS,
  formatDateRange,
} from '../../data/conference';
import { TRACKS } from '../../data/tracks';
import './home.css';

const { titleParts, venue } = CONFERENCE;

// The three pillars are the three subjects in the conference title; each lists the tracks that belong to it.
const PILLARS = [
  {
    id: 'ai',
    title: titleParts.lead.replace(/,\s*$/, ''),
    text: 'Learning systems that are accurate, explainable and dependable, and the methods that keep them so under attack.',
    codes: ['T1', 'T5'],
  },
  {
    id: 'quantum',
    title: titleParts.accent,
    text: 'Quantum algorithms, software and hardware, and the cryptography that must stay secure once quantum computers arrive.',
    codes: ['T2', 'T4'],
  },
  {
    id: 'security',
    title: titleParts.tail,
    text: 'Protecting systems, networks, data and AI models, and investigating incidents when defences fail.',
    codes: ['T3', 'T4', 'T5', 'T6'],
  },
];

const tracksByCode = (codes) =>
  codes.map((code) => TRACKS.find((track) => track.code === code)).filter(Boolean);

const TIER_COUNT = REVIEW_PROCESS.steps.filter((step) => step.kind === 'tier').length;
const FIRST_CODE = TRACKS[0]?.code;
const LAST_CODE = TRACKS[TRACKS.length - 1]?.code;

const GLANCE = [
  {
    label: 'Research tracks',
    value: `${TRACKS.length} tracks`,
    note: `${FIRST_CODE}–${LAST_CODE}, across AI, quantum computing and security`,
  },
  {
    label: 'Review',
    value: REVIEW_PROCESS.model,
    note: `≥ ${REVIEW_PROCESS.minReviewers} reviewers per paper`,
  },
  {
    label: 'Screening',
    value: 'Plagiarism + AI-content checks',
    note: 'Before peer review begins',
  },
  {
    label: 'Review process',
    value: `${TIER_COUNT}-tier review`,
    note: 'Desk review, peer review, meta-review',
  },
  {
    label: 'Mode',
    value: CONFERENCE.mode.replace('-', ' '),
    note: `${venue.city}, ${venue.country} · papers presented on site`,
  },
  {
    label: 'Proceedings',
    value: <a href="/call-for-papers#proceedings">{IEEE_STATUS.short}</a>,
    note: 'Approval pending',
  },
];

export function FeaturesSection() {
  return (
    <section className="aq-home-section" aria-labelledby="aq-home-about-title">
      <div className="aq-container">
        <div className="aq-home-about__intro">
          <div>
            <p className="aq-label aq-home-eyebrow">About the conference</p>
            <h2 id="aq-home-about-title" className="aq-home-title">
              {CONFERENCE.theme}
            </h2>
          </div>
          <div className="aq-home-about__text">
            <p>
              {CONFERENCE_SHORT} is the {CONFERENCE.edition} edition of the <strong>{CONFERENCE.name}</strong>.
              It is held in person at {venue.name}, {venue.city}, on {formatDateRange(CONFERENCE_DATES)}.
            </p>
            <p>
              The conference brings research on artificial intelligence, quantum computing and security into one
              forum, for researchers, practitioners and students working where the three fields meet.
            </p>
          </div>
        </div>

        <ul className="aq-home-pillars" aria-label="Conference pillars">
          {PILLARS.map((pillar, index) => (
            <li className="aq-home-pillar" key={pillar.id}>
              <p className="aq-home-pillar__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="aq-home-pillar__title">{pillar.title}</h3>
              <p className="aq-home-pillar__text">{pillar.text}</p>
              <p className="aq-label aq-home-pillar__label" id={`aq-pillar-${pillar.id}-tracks`}>
                Tracks
              </p>
              <ul className="aq-home-pillar__tracks" aria-labelledby={`aq-pillar-${pillar.id}-tracks`}>
                {tracksByCode(pillar.codes).map((track) => (
                  <li key={track.id}>
                    <a href={`/tracks#${track.id}`}>
                      <span className="aq-home-code">{track.code}</span>
                      <span>{track.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <h3 className="aq-label aq-home-glance__title">At a glance</h3>
        <dl className="aq-home-glance">
          {GLANCE.map((item) => (
            <div className="aq-home-glance__item" key={item.label}>
              <dt className="aq-label">{item.label}</dt>
              <dd className="aq-home-glance__value">{item.value}</dd>
              {item.note && <dd className="aq-home-glance__note">{item.note}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
