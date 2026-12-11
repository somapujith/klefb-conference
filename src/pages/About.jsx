import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CONFERENCE,
  CONFERENCE_DATES,
  CONFERENCE_SHORT,
  IEEE_STATUS,
  ORGANIZERS,
  REVIEW_PROCESS,
  formatDateRange,
} from '../data/conference';
import { TRACKS } from '../data/tracks';
import { EVENTS, HOST } from '../data/host';
import './About.css';

const SECTIONS = [
  { id: 'conference', label: 'The conference' },
  { id: 'organisers', label: 'Organisers & sponsors' },
  { id: 'host', label: 'Host institute' },
  { id: 'events', label: 'Tutorials & workshops' },
  { id: 'ieee', label: 'About IEEE' },
];

// What each sponsorship type means (IEEE proposal, para 4).
const SPONSORSHIP = {
  financial: {
    chip: 'Financial',
    term: 'Financial sponsor',
    definition: 'Meets the cost of the conference and its financial liability.',
  },
  technical: {
    chip: 'Technical',
    term: 'Technical co-sponsor',
    definition: 'Reviews technical quality. Carries no financial liability.',
  },
};

const ORGANIZER_CARDS = [
  ORGANIZERS.organizer,
  ORGANIZERS.parent,
  ORGANIZERS.technicalSponsor,
  ORGANIZERS.technicalSupport,
];

const TRACK_BY_CODE = Object.fromEntries(TRACKS.map((track) => [track.code, track]));

const EVENT_STATUS = {
  conducted: 'Conducted',
  upcoming: 'Upcoming',
};

// Newest first, so recently conducted events lead the list.
const EVENTS_BY_DATE = [...EVENTS].sort((a, b) => b.date.localeCompare(a.date));

function SectionHead({ index, eyebrow, id, title, children }) {
  return (
    <header className="aq-about-head">
      <p className="aq-label aq-about-head__eyebrow">
        <span className="aq-about-head__index">{index}</span>
        {eyebrow}
      </p>
      <h2 id={id} className="aq-about-head__title">
        {title}
      </h2>
      {children && <p className="aq-about-head__intro">{children}</p>}
    </header>
  );
}

function AddressLines({ lines }) {
  return (
    <address className="aq-about-address">
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </address>
  );
}

