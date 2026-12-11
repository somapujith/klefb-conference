import { PageHero } from '../components/ui/PageHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CONFERENCE_DATES, CONFERENCE_SHORT, IMPORTANT_DATES, formatDateRange } from '../data/conference';
import { computeBudget, formatInr, formatPercent, formatUsd } from '../data/budget';
import './Budget.css';

// The budget is static data, so it is computed once when the module loads.
const BUDGET = computeBudget();
const SUBMISSION_DEADLINE = IMPORTANT_DATES.find((d) => d.id === 'submission');

const A = BUDGET.assumptions;

const ASSUMPTION_ITEMS = [
  {
    id: 'rate',
    term: 'Exchange rate',
    value: `${formatInr(A.usdToInr)} = US$1`,
    detail: 'Applied to every US-dollar fee and registration',
  },
  {
    id: 'submissions',
    term: 'Expected submissions',
    value: A.expectedSubmissions,
    detail: 'Basis for the plagiarism and AI-content screening cost',
  },
  {
    id: 'papers',
    term: 'Accepted papers',
    value: A.acceptedPapers,
    detail: `${formatPercent(A.acceptanceRate, 0)} acceptance; every paper presented in person`,
  },
  {
    id: 'attendees',
    term: 'Non-author attendees',
    value: A.nonAuthorAttendees,
    detail: 'Registered participants without a paper',
  },
  {
    id: 'delegates',
    term: 'Delegates',
    value: A.delegates,
    detail: 'Accepted papers + non-author attendees',
  },
  {
    id: 'catering',
    term: 'Catering headcount',
    value: A.cateringPersons,
    detail: `Delegates + ${A.organisersAndVolunteers} organisers and volunteers`,
  },
  {
    id: 'days',
    term: 'Conference days',
    value: A.conferenceDays,
    detail: formatDateRange(CONFERENCE_DATES),
  },
  {
    id: 'contingency',
    term: 'Contingency',
    value: formatPercent(A.contingencyRate, 0),
    detail: 'Of all expenses, rounded to the nearest ₹1,000',
  },
];

function balanceFigure({ balance, income }) {
  if (balance.status === 'surplus') {
    return { value: `+${formatInr(balance.surplusInr)}`, note: 'Surplus: income exceeds expenses' };
  }
  if (balance.status === 'deficit') {
    return { value: `−${formatInr(balance.deficitInr)}`, note: 'Deficit, borne by the financial sponsor' };
  }
  return {
    value: formatInr(0),
    note: `Balanced: KLEF covers the ${formatInr(income.sponsorCommitmentInr)} gap`,
  };
}

const balance = balanceFigure(BUDGET);

const SUMMARY = [
  {
    id: 'expenses',
    label: 'Total expenses',
    value: formatInr(BUDGET.expenses.totalInr),
    note: `Including ${formatInr(BUDGET.expenses.contingency.amountInr)} contingency`,
  },
  {
    id: 'income',
    label: 'Total income',
    value: formatInr(BUDGET.income.totalInr),
    note: `Including KLEF commitment of ${formatInr(BUDGET.income.sponsorCommitmentInr)}`,
  },
  { id: 'balance', label: 'Surplus / deficit', value: balance.value, note: balance.note },
  {
    id: 'ieee',
    label: 'IEEE fees',
    value: formatInr(BUDGET.ieeeFees.totalInr),
    note: `${formatPercent(BUDGET.ieeeFees.shareOfExpenses)} of total expenses`,
    highlight: true,
  },
];

const NOTES = [
  `All figures are estimates. They will be revised after the full-paper submission deadline (${formatDateRange(SUBMISSION_DEADLINE)}), once submission and acceptance numbers are known.`,
  'Koneru Lakshmaiah Education Foundation (KLEF), as organising institute and financial sponsor, underwrites the full budget and bears any shortfall between income and expenses.',
  'Under technical co-sponsorship, IEEE, including the IEEE Hyderabad Section, carries no financial liability for the conference.',
  `The IEEE Xplore content fee is charged per paper published (US$22 per paper). The estimate assumes all ${A.acceptedPapers} accepted papers are presented and published; the fee follows the final count.`,
  `US-dollar amounts are converted at ${formatInr(A.usdToInr)} = US$1. Exchange-rate movements are absorbed by the contingency.`,
];

