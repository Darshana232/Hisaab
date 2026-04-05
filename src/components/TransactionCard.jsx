import { FiTrash2, FiClock, FiEdit2 } from 'react-icons/fi';
import { format } from 'date-fns';
import { formatCurrency } from '../utils/currencyFormatter';

function TransactionCard({ transaction, onDelete }) {
  const { id, title, amount, category, type, date, notes, recurring } = transaction;
  const isIncome = type === 'income';

  return (
    <div className="ledger-card p-3.5 flex flex-col sm:flex-row sm:items-center gap-3 transition-all">
      {/* Category Badge */}
      <div className="hidden sm:block shrink-0">
        <div className={`wax-seal wax-seal--${isIncome ? 'income' : category || 'food'}`}>
          {isIncome ? '+' : category?.charAt(0)?.toUpperCase() || '-'}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4
            className="truncate max-w-[200px] sm:max-w-none"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h4>
          {recurring && (
            <span
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-warning/10 text-warning text-[10px] border border-warning/20"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              <FiClock size={9} /> Recurring
            </span>
          )}
        </div>
        
        <div
          className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] opacity-60"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          <span className="uppercase tracking-wider text-brass">
            {format(new Date(date), 'MMM dd, yyyy')}
          </span>
          <span className="w-0.5 h-0.5 rounded-full bg-sepia/40"></span>
          <span className="uppercase tracking-wider">
            {isIncome ? 'Income' : category}
          </span>
        </div>

        {notes && (
          <p
            className="text-sm mt-1.5 text-sepia/70 truncate"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {notes}
          </p>
        )}
      </div>

      {/* Amount and Actions */}
      <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0 border-t border-sepia/15 sm:border-0 pt-2.5 sm:pt-0">
        <span
          className={`text-lg font-bold whitespace-nowrap ${
            isIncome ? 'text-success' : 'text-ink dark:text-candlelight'
          }`}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {isIncome ? '+' : '-'}{formatCurrency(amount)}
        </span>

        <div className="flex gap-1.5">
          <button
            className="p-1.5 rounded text-sepia/40 hover:text-brass hover:bg-brass/10 transition-colors"
            title="Edit (Coming soon)"
          >
            <FiEdit2 size={13} />
          </button>
          <button
            onClick={() => onDelete(id)}
            className="p-1.5 rounded text-danger/40 hover:text-danger hover:bg-danger/10 transition-colors"
            title="Delete entry"
          >
            <FiTrash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;
