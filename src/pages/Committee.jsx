import { ExternalLink, Mail } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CONFERENCE, CONFERENCE_SHORT } from '../data/conference';
import { TRACKS } from '../data/tracks';
import {
  COMMITTEES,
  HOST_COUNTRY,
  committeeStats,
  countryBreakdown,
  isInternational,
} from '../data/committee';
import { scopusLink } from '../utils/scopus';
import './Committee.css';

const STATS = committeeStats();
const COUNTRIES = countryBreakdown();
const CHAIR_COMMITTEES = COMMITTEES.filter((c) => c.kind === 'chairs');
const LIST_COMMITTEES = COMMITTEES.filter((c) => c.kind === 'list');
const TRACK_CHAIR_COUNT = TRACKS.reduce((n, t) => n + t.chairs.length, 0);
const TRACK_SECTION = { id: 'track-chairs', title: 'Track Chairs', short: 'Track Chairs' };

// Page order: chair committees, track chairs, then the list committees.
const SECTIONS = [
  ...CHAIR_COMMITTEES.map((c) => ({ ...c, count: c.people.length })),
  { ...TRACK_SECTION, count: TRACK_CHAIR_COUNT },
  ...LIST_COMMITTEES.map((c) => ({ ...c, count: c.people.length })),
];
const sectionNumber = (id) => SECTIONS.findIndex((s) => s.id === id) + 1;

const STAT_ITEMS = [
  { label: 'Members', value: STATS.members },
  { label: 'Countries', value: STATS.countries },
  { label: 'Institutions', value: STATS.institutions },
  { label: 'International members', value: STATS.international },
];

const REVIEW_MAILTO = `mailto:${CONFERENCE.contact.email}?subject=${encodeURIComponent(
  'TPC / reviewer interest – AIQSEC',
)}`;

const pad = (n) => String(n).padStart(2, '0');
const plural = (n, word) => `${n} ${n === 1 ? word : `${word}s`}`;

function CountryTag({ country }) {
  if (!country) return null;
  const intl = isInternational({ country });
  return (
    <span className={`aq-committee__country${intl ? ' aq-committee__country--intl' : ''}`}>
      {country}
    </span>
  );
}

