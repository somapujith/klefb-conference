import './PageHero.css';

/**
 * Standard top band for inner pages: eyebrow label, page title, lede and optional actions.
 * Usage: <PageHero eyebrow="Call for papers" title="Submit your research" lede="...">{actions}</PageHero>
 */
export function PageHero({ eyebrow, title, lede, children, id = 'page-title' }) {
  return (
    <section className="aq-page-hero" aria-labelledby={id}>
      <div className="aq-container aq-page-hero__inner">
        {eyebrow && <p className="aq-label aq-page-hero__eyebrow">{eyebrow}</p>}
        <h1 id={id} className="aq-page-hero__title">
          {title}
        </h1>
        {lede && <p className="aq-page-hero__lede">{lede}</p>}
        {children && <div className="aq-page-hero__actions">{children}</div>}
      </div>
    </section>
  );
}
