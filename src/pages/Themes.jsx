import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CONFERENCE } from '../data/conference';
import { TRACKS } from '../data/tracks';
import { scopusLink } from '../utils/scopus';
import './Themes.css';

// The three fields of the theme. Colours match the circles on the theme map.
const FIELDS = {
  ai: { name: 'Artificial Intelligence', short: 'AI' },
  quantum: { name: 'Quantum Computing', short: 'Quantum' },
  security: { name: 'Security', short: 'Security' },
};

// Where each track sits on the theme map (viewBox 0 0 440 456), and which fields it draws on.
const PLACEMENT = {
  ai: { x: 110, y: 151, fields: ['ai'], where: 'inside Artificial Intelligence only' },
  quantum: { x: 330, y: 151, fields: ['quantum'], where: 'inside Quantum Computing only' },
  security: { x: 220, y: 352, fields: ['security'], where: 'inside Security only' },
  crypto: {
    x: 296,
    y: 260,
    fields: ['quantum', 'security'],
    where: 'where Quantum Computing and Security overlap',
  },
  'ai-security': {
    x: 144,
    y: 260,
    fields: ['ai', 'security'],
    where: 'where Artificial Intelligence and Security overlap',
  },
  systems: {
    x: 220,
    y: 215,
    fields: ['ai', 'quantum', 'security'],
    where: 'at the centre, where all three overlap',
  },
};

const CIRCLE_R = 130;
const CIRCLES = [
  { id: 'ai', cx: 155, cy: 177, label: { x: 10, y: 26, anchor: 'start' } },
  { id: 'quantum', cx: 285, cy: 177, label: { x: 430, y: 26, anchor: 'end' } },
  { id: 'security', cx: 220, cy: 290, label: { x: 220, y: 446, anchor: 'middle' } },
];

const MAPPED_TRACKS = TRACKS.filter((track) => PLACEMENT[track.id]);

const MAP_DESCRIPTION = [
  'Diagram of three overlapping circles labelled Artificial Intelligence, Quantum Computing and Security.',
  ...MAPPED_TRACKS.map(
    (track) => `${track.code}, ${track.title}, sits ${PLACEMENT[track.id].where}.`,
  ),
].join(' ');

function FieldTags({ trackId }) {
  const fields = PLACEMENT[trackId]?.fields ?? [];
  if (fields.length === 0) return null;
  return (
    <span className="aq-tracks-fields">
      {fields.map((field, i) => (
        <span key={field} className="aq-tracks-fields__item">
          {i > 0 && <span className="aq-tracks-fields__sep">+</span>}
          <span className={`aq-tracks-fields__name aq-tracks-fields__name--${field}`}>
            {FIELDS[field].short}
          </span>
        </span>
      ))}
    </span>
  );
}

