import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, MapPin, Users } from 'lucide-react';
import {
  CONFERENCE,
  CONFERENCE_DATES,
  CONFERENCE_SHORT,
  IEEE_STATUS,
  ORGANIZERS,
  dateStatus,
  daysUntil,
  formatDateRange,
} from '../../data/conference';
import { TRACKS } from '../../data/tracks';
import './HeroSection.css';

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

const { venue, titleParts } = CONFERENCE;
// "KLH University, Bachupally–Bowrampet Campus" -> "KLH, Bachupally–Bowrampet" for the compact facts strip.
const CAMPUS_SHORT = venue.name.replace(/ University| Campus/g, '');
const CAMPUS_REGION = `${venue.city}, ${venue.state}, ${venue.country}`;
// "Koneru Lakshmaiah Education Foundation (KL Deemed to be University)" -> foundation name only.
const ORGANISER_NAME = ORGANIZERS.organizer.name.split(' (')[0];
const HOST_SHORT = `${venue.name.split(',')[0]} · ${venue.city}`;
const MODE_LABEL = CONFERENCE.mode.replace('-', ' ');
const TRACK_COUNT_WORD = NUMBER_WORDS[TRACKS.length] ?? String(TRACKS.length);

const iconProps = { size: 24, strokeWidth: 1.5, 'aria-hidden': true, focusable: false };

function CountdownStatus() {
  const [now, setNow] = useState(() => new Date());
  const status = dateStatus(CONFERENCE_DATES, now);

  useEffect(() => {
    if (status === 'past') return undefined;
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, [status]);

  let pill;
  let note;
  if (status === 'current') {
    pill = 'Happening now';
    note = `${CONFERENCE_SHORT} is in session in ${venue.city}`;
  } else if (status === 'past') {
    pill = 'Thank you for attending';
    note = `${CONFERENCE_SHORT} has concluded`;
  } else {
    const days = daysUntil(CONFERENCE_DATES, now);
    pill = `${days} ${days === 1 ? 'day' : 'days'} to go`;
    note = `Until ${CONFERENCE_SHORT} opens in ${venue.city}`;
  }

  return (
    <li className={`aq-hero__fact aq-hero__fact--status aq-hero__fact--${status}`}>
      <span className="aq-hero__status">{pill}</span>
      <span className="aq-hero__status-note">{note}</span>
    </li>
  );
}

export function HeroSection() {
  return (
    <section className="aq-hero" aria-labelledby="aq-hero-title">
      <div className="aq-hero__stage">
        <img
          className="aq-hero__photo"
          src="/images/klh-bachupally-campus.webp"
          alt={`The academic building and courtyard at ${venue.name}, ${venue.city}`}
          width="1672"
          height="941"
          fetchPriority="high"
          decoding="async"
        />
        <div className="aq-container aq-hero__inner">
          <div className="aq-hero__copy">
            <p className="aq-hero__edition">
              <span>{CONFERENCE_SHORT}</span>
              <span className="aq-hero__edition-tag">{CONFERENCE.edition} edition</span>
            </p>

            <h1 id="aq-hero-title" className="aq-hero__title" aria-label={CONFERENCE.name}>
              <span className="aq-hero__intro">{titleParts.intro}</span>
              {titleParts.lead}
              <br />
              <em>{titleParts.accent}</em>{'\u00a0'}&amp;
              <br />
              {titleParts.tail}
            </h1>

            <p className="aq-hero__tagline">{CONFERENCE.tagline}</p>

            <p className="aq-hero__host">
              Organised by {ORGANISER_NAME}
              <br />
              <strong>{HOST_SHORT}</strong>
            </p>

            <p className="aq-hero__ieee">{IEEE_STATUS.short}</p>

            <div className="aq-hero__actions">
              <a className="aq-hero__cta" href="/call-for-papers#submit">
                Submit your paper
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" focusable="false" />
              </a>
              <a className="aq-hero__explore" href="/tracks">
                Explore the {TRACK_COUNT_WORD} tracks
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" focusable="false" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="aq-hero__details">
        <ul className="aq-container aq-hero__facts" aria-label="Conference details">
          <li className="aq-hero__fact">
            <CalendarDays {...iconProps} />
            <div>
              <span className="aq-hero__fact-label">Conference dates</span>
              <strong className="aq-hero__fact-value">
                <time dateTime={CONFERENCE_DATES.date}>{formatDateRange(CONFERENCE_DATES)}</time>
              </strong>
            </div>
          </li>
          <li className="aq-hero__fact">
            <MapPin {...iconProps} />
            <div>
              <span className="aq-hero__fact-label">Host campus</span>
              <strong className="aq-hero__fact-value">{CAMPUS_SHORT}</strong>
              <span className="aq-hero__fact-note">{CAMPUS_REGION}</span>
            </div>
          </li>
          <li className="aq-hero__fact">
            <Users {...iconProps} />
            <div>
              <span className="aq-hero__fact-label">Mode</span>
              <strong className="aq-hero__fact-value">{MODE_LABEL}</strong>
              <span className="aq-hero__fact-note">Papers presented on site</span>
            </div>
          </li>
          <CountdownStatus />
        </ul>
      </div>
    </section>
  );
}
