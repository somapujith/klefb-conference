import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './secondary.css';

export function Speakers() {
  useDocumentTitle('Speakers');

  return (
    <div className="aq-sec">
      <PageHero
        eyebrow="Speakers"
        title="Keynote speakers"
        lede="Keynote and invited speakers will be announced once confirmed."
      >
        <a className="aq-sec__btn" href="/call-for-papers">
          Call for papers
          <ArrowRight aria-hidden="true" />
        </a>
        <a className="aq-sec__btn aq-sec__btn--ghost" href="/important-dates">
          Important dates
        </a>
      </PageHero>
    </div>
  );
}
