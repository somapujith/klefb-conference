import { useEffect, useId, useRef, useState } from 'react';
import { CONFERENCE, CONFERENCE_SHORT } from '../../data/conference';
import { NAV_LINKS, SUBMIT_LINK, currentPath, isActiveLink } from '../../constants/navigation';
import './Header.css';

// Desktop navigation appears at this width; keep in sync with Header.css.
const DESKTOP_QUERY = '(min-width: 1180px)';

/** "Artificial Intelligence," -> "AI" */
function initials(text) {
  return text
    .replace(/[^A-Za-z\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join('');
}

// "Intl. Conference on AI, / Quantum Computing & Security", built from the official title
// and set on two lines so it locks up under "AIQSEC 2028".
const { titleParts } = CONFERENCE;
const SHORT_TITLE = [
  `${titleParts.intro.replace(/^International\b/, 'Intl.')} ${initials(titleParts.lead)},`,
  `${titleParts.accent} & ${titleParts.tail}`,
];

// On desktop the wordmark is the home link (as on the reference site), which leaves room
// for the other eight links at 1180px. The mobile menu lists Home explicitly.
const DESKTOP_LINKS = NAV_LINKS.filter((link) => link.href !== '/');

function Wordmark({ isHome }) {
  return (
    <a
      href="/"
      className="aq-wordmark"
      aria-label={`${CONFERENCE_SHORT} – home`}
      aria-current={isHome ? 'page' : undefined}
      data-testid="link-home"
    >
      <span className="aq-wordmark__logo-panel" aria-hidden="true">
        <img
          className="aq-wordmark__logo"
          src="/images/klh-logo.png"
          alt=""
          width="335"
          height="159"
          decoding="async"
        />
      </span>
      <span className="aq-wordmark__brand" aria-hidden="true">
        <span className="aq-wordmark__title">
          {CONFERENCE.acronym} <span className="aq-wordmark__year">{CONFERENCE.year}</span>
        </span>
        <span className="aq-wordmark__sub">
          <span>{SHORT_TITLE[0]}</span> <span>{SHORT_TITLE[1]}</span>
        </span>
      </span>
    </a>
  );
}

export function Header() {
  const pathname = currentPath();
  const panelId = useId();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 8,
  );

  // Hairline-only at the top of the page; a soft shadow once content scrolls under the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Widening the window to the desktop layout hides the panel, so drop the open state too.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // While open: Escape closes and returns focus to the toggle; a press outside the header closes.
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  const headerClass = ['aq-header', scrolled && 'is-scrolled', open && 'is-open']
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={headerClass}>
      <div className="aq-header__bar">
        <Wordmark isHome={pathname === '/'} />

        <nav className="aq-header__nav" aria-label="Primary">
          <ul className="aq-header__list">
            {DESKTOP_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="aq-header__link"
                  aria-current={isActiveLink(link.href, pathname) ? 'page' : undefined}
                  data-testid={link.testId}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={SUBMIT_LINK.href} className="aq-header__cta" data-testid={SUBMIT_LINK.testId}>
            {SUBMIT_LINK.label}
          </a>
        </nav>

        <div className="aq-header__tools">
          <a
            href={SUBMIT_LINK.href}
            className="aq-header__cta aq-header__cta--compact"
            aria-label={SUBMIT_LINK.label}
            data-testid={`${SUBMIT_LINK.testId}-compact`}
          >
            {SUBMIT_LINK.shortLabel}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="aq-header__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label="Menu"
            data-testid="button-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="aq-header__toggle-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id={panelId} className="aq-mobile-nav" data-open={open} inert={!open}>
        <nav className="aq-mobile-nav__inner" aria-label="Primary (menu)">
          <ul className="aq-mobile-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="aq-mobile-nav__link"
                  aria-current={isActiveLink(link.href, pathname) ? 'page' : undefined}
                  data-testid={`${link.testId}-mobile`}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={SUBMIT_LINK.href}
            className="aq-header__cta aq-mobile-nav__cta"
            data-testid={`${SUBMIT_LINK.testId}-mobile`}
            onClick={close}
          >
            {SUBMIT_LINK.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
