import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const debouncedSearch = useDebounce(searchTerm, 300);

  const processedTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        if (filterType !== 'all' && t.type !== filterType) return false;
        if (debouncedSearch) {
          const lowerSearch = debouncedSearch.toLowerCase();
          const matchTitle = t.title.toLowerCase().includes(lowerSearch);
          const matchNotes = t.notes?.toLowerCase().includes(lowerSearch);
          const matchCategory = t.category?.toLowerCase().includes(lowerSearch);
          return matchTitle || matchNotes || matchCategory;
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'date-desc':
            return new Date(b.date) - new Date(a.date);
          case 'date-asc':
            return new Date(a.date) - new Date(b.date);
          case 'amount-desc':
            return b.amount - a.amount;
          case 'amount-asc':
            return a.amount - b.amount;
          default:
            return 0;
        }
      });
  }, [transactions, filterType, debouncedSearch, sortBy]);

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Page Header */}
      <header className="mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)' }}>
              Transaction Ledger
            </h1>
            <p className="mt-0.5 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
              A complete record of all your financial entries.
            </p>
          </div>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2 shrink-0">
            <FiPlus />
            New Entry
          </Link>
        </div>
      </header>

      {/* Search & Filter Bar */}
      <div className="ledger-card mb-5 p-3.5">
        <div className="flex flex-col md:flex-row gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brass/50" />
            <input
              type="text"
              placeholder="Search by title, notes, or category..."
              className="vintage-input pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <select
              className="vintage-input py-2"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              <option value="all">All Types</option>
              <option value="income">Income Only</option>
              <option value="expense">Expenses Only</option>
            </select>

            <select
              className="vintage-input py-2"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-3 text-[11px] text-sepia/70 uppercase tracking-wider" style={{ fontFamily: 'var(--font-ui)' }}>
        Showing {processedTransactions.length} {processedTransactions.length === 1 ? 'entry' : 'entries'}
      </div>

      {/* Transaction List or Empty State */}
      {transactions.length === 0 ? (
        <div className="ledger-card flex flex-col items-center justify-center py-14">
          <div className="w-10 h-10 rounded-full bg-brass/10 flex items-center justify-center mb-4">
            <FiPlus className="text-brass text-lg" />
          </div>
          <h3
            className="mb-1.5"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-leather)' }}
          >
            Your Ledger is Empty
          </h3>
          <p
            className="text-center max-w-xs mb-5 text-sm"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}
          >
            No transactions have been recorded yet. Begin by adding your first entry.
          </p>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2">
            <FiPlus />
            Record First Entry
          </Link>
        </div>
      ) : processedTransactions.length === 0 ? (
        <div className="ledger-card flex flex-col items-center justify-center py-10">
          <FiSearch className="text-2xl text-brass/30 mb-2.5" />
          <p
            className="text-center text-sm"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}
          >
            No entries match your search and filter criteria.
          </p>
        </div>
      ) : (
        <motion.div 
          className="space-y-2.5"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.04 }
            }
          }}
        >
          {processedTransactions.map((transaction) => (
            <motion.div 
              key={transaction.id}
              variants={{
                hidden: { opacity: 0, x: -8 },
                show: { opacity: 1, x: 0 }
              }}
            >
              <TransactionCard
                transaction={transaction}
                onDelete={deleteTransaction}
              />
            </motion.div>
          ))}
        </motion.div>
    )}
    </motion.div>
  );
}

export default Transactions;
