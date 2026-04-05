import { FiTrash2, FiClock, FiEdit2 } from 'react-icons/fi';
import { format } from 'date-fns';
import { formatCurrency } from '../utils/currencyFormatter';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: COMPONENT PROPS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Props (short for properties) allow us to pass data from a 
   parent component to a child component. Here, TransactionCard
   takes a single `transaction` object as a prop, plus an `onDelete`
   function.

   By doing this, the TransactionCard doesn't need to know WHERE
   the data came from. It just knows how to display it. This makes
   it highly reusable — we can use it on the Dashboard, the
   Transactions page, or anywhere else!

   COMMON BEGINNER MISTAKE:
   Passing too many individual props (title, amount, date, etc.)
   instead of grouping them into one object (transaction={...}).
   Grouping them keeps the API cleaner.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function TransactionCard({ transaction, onDelete }) {
  const { id, title, amount, category, type, date, notes, recurring } = transaction;

  const isIncome = type === 'income';

  return (
    <div className="ledger-card p-4 flex flex-col sm:flex-row sm:items-center gap-4 transition-all">
      {/* Category Wax Seal Avatar */}
      <div className="hidden sm:block shrink-0">
        <div className={`wax-seal wax-seal--${isIncome ? 'income' : category || 'food'}`}>
          {isIncome ? '+' : category?.charAt(0) || '-'}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4
            className="text-lg truncate max-w-[200px] sm:max-w-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h4>
          {recurring && (
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs border border-warning/20"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              <FiClock size={10} /> Recurring
            </span>
          )}
        </div>
        
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs opacity-70"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          <span className="uppercase tracking-wider text-brass">
            {format(new Date(date), 'MMM dd, yyyy')}
          </span>
          <span className="w-1 h-1 rounded-full bg-sepia/40"></span>
          <span className="uppercase tracking-wider">
            {isIncome ? 'Income' : category}
          </span>
        </div>

        {notes && (
          <p
            className="text-sm mt-2 italic text-sepia/80 truncate"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            &quot;{notes}&quot;
          </p>
        )}
      </div>

      {/* Amount and Actions */}
      <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0 border-t border-sepia/20 sm:border-0 pt-3 sm:pt-0">
        <span
          className={`text-xl font-bold whitespace-nowrap ${
            isIncome ? 'text-success' : 'text-ink dark:text-candlelight'
          }`}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {isIncome ? '+' : '-'}{formatCurrency(amount)}
        </span>

        {/* Actions */}
        <div className="flex gap-2">
           {/* Edit feature is placeholder for future expansion, but we add the icon */}
          <button
            className="p-1.5 rounded text-sepia/60 hover:text-brass hover:bg-brass/10 transition-colors"
            title="Edit (Coming soon)"
          >
            <FiEdit2 size={14} />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-1.5 rounded text-danger/60 hover:text-danger hover:bg-danger/10 transition-colors"
            title="Delete entry"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We created the TransactionCard component!
   
   1. It takes `transaction` and `onDelete` as props.
   2. It formats the date nicely using `date-fns`.
   3. It formats the money cleanly using our `formatCurrency` utility.
   4. It shows a wax seal if it has a category.
   5. It uses our vintage font variables directly.

   This component will be repeated dozens of times on the
   Transactions page and Dashboard, so encapsulating it here
   is extremely important for clean code.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
