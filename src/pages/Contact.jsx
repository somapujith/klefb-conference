import { ArrowRight, MapPin, Mail, Building2, ExternalLink } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CONFERENCE,
  CONFERENCE_SHORT,
  ORGANIZERS,
  VENUE_ADDRESS_LINES,
} from '../data/conference';
import { COMMITTEES } from '../data/committee';
import './secondary.css';

const { email } = CONFERENCE.contact;
const MAILTO = `mailto:${email}?subject=${encodeURIComponent(`${CONFERENCE_SHORT} enquiry`)}`;
const ENQUIRIES = [
  'Paper submission and review',
  'Registration and fees',
  'Sponsorship and exhibiting',
  'General questions',
].map((label) => ({
  label,
  href: `mailto:${email}?subject=${encodeURIComponent(`${CONFERENCE_SHORT} enquiry: ${label}`)}`,
}));

const GENERAL_CHAIRS = COMMITTEES.find((c) => c.id === 'general');
const PAPER_CHAIRS = COMMITTEES.find((c) => c.id === 'tpc-publication');
const CONTACTS = [
  {
    title: GENERAL_CHAIRS.title,
    text: 'For the organisation of the conference.',
    people: GENERAL_CHAIRS.people.filter((p) => p.designation === 'Organising Chair'),
  },
  {
    title: PAPER_CHAIRS.title,
    text: 'For questions about papers.',
    people: PAPER_CHAIRS.people,
  },
];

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

      <section className="aq-sec__section" aria-labelledby="contact-people">
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="contact-people" className="aq-sec__h2">
              Who to contact
            </h2>
            <p className="aq-sec__intro">
              The chairs responsible for {CONFERENCE_SHORT}.{' '}
              <a className="aq-sec__link" href="/committee">
                Full committee
                <ArrowRight aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="aq-sec__grid aq-sec__grid--2">
            {CONTACTS.map(({ title, text, people }) => (
              <div key={title} className="aq-sec__card">
                <h3 className="aq-sec__card-title">{title}</h3>
                <p className="aq-sec__card-text">{text}</p>
                <ul className="aq-sec__facts">
                  {people.map((person) => (
                    <li key={person.name}>
                      <p className="aq-sec__fact-value">{person.name}</p>
                      <p className="aq-sec__fact-hint">{person.designation}</p>
                      <p className="aq-sec__fact-hint">{person.affiliation}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="aq-sec__section aq-sec__section--sunken"
        aria-labelledby="contact-enquiries"
      >
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="contact-enquiries" className="aq-sec__h2">
              Email by enquiry type
            </h2>
            <p className="aq-sec__intro">
              All enquiries reach the same address, {email}. Each link opens an email to it with the
              subject filled in.
            </p>
          </div>

          <ul className="aq-sec__quick">
            {ENQUIRIES.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>
                  {label}
                  <Mail aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <p className="aq-sec__fineprint">
            These pages may already answer your question:{' '}
            <a className="aq-sec__link" href="/call-for-papers">
              Call for papers
            </a>
            ,{' '}
            <a className="aq-sec__link" href="/registration">
              Registration
            </a>{' '}
            and{' '}
            <a className="aq-sec__link" href="/sponsorship">
              Sponsorship
            </a>
            .
          </p>
        </div>
      </section>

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