function TrackCodes({ codes }) {
  return (
    <ul className="aq-about-codes">
      {codes.map((code) => {
        const track = TRACK_BY_CODE[code];
        return (
          <li key={code}>
            {track ? (
              <a
                className="aq-about-code"
                href={`/tracks#${track.id}`}
                title={track.title}
                aria-label={`${code}: ${track.title}`}
              >
                {code}
              </a>
            ) : (
              <span className="aq-about-code">{code}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function NewTabLink({ href, children, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
      <span className="aq-sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function OrganiserCard({ org }) {
  const kind = SPONSORSHIP[org.sponsorship];
  return (
    <article className={`aq-about-org aq-about-org--${org.sponsorship}`}>
      <div className="aq-about-org__chips">
        <span className={`aq-about-chip aq-about-chip--${org.sponsorship}`}>
          {kind.chip}
          <span className="aq-sr-only"> sponsorship</span>
        </span>
        {org.status === 'pending' && (
          <span className="aq-about-chip aq-about-chip--pending">Applied — approval pending</span>
        )}
      </div>
      <p className="aq-label aq-about-org__role">{org.role}</p>
      <h3 className="aq-about-org__name">{org.name}</h3>
      <p className="aq-about-org__unit">{org.unit}</p>
      <AddressLines lines={org.address} />
      <p className="aq-about-org__detail">{org.detail}</p>
    </article>
  );
}

export function About() {
  useDocumentTitle('About');

  const { venue } = CONFERENCE;

  return (
    <div className="aq-about">
      <PageHero eyebrow="About" title={`About ${CONFERENCE_SHORT}`} lede={CONFERENCE.tagline}>
        <nav className="aq-about-toc" aria-label="On this page">
          <ul>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {/* The conference */}
      <section id="conference" className="aq-about-section" aria-labelledby="conference-title">
        <div className="aq-container">
          <SectionHead index="01" eyebrow="Overview" id="conference-title" title="The conference" />

          <div className="aq-about-overview">
            <div className="aq-about-overview__text">
              <p className="aq-about-overview__name">
                {CONFERENCE.name}
                <span>{CONFERENCE_SHORT}</span>
              </p>
              <p>
                {CONFERENCE_SHORT} is the {CONFERENCE.edition} edition of a research conference
                where artificial intelligence, quantum computing and security meet. It invites
                original work on making intelligent systems trustworthy, preparing computing and
                cryptography for the quantum era, and building systems that are secure by design.
              </p>
              <p>{CONFERENCE.modeNote}</p>
            </div>

            <dl className="aq-about-facts">
              <div>
                <dt>Edition</dt>
                <dd>{CONFERENCE.edition} edition</dd>
              </div>
              <div>
                <dt>Theme</dt>
                <dd>{CONFERENCE.theme}</dd>
              </div>
              <div>
                <dt>Dates</dt>
                <dd>
                  <time dateTime={CONFERENCE_DATES.date}>{formatDateRange(CONFERENCE_DATES)}</time>
                </dd>
              </div>
              <div>
                <dt>Mode</dt>
                <dd>{CONFERENCE.mode}</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>
                  {venue.name}, {venue.city}
                </dd>
              </div>
              <div>
                <dt>Peer review</dt>
                <dd>
                  {REVIEW_PROCESS.model}, at least {REVIEW_PROCESS.minReviewers} reviewers per paper
                </dd>
              </div>
            </dl>
          </div>

          <h3 className="aq-about-subhead">Tracks</h3>
          <ol className="aq-about-tracks">
            {TRACKS.map((track) => (
              <li key={track.id}>
                <a href={`/tracks#${track.id}`}>
                  <span className="aq-about-tracks__code">{track.code}</span>
                  <span className="aq-about-tracks__title">{track.title}</span>
                  <ArrowRight
                    className="aq-about-tracks__arrow"
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Organising & co-sponsoring institutes (IEEE proposal, para 4) */}
      <section id="organisers" className="aq-about-section" aria-labelledby="organisers-title">
        <div className="aq-container">
          <SectionHead
            index="02"
            eyebrow="Organisation"
            id="organisers-title"
            title="Organising & co-sponsoring institutes"
          >
            The institutions behind {CONFERENCE_SHORT}, with full postal addresses. Each is marked
            as a financial or a technical sponsor.
          </SectionHead>

          <div className="aq-about-legend">
            <p className="aq-label aq-about-legend__label">Key</p>
            <dl className="aq-about-legend__list">
              {Object.entries(SPONSORSHIP).map(([key, kind]) => (
                <div key={key} className="aq-about-legend__item">
                  <dt>
                    <span className={`aq-about-chip aq-about-chip--${key}`}>{kind.chip}</span>
                  </dt>
                  <dd>
                    <strong>{kind.term}</strong> — {kind.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="aq-about-orgs">
            {ORGANIZER_CARDS.map((org) => (
              <OrganiserCard key={org.name} org={org} />
            ))}
          </div>
        </div>
      </section>

      {/* Host institute (IEEE proposal, para 13) */}
      <section id="host" className="aq-about-section" aria-labelledby="host-title">
        <div className="aq-container">
          <SectionHead
            index="03"
            eyebrow="Host institute"
            id="host-title"
            title="Research strength & domain expertise"
          />

          <div className="aq-about-host">
            <figure className="aq-about-host__figure">
              <div className="aq-about-host__frame">
                <span className="aq-about-host__rail" aria-hidden="true">
                  {HOST.campus.short} / Host campus
                </span>
                <img
                  src={HOST.campus.image.src}
                  alt={HOST.campus.image.alt}
                  width={HOST.campus.image.width}
                  height={HOST.campus.image.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="aq-about-host__location">
                  <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
                  {venue.city}, {venue.country}
                </span>
              </div>
              <figcaption>{HOST.campus.name}</figcaption>
            </figure>

            <div className="aq-about-host__body">
              <img
                className="aq-about-host__logo"
                src={HOST.campus.logo.src}
                alt={HOST.campus.logo.alt}
                width={HOST.campus.logo.width}
                height={HOST.campus.logo.height}
                loading="lazy"
                decoding="async"
              />
              <p className="aq-about-host__name">
                {HOST.name}
                <span>{HOST.shortName}</span>
              </p>
              {HOST.summary.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="aq-about-host__text">
                  {paragraph}
                </p>
              ))}
              <dl className="aq-about-host__facts">
                <div>
                  <dt>Established</dt>
                  <dd>
                    {HOST.established} · {HOST.origin}
                  </dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{HOST.status}</dd>
                </div>
                <div>
                  <dt>Campus</dt>
                  <dd>
                    <AddressLines lines={HOST.campus.address} />
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <h3 className="aq-about-subhead">Teaching & research focus</h3>
          <p className="aq-about-subintro">
            The areas KLH faculty teach and research in, and the {CONFERENCE.acronym} tracks each
            one feeds.
          </p>
          <ul className="aq-about-focus">
            {HOST.focusAreas.map((area, i) => (
              <li key={area.title} className="aq-about-focus__item">
                <span className="aq-about-focus__index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h4 className="aq-about-focus__title">{area.title}</h4>
                <p className="aq-about-focus__detail">{area.detail}</p>
                <div className="aq-about-focus__tracks">
                  <span className="aq-label">Tracks</span>
                  <TrackCodes codes={area.tracks} />
                </div>
              </li>
            ))}
          </ul>

          <h3 className="aq-about-subhead">{HOST.ieeeBranch}</h3>
          <p className="aq-about-subintro">
            IEEE society chapters and the affinity group active on the KLH campus.
          </p>
          <ul className="aq-about-units">
            {HOST.ieeeUnits.map((unit) => (
              <li key={unit.short} className="aq-about-units__item">
                <img src={unit.logo} alt="" loading="lazy" decoding="async" />
                <p className="aq-about-units__name">
                  {unit.name}
                  <span>
                    {unit.kind} · {unit.short}
                  </span>
                </p>
                <p className="aq-about-units__detail">{unit.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tutorials, workshops & symposiums (IEEE proposal, para 13) */}
      <section id="events" className="aq-about-section" aria-labelledby="events-title">
        <div className="aq-container">
          <SectionHead
            index="04"
            eyebrow="Academic activity"
            id="events-title"
            title="Tutorials, workshops & symposiums"
          >
            Academic events at the host institute in the {CONFERENCE.acronym} subject areas, with
            the organising department and the tracks each one relates to.
          </SectionHead>

          {EVENTS_BY_DATE.length > 0 && (
            <div className="aq-about-table">
              <table className="aq-about-events">
                <caption>
                  Events at {HOST.campus.short} related to {CONFERENCE.acronym} tracks, newest first
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Event</th>
                    <th scope="col">Type</th>
                    <th scope="col">Date</th>
                    <th scope="col">Organised by</th>
                    <th scope="col">Track relevance</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {EVENTS_BY_DATE.map((event) => (
                    <tr key={event.id}>
                      <th scope="row" data-label="Event">
                        {event.url ? (
                          <NewTabLink className="aq-about-events__link" href={event.url}>
                            {event.title}
                          </NewTabLink>
                        ) : (
                          event.title
                        )}
                        {event.venue && (
                          <span className="aq-about-events__venue">{event.venue}</span>
                        )}
                      </th>
                      <td data-label="Type">{event.type}</td>
                      <td data-label="Date">
                        <time dateTime={event.date}>{formatDateRange(event)}</time>
                      </td>
                      <td data-label="Organised by">{event.organiser}</td>
                      <td data-label="Track relevance">
                        <TrackCodes codes={event.relevance} />
                      </td>
                      <td data-label="Status">
                        <span className={`aq-about-chip aq-about-chip--${event.status}`}>
                          {EVENT_STATUS[event.status] ?? event.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* About IEEE */}
      <section id="ieee" className="aq-about-section" aria-labelledby="ieee-title">
        <div className="aq-container aq-about-ieee">
          <SectionHead index="05" eyebrow="IEEE" id="ieee-title" title="About IEEE" />
          <div className="aq-about-ieee__body">
            <p>
              The Institute of Electrical and Electronics Engineers (IEEE) is the world’s largest
              technical professional organisation dedicated to advancing technology for humanity,
              with more than 400,000 members in over 160 countries.
            </p>
            <p>
              IEEE fosters technological innovation and excellence through its publications,
              conferences and standards, and supports the professional development of its members,
              volunteers and partners.
            </p>
            <p className="aq-about-status">
              <span className="aq-label">Status</span>
              {IEEE_STATUS.long}
            </p>
          </div>
        </div>
      </section>

      {/* Next steps */}
      <section className="aq-about-cta" aria-labelledby="about-cta-title">
        <div className="aq-container aq-about-cta__inner">
          <div>
            <h2 id="about-cta-title" className="aq-about-cta__title">
              Take part in {CONFERENCE_SHORT}
            </h2>
            <p className="aq-about-cta__text">
              Scope, submission guidelines and deadlines are in the call for papers.
            </p>
          </div>
          <div className="aq-about-cta__actions">
            <a className="aq-about-btn aq-about-btn--primary" href="/call-for-papers">
              Call for papers
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <a className="aq-about-btn" href="/committee">
              Committee
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
