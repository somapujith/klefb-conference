import { HeroSection } from '../components/sections/HeroSection';
import { FeaturesSection } from '../components/sections/FeaturesSection';
import { TracksPreview } from '../components/sections/TracksPreview';
import { TimelineSection } from '../components/sections/TimelineSection';
import { OrganizersStrip } from '../components/sections/OrganizersStrip';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Section order: hero (dark), about (white), tracks (sunken), dates (white), organisers (sunken).
export function Home() {
  useDocumentTitle();
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <TracksPreview />
      <TimelineSection />
      <OrganizersStrip />
    </>
  );
}
