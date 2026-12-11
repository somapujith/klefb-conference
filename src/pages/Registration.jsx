import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BadgeCheck, CalendarCheck, CalendarClock, MapPin } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';
import { CONFERENCE, CONFERENCE_SHORT, IMPORTANT_DATES, formatDateRange } from '../data/conference';
import { MIN_IEEE_DISCOUNT, REGISTRATION_FEES, formatFee, ieeeDiscount } from '../data/registrationFees';
import './Registration.css';

// Shared with the Payment page, which clears it after a successful payment.
const STORAGE_KEY = 'aiqsec_registration_selections';
const DEFAULT_REGION = 'india';
const REGION_IDS = Object.keys(REGISTRATION_FEES);

const notification = IMPORTANT_DATES.find((d) => d.id === 'notification');
const cameraReady = IMPORTANT_DATES.find((d) => d.id === 'camera-ready');
const notificationDate = notification ? formatDateRange(notification) : 'the notification date';
const cameraReadyDate = cameraReady ? formatDateRange(cameraReady) : 'the camera-ready deadline';

const EMPTY_SELECTION = { region: DEFAULT_REGION, mainId: null, addOnIds: [] };

/** Find a saved entry in the current fee data, by id first and then by name. */
function lookup(options, entry) {
  if (entry.id) {
    const byId = options.find((o) => o.id === entry.id);
    if (byId) return byId;
  }
  return options.find((o) => o.name === entry.name) ?? null;
}

/**
 * Restore the last selection. Saved items that no longer exist in the current fee data
 * are dropped, and prices are always taken from the current data, never from storage.
 */
function loadSelection() {
  if (typeof window === 'undefined') return EMPTY_SELECTION;

  let saved;
  try {
    saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
  } catch {
    return EMPTY_SELECTION;
  }
  if (!saved || typeof saved !== 'object') return EMPTY_SELECTION;

  const region = REGION_IDS.includes(saved.region) ? saved.region : DEFAULT_REGION;
  const schedule = REGISTRATION_FEES[region];
  const mainOptions = schedule.categories.flatMap((c) => c.items);
  let mainId = null;
  const addOnIds = [];

  for (const entry of Array.isArray(saved.items) ? saved.items : []) {
    if (!entry || typeof entry !== 'object') continue;
    const main = lookup(mainOptions, entry);
    if (main) {
      mainId ??= main.id;
      continue;
    }
    const addOn = lookup(schedule.addOns, entry);
    if (addOn && !addOnIds.includes(addOn.id)) addOnIds.push(addOn.id);
  }

  return { region, mainId, addOnIds };
}

/** Selected items in the shape the Payment page reads: { id, name, price, isAddon }. */
function buildItems({ region, mainId, addOnIds }) {
  const { categories, addOns, currency } = REGISTRATION_FEES[region];
  const items = [];
  for (const category of categories) {
    const main = category.items.find((i) => i.id === mainId);
    if (main) {
      items.push({ id: main.id, name: main.name, price: formatFee(main.amount, currency), isAddon: false, amount: main.amount, category });
    }
  }
  for (const addOn of addOns) {
    if (addOnIds.includes(addOn.id)) {
      items.push({ id: addOn.id, name: addOn.name, price: formatFee(addOn.amount, currency), isAddon: true, amount: addOn.amount });
    }
  }
  return items;
}

/** Strip the display-only fields before the items leave this page. */
function toContract(items) {
  return items.map(({ id, name, price, isAddon }) => ({ id, name, price, isAddon }));
}