/** Right-aligned money cell; renders an accessible "not applicable" dash when there is no value. */
function Amount({ value, format = formatInr }) {
  return (
    <td className="aq-budget__num">
      {value == null ? (
        <>
          <span className="aq-budget__na" aria-hidden="true">
            —
          </span>
          <span className="aq-sr-only">Not applicable</span>
        </>
      ) : (
        format(value)
      )}
    </td>
  );
}

function SectionHead({ id, title, children }) {
  return (
    <header className="aq-budget__section-head">
      <h2 id={id} className="aq-budget__h2">
        {title}
      </h2>
      {children && <p className="aq-budget__intro">{children}</p>}
    </header>
  );
}

function GroupHead({ group, colSpan }) {
  return (
    <tr className="aq-budget__group-head">
      <th scope="rowgroup" colSpan={colSpan}>
        <span className="aq-budget__group-title">
          {group.label}
          {group.tag && (
            <span className={`aq-budget__tag${group.highlight ? ' aq-budget__tag--accent' : ''}`}>
              {group.tag}
            </span>
          )}
        </span>
      </th>
    </tr>
  );
}

function ExpensesTable() {
  const { groups, subtotalInr, contingency, totalInr } = BUDGET.expenses;
  return (
    <div className="aq-budget__scroll" role="region" aria-labelledby="budget-expenses" tabIndex={0}>
      <table className="aq-budget__table aq-budget__table--expenses">
        <caption className="aq-sr-only">
          Estimated expenses for {CONFERENCE_SHORT}, grouped by purpose, with US-dollar amounts where
          the cost is charged in dollars and every amount in Indian rupees.
        </caption>
        <colgroup>
          <col className="aq-budget__col-item" />
          <col />
          <col className="aq-budget__col-usd" />
          <col className="aq-budget__col-inr" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Basis</th>
            <th scope="col" className="aq-budget__num">
              Amount (USD)
            </th>
            <th scope="col" className="aq-budget__num">
              Amount (INR)
            </th>
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody
            key={group.id}
            className={`aq-budget__group${group.highlight ? ' aq-budget__group--highlight' : ''}`}
          >
            <GroupHead group={group} colSpan={4} />
            {group.lines.map((line) => (
              <tr key={line.id} className={line.amountInr === 0 ? 'aq-budget__row--nil' : undefined}>
                <th scope="row">{line.item}</th>
                <td className="aq-budget__basis">{line.basis}</td>
                <Amount value={line.amountUsd} format={formatUsd} />
                <Amount value={line.amountInr} />
              </tr>
            ))}
            <tr className="aq-budget__subtotal">
              <th scope="row">Subtotal, {group.label}</th>
              <td colSpan={2} />
              <Amount value={group.subtotalInr} />
            </tr>
          </tbody>
        ))}
        <tfoot>
          <tr className="aq-budget__foot-subtotal">
            <th scope="row">Subtotal, all items</th>
            <td colSpan={2} />
            <Amount value={subtotalInr} />
          </tr>
          <tr>
            <th scope="row">{contingency.item}</th>
            <td className="aq-budget__basis">{contingency.basis}</td>
            <td />
            <Amount value={contingency.amountInr} />
          </tr>
          <tr className="aq-budget__total">
            <th scope="row">Total estimated expenses</th>
            <td colSpan={2} />
            <Amount value={totalInr} />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