function ScopusLink({ person }) {
  const { href, label, verified } = scopusLink(person);
  return (
    <a
      className={`aq-committee__scopus${verified ? ' aq-committee__scopus--verified' : ''}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <span className="aq-sr-only">, {person.name} (opens in new tab)</span>
      <ExternalLink aria-hidden="true" focusable="false" size={13} strokeWidth={2} />
    </a>
  );
}

function SectionHead({ id, title, count }) {
  return (
    <header className="aq-committee__head">
      <span className="aq-committee__index" aria-hidden="true">
        {pad(sectionNumber(id))}
      </span>
      <h2 id={`${id}-title`} className="aq-committee__title">
        {title}
      </h2>
      <span className="aq-committee__count">{count}</span>
    </header>
  );
}

function affiliationLine(person) {
  return person.designation ? `${person.designation}, ${person.affiliation}` : person.affiliation;
}

function ChairCommittee({ committee }) {
  return (
    <section
      id={committee.id}
      className="aq-committee__section"
      aria-labelledby={`${committee.id}-title`}
    >
      <SectionHead
        id={committee.id}
        title={committee.title}
        count={plural(committee.people.length, 'member')}
      />
      <ul className="aq-committee__chairs">
        {committee.people.map((person, i) => (
          <li key={person.name} className="aq-committee__chair">
            <div className="aq-committee__chair-top">
              <span className="aq-committee__chair-idx" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <CountryTag country={person.country} />
            </div>
            <p className="aq-committee__chair-name">{person.name}</p>
            {person.designation && (
              <p className="aq-committee__chair-designation">{person.designation}</p>
            )}
            <p className="aq-committee__chair-aff">{person.affiliation}</p>
            {committee.showScopus && (
              <div className="aq-committee__chair-foot">
                <ScopusLink person={person} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function TrackChairs() {
  return (
    <section
      id={TRACK_SECTION.id}
      className="aq-committee__section"
      aria-labelledby={`${TRACK_SECTION.id}-title`}
    >
      <SectionHead
        id={TRACK_SECTION.id}
        title={TRACK_SECTION.title}
        count={TRACK_CHAIR_COUNT ? plural(TRACK_CHAIR_COUNT, 'chair') : 'To be announced'}
      />
      <p className="aq-committee__intro">
        Each of the {TRACKS.length} tracks has its own chairs, who run the desk review and write the
        meta-reviews for papers submitted to that track.
      </p>
      <ul className="aq-committee__tracks">
        {TRACKS.map((track) => (
          <li key={track.id} className="aq-committee__track">
            <span className="aq-committee__track-code">{track.code}</span>
            <h3 className="aq-committee__track-title">
              <a href={`/tracks#${track.id}`}>{track.title}</a>
            </h3>
            <div className="aq-committee__track-chairs">
              {track.chairs.length > 0 ? (
                <ul className="aq-committee__track-list">
                  {track.chairs.map((chair) => (
                    <li key={chair.name} className="aq-committee__track-chair">
                      <span className="aq-committee__person-body">
                        <span className="aq-committee__person-name">{chair.name}</span>
                        <span className="aq-committee__person-aff">{affiliationLine(chair)}</span>
                      </span>
                      <span className="aq-committee__track-meta">
                        <CountryTag country={chair.country} />
                        <ScopusLink person={chair} />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="aq-committee__tba">To be announced</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ListCommittee({ committee }) {
  const groups = [
    { key: 'international', label: 'International', people: committee.people.filter(isInternational) },
    {
      key: 'national',
      label: 'National',
      people: committee.people.filter((p) => !isInternational(p)),
    },
  ].filter((g) => g.people.length > 0);

  return (
    <section
      id={committee.id}
      className="aq-committee__section"
      aria-labelledby={`${committee.id}-title`}
    >
      <SectionHead
        id={committee.id}
        title={committee.title}
        count={plural(committee.people.length, 'member')}
      />
      {groups.map((group) => (
        <div key={group.key} className="aq-committee__group">
          <h3 className="aq-label aq-committee__group-title">
            {group.label}
            <span className="aq-committee__group-n">
              <span className="aq-sr-only">, </span>
              {group.people.length}
              <span className="aq-sr-only"> {group.people.length === 1 ? 'member' : 'members'}</span>
            </span>
          </h3>
          <ul className="aq-committee__list">
            {group.people.map((person, i) => (
              <li key={person.name} className="aq-committee__person">
                <span className="aq-committee__person-idx" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <span className="aq-committee__person-body">
                  <span className="aq-committee__person-name">{person.name}</span>
                  <span className="aq-committee__person-aff">{affiliationLine(person)}</span>
                </span>
                <CountryTag country={person.country} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function Committee() {
  useDocumentTitle('Committee');

  return (
    <>
      <PageHero
        eyebrow="Committee"
        title={`The people behind ${CONFERENCE_SHORT}`}
        lede={`An international, multi-institution committee leads the technical programme, peer review and organisation of ${CONFERENCE_SHORT}: ${STATS.members} members from ${STATS.institutions} institutions in ${STATS.countries} countries.`}
      />

      <div className="aq-committee">
        <div className="aq-container">
          <section className="aq-committee__overview" aria-label="Committee representation">
            <dl className="aq-committee__stats">
              {STAT_ITEMS.map((item) => (
                <div key={item.label} className="aq-committee__stat">
                  <dt className="aq-label">{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="aq-committee__countries">
              <p id="committee-countries" className="aq-label aq-committee__overview-label">
                By country
              </p>
              <ul className="aq-committee__country-list" aria-labelledby="committee-countries">
                {COUNTRIES.map(({ country, count }) => (
                  <li
                    key={country}
                    className={`aq-committee__country-chip${
                      country !== HOST_COUNTRY ? ' aq-committee__country-chip--intl' : ''
                    }`}
                  >
                    {country}
                    <span className="aq-committee__chip-n">
                      <span className="aq-sr-only">: </span>
                      {count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <nav className="aq-committee__jump" aria-labelledby="committee-jump">
              <p id="committee-jump" className="aq-label aq-committee__overview-label">
                Jump to
              </p>
              <ul className="aq-committee__chips">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a className="aq-committee__chip" href={`#${s.id}`}>
                      {s.short}
                      <span className="aq-committee__chip-n">
                        <span className="aq-sr-only">, </span>
                        {s.count > 0 ? s.count : 'TBA'}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          <p className="aq-committee__note">
            <strong>Scopus profile</strong> links a confirmed Scopus author record.{' '}
            <strong>Find on Scopus</strong> opens a Scopus author search by name.
          </p>

          {CHAIR_COMMITTEES.map((committee) => (
            <ChairCommittee key={committee.id} committee={committee} />
          ))}

          <TrackChairs />

          {LIST_COMMITTEES.map((committee) => (
            <ListCommittee key={committee.id} committee={committee} />
          ))}

          <section className="aq-committee__cta" aria-labelledby="committee-cta-title">
            <div className="aq-committee__cta-body">
              <p className="aq-label aq-committee__cta-eyebrow">Reviewers &amp; TPC</p>
              <h2 id="committee-cta-title" className="aq-committee__cta-title">
                Would you like to review for {CONFERENCE.acronym}?
              </h2>
              <p className="aq-committee__cta-text">
                We are growing the Technical Program Committee and reviewer pool for {CONFERENCE_SHORT}{' '}
                and especially welcome researchers from outside {HOST_COUNTRY} and from institutions not
                yet represented. Write to us with your research area and a link to your Scopus, ORCID or
                Google Scholar profile.
              </p>
            </div>
            <a className="aq-committee__cta-link" href={REVIEW_MAILTO}>
              <Mail aria-hidden="true" focusable="false" size={16} strokeWidth={2} />
              <span className="aq-sr-only">Email </span>
              {CONFERENCE.contact.email}
            </a>
          </section>
        </div>
      </div>
    </>
  );
}
