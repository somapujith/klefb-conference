import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { IMPORTANT_DATES, dateStatus, formatDateRange } from '../../data/conference';
import './home.css';

function chipFor(item, status, isNext) {
  if (status === 'past') return { label: 'Passed', tone: 'past' };
  if (status === 'current') return { label: item.endDate ? 'In progress' : 'Today', tone: 'current' };
  if (isNext) return { label: 'Next', tone: 'next' };
  return { label: 'Upcoming', tone: 'upcoming' };
}

export function TimelineSection() {
  const [now] = useState(() => new Date());
  const statuses = IMPORTANT_DATES.map((item) => dateStatus(item, now));
  const nextIndex = statuses.indexOf('upcoming');

  return (
    <section className="aq-home-section" aria-labelledby="aq-home-dates-title">
      <div className="aq-container">
        <header className="aq-home-head">
          <div className="aq-home-head__main">
            <p className="aq-label aq-home-eyebrow">Timeline</p>
            <h2 id="aq-home-dates-title" className="aq-home-title">
              Important dates
            </h2>
          </div>
          <div className="aq-home-head__aside">
            <p>All dates are in Indian Standard Time (IST).</p>
            <a className="aq-home-link" href="/important-dates">
              All dates
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" focusable="false" />
            </a>
          </div>
        </header>

        <ol className="aq-home-dates">
          {IMPORTANT_DATES.map((item, index) => {
            const status = statuses[index];
            const chip = chipFor(item, status, index === nextIndex);
            return (
              <li
                key={item.id}
                className={`aq-home-date aq-home-date--${status}${item.id === 'conference' ? ' aq-home-date--conference' : ''}`}
              >
                <time className="aq-home-date__when" dateTime={item.date}>
                  {formatDateRange(item)}
                </time>
                <div className="aq-home-date__what">
                  <h3 className="aq-home-date__label">{item.label}</h3>
                  <p className="aq-home-date__detail">{item.detail}</p>
                </div>
                <span className={`aq-home-chip aq-home-chip--${chip.tone}`}>
                  <span className="aq-sr-only">Status: </span>
                  {chip.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
