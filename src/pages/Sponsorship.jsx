import { CircleCheck, Crown, Medal, Shield, Mail, Info } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CONFERENCE, CONFERENCE_SHORT, IEEE_STATUS, ORGANIZERS } from '../data/conference';
import './secondary.css';

const { email } = CONFERENCE.contact;
const MAILTO = `mailto:${email}?subject=${encodeURIComponent(`Sponsorship enquiry: ${CONFERENCE_SHORT}`)}`;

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
        title={`Partner with ${CONFERENCE_SHORT}`}
        lede={`On behalf of the organising committee, we invite organisations to sponsor ${CONFERENCE_SHORT} and reach the researchers, faculty and industry delegates who attend in ${CONFERENCE.venue.city}, India.`}
      >
        <a className="aq-sec__btn" href={MAILTO}>
          <Mail aria-hidden="true" />
          Enquire about sponsorship
        </a>
      </PageHero>

      <section className="aq-sec__section" aria-labelledby="sponsorship-tiers">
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

          <div className="aq-sec__note" role="note">
            <p className="aq-sec__note-title">
              <Info aria-hidden="true" />
              Organiser and sponsorship status
            </p>
            <p className="aq-sec__note-text">
              {ORGANIZERS.organizer.name} is the organiser and financial sponsor of{' '}
              {CONFERENCE_SHORT}. {IEEE_STATUS.long}
            </p>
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
