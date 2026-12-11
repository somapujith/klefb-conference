import {
  MapPin,
  CalendarDays,
  Users,
  Wifi,
  Coffee,
  ShieldCheck,
  BedDouble,
  Bus,
  Presentation,
  Plane,
  TrainFront,
  Car,
  ExternalLink,
} from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CONFERENCE,
  CONFERENCE_SHORT,
  CONFERENCE_DATES,
  VENUE_ADDRESS_LINES,
  formatDateRange,
} from '../data/conference';
import './secondary.css';

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  VENUE_ADDRESS_LINES.join(', '),
)}`;

const FACILITIES = [
  {
    icon: Presentation,
    title: 'Conference halls',
    description: 'Auditoriums and seminar halls for plenary talks and parallel paper sessions.',
  },
  {
    icon: Wifi,
    title: 'Campus Wi-Fi',
    description: 'Wireless internet access for delegates in the conference spaces.',
  },
  {
    icon: Coffee,
    title: 'Catering',
    description: 'On-campus dining spaces for refreshments and meals during the conference.',
  },
  {
    icon: ShieldCheck,
    title: 'Security',
    description: 'Campus security staff on duty around the clock.',
  },
  {
    icon: BedDouble,
    title: 'Accommodation nearby',
    description: 'Hotels across north-west Hyderabad are within driving distance of the campus.',
  },
  {
    icon: Bus,
    title: 'Local transport',
    description: 'Well connected by road, with app-based cabs and city buses serving the area.',
  },
];

const TRAVEL = [
  {
    icon: Plane,
    title: 'By air',
    points: [
      'Rajiv Gandhi International Airport (HYD), Shamshabad: about 2 hours by road.',
      'Direct flights from major Indian cities and international hubs.',
    ],
  },
  {
    icon: TrainFront,
    title: 'By rail and bus',
    points: [
      'Secunderabad Railway Station: about 1.5 hours by road.',
      'TGSRTC city buses serve the Bachupally area.',
    ],
  },
  {
    icon: Car,
    title: 'By road',
    points: [
      'Parking is available on campus.',
      'App-based and local cabs are widely available for city and inter-city travel.',
    ],
  },
];

const PLACES = [
  {
    title: 'Charminar',
    image: '/images/charminar_1779875241408.png',
    description: 'The sixteenth-century monument at the heart of the old city.',
  },
  {
    title: 'Golconda Fort',
    image: '/images/golconda_fort_1779875256483.png',
    description: 'A historic fortified citadel with panoramic views over the city.',
  },
  {
    title: 'Hussain Sagar Lake',
    image: '/images/hussain_sagar_1779875272909.png',
    description: 'A city-centre lake with the monolithic Buddha statue at its centre.',
  },
  {
    title: 'Ramoji Film City',
    image: '/images/ramoji_film_city_1779875298962.png',
    description: 'One of the largest integrated film studio complexes in the world.',
  },
  {
    title: 'Salar Jung Museum',
    image: '/images/salar_jung_1779875315942.png',
    description: 'One of India’s largest museums, with art and artefacts from across the world.',
  },
  {
    title: 'HITEC City',
    image: '/images/hitec_city_1779875334268.png',
    description: 'Hyderabad’s technology district and home to many global IT firms.',
  },
];

export function Venue() {
  useDocumentTitle('Venue');
  const dates = formatDateRange(CONFERENCE_DATES);

  return (
    <div className="aq-sec">
      <PageHero
        eyebrow="Venue"
        title="KLH University, Hyderabad"
        lede={`${CONFERENCE_SHORT} is an in-person conference, held at the Bachupally–Bowrampet campus of KLH University on ${dates}.`}
      >
        <a className="aq-sec__btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          Get directions
          <ExternalLink aria-hidden="true" />
          <span className="aq-sr-only">(opens in a new tab)</span>
        </a>
        <a className="aq-sec__btn aq-sec__btn--ghost" href="/important-dates">
          Important dates
        </a>
      </PageHero>

      {/* Venue spotlight */}
      <section className="aq-sec__section" aria-labelledby="venue-campus">
        <div className="aq-container aq-sec__split aq-sec__split--center">
          <div>
            <p className="aq-label aq-sec__eyebrow">The campus</p>
            <h2 id="venue-campus" className="aq-sec__h2">
              {CONFERENCE.venue.name}
            </h2>
            <div className="aq-sec__prose">
              <p>
                The campus sits in the education and industry corridor of north-west{' '}
                {CONFERENCE.venue.city}. Its auditoriums and seminar halls host the plenary
                talks and parallel paper sessions, with hotels, restaurants and city attractions
                within reach by road.
              </p>
            </div>

            <ul className="aq-sec__facts">
              <li className="aq-sec__fact">
                <span className="aq-sec__icon" aria-hidden="true">
                  <MapPin />
                </span>
                <div>
                  <span className="aq-label aq-sec__fact-label">Address</span>
                  <address className="aq-sec__fact-value">
                    {VENUE_ADDRESS_LINES.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </li>
              <li className="aq-sec__fact">
                <span className="aq-sec__icon" aria-hidden="true">
                  <CalendarDays />
                </span>
                <div>
                  <span className="aq-label aq-sec__fact-label">Dates</span>
                  <p className="aq-sec__fact-value">{dates}</p>
                </div>
              </li>
              <li className="aq-sec__fact">
                <span className="aq-sec__icon" aria-hidden="true">
                  <Users />
                </span>
                <div>
                  <span className="aq-label aq-sec__fact-label">Format</span>
                  <p className="aq-sec__fact-value">{CONFERENCE.mode}</p>
                </div>
              </li>
            </ul>

            <div className="aq-sec__note" role="note">
              <p className="aq-sec__note-title">In-person conference</p>
              <p className="aq-sec__note-text">{CONFERENCE.modeNote}</p>
            </div>
          </div>

          <figure className="aq-sec__photo">
            <img
              src="/images/klh-bachupally-campus.webp"
              alt="Academic block at the KLH University Bachupally–Bowrampet campus, Hyderabad"
              width="1672"
              height="941"
              decoding="async"
            />
            <figcaption>{CONFERENCE.venue.name}</figcaption>
          </figure>
        </div>
      </section>

      {/* Facilities */}
      <section className="aq-sec__section aq-sec__section--sunken" aria-labelledby="venue-facilities">
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="venue-facilities" className="aq-sec__h2">
              Facilities
            </h2>
            <p className="aq-sec__intro">What delegates can expect on campus.</p>
          </div>
          <div className="aq-sec__grid aq-sec__grid--3">
            {FACILITIES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="aq-sec__card">
                <span className="aq-sec__icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3 className="aq-sec__card-title">{title}</h3>
                <p className="aq-sec__card-text">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting there */}
      <section className="aq-sec__section" aria-labelledby="venue-travel">
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="venue-travel" className="aq-sec__h2">
              Getting there
            </h2>
            <p className="aq-sec__intro">
              Travel times are approximate and depend on traffic.{' '}
              <a className="aq-sec__link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Open the campus in Google Maps
                <ExternalLink aria-hidden="true" />
                <span className="aq-sr-only">(opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div className="aq-sec__grid aq-sec__grid--3">
            {TRAVEL.map(({ icon: Icon, title, points }) => (
              <div key={title} className="aq-sec__card">
                <span className="aq-sec__icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3 className="aq-sec__card-title">{title}</h3>
                <ul className="aq-sec__list">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Hyderabad */}
      <section className="aq-sec__section aq-sec__section--sunken" aria-labelledby="venue-explore">
        <div className="aq-container">
          <div className="aq-sec__head">
            <h2 id="venue-explore" className="aq-sec__h2">
              Explore {CONFERENCE.venue.city}
            </h2>
            <p className="aq-sec__intro">Places to visit during your stay.</p>
          </div>
          <div className="aq-sec__grid aq-sec__grid--3">
            {PLACES.map((place) => (
              <article key={place.title} className="aq-sec__place">
                <img
                  src={place.image}
                  alt={place.title}
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
                <div className="aq-sec__place-body">
                  <h3 className="aq-sec__card-title">{place.title}</h3>
                  <p className="aq-sec__card-text">{place.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
