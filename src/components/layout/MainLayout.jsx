import { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export function MainLayout({ children }) {
  // Pages render after the document loads, so the browser's own jump to a #fragment
  // (e.g. /call-for-papers#submit) can run before the target exists. Retry briefly.
  useEffect(() => {
    let id = window.location.hash.slice(1);
    if (!id) return undefined;
    try {
      id = decodeURIComponent(id);
    } catch {
      /* keep the raw id */
    }
    let frame = 0;
    let tries = 0;
    const seek = () => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView();
      else if (tries++ < 30) frame = requestAnimationFrame(seek);
    };
    frame = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="aq-shell">
      <a className="aq-skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="aq-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
