import { useEffect, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CONFERENCE,
  CONFERENCE_DATES,
  CONFERENCE_SHORT,
  IMPORTANT_DATES,
  dateStatus,
  daysUntil,
  formatDateRange,
} from '../data/conference';
import './ImportantDates.css';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const STATUS_TEXT = { past: 'Passed', current: 'Now', upcoming: 'Upcoming', next: 'Next' };

/** Weekday of an ISO calendar date, independent of the visitor's time zone. */
function weekdayOf(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

function weekdaysOf(item) {
  return item.endDate ? `${weekdayOf(item.date)} – ${weekdayOf(item.endDate)}` : weekdayOf(item.date);
}

/** Current time, refreshed every `intervalMs`. */
function useNow(intervalMs) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs]);
  return now;
}

function Countdown({ now }) {
  const status = dateStatus(CONFERENCE_DATES, now);

  if (status !== 'upcoming') {
    return (
      <p className="aq-dates-count">
        <span className="aq-dates-count__text">
          {status === 'current' ? 'The conference is in progress.' : 'The conference has ended.'}
        </span>
      </p>
    );
  }

  const days = daysUntil(CONFERENCE_DATES, now);
  return (
    <p className="aq-dates-count">
      <span className="aq-dates-count__num">{days}</span>
      <span className="aq-dates-count__text">{days === 1 ? 'day' : 'days'} until the conference</span>
    </p>
  );
}

export function ImportantDates() {
  useDocumentTitle('Important Dates');
  const now = useNow(60_000);
  const nextId = IMPORTANT_DATES.find((d) => dateStatus(d, now) === 'upcoming')?.id;
  const venue = `${CONFERENCE.venue.name}, ${CONFERENCE.venue.city}`;

  return (
    <div className="aq-dates">
      <PageHero
        eyebrow="Important dates"
        title={`Key dates for ${CONFERENCE_SHORT}`}
        lede={`${CONFERENCE_SHORT} takes place in person on ${formatDateRange(CONFERENCE_DATES)} at ${venue}. Every milestone from the call for papers to the conference is listed below.`}
      >
        <Countdown now={now} />
      </PageHero>

      <div className="aq-container aq-dates__layout">
        <section className="aq-dates__main" aria-labelledby="aq-dates-timeline-title">
          <header className="aq-dates__head">
            <p className="aq-label aq-dates__eyebrow">Timeline</p>
            <h2 id="aq-dates-timeline-title" className="aq-dates__title">
              From call for papers to conference
            </h2>
          </header>

          <ol className="aq-dates-timeline" role="list">
            {IMPORTANT_DATES.map((item) => {
              const state = item.id === nextId ? 'next' : dateStatus(item, now);
              return (
                <li key={item.id} className={`aq-dates-item is-${state}`}>
                  <div className="aq-dates-item__when">
                    <time className="aq-dates-item__date" dateTime={item.date}>
                      {formatDateRange(item)}
                    </time>
                    <span className="aq-dates-item__weekday">{weekdaysOf(item)}</span>
                  </div>
                  <span className="aq-dates-item__node" aria-hidden="true" />
                  <div className="aq-dates-item__body">
                    <h3 className="aq-dates-item__label">{item.label}</h3>
                    <p className="aq-dates-item__detail">{item.detail}</p>
                  </div>
                  <span className={`aq-dates-chip aq-dates-chip--${state}`}>{STATUS_TEXT[state]}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="aq-dates__aside" aria-labelledby="aq-dates-plan-title">
          <h2 id="aq-dates-plan-title" className="aq-dates__aside-title">
            Before you submit
          </h2>
          <p className="aq-dates__tz">
            <Clock size={16} aria-hidden="true" />
            <span>All deadlines are 23:59 Indian Standard Time (UTC+05:30).</span>
          </p>
          <ul className="aq-dates__links">
            <li>
              <a className="aq-dates__link" href="/call-for-papers#submit">
                How to submit
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <span className="aq-dates__link-note">Paper format, review process and submission steps.</span>
            </li>
            <li>
              <a className="aq-dates__link" href="/registration">
                Registration
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <span className="aq-dates__link-note">
                At least one author of each accepted paper registers and presents in person.
              </span>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
