import { FiTrash2, FiClock, FiEdit2 } from 'react-icons/fi';
import { format } from 'date-fns';
import { formatCurrency } from '../utils/currencyFormatter';

function TransactionCard({ transaction, onDelete }) {
  const { id, title, amount, category, type, date, notes, recurring } = transaction;
  const isIncome = type === 'income';

  return (
    <div className="ledger-card p-3.5 flex flex-col sm:flex-row sm:items-center gap-3">
      {/* Badge */}
      <div className="hidden sm:block shrink-0">
        <div className={`wax-seal wax-seal--${isIncome ? 'income' : category || 'food'}`}>
          {isIncome ? '+' : category?.charAt(0)?.toUpperCase() || '-'}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4 className="truncate max-w-[200px] sm:max-w-none" style={{ fontFamily: 'var(--font-heading)' }}>
            {title}
          </h4>
          {recurring && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] border" style={{ fontFamily: 'var(--font-ui)', backgroundColor: 'rgba(217,119,6,0.1)', color: '#D97706', borderColor: 'rgba(217,119,6,0.2)' }}>
              <FiClock size={9} /> Recurring
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
          <span>{format(new Date(date), 'MMM dd, yyyy')}</span>
          <span className="w-0.5 h-0.5 rounded-full" style={{ backgroundColor: '#D1D5DB' }}></span>
          <span className="capitalize">{isIncome ? 'Income' : category}</span>
        </div>
        {notes && (
          <p className="text-sm mt-1 truncate" style={{ fontFamily: 'var(--font-body)', color: '#9CA3AF' }}>{notes}</p>
        )}
      </div>

      {/* Amount & Actions */}
      <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0 sm:border-0 pt-2.5 sm:pt-0" style={{ borderTop: '1px solid #F3F4F6' }}>
        <span className={`text-lg font-bold whitespace-nowrap ${isIncome ? 'text-success' : ''}`} style={{ fontFamily: 'var(--font-heading)' }}>
          {isIncome ? '+' : '-'}{formatCurrency(amount)}
        </span>
        <div className="flex gap-1">
          <button className="p-1.5 rounded transition-colors" style={{ color: '#9CA3AF' }} title="Edit">
            <FiEdit2 size={13} />
          </button>
          <button onClick={() => onDelete(id)} className="p-1.5 rounded transition-colors" style={{ color: '#9CA3AF' }} title="Delete">
            <FiTrash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TransactionCard;
