import { FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import { formatCurrency } from '../utils/currencyFormatter';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: PRESENTATIONAL COMPONENTS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   This component is "dumb" — it doesn't fetch any data
   or manage its own state. It just takes props and renders UI.

   By keeping it separate from the logic (which lives in useBudget),
   we can easily reuse this visual card on both the Budget page
   AND the Dashboard page.

   Notice how we calculate `isWarning` based on the percentage.
   We change styles dynamically in React using template literals:
   className={\`\${condition ? 'style-true' : 'style-false'}\`}
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function BudgetCard({ budget, spent, remaining, percentage, isOverBudget }) {
  // If no budget is set, prompt the user
  if (!budget || budget === 0) {
    return (
      <div className="ledger-card p-6 flex items-center gap-4 text-sepia bg-parchment-dark/30 border-dashed border-sepia/30">
        <div className="hidden sm:flex text-3xl opacity-40 font-heading">?</div>
        <div>
          <h3 className="text-lg font-heading mb-1 text-ink dark:text-parchment">No Budget Set</h3>
          <p className="text-sm font-ui opacity-80">
            Set a monthly limit to track your spending.
          </p>
        </div>
      </div>
    );
  }

  // Calculate danger states for visual feedback
  const isWarning = percentage >= 85 && percentage < 100;
  
  // Progress bar width should cap at 100% visually
  const barWidth = Math.min(percentage, 100);

  return (
    <div className="ledger-card p-6 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute right-0 top-0 opacity-[0.03] text-9xl pointer-events-none transform translate-x-1/4 -translate-y-1/4 font-heading">
        %
      </div>

      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-heading text-ink dark:text-parchment">Monthly Budget</h3>
        <span
          className={`px-2 py-1 rounded text-xs font-ui border transition-colors ${
            isOverBudget
              ? 'bg-danger/10 text-danger border-danger/30'
              : isWarning
              ? 'bg-warning/10 text-warning border-warning/30'
              : 'bg-success/10 text-success border-success/30'
          }`}
        >
          {percentage}% Used
        </span>
      </div>

      <p className="text-sm font-body text-sepia/80 mb-6">
        You have spent {formatCurrency(spent)} of your {formatCurrency(budget)} limit.
      </p>

      {/* Progress Bar Container */}
      <div className="h-4 bg-parchment-dark rounded-full overflow-hidden mb-3 border border-sepia/20 relative">
        <div
          className={`h-full transition-all duration-700 ease-out ${
            isOverBudget ? 'bg-danger' : isWarning ? 'bg-warning' : 'bg-success'
          }`}
          style={{ width: `${barWidth}%` }}
        />
        {/* Notch marker for 100% if over budget */}
        {isOverBudget && (
          <div className="absolute top-0 bottom-0 left-0 w-full border-r border-danger/50 border-dashed z-10 opacity-50" />
        )}
      </div>

      <div className="flex items-center justify-between font-ui text-sm">
        <div className="flex items-center gap-1.5 text-sepia">
          {isOverBudget ? (
            <>
              <FiAlertTriangle className="text-danger" />
              <span className="text-danger font-medium text-xs uppercase tracking-wider">Over Budget</span>
            </>
          ) : (
            <>
              <FiCheckCircle className="text-success" />
              <span className="text-xs uppercase tracking-wider opacity-80">Remaining</span>
            </>
          )}
        </div>
        <span
          className={`font-bold font-heading text-lg ${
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
