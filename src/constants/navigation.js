// Site navigation. There is no router: App.jsx switches on window.location.pathname,
// so links are plain hrefs and the active link is worked out from the current path.

// Primary navigation. Items with `children` render as a dropdown on desktop and as a labelled
// group in the mobile menu; the rest are plain links. Home is the logo on desktop.
export const HOME_LINK = { href: '/', label: 'Home', testId: 'link-home' };

export const NAV_ITEMS = [
  {
    id: 'about',
    label: 'About',
    children: [
      { href: '/about', label: 'About AIQSEC', description: 'Theme, scope and format', testId: 'link-about' },
      {
        href: '/about#organisers',
        label: 'Organisers & sponsors',
        description: 'KLEF and IEEE Hyderabad Section',
        testId: 'link-organisers',
      },
      {
        href: '/sponsorship',
        label: 'Sponsorship',
        description: 'Current sponsors and sponsor tiers',
        testId: 'link-sponsorship',
      },
      { href: '/venue', label: 'Venue', description: 'KLH University, Hyderabad', testId: 'link-venue' },
    ],
  },
  {
    id: 'authors',
    label: 'Call for Papers',
    children: [
      {
        href: '/call-for-papers',
        label: 'Call for papers',
        description: 'Scope, paper format and policies',
        testId: 'link-call-for-papers',
      },
      { href: '/tracks', label: 'Tracks', description: 'Six tracks and their topics', testId: 'link-tracks' },
      {
        href: '/important-dates',
        label: 'Important dates',
        description: 'Deadlines and milestones',
        testId: 'link-important-dates',
      },
      {
        href: '/call-for-papers#review',
        label: 'Review & plagiarism policy',
        description: 'Double-blind review and similarity limits',
        testId: 'link-review',
      },
    ],
  },
  { href: '/committee', label: 'Committee', testId: 'link-committee' },
  { href: '/registration', label: 'Registration', testId: 'link-registration' },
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
  ],
  authors: [
    { href: '/call-for-papers', label: 'Call for Papers' },
    { href: '/call-for-papers#review', label: 'Review & Plagiarism Policy' },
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

/** aria-current for a menu link: only links to a whole page, so "/about#organisers" never doubles "/about". */
export function currentFor(href, pathname = currentPath()) {
  return !href.includes('#') && isActiveLink(href, pathname) ? 'page' : undefined;
}

/** True when the current page is one of a dropdown group's pages. */
export function isActiveGroup(item, pathname = currentPath()) {
  return item.children.some((child) => isActiveLink(child.href, pathname));
}
