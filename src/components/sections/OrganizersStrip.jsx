import { ArrowRight, MapPin } from 'lucide-react';
import { ORGANIZERS } from '../../data/conference';
import './home.css';

const ENTRIES = [
  {
    key: 'organizer',
    org: ORGANIZERS.organizer,
    chip: 'Organiser · Financial sponsor',
    tone: 'financial',
    logo: { src: '/images/klh-logo.png', width: 335, height: 159 },
  },
  {
    key: 'technicalSponsor',
    org: ORGANIZERS.technicalSponsor,
    chip: 'Technical co-sponsor · applied',
    tone: 'pending',
    // No IEEE logo until technical co-sponsorship is approved: IEEE does not permit its logo before then.
  },
  {
    key: 'technicalSupport',
    org: ORGANIZERS.technicalSupport,
    chip: 'Technical association',
    tone: 'neutral',
  },
];

export function OrganizersStrip() {
  return (
    <section className="aq-home-section aq-home-section--sunken" aria-labelledby="aq-home-orgs-title">
      <div className="aq-container">
        <header className="aq-home-head">
          <div className="aq-home-head__main">
            <p className="aq-label aq-home-eyebrow">Organisers &amp; sponsors</p>
            <h2 id="aq-home-orgs-title" className="aq-home-title">
              Organised &amp; sponsored by
            </h2>
          </div>
          <div className="aq-home-head__aside">
            <a className="aq-home-link" href="/about#organisers">
              Full addresses
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" focusable="false" />
            </a>
          </div>
        </header>

        <ul className="aq-home-orgs">
          {ENTRIES.map(({ key, org, chip, tone, logo }) => (
            <li className="aq-home-org" key={key}>
              <div className="aq-home-org__top">
                <span className={`aq-home-role aq-home-role--${tone}`}>{chip}</span>
                {logo && (
                  <img
                    className="aq-home-org__logo"
                    src={logo.src}
                    alt=""
                    width={logo.width}
                    height={logo.height}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <h3 className="aq-home-org__name">{org.name}</h3>
              <p className="aq-home-org__unit">{org.unit}</p>
              <p className="aq-home-org__place">
                <MapPin size={14} strokeWidth={1.75} aria-hidden="true" focusable="false" />
                <span>{org.address[org.address.length - 1]}</span>
              </p>
              <p className="aq-home-org__detail">{org.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
