import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  ExternalLink,
  Lock,
  Mail,
  ScanText,
  ShieldCheck,
} from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  CONFERENCE,
  CONFERENCE_DATES,
  CONFERENCE_SHORT,
  IEEE_STATUS,
  IMPORTANT_DATES,
  REVIEW_PROCESS,
  SUBMISSION_URL,
  dateStatus,
  formatDateRange,
} from '../data/conference';
import { TRACKS } from '../data/tracks';
import './CallForPapers.css';

const IEEE_TEMPLATES_URL = 'https://www.ieee.org/conferences/publishing/templates.html';

const SECTIONS = [
  { id: 'scope', label: 'Scope' },
  { id: 'tracks', label: 'Tracks' },
  { id: 'format', label: 'Paper format' },
  { id: 'review', label: 'Review & plagiarism' },
  { id: 'dates', label: 'Important dates' },
  { id: 'policies', label: 'Policies' },
  { id: 'submit', label: 'How to submit' },
];
const SECTION_IDS = SECTIONS.map((s) => s.id);

const dateById = (id) => IMPORTANT_DATES.find((d) => d.id === id);
const CFP_OPENS = dateById('cfp');
const SUBMISSION_DEADLINE = dateById('submission');
const CAMERA_READY = dateById('camera-ready');

const STATUS_TEXT = { past: 'Passed', current: 'Now', upcoming: 'Upcoming', next: 'Next' };

// Review pipeline: number each step within its kind (Tier 1, 2, 3) and group consecutive kinds.
const GATE_ICONS = { plagiarism: ScanText, ai: ShieldCheck };
const GROUP_LABELS = { check: 'Screening', tier: 'Peer review' };
const PIPELINE = REVIEW_PROCESS.steps.map((step, i, all) => ({
  ...step,
  number: all.slice(0, i + 1).filter((s) => s.kind === step.kind).length,
}));
const PIPELINE_GROUPS = PIPELINE.reduce((groups, step) => {
  const last = groups[groups.length - 1];
  if (last && last.kind === step.kind) last.span += 1;
  else groups.push({ kind: step.kind, span: 1 });
  return groups;
}, []);

const pad2 = (n) => String(n).padStart(2, '0');

/** Smooth-scroll to an in-page section, move focus to it and keep the URL hash in sync. */
function goToSection(event, id) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  target.focus({ preventScroll: true });
  window.history.replaceState(window.history.state, '', `#${id}`);
}