/** Total in the format the Payment page has always shown: ₹8,900 or $250.00. */
function formatTotal(amount, currency) {
  if (currency === 'USD') return `$${amount.toFixed(2)}`;
  return `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

const POLICY_NOTES = [
  {
    id: 'ieee',
    Icon: BadgeCheck,
    title: 'IEEE membership is verified',
    text: 'IEEE member and IEEE student member rates need a current IEEE membership number. The organisers verify it before confirming your registration.',
  },
  {
    id: 'deadline',
    Icon: CalendarClock,
    title: `One author per paper registers by ${cameraReadyDate}`,
    text: 'At least one author of each accepted paper must register by the camera-ready deadline.',
  },
  {
    id: 'in-person',
    Icon: MapPin,
    title: 'Papers are presented in person',
    text: CONFERENCE.modeNote,
  },
  {
    id: 'after-acceptance',
    Icon: CalendarCheck,
    title: 'Register after acceptance',
    text: `Authors should register only after they receive the acceptance notification, due on ${notificationDate}.`,
  },
];

export function Registration() {
  useDocumentTitle('Registration');
  const { addToast } = useToast();
  const [selection, setSelection] = useState(loadSelection);
  const firstOptionRef = useRef(null);

  const { region, mainId, addOnIds } = selection;
  const schedule = REGISTRATION_FEES[region];
  const { currency } = schedule;

  const items = useMemo(() => buildItems(selection), [selection]);
  const mainItem = items.find((i) => !i.isAddon) ?? null;
  const addOnItems = items.filter((i) => i.isAddon);
  const totalAmount = items.reduce((sum, i) => sum + i.amount, 0);
  const total = formatTotal(totalAmount, currency);

  const mainBase = mainItem?.category.items.find((i) => !i.ieee);
  const mainSaving = mainItem && mainBase && mainItem.id !== mainBase.id ? mainBase.amount - mainItem.amount : 0;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: toContract(items), region }));
    } catch {
      /* storage unavailable: the selection still works for this visit */
    }
  }, [items, region]);

  const changeRegion = (next) => {
    if (next === region) return;
    setSelection({ region: next, mainId: null, addOnIds: [] });
  };

  const selectMain = (id) => setSelection((s) => ({ ...s, mainId: id }));

  const toggleAddOn = (id) =>
    setSelection((s) => ({
      ...s,
      addOnIds: s.addOnIds.includes(id) ? s.addOnIds.filter((a) => a !== id) : [...s.addOnIds, id],
    }));

  const clearSelection = () => setSelection((s) => ({ ...s, mainId: null, addOnIds: [] }));

  const proceedToPayment = () => {
    if (!mainItem) {
      addToast('Choose a registration category before you proceed to payment.', 'error');
      firstOptionRef.current?.focus();
      return;
    }
    const encodedItems = encodeURIComponent(JSON.stringify(toContract(items)));
    window.location.href = `/payment?items=${encodedItems}&total=${encodeURIComponent(total)}&region=${region}`;
  };

  return (
    <div className="aq-reg">
      <PageHero
        eyebrow="Registration"
        title={`Register for ${CONFERENCE_SHORT}`}
        lede={`IEEE members and IEEE student members save at least ${MIN_IEEE_DISCOUNT}% on every category.`}
      >
        <dl className="aq-reg__facts">
          <div className="aq-reg__fact">
            <dt className="aq-label">Format</dt>
            <dd>{CONFERENCE.mode}</dd>
          </div>
          <div className="aq-reg__fact">
            <dt className="aq-label">Acceptance notification</dt>
            <dd>{notificationDate}</dd>
          </div>
          <div className="aq-reg__fact">
            <dt className="aq-label">Author registration closes</dt>
            <dd>{cameraReadyDate}</dd>
          </div>
        </dl>
      </PageHero>

      <div className="aq-container aq-reg__layout">
        <div className="aq-reg__main">
          {/* Region / currency */}
          <div className="aq-reg__region">
            <p id="aq-reg-region-label" className="aq-label aq-reg__kicker">
              Fee schedule
            </p>
            <div className="aq-reg__seg" role="radiogroup" aria-labelledby="aq-reg-region-label" aria-describedby="aq-reg-region-hint">
              {REGION_IDS.map((id) => {
                const s = REGISTRATION_FEES[id];
                const on = region === id;
                return (
                  <label key={id} className={`aq-reg__seg-opt${on ? ' is-on' : ''}`}>
                    <input
                      type="radio"
                      name="aq-reg-region"
                      value={id}
                      checked={on}
                      onChange={() => changeRegion(id)}
                      className="aq-reg__seg-input"
                    />
                    {s.label} ({s.currency})
                  </label>
                );
              })}
            </div>
            <p id="aq-reg-region-hint" className="aq-reg__hint">
              Choose one registration category below; picking another replaces it. Changing the fee schedule clears your
              selection.
            </p>
          </div>

          {/* Main categories: one choice across all of them */}
          {schedule.categories.map((category, ci) => {
            const headingId = `aq-reg-cat-${category.id}`;
            const base = category.items.find((i) => !i.ieee);
            const baseFee = base ? formatFee(base.amount, currency) : '';
            return (
              <section key={category.id} className="aq-reg__group" aria-labelledby={headingId}>
                <div className="aq-reg__group-head">
                  <span className="aq-label aq-reg__group-num" aria-hidden="true">
                    {String(ci + 1).padStart(2, '0')}
                  </span>
                  <h2 id={headingId} className="aq-reg__group-title">
                    {category.label}
                  </h2>
                  <span className="aq-label aq-reg__group-unit">Fee ({currency})</span>
                </div>

                <div className="aq-reg__opts" role="radiogroup" aria-labelledby={headingId}>
                  {category.items.map((item, ii) => {
                    const checked = mainId === item.id;
                    const pct = ieeeDiscount(category, item);
                    return (
                      <div key={item.id} className="aq-reg__row">
                        <label className={`aq-reg__opt${checked ? ' is-checked' : ''}`}>
                          <input
                            ref={ci === 0 && ii === 0 ? firstOptionRef : undefined}
                            type="radio"
                            name={`aq-reg-${category.id}`}
                            value={item.id}
                            checked={checked}
                            onChange={() => selectMain(item.id)}
                            className="aq-reg__input"
                          />
                          <span className="aq-reg__opt-name">{item.name}</span>
                          <span className="aq-reg__opt-fee">{formatFee(item.amount, currency)}</span>
                          <span className="aq-reg__opt-meta">
                            {item.ieee ? (
                              <>
                                <span className="aq-reg__tier">IEEE rate</span>
                                {pct > 0 && (
                                  <span className="aq-reg__save" title={`Compared with the non-IEEE fee of ${baseFee}`}>
                                    Save {pct}%
                                    <span className="aq-sr-only">, compared with the non-IEEE fee of {baseFee}</span>
                                  </span>
                                )}
                              </>
                            ) : (
                              <span className="aq-reg__tier">Standard fee</span>
                            )}
                          </span>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Add-ons: independent */}
          <section className="aq-reg__group" aria-labelledby="aq-reg-addons">
            <div className="aq-reg__group-head">
              <span className="aq-label aq-reg__group-num" aria-hidden="true">
                {String(schedule.categories.length + 1).padStart(2, '0')}
              </span>
              <h2 id="aq-reg-addons" className="aq-reg__group-title">
                Add-ons
              </h2>
              <span className="aq-label aq-reg__group-unit">Fee ({currency})</span>
            </div>
            <div className="aq-reg__opts" role="group" aria-labelledby="aq-reg-addons">
              {schedule.addOns.map((addOn) => {
                const checked = addOnIds.includes(addOn.id);
                return (
                  <div key={addOn.id} className="aq-reg__row">
                    <label className={`aq-reg__opt${checked ? ' is-checked' : ''}`}>
                      <input
                        type="checkbox"
                        name="aq-reg-addon"
                        value={addOn.id}
                        checked={checked}
                        onChange={() => toggleAddOn(addOn.id)}
                        className="aq-reg__input"
                      />
                      <span className="aq-reg__opt-name">{addOn.name}</span>
                      <span className="aq-reg__opt-fee">{formatFee(addOn.amount, currency)}</span>
                      <span className="aq-reg__opt-meta">
                        <span className="aq-reg__tier">Optional</span>
                      </span>
                    </label>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Selection summary */}
        <aside className="aq-reg__summary" aria-labelledby="aq-reg-summary-title">
          <div className="aq-reg__summary-head">
            <h2 id="aq-reg-summary-title" className="aq-label aq-reg__summary-title">
              Your registration
            </h2>
            <span className="aq-reg__summary-region">
              {schedule.label} · {currency}
            </span>
          </div>

          {mainItem ? (
            <ul className="aq-reg__lines">
              <li className="aq-reg__line">
                <span className="aq-reg__line-name">
                  <span className="aq-reg__line-cat">{mainItem.category.label}</span>
                  {mainItem.name}
                </span>
                <span className="aq-reg__line-fee">{mainItem.price}</span>
              </li>
              {addOnItems.map((a) => (
                <li key={a.id} className="aq-reg__line aq-reg__line--addon">
                  <span className="aq-reg__line-name">+ {a.name}</span>
                  <span className="aq-reg__line-fee">{a.price}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="aq-reg__empty">
              No category selected yet.
              {addOnItems.length > 0 && ` ${addOnItems.length} add-on${addOnItems.length > 1 ? 's' : ''} selected.`}
            </p>
          )}

          <p className="aq-reg__total" aria-live="polite" aria-atomic="true">
            <span className="aq-reg__total-label">Total</span>
            <span className="aq-reg__total-value">{total}</span>
          </p>

          {mainSaving > 0 && (
            <p className="aq-reg__saving">
              Includes an IEEE saving of {formatFee(mainSaving, currency)} against the standard fee. Have your IEEE
              membership number ready.
            </p>
          )}

          <button type="button" className="aq-reg__cta" onClick={proceedToPayment}>
            Proceed to payment
            <ArrowRight size={18} aria-hidden="true" />
          </button>

          {(mainItem || addOnItems.length > 0) && (
            <button type="button" className="aq-reg__clear" onClick={clearSelection}>
              Clear selection
            </button>
          )}

          <p className="aq-reg__fine">You enter your details and pay on the next page.</p>
        </aside>

        {/* Policy notes */}
        <section className="aq-reg__policy" aria-labelledby="aq-reg-policy-title">
          <h2 id="aq-reg-policy-title" className="aq-reg__policy-title">
            Before you register
          </h2>
          <ul className="aq-reg__notes">
            {POLICY_NOTES.map(({ id, Icon, title, text }) => (
              <li key={id} className="aq-reg__note">
                <Icon className="aq-reg__note-icon" size={20} aria-hidden="true" />
                <div>
                  <h3 className="aq-reg__note-title">{title}</h3>
                  <p className="aq-reg__note-text">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="aq-reg__contact">
            Questions about registration? Write to{' '}
            <a href={`mailto:${CONFERENCE.contact.email}`}>{CONFERENCE.contact.email}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
