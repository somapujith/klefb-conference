import { MapPin, Mail, Building2, ExternalLink } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CONFERENCE,
  CONFERENCE_SHORT,
  ORGANIZERS,
  VENUE_ADDRESS_LINES,
} from '../data/conference';
import './secondary.css';

const { email } = CONFERENCE.contact;
const MAILTO = `mailto:${email}?subject=${encodeURIComponent(`${CONFERENCE_SHORT} enquiry`)}`;
const ADDRESS_QUERY = encodeURIComponent(VENUE_ADDRESS_LINES.join(', '));
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`;
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${ADDRESS_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export function Contact() {
  useDocumentTitle('Contact');

  return (
    <div className="aq-sec">
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        lede={`Questions about ${CONFERENCE_SHORT}? Write to the organising committee.`}
      >
        <a className="aq-sec__btn" href={MAILTO}>
          <Mail aria-hidden="true" />
          Email the committee
        </a>
      </PageHero>

      <section className="aq-sec__section" aria-labelledby="contact-details">
        <div className="aq-container aq-sec__split">
          {/* Contact information */}
          <div>
            <div className="aq-sec__head">
              <h2 id="contact-details" className="aq-sec__h2">
                Contact information
              </h2>
              <p className="aq-sec__intro">
                For paper submissions, registration, sponsorship and general enquiries.
              </p>
            </div>

            <ul className="aq-sec__facts">
              <li className="aq-sec__fact">
                <span className="aq-sec__icon" aria-hidden="true">
                  <Mail />
                </span>
                <div>
                  <span className="aq-label aq-sec__fact-label">Email</span>
                  <p className="aq-sec__fact-value">
                    <a className="aq-sec__link" href={MAILTO}>
                      {email}
                    </a>
                  </p>
                </div>
              </li>
              <li className="aq-sec__fact">
                <span className="aq-sec__icon" aria-hidden="true">
                  <MapPin />
                </span>
                <div>
                  <span className="aq-label aq-sec__fact-label">Venue address</span>
                  <address className="aq-sec__fact-value">
                    {VENUE_ADDRESS_LINES.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                  <p className="aq-sec__fact-hint">
                    <a className="aq-sec__link" href="/venue">
                      Venue and travel information
                    </a>
                  </p>
                </div>
              </li>
              <li className="aq-sec__fact">
                <span className="aq-sec__icon" aria-hidden="true">
                  <Building2 />
                </span>
                <div>
                  <span className="aq-label aq-sec__fact-label">Organised by</span>
                  <p className="aq-sec__fact-value">{ORGANIZERS.organizer.name}</p>
                  <p className="aq-sec__fact-hint">{ORGANIZERS.organizer.unit}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Map */}
          <div>
            <div className="aq-sec__map-head">
              <h2 className="aq-sec__h2">Location</h2>
              <a className="aq-sec__link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
                <ExternalLink aria-hidden="true" />
                <span className="aq-sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="aq-sec__map">
              <iframe
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                title={`Map of ${CONFERENCE.venue.name}`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
