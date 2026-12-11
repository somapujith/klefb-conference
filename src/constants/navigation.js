// Site navigation. There is no router: App.jsx switches on window.location.pathname,
// so links are plain hrefs and the active link is worked out from the current path.

export const NAV_LINKS = [
  { href: '/', label: 'Home', testId: 'link-home' },
  { href: '/about', label: 'About', testId: 'link-about' },
  { href: '/call-for-papers', label: 'Call for Papers', testId: 'link-call-for-papers' },
  { href: '/tracks', label: 'Tracks', testId: 'link-tracks' },
  { href: '/committee', label: 'Committee', testId: 'link-committee' },
  { href: '/important-dates', label: 'Important Dates', testId: 'link-important-dates' },
  { href: '/registration', label: 'Registration', testId: 'link-registration' },
  { href: '/venue', label: 'Venue', testId: 'link-venue' },
  { href: '/contact', label: 'Contact', testId: 'link-contact' },
];

// Primary call to action in the header (desktop button, compact mobile button, menu panel).
export const SUBMIT_LINK = {
  href: '/call-for-papers#submit',
  label: 'Submit Paper',
  shortLabel: 'Submit',
  testId: 'button-submit-paper',
};

export const FOOTER_LINKS = {
  conference: [
    { href: '/about', label: 'About' },
    { href: '/tracks', label: 'Tracks' },
    { href: '/committee', label: 'Committee' },
    { href: '/important-dates', label: 'Important Dates' },
    { href: '/venue', label: 'Venue' },
    { href: '/sponsorship', label: 'Sponsorship' },
    { href: '/budget', label: 'Budget' },
  ],
  authors: [
    { href: '/call-for-papers', label: 'Call for Papers' },
    { href: '/call-for-papers#review', label: 'Review Process' },
    { href: '/registration', label: 'Registration' },
    { href: '/contact', label: 'Contact' },
  ],
};

// Paths that render the same page as a nav link.
const PATH_ALIASES = {
  '/index.html': '/',
  '/themes': '/tracks',
};

/** Strips a trailing slash and resolves aliases, so '/themes/' and '/tracks' compare equal. */
export function normalizePath(pathname) {
  const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return PATH_ALIASES[trimmed] ?? trimmed;
}

/** The current page's normalised path ('/' outside the browser). */
export function currentPath() {
  return typeof window === 'undefined' ? '/' : normalizePath(window.location.pathname);
}

/** True when `href` (ignoring any #fragment) points at the page being viewed. */
export function isActiveLink(href, pathname = currentPath()) {
  return normalizePath(href.split('#')[0] || '/') === pathname;
}
