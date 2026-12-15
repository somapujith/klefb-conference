import { ArrowRight, CircleCheck, Crown, Medal, Shield, Mail } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CONFERENCE, CONFERENCE_SHORT, IEEE_STATUS, ORGANIZERS } from '../data/conference';
import { HOST } from '../data/host';
import './secondary.css';

const { email } = CONFERENCE.contact;
const MAILTO = `mailto:${email}?subject=${encodeURIComponent(`Sponsorship enquiry: ${CONFERENCE_SHORT}`)}`;

// Same order and labels as the organiser cards on the About page.
const SPONSORS = [
  // Only the organiser has a logo here: IEEE does not permit its logo before co-sponsorship is approved.
  { org: ORGANIZERS.organizer, logo: HOST.campus.logo },
  { org: ORGANIZERS.parent },
  { org: ORGANIZERS.technicalSponsor },
  { org: ORGANIZERS.technicalSupport },
];

const SPONSORSHIP_LABELS = { financial: 'Financial', technical: 'Technical' };

// Tier prices as published by the organising committee (INR, plus 18% GST).
const TIERS = [
  {
    id: 'platinum',
    name: 'Platinum sponsor',
    icon: Crown,
    priceINR: '₹4,00,000',
    priceUSD: 'US$4,000',
    features: [
      '3 complimentary delegate passes',
      '10-minute presentation slot',
      'Acknowledgement during the inaugural and valedictory functions',
      'Two 3 m × 3 m complimentary exhibit booths at a prime location',
      'Prominent display of logo on all printed material, backdrop and website',
      'Company brochure included in the registration kit',
    ],
  },
  {
    id: 'gold',
    name: 'Gold sponsor',
    icon: Shield,
    priceINR: '₹1,50,000',
    priceUSD: 'US$1,500',
    features: [
      '2 complimentary delegate passes',
      '10-minute presentation slot in one of the breakaway sessions',
      'Acknowledgement during the valedictory function',
      'One 3 m × 3 m complimentary exhibit booth',
      'Prominent display of logo on all printed material, backdrop and website',
    ],
  },
  {
    id: 'silver',
    name: 'Silver sponsor',
    icon: Medal,
    priceINR: '₹80,000',
    priceUSD: 'US$900',
    features: [
      '1 complimentary delegate pass',
      '5-minute pre-recorded video slot in one of the breakaway sessions',
      'One 3 m × 2 m (L × D) complimentary exhibit booth',
      'Display of logo on all printed material, backdrop and website',
    ],
  },
];

export function Sponsorship() {
  useDocumentTitle('Sponsorship');

  return (
    <div className="aq-sec">
      <PageHero
        eyebrow="Sponsorship"
        title="Sponsors and sponsorship"
        lede={`The institutions behind ${CONFERENCE_SHORT}, and how your organisation can sponsor the conference and reach the researchers, faculty and industry delegates who attend in ${CONFERENCE.venue.city}, India.`}
      >
        <a className="aq-sec__btn" href={MAILTO}>
          <Mail aria-hidden="true" />
          Enquire about sponsorship
        </a>
      </PageHero>

      <section className="aq-sec__section" aria-labelledby="sponsorship-current">
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="sponsorship-current" className="aq-sec__h2">
              Organisers and sponsors
            </h2>
            <p className="aq-sec__intro">
              Each institution is marked by its type of sponsorship, financial or technical.{' '}
              <a className="aq-sec__link" href="/about#organisers">
                Full addresses
                <ArrowRight aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="aq-sec__grid aq-sec__grid--2">
            {SPONSORS.map(({ org, logo }) => (
              <article key={org.name} className="aq-sec__card">
                <div className="aq-sec__chips">
                  <span className={`aq-sec__chip aq-sec__chip--${org.sponsorship}`}>
                    {SPONSORSHIP_LABELS[org.sponsorship]}
                    <span className="aq-sr-only"> sponsorship</span>
                  </span>
                  {org.status === 'pending' && (
                    <span className="aq-sec__chip aq-sec__chip--pending">
                      Applied — approval pending
                    </span>
                  )}
                  {logo && (
                    <img src={logo.src} alt="" width={logo.width} height={logo.height} />
                  )}
                </div>
                <p className="aq-label aq-sec__fact-label">{org.role}</p>
                <h3 className="aq-sec__card-title">{org.name}</h3>
                <p className="aq-sec__card-text">{org.unit}</p>
                {org.status === 'pending' && (
                  <p className="aq-sec__card-text">{IEEE_STATUS.long}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="aq-sec__section aq-sec__section--sunken"
        aria-labelledby="sponsorship-tiers"
      >
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="sponsorship-tiers" className="aq-sec__h2">
              Sponsorship tiers
            </h2>
            <p className="aq-sec__intro">
              Three tiers of sponsorship and exhibitor opportunities. All prices are exclusive of
              18% GST.
            </p>
          </div>

          <div className="aq-sec__grid aq-sec__grid--3">
            {TIERS.map(({ id, name, icon: Icon, priceINR, priceUSD, features }) => (
              <article
                key={id}
                className={`aq-sec__tier aq-sec__tier--${id}`}
                aria-labelledby={`tier-${id}`}
              >
                <h3 id={`tier-${id}`} className="aq-sec__tier-name">
                  <Icon aria-hidden="true" />
                  {name}
                </h3>
                <p className="aq-sec__price">{priceINR}</p>
                <p className="aq-sec__price-meta">{priceUSD} + 18% GST</p>
                <ul className="aq-sec__checks">
                  {features.map((feature) => (
                    <li key={feature}>
                      <CircleCheck aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="aq-sec__fineprint">
            To discuss sponsorship or exhibiting, write to{' '}
            <a className="aq-sec__link" href={MAILTO}>
              {email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
