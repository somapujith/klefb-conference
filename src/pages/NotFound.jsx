import { ArrowRight, House } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CONFERENCE_SHORT } from '../data/conference';
import './secondary.css';

const QUICK_LINKS = [
  { href: '/call-for-papers', label: 'Call for papers' },
  { href: '/important-dates', label: 'Important dates' },
  { href: '/registration', label: 'Registration' },
  { href: '/venue', label: 'Venue' },
];

export function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <div className="aq-sec">
      <PageHero
        eyebrow="Error 404"
        title="Page not found"
        lede="The page you requested does not exist or has moved. Check the address, or continue from one of the pages below."
      >
        <a className="aq-sec__btn" href="/">
          <House aria-hidden="true" />
          Return to {CONFERENCE_SHORT}
        </a>
        <a className="aq-sec__btn aq-sec__btn--ghost" href="/contact">
          Contact the committee
        </a>
      </PageHero>

      <nav className="aq-sec__section aq-sec__section--tight-top" aria-label="Main pages">
        <div className="aq-container">
          <ul className="aq-sec__quick">
            {QUICK_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>
                  {label}
                  <ArrowRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
