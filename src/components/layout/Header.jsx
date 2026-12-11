import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONFERENCE_SHORT } from '../../data/conference';
import {
  HOME_LINK,
  NAV_ITEMS,
  SUBMIT_LINK,
  currentFor,
  currentPath,
  isActiveGroup,
} from '../../constants/navigation';
import './Header.css';

// Desktop navigation appears at this width; keep in sync with Header.css.
const DESKTOP_QUERY = '(min-width: 1180px)';
// Grace period before a hover-opened dropdown closes, so the pointer can travel into it.
const HOVER_CLOSE_MS = 140;

function Wordmark({ isHome }) {
  return (
    <a
      href="/"
      className="aq-wordmark"
      aria-label={`${CONFERENCE_SHORT} – home`}
      aria-current={isHome ? 'page' : undefined}
      data-testid={HOME_LINK.testId}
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
        <img
          className="aq-wordmark__mascot"
          src="/images/aiqsec-logo.png"
          alt=""
          width="960"
          height="305"
          decoding="async"
        />
      </span>
    </a>
  );
}

/** Desktop dropdown: a disclosure button plus a panel of links with one-line descriptions. */
function NavGroup({ item, pathname, isOpen, onOpen, onClose, onToggle }) {
  const menuId = useId();
  const closeTimer = useRef(null);
  const hoverOpened = useRef(false);
  const active = isActiveGroup(item, pathname);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  useEffect(() => cancelClose, []);

  // Mouse users get hover-to-open; touch and pen rely on the button.
  const onPointerEnter = (event) => {
    if (event.pointerType !== 'mouse') return;
    cancelClose();
    if (!isOpen) hoverOpened.current = true;
    onOpen(item.id);
  };
  const onPointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return;
    cancelClose();
    hoverOpened.current = false;
    closeTimer.current = window.setTimeout(() => onClose(item.id), HOVER_CLOSE_MS);
  };
  // A click right after a hover-open should not snap the menu shut.
  const onClick = () => {
    if (hoverOpened.current) {
      hoverOpened.current = false;
      onOpen(item.id);
    } else {
      onToggle(item.id);
    }
  };
  // Tabbing out of the group closes it.
  const onBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) onClose(item.id);
  };

  return (
    <li
      className="aq-header__group"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
    >
      <button
        type="button"
        className="aq-header__link aq-header__trigger"
        aria-expanded={isOpen}
        aria-controls={menuId}
        data-active={active || undefined}
        data-testid={`menu-${item.id}`}
        onClick={onClick}
      >
        {item.label}
        <ChevronDown className="aq-header__chevron" size={15} strokeWidth={2} aria-hidden="true" />
      </button>
      <div id={menuId} className="aq-header__menu" data-open={isOpen} inert={!isOpen}>
        <ul className="aq-header__menu-list">
          {item.children.map((child) => (
            <li key={child.href}>
              <a
                href={child.href}
                className="aq-header__menu-link"
                aria-current={currentFor(child.href, pathname)}
                data-testid={child.testId}
                onClick={() => onClose(item.id)}
              >
                <span className="aq-header__menu-title">{child.label}</span>
                <span className="aq-header__menu-desc">{child.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Header() {
  const pathname = currentPath();
  const panelId = useId();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const [scrolled, setScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 8,
  );

  // Hairline-only at the top of the page; a soft shadow once content scrolls under the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Crossing the desktop breakpoint closes whichever menu belongs to the other layout.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      setOpen(false);
      setOpenGroup(null);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // While the mobile panel is open: Escape closes and returns focus to the toggle;
  // a press outside the header closes.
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

  // While a dropdown is open: Escape closes it and returns focus to its button;
  // a press outside the header closes it.
  useEffect(() => {
    if (!openGroup) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      const trigger = headerRef.current?.querySelector(`[data-testid="menu-${openGroup}"]`);
      setOpenGroup(null);
      trigger?.focus();
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpenGroup(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openGroup]);

  const close = () => setOpen(false);
  const openMenu = (id) => setOpenGroup(id);
  const closeMenu = (id) => setOpenGroup((current) => (current === id ? null : current));
  const toggleMenu = (id) => setOpenGroup((current) => (current === id ? null : id));

  const headerClass = ['aq-header', scrolled && 'is-scrolled', open && 'is-open']
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={headerClass}>
      <div className="aq-header__bar">
        <Wordmark isHome={pathname === '/'} />

        <nav className="aq-header__nav" aria-label="Primary">
          <ul className="aq-header__list">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <NavGroup
                  key={item.id}
                  item={item}
                  pathname={pathname}
                  isOpen={openGroup === item.id}
                  onOpen={openMenu}
                  onClose={closeMenu}
                  onToggle={toggleMenu}
                />
              ) : (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="aq-header__link"
                    aria-current={currentFor(item.href, pathname)}
                    data-testid={item.testId}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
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
            <li>
              <a
                href={HOME_LINK.href}
                className="aq-mobile-nav__link"
                aria-current={currentFor(HOME_LINK.href, pathname)}
                data-testid={`${HOME_LINK.testId}-mobile`}
                onClick={close}
              >
                {HOME_LINK.label}
              </a>
            </li>
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <li key={item.id} className="aq-mobile-nav__group">
                  <p className="aq-label aq-mobile-nav__group-label">{item.label}</p>
                  <ul className="aq-mobile-nav__sublist">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a
                          href={child.href}
                          className="aq-mobile-nav__link aq-mobile-nav__link--sub"
                          aria-current={currentFor(child.href, pathname)}
                          data-testid={`${child.testId}-mobile`}
                          onClick={close}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="aq-mobile-nav__link"
                    aria-current={currentFor(item.href, pathname)}
                    data-testid={`${item.testId}-mobile`}
                    onClick={close}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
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
