import { FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import { formatCurrency } from '../utils/currencyFormatter';

function BudgetCard({ budget, spent, remaining, percentage, isOverBudget }) {
  if (!budget || budget === 0) {
    return (
      <div className="ledger-card p-5 flex items-center gap-4 text-sepia border-dashed">
        <div className="hidden sm:flex text-2xl opacity-30 font-heading">--</div>
        <div>
          <h3 className="font-heading mb-1">No Budget Set</h3>
          <p className="text-sm text-sepia">Set a monthly limit to start tracking.</p>
        </div>
      </div>
    );
  }

  const isWarning = percentage >= 85 && percentage < 100;
  const barWidth = Math.min(percentage, 100);

  return (
    <div className="ledger-card p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-heading">Monthly Budget</h3>
        <span
          className={`px-2 py-0.5 rounded text-[11px] border ${
            isOverBudget ? 'bg-danger/10 text-danger border-danger/20'
              : isWarning ? 'bg-warning/10 text-warning border-warning/20'
              : 'bg-success/10 text-success border-success/20'
          }`}
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {percentage}%
        </span>
      </div>

      <p className="text-sm text-sepia mb-4">
        {formatCurrency(spent)} of {formatCurrency(budget)} spent.
      </p>

      <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${
            isOverBudget ? 'bg-danger' : isWarning ? 'bg-warning' : 'bg-success'
          }`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-sm" style={{ fontFamily: 'var(--font-ui)' }}>
        <div className="flex items-center gap-1.5">
          {isOverBudget ? (
            <>
              <FiAlertTriangle className="text-danger" size={14} />
              <span className="text-danger text-[11px] font-medium uppercase tracking-wider">Over Budget</span>
            </>
          ) : (
            <>
              <FiCheckCircle className="text-success" size={14} />
              <span className="text-[11px] text-sepia uppercase tracking-wider">Remaining</span>
            </>
          )}
        </div>
        <span className={`font-bold font-heading text-base ${isOverBudget ? 'text-danger' : ''}`}>
          {formatCurrency(Math.abs(remaining))}
        </span>
      </div>
    </div>
  );
}

export default BudgetCard;