function ThemeMap() {
  return (
    <section id="theme-map" className="aq-tracks-map" aria-labelledby="aq-tracks-map-title">
      <div className="aq-container aq-tracks-map__inner">
        <header className="aq-tracks-map__head">
          <p className="aq-label aq-tracks-map__eyebrow">Theme map</p>
          <h2 id="aq-tracks-map-title" className="aq-tracks-map__title">
            Where each track sits
          </h2>
          <p className="aq-tracks-map__lede">
            The theme joins three fields. T1 to T3 cover each field on its own; T4 to T6 sit where
            the fields overlap.
          </p>
        </header>

        <figure className="aq-tracks-map__figure">
          <p id="aq-tracks-map-desc" className="aq-sr-only">
            {MAP_DESCRIPTION}
          </p>
          <svg
            className="aq-tracks-map__svg"
            viewBox="0 0 440 456"
            role="img"
            aria-labelledby="aq-tracks-map-desc"
          >
            {CIRCLES.map((c) => (
              <circle
                key={c.id}
                className={`aq-tracks-map__circle aq-tracks-map__circle--${c.id}`}
                cx={c.cx}
                cy={c.cy}
                r={CIRCLE_R}
              />
            ))}
            {CIRCLES.map((c) => (
              <text
                key={`${c.id}-label`}
                className={`aq-tracks-map__label aq-tracks-map__label--${c.id}`}
                x={c.label.x}
                y={c.label.y}
                textAnchor={c.label.anchor}
              >
                {FIELDS[c.id].name}
              </text>
            ))}
            {/* Pointer shortcuts only: the legend beside the map carries the same links for keyboard and screen-reader users. */}
            {MAPPED_TRACKS.map((track) => {
              const { x, y } = PLACEMENT[track.id];
              return (
                <a
                  key={track.id}
                  href={`#${track.id}`}
                  className="aq-tracks-map__code"
                  tabIndex={-1}
                >
                  <rect
                    className="aq-tracks-map__pill"
                    x={x - 24}
                    y={y - 15}
                    width="48"
                    height="30"
                    rx="6"
                  />
                  <text className="aq-tracks-map__code-text" x={x} y={y} dy="0.35em" textAnchor="middle">
                    {track.code}
                  </text>
                </a>
              );
            })}
          </svg>
        </figure>

        <ol className="aq-tracks-legend" aria-label="Tracks">
          {TRACKS.map((track) => (
            <li key={track.id} className="aq-tracks-legend__item">
              <a href={`#${track.id}`} className="aq-tracks-legend__link">
                <span className="aq-tracks-code">{track.code}</span>
                <span className="aq-tracks-legend__title">{track.title}</span>
                <FieldTags trackId={track.id} />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TrackChairs({ track }) {
  const headingId = `${track.id}-chairs`;
  const chairs = track.chairs ?? [];
  return (
    <div className="aq-tracks-chairs">
      <h3 id={headingId} className="aq-label aq-tracks-track__subhead">
        Track chairs
      </h3>
      {chairs.length === 0 ? (
        <p className="aq-tracks-chairs__tba">Track chairs to be announced</p>
      ) : (
        <ul className="aq-tracks-chairs__list" aria-labelledby={headingId}>
          {chairs.map((chair) => {
            const scopus = scopusLink(chair);
            return (
              <li key={chair.name} className="aq-tracks-chair">
                <p className="aq-tracks-chair__name">{chair.name}</p>
                {chair.affiliation && (
                  <p className="aq-tracks-chair__affiliation">{chair.affiliation}</p>
                )}
                {chair.country && <p className="aq-tracks-chair__country">{chair.country}</p>}
                <a
                  href={scopus.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`aq-tracks-chair__scopus${scopus.verified ? '' : ' aq-tracks-chair__scopus--search'}`}
                >
                  {scopus.label}
                  <span className="aq-sr-only"> for {chair.name} (opens in new tab)</span>
                  <ArrowUpRight aria-hidden="true" focusable="false" size={14} strokeWidth={2} />
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function TrackSection({ track }) {
  const titleId = `${track.id}-title`;
  const topicsId = `${track.id}-topics`;
  return (
    <section id={track.id} className="aq-tracks-track" aria-labelledby={titleId}>
      <div className="aq-container aq-tracks-track__inner">
        <div className="aq-tracks-track__intro">
          <p className="aq-tracks-track__meta">
            <span className="aq-tracks-code">{track.code}</span>
            <FieldTags trackId={track.id} />
          </p>
          <h2 id={titleId} className="aq-tracks-track__title">
            {track.title}
          </h2>
          <p className="aq-tracks-track__summary">{track.summary}</p>
          <TrackChairs track={track} />
        </div>

        <div className="aq-tracks-track__topics">
          <h3 id={topicsId} className="aq-label aq-tracks-track__subhead">
            Topics
          </h3>
          <ul className="aq-tracks-topics" aria-labelledby={topicsId}>
            {track.topics.map((topic) => (
              <li key={topic} className="aq-tracks-topics__item">
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Themes() {
  useDocumentTitle('Tracks');

  const email = CONFERENCE.contact.email;
  const allChairsNamed = TRACKS.every((track) => track.chairs.length > 0);

  return (
    <div className="aq-tracks">
      <PageHero
        eyebrow="Tracks"
        title="Six tracks, one theme"
        lede={
          allChairsNamed
            ? `${CONFERENCE.theme}. Each track is led by track chairs who are experts in its domain.`
            : `${CONFERENCE.theme}. Track chairs are listed with each track as they are confirmed.`
        }
      >
        <a href="/call-for-papers" className="aq-tracks-btn aq-tracks-btn--primary">
          Call for papers
          <ArrowRight aria-hidden="true" focusable="false" size={16} strokeWidth={2} />
        </a>
        <a href="/committee" className="aq-tracks-btn aq-tracks-btn--secondary">
          Committee
        </a>
      </PageHero>

      <ThemeMap />

      <div className="aq-tracks-list">
        {TRACKS.map((track) => (
          <TrackSection key={track.id} track={track} />
        ))}
      </div>

      <section className="aq-tracks-closing" aria-label="Help choosing a track">
        <div className="aq-container aq-tracks-closing__inner">
          <div className="aq-tracks-closing__copy">
            <p className="aq-tracks-closing__text">
              <strong>Not sure which track fits?</strong> Write to{' '}
              <a href={`mailto:${email}`} className="aq-tracks-closing__mail">
                {email}
              </a>
              .
            </p>
            <p className="aq-tracks-closing__note">
              Topics are indicative, not exhaustive. Work that spans tracks is welcome; choose the
              closest fit when you submit.
            </p>
          </div>
          <a href="/call-for-papers#format" className="aq-tracks-btn aq-tracks-btn--secondary">
            Paper format and submission
            <ArrowRight aria-hidden="true" focusable="false" size={16} strokeWidth={2} />
          </a>
        </div>
      </section>
    </div>
  );
}
