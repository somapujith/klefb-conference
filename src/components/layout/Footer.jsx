import { FOOTER_LINKS } from '../../constants/navigation';
import {
  CONFERENCE,
  CONFERENCE_DATES,
  CONFERENCE_SHORT,
  IEEE_STATUS,
  ORGANIZERS,
  formatDateRange,
} from '../../data/conference';
import './Footer.css';

const COPYRIGHT_YEAR = 2026;

const { organizer, technicalSponsor } = ORGANIZERS;
// "Koneru Lakshmaiah Education Foundation (KL Deemed to be University)" -> the foundation's name.
const FOUNDATION = organizer.name.replace(/\s*\(.*\)\s*$/, '');
const MODE = CONFERENCE.mode.replace('-', ' ');
const SPONSOR_PENDING = technicalSponsor.status === 'pending';
// Split so a narrow column breaks the address after "@", not mid-word.
const [EMAIL_USER, EMAIL_DOMAIN] = CONFERENCE.contact.email.split('@');

function LinkList({ links }) {
  return (
    <ul className="aq-footer__list">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="aq-footer__link">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="aq-footer">
      <div className="aq-container">
        <div className="aq-footer__grid">
          <section className="aq-footer__brand" aria-label={`About ${CONFERENCE_SHORT}`}>
            <span className="aq-footer__logo-panel">
              <img
                className="aq-footer__logo-klh"
                src="/images/klh-logo.png"
                alt="KLH — Koneru Lakshmaiah Education Foundation, Hyderabad"
                width="335"
                height="159"
                loading="lazy"
                decoding="async"
              />
              <img
                className="aq-footer__logo-aiqsec"
                src="/images/aiqsec-logo.png"
                alt={CONFERENCE.acronym}
                width="960"
                height="305"
                loading="lazy"
                decoding="async"
              />
            </span>
            <p className="aq-label aq-footer__kicker">{CONFERENCE_SHORT}</p>
            <p className="aq-footer__name">{CONFERENCE.name}</p>
            <p className="aq-footer__meta">
              {CONFERENCE.edition} edition · {formatDateRange(CONFERENCE_DATES)} · {MODE}
            </p>
          </section>

          <section className="aq-footer__org" aria-labelledby="aq-footer-organiser">
            <h2 id="aq-footer-organiser" className="aq-label aq-footer__heading">
              Organised by
            </h2>
            <p className="aq-footer__org-name">{organizer.name}</p>
            <p className="aq-footer__org-unit">{organizer.unit}</p>
            <address className="aq-footer__address">
              {organizer.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>

            <dl className="aq-footer__sponsors">
              <div>
                <dt>Financial sponsor</dt>
                <dd>{FOUNDATION}</dd>
              </div>
              <div>
                <dt>Technical co-sponsor{SPONSOR_PENDING ? ' (applied)' : ''}</dt>
                <dd>
                  {technicalSponsor.name}
                  <span className="aq-footer__sponsor-where">
                    {technicalSponsor.address.join(', ')}
                  </span>
                </dd>
              </div>
            </dl>
          </section>

          <nav className="aq-footer__col" aria-labelledby="aq-footer-conference">
            <h2 id="aq-footer-conference" className="aq-label aq-footer__heading">
              Conference
            </h2>
            <LinkList links={FOOTER_LINKS.conference} />
          </nav>

          <nav className="aq-footer__col" aria-labelledby="aq-footer-authors">
            <h2 id="aq-footer-authors" className="aq-label aq-footer__heading">
              For authors
            </h2>
            <LinkList links={FOOTER_LINKS.authors} />
            <p className="aq-footer__mail-label">Email</p>
            <a className="aq-footer__mail" href={`mailto:${CONFERENCE.contact.email}`}>
              {EMAIL_USER}@<wbr />
              {EMAIL_DOMAIN}
            </a>
          </nav>
        </div>

        <div className="aq-footer__base">
          <p>
            © {COPYRIGHT_YEAR} {FOUNDATION}. All rights reserved.
          </p>
          <p>{IEEE_STATUS.short}</p>
        </div>
      </div>
    </footer>
  );
}