/** Id of the section crossing a band near the top of the viewport. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function ContentsRail({ activeId }) {
  const listRef = useRef(null);

  // On small screens the list is a horizontal chip row: keep the active chip in view.
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const link = list.querySelector('[aria-current="true"]');
    if (!link) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      left: link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [activeId]);

  return (
    <aside className="aq-cfp-toc">
      <nav aria-label="On this page">
        <p className="aq-label aq-cfp-toc__title">On this page</p>
        <ul className="aq-cfp-toc__list" ref={listRef}>
          {SECTIONS.map((s, i) => (
            <li key={s.id}>
              <a
                className="aq-cfp-toc__link"
                href={`#${s.id}`}
                aria-current={activeId === s.id ? 'true' : undefined}
                onClick={(e) => goToSection(e, s.id)}
              >
                <span className="aq-cfp-toc__num" aria-hidden="true">
                  {pad2(i + 1)}
                </span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <dl className="aq-cfp-toc__meta">
        <div>
          <dt className="aq-label">Paper deadline</dt>
          <dd>
            <time dateTime={SUBMISSION_DEADLINE.date}>{formatDateRange(SUBMISSION_DEADLINE)}</time>
          </dd>
        </div>
        <div>
          <dt className="aq-label">Conference</dt>
          <dd>
            <time dateTime={CONFERENCE_DATES.date}>{formatDateRange(CONFERENCE_DATES)}</time>
          </dd>
        </div>
      </dl>
    </aside>
  );
}

function Section({ id, title, lede, titleClassName, children }) {
  const index = SECTION_IDS.indexOf(id);
  return (
    <section id={id} className="aq-cfp-sec" aria-labelledby={`${id}-title`} tabIndex={-1}>
      <header className="aq-cfp-sec__head">
        <p className="aq-label aq-cfp-sec__eyebrow">
          <span className="aq-cfp-sec__num">{pad2(index + 1)}</span>
          {SECTIONS[index].label}
        </p>
        <h2 id={`${id}-title`} className={`aq-cfp-sec__title ${titleClassName ?? ''}`.trim()}>
          {title}
        </h2>
        {lede && <p className="aq-cfp-sec__lede">{lede}</p>}
      </header>
      {children}
    </section>
  );
}

function ScopeSection() {
  const facts = [
    { label: 'Edition', value: `${CONFERENCE.edition} edition` },
    { label: 'Format', value: `${CONFERENCE.mode}, ${CONFERENCE.venue.city}` },
    { label: 'Dates', value: formatDateRange(CONFERENCE_DATES), mono: true },
    { label: 'Tracks', value: `${TRACKS.length} tracks` },
    { label: 'Review', value: `${REVIEW_PROCESS.model}, ≥ ${REVIEW_PROCESS.minReviewers} reviewers` },
  ];

  return (
    <Section id="scope" title={CONFERENCE.theme} titleClassName="aq-cfp-sec__title--statement">
      <div className="aq-cfp-prose">
        <p>
          {CONFERENCE_SHORT} is the {CONFERENCE.edition} edition of the {CONFERENCE.name}. It is held in
          person at {CONFERENCE.venue.name}, {CONFERENCE.venue.city}, on {formatDateRange(CONFERENCE_DATES)}.
        </p>
        <p>
          We invite original research from academics, doctoral and postgraduate students, and industry and
          government practitioners working on artificial intelligence, quantum computing and security, and
          especially on the problems where these fields meet: making AI systems robust and accountable,
          preparing cryptography for quantum computers, and using intelligent systems to defend critical
          infrastructure.
        </p>
      </div>
      <dl className="aq-cfp-facts">
        {facts.map((f) => (
          <div key={f.label} className="aq-cfp-facts__item">
            <dt className="aq-label">{f.label}</dt>
            <dd className={f.mono ? 'aq-cfp-mono' : undefined}>{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function TracksSection() {
  const allChairsNamed = TRACKS.every((track) => track.chairs.length > 0);

  return (
    <Section
      id="tracks"
      title="Tracks aligned with the conference theme"
      lede={`Every paper is submitted to one of ${TRACKS.length} tracks, each covering one part of the theme. Pick the track closest to your main contribution.`}
    >
      <ul className="aq-cfp-tracks">
        {TRACKS.map((track) => {
          const shown = track.topics.slice(0, 3);
          const more = track.topics.length - shown.length;
          return (
            <li key={track.id} className="aq-cfp-track">
              <div className="aq-cfp-track__top">
                <span className="aq-cfp-track__code">{track.code}</span>
                <ArrowUpRight className="aq-cfp-track__arrow" size={18} aria-hidden="true" />
              </div>
              <h3 className="aq-cfp-track__title">
                <a className="aq-cfp-track__link" href={`/tracks#${track.id}`}>
                  {track.title}
                </a>
              </h3>
              <p className="aq-cfp-track__summary">{track.summary}</p>
              <ul className="aq-cfp-track__topics" aria-label={`Example topics for ${track.code}`}>
                {shown.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              {more > 0 && <p className="aq-cfp-track__more">+{more} more topics</p>}
            </li>
          );
        })}
      </ul>
      <p className="aq-cfp-note">
        {allChairsNamed ? 'Each track is led by domain-expert track chairs — see the' : 'Track chairs are listed on the'}{' '}
        <a className="aq-cfp-a" href="/tracks">
          Tracks page
        </a>
        {allChairsNamed ? '.' : ' as they are confirmed.'}
      </p>
    </Section>
  );
}

function FormatSection() {
  const specs = [
    { value: '6', label: 'pages maximum, including references' },
    { value: '+2', label: 'extra pages allowed, for a fee' },
    { value: 'PDF', label: 'file format' },
    { value: 'English', label: 'language' },
  ];

  return (
    <Section
      id="format"
      title="Preparing your manuscript"
      lede="Papers that do not follow these rules are desk-rejected at Tier 1, before peer review."
    >
      <dl className="aq-cfp-specs">
        {specs.map((s) => (
          <div key={s.label} className="aq-cfp-specs__item">
            <dt className="aq-label">{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="aq-cfp-guide">
        <div>
          <h3 className="aq-cfp-guide__title">Template and length</h3>
          <ul className="aq-cfp-list">
            <li>
              Use the IEEE conference template: two columns, US Letter or A4.{' '}
              <a className="aq-cfp-a aq-cfp-ext" href={IEEE_TEMPLATES_URL} target="_blank" rel="noopener noreferrer">
                IEEE conference templates
                <ExternalLink size={13} aria-hidden="true" />
                <span className="aq-sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>At most 6 pages, including references. Up to 2 extra pages are allowed for an additional fee.</li>
            <li>Write in English and submit a single PDF file.</li>
          </ul>
        </div>

        <div>
          <h3 className="aq-cfp-guide__title">Anonymising for double-blind review</h3>
          <ul className="aq-cfp-list">
            <li>Remove all author names and affiliations, from the paper and from the PDF’s document properties.</li>
            <li>Leave out acknowledgments, funding notes and links that would identify you.</li>
            <li>
              Cite your own earlier work in the third person (“Rao et al. [4] showed…”), never as “our previous
              work”.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="aq-cfp-guide__title">Camera-ready and AI disclosure</h3>
          <ul className="aq-cfp-list">
            <li>After acceptance, restore author details and address the reviewers’ comments.</li>
            <li>The camera-ready PDF must pass IEEE PDF eXpress before it can go into the proceedings.</li>
            <li>
              Disclose any AI-generated content in the acknowledgments, naming the tool and the sections where it
              was used.
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function ReviewPipeline() {
  const { minReviewers } = REVIEW_PROCESS;
  return (
    <div className="aq-cfp-pipeline">
      <div className="aq-cfp-pipeline__groups" aria-hidden="true">
        {PIPELINE_GROUPS.map((g, i) => (
          <span
            key={`${g.kind}-${i}`}
            className={`aq-label aq-cfp-pipeline__group aq-cfp-pipeline__group--${g.kind}`}
            style={{ gridColumn: `span ${g.span}` }}
          >
            {GROUP_LABELS[g.kind]}
          </span>
        ))}
      </div>
      <ol className="aq-cfp-pipeline__list" role="list">
        {PIPELINE.map((step, i) => {
          const Icon = GATE_ICONS[step.id] ?? ShieldCheck;
          return (
            <li key={step.id} className={`aq-cfp-step aq-cfp-step--${step.kind}`}>
              <div className="aq-cfp-step__marker">
                {step.kind === 'check' ? (
                  <span className="aq-cfp-step__node aq-cfp-step__node--gate">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                ) : (
                  <span className="aq-cfp-step__node aq-cfp-step__node--tier" aria-hidden="true">
                    {step.number}
                  </span>
                )}
                {i < PIPELINE.length - 1 && <span className="aq-cfp-step__rail" aria-hidden="true" />}
              </div>
              <div className="aq-cfp-step__body">
                <p className="aq-label aq-cfp-step__label">{step.label}</p>
                <h3 className="aq-cfp-step__title">{step.title}</h3>
                <p className="aq-cfp-step__detail">{step.detail}</p>
                {step.id === 'tier-2' && (
                  <p className="aq-cfp-step__reviewers">
                    <span className="aq-cfp-step__dots" aria-hidden="true">
                      {Array.from({ length: minReviewers }, (_, k) => (
                        <span key={k} />
                      ))}
                    </span>
                    <span>
                      <span aria-hidden="true">≥</span>
                      <span className="aq-sr-only">At least</span> {minReviewers} reviewers · <span style={{ whiteSpace: 'nowrap' }}>double-blind</span>
                    </span>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function PolicyList({ items }) {
  return (
    <ul className="aq-cfp-policies">
      {items.map((p) => (
        <li key={p.lead}>
          <CircleCheck className="aq-cfp-policies__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>
            <strong>{p.lead}</strong> {p.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ReviewSection() {
  const { similarityTool, similarityLimits, cameraReadyNote } = REVIEW_PROCESS;
  const rules = [
    {
      lead: 'When papers are checked.',
      text: `Every submission is screened with ${similarityTool} before review. ${cameraReadyNote}`,
    },
    {
      lead: 'Similarity limits.',
      text: `At most ${similarityLimits.overall} overall, references excluded, and at most ${similarityLimits.singleSource} from any single source.`,
    },
    {
      lead: 'Papers above a limit.',
      text: 'They are returned without review at submission, and rejected at camera-ready.',
    },
    {
      lead: 'AI-generated content.',
      text: 'Any AI-generated text, figures, images or code must be disclosed in the acknowledgments. Papers with undisclosed AI-generated content are rejected, whether this is found at submission or at camera-ready.',
    },
  ];

  return (
    <Section
      id="review"
      title="Review and plagiarism policy"
      lede="Every submission is screened for plagiarism and AI-generated content before any reviewer sees it, then passes three tiers of human review."
    >
      <ReviewPipeline />
      <h3 className="aq-cfp-subtitle">Plagiarism and AI-content rules</h3>
      <PolicyList items={rules} />
    </Section>
  );
}

function DatesSection({ now }) {
  const nextId = IMPORTANT_DATES.find((d) => dateStatus(d, now) === 'upcoming')?.id;

  return (
    <Section id="dates" title="Deadlines and milestones">
      <table className="aq-cfp-table">
        <caption className="aq-sr-only">Important dates for {CONFERENCE_SHORT}</caption>
        <thead>
          <tr>
            <th scope="col">Milestone</th>
            <th scope="col" className="aq-cfp-table__date-col">
              Date
            </th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {IMPORTANT_DATES.map((item) => {
            const state = item.id === nextId ? 'next' : dateStatus(item, now);
            return (
              <tr key={item.id} className={`is-${state}`}>
                <th scope="row">
                  <span className="aq-cfp-table__milestone">{item.label}</span>
                  <span className="aq-cfp-table__date-inline">{formatDateRange(item)}</span>
                  <span className="aq-cfp-table__detail">{item.detail}</span>
                </th>
                <td className="aq-cfp-table__date">
                  <time dateTime={item.date}>{formatDateRange(item)}</time>
                </td>
                <td>
                  <span className={`aq-cfp-chip aq-cfp-chip--${state}`}>{STATUS_TEXT[state]}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="aq-cfp-meta">
        <span>All deadlines are 23:59 IST.</span>
        <a className="aq-cfp-a" href="/important-dates">
          Full timeline
        </a>
      </p>
    </Section>
  );
}

function PoliciesSection() {
  const policies = [
    {
      lead: 'In-person presentation.',
      text: `${CONFERENCE.modeNote} Remote and pre-recorded presentations are not offered.`,
    },
    { lead: 'No-show policy.', text: IEEE_STATUS.noShow },
    { lead: 'IEEE Xplore.', text: IEEE_STATUS.xplore },
    {
      lead: 'Originality.',
      text: `Submissions must be original and unpublished, and must not be under review at another conference or journal while they are under review at ${CONFERENCE.acronym}.`,
    },
    {
      lead: 'Registration.',
      text: (
        <>
          At least one author of each accepted paper must register by the camera-ready deadline (
          {formatDateRange(CAMERA_READY)}).{' '}
          <a className="aq-cfp-a" href="/registration">
            Registration details
          </a>
        </>
      ),
    },
    { lead: 'Paper limit.', text: 'An author may submit at most two papers.' },
    {
      lead: 'Plagiarism and AI use.',
      text: (
        <>
          Papers must keep within the similarity limits and disclose AI-generated content, as set out in the{' '}
          <a className="aq-cfp-a" href="#review" onClick={(e) => goToSection(e, 'review')}>
            review and plagiarism policy
          </a>
          .
        </>
      ),
    },
  ];

  return (
    <Section id="policies" title="Conditions of submission" lede="By submitting a paper, its authors agree to these conditions.">
      <PolicyList items={policies} />
    </Section>
  );
}

function SubmitSection({ now }) {
  const upcoming = dateStatus(CFP_OPENS, now) === 'upcoming';
  const closed = dateStatus(SUBMISSION_DEADLINE, now) === 'past';
  // The link is shown as soon as the URL is set, even before submissions open.
  const showLink = Boolean(SUBMISSION_URL) && !closed;
  const portalLive = showLink && !upcoming;
  const { email } = CONFERENCE.contact;

  const openingDate = (
    <time className="aq-cfp-mono" dateTime={CFP_OPENS.date}>
      {formatDateRange(CFP_OPENS)}
    </time>
  );
  const deadlineDate = (
    <time className="aq-cfp-mono" dateTime={SUBMISSION_DEADLINE.date}>
      {formatDateRange(SUBMISSION_DEADLINE)}
    </time>
  );

  let status = 'Portal not open yet';
  let portalNote = 'The link to the submission portal will be published on this page.';
  if (closed) {
    status = 'Submissions closed';
    portalNote = <>Submissions closed on {deadlineDate}.</>;
  } else if (portalLive) {
    status = 'Portal open';
    portalNote = 'The submission portal is open.';
  } else if (showLink) {
    status = 'Submissions not open yet';
    portalNote = <>Submissions open on {openingDate}.</>;
  } else if (upcoming) {
    portalNote = <>The submission portal opens on {openingDate}.</>;
  }

  return (
    <Section
      id="submit"
      title={closed ? 'Paper submission' : 'Submit your paper'}
      lede={
        closed
          ? undefined
          : 'Papers are submitted online as anonymised PDFs. Read the paper format and policies above before you submit.'
      }
    >
      <div className="aq-cfp-submit">
        <div className="aq-cfp-submit__grid">
          <div className="aq-cfp-submit__main">
            <p className={`aq-label aq-cfp-submit__status${portalLive ? ' is-open' : ''}`}>
              {portalLive ? (
                <CircleCheck size={15} aria-hidden="true" />
              ) : (
                <Lock size={15} aria-hidden="true" />
              )}
              {status}
            </p>
            <p id="aq-cfp-portal-note" className="aq-cfp-submit__lead">
              {portalNote}
            </p>
            {!closed && (
              <ol className="aq-cfp-submit__steps" role="list">
                <li>
                  <span>
                    Prepare your paper in the IEEE conference template, anonymised for double-blind review (see{' '}
                    <a className="aq-cfp-a" href="#format" onClick={(e) => goToSection(e, 'format')}>
                      Paper format
                    </a>
                    ).
                  </span>
                </li>
                <li>
                  <span>
                    Choose the{' '}
                    <a className="aq-cfp-a" href="#tracks" onClick={(e) => goToSection(e, 'tracks')}>
                      track
                    </a>{' '}
                    that best fits your work.
                  </span>
                </li>
                <li>
                  <span>
                    Upload a single PDF by {deadlineDate}, 23:59 IST.
                  </span>
                </li>
              </ol>
            )}
            {showLink ? (
              <a className="aq-cfp-btn aq-cfp-btn--primary" href={SUBMISSION_URL} target="_blank" rel="noopener noreferrer">
                {portalLive ? 'Submit a paper' : 'Submission portal'}
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="aq-sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <button type="button" className="aq-cfp-btn aq-cfp-btn--primary" disabled aria-describedby="aq-cfp-portal-note">
                <Lock size={16} aria-hidden="true" />
                Submit a paper
              </button>
            )}
          </div>

          <dl className="aq-cfp-submit__side">
            <div>
              <dt className="aq-label">Submission deadline</dt>
              <dd className="aq-cfp-submit__date">
                <time dateTime={SUBMISSION_DEADLINE.date}>{formatDateRange(SUBMISSION_DEADLINE)}</time>
              </dd>
              <dd className="aq-cfp-submit__small">23:59 IST</dd>
            </div>
            <div>
              <dt className="aq-label">Questions?</dt>
              <dd className="aq-cfp-submit__contact">
                Write to{' '}
                <a className="aq-cfp-a aq-cfp-submit__email" href={`mailto:${email}`}>
                  <Mail size={15} aria-hidden="true" />
                  {email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function CallForPapers() {
  useDocumentTitle('Call for Papers');
  const activeId = useActiveSection(SECTION_IDS);
  const [now] = useState(() => new Date());

  return (
    <div className="aq-cfp">
      <PageHero
        eyebrow="Call for papers"
        title={`Submit your research to ${CONFERENCE_SHORT}`}
        lede="Original, unpublished work on artificial intelligence, quantum computing and security. Every paper is screened for plagiarism and AI-generated content, then passes a three-tier, double-blind review."
      >
        <a className="aq-cfp-btn aq-cfp-btn--primary" href="#submit" onClick={(e) => goToSection(e, 'submit')}>
          How to submit
          <ArrowRight className="aq-cfp-btn__arrow" size={16} aria-hidden="true" />
        </a>
        <a className="aq-cfp-btn aq-cfp-btn--secondary" href="/important-dates">
          Important dates
        </a>
      </PageHero>

      <div className="aq-container aq-cfp__layout">
        <ContentsRail activeId={activeId} />
        <div className="aq-cfp__main">
          <ScopeSection />
          <TracksSection />
          <FormatSection />
          <ReviewSection />
          <DatesSection now={now} />
          <PoliciesSection />
          <SubmitSection now={now} />
        </div>
      </div>
    </div>
  );
}