function IncomeTable() {
  const { groups, totalInr } = BUDGET.income;
  return (
    <div className="aq-budget__scroll" role="region" aria-labelledby="budget-income" tabIndex={0}>
      <table className="aq-budget__table aq-budget__table--income">
        <caption className="aq-sr-only">
          Estimated income for {CONFERENCE_SHORT}: registrations priced at the published fees,
          sponsorship, and the financial sponsor&rsquo;s balancing commitment, in Indian rupees.
        </caption>
        <colgroup>
          <col className="aq-budget__col-item" />
          <col />
          <col className="aq-budget__col-inr" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Source</th>
            <th scope="col">Basis</th>
            <th scope="col" className="aq-budget__num">
              Amount (INR)
            </th>
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.id} className="aq-budget__group">
            <GroupHead group={group} colSpan={3} />
            {group.lines.map((line) => (
              <tr key={line.id} className={line.balancing ? 'aq-budget__row--sponsor' : undefined}>
                <th scope="row">{line.source}</th>
                <td className="aq-budget__basis">{line.basis}</td>
                <Amount value={line.amountInr} />
              </tr>
            ))}
            <tr className="aq-budget__subtotal">
              <th scope="row">Subtotal, {group.label}</th>
              <td />
              <Amount value={group.subtotalInr} />
            </tr>
          </tbody>
        ))}
        <tfoot>
          <tr className="aq-budget__total">
            <th scope="row">Total estimated income</th>
            <td />
            <Amount value={totalInr} />
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export function Budget() {
  useDocumentTitle('Budget');

  return (
    <>
      <PageHero
        eyebrow="Budget"
        title="Estimated conference budget"
        lede={`Planning budget for ${CONFERENCE_SHORT}, prepared for the IEEE technical co-sponsorship proposal. All amounts in Indian rupees; US-dollar items converted at ${formatInr(A.usdToInr)} = US$1.`}
      />

      <div className="aq-budget">
        <div className="aq-container aq-budget__inner">
          <section className="aq-budget__section" aria-labelledby="budget-summary">
            <h2 id="budget-summary" className="aq-sr-only">
              Summary
            </h2>
            <dl className="aq-budget__figures">
              {SUMMARY.map((fig) => (
                <div
                  key={fig.id}
                  className={`aq-budget__figure${fig.highlight ? ' aq-budget__figure--accent' : ''}`}
                >
                  <dt className="aq-label aq-budget__figure-label">{fig.label}</dt>
                  <dd className="aq-budget__figure-value">{fig.value}</dd>
                  <dd className="aq-budget__figure-note">{fig.note}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="aq-budget__section" aria-labelledby="budget-assumptions">
            <SectionHead id="budget-assumptions" title="Assumptions">
              Headcounts and rates behind every unit-priced line. Totals are recalculated from these
              figures.
            </SectionHead>
            <dl className="aq-budget__assumptions">
              {ASSUMPTION_ITEMS.map((item) => (
                <div key={item.id} className="aq-budget__assumption">
                  <dt className="aq-label aq-budget__assumption-term">{item.term}</dt>
                  <dd className="aq-budget__assumption-value">{item.value}</dd>
                  <dd className="aq-budget__assumption-detail">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="aq-budget__section" aria-labelledby="budget-expenses">
            <SectionHead id="budget-expenses" title="Expenses">
              Grouped by purpose. The three fees payable to IEEE are listed first and highlighted;
              items charged in US dollars show both currencies.
            </SectionHead>
            <ExpensesTable />
          </section>

          <section className="aq-budget__section" aria-labelledby="budget-income">
            <SectionHead id="budget-income" title="Income">
              Registrations are priced at the published <a href="/registration">registration fees</a>,
              one author registration per accepted paper. The financial sponsor&rsquo;s commitment is
              the balancing figure.
            </SectionHead>
            <IncomeTable />
          </section>

          <section className="aq-budget__section" aria-labelledby="budget-notes">
            <SectionHead id="budget-notes" title="Notes" />
            <ol className="aq-budget__notes">
              {NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
