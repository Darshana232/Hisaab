import { FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import { formatCurrency } from '../utils/currencyFormatter';

function BudgetCard({ budget, spent, remaining, percentage, isOverBudget }) {
  if (!budget || budget === 0) {
    return (
      <div className="ledger-card p-5 flex items-center gap-4 text-sepia bg-parchment-dark/20 border-dashed border-sepia/25">
        <div className="hidden sm:flex text-2xl opacity-30 font-heading">--</div>
        <div>
          <h3 className="font-heading mb-1 text-ink dark:text-parchment">No Budget Set</h3>
          <p className="text-sm opacity-70" style={{ fontFamily: 'var(--font-ui)' }}>
            Set a monthly limit to track your spending.
          </p>
        </div>
      </div>
    );
  }

  const isWarning = percentage >= 85 && percentage < 100;
  const barWidth = Math.min(percentage, 100);

  return (
    <div className="ledger-card p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-heading text-ink dark:text-parchment">Monthly Budget</h3>
        <span
          className={`px-2 py-0.5 rounded text-[11px] border transition-colors ${
            isOverBudget
              ? 'bg-danger/10 text-danger border-danger/25'
              : isWarning
              ? 'bg-warning/10 text-warning border-warning/25'
              : 'bg-success/10 text-success border-success/25'
          }`}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {percentage}% Used
        </span>
      </div>

      <p className="text-sm text-sepia/70 mb-5" style={{ fontFamily: 'var(--font-body)' }}>
        {formatCurrency(spent)} of {formatCurrency(budget)} spent this month.
      </p>

      {/* Progress Bar */}
      <div className="h-2.5 bg-parchment-dark/60 rounded-full overflow-hidden mb-3 border border-sepia/15">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isOverBudget ? 'bg-danger' : isWarning ? 'bg-warning' : 'bg-success'
          }`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-sm" style={{ fontFamily: 'var(--font-ui)' }}>
        <div className="flex items-center gap-1.5 text-sepia">
          {isOverBudget ? (
            <>
              <FiAlertTriangle className="text-danger" />
              <span className="text-danger font-medium text-[11px] uppercase tracking-wider">Over Budget</span>
            </>
          ) : (
            <>
              <FiCheckCircle className="text-success" />
              <span className="text-[11px] uppercase tracking-wider opacity-70">Remaining</span>
            </>
          )}
        </div>
        <span
          className={`font-bold font-heading text-base ${
            isOverBudget ? 'text-danger' : 'text-ink dark:text-parchment'
          }`}
        >
          {isOverBudget ? formatCurrency(Math.abs(remaining)) : formatCurrency(remaining)}
        </span>
      </div>
    </div>
  );
}

export default BudgetCard;
