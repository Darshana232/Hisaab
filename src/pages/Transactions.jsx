import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPlus, FiSearch, FiFilter } from 'react-icons/fi';
import { GiQuillInk } from 'react-icons/gi';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: useMemo FOR EXPENSIVE OPERATIONS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   In React, a component re-renders whenever its state changes.
   If we have 1000 transactions, filtering and sorting them on
   EVERY re-render (even if just typing in the search box)
   could slow down the app.

   `useMemo` caches the result of a calculation.
   It only recalculates when one of its dependencies changes
   (like `transactions`, `searchTerm`, or `filterType`).

   COMMON BEGINNER MISTAKE:
   Using useMemo for everything. If the array is tiny or the
   calculation is simple, useMemo is slower than just calculating
   it. We use it here because filtering + sorting a potentially
   large array is a classic use case.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();
  
  // Local state for UI controls
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'income', 'expense'
  const [sortBy, setSortBy] = useState('date-desc'); // 'date-desc', 'date-asc', 'amount-desc', 'amount-asc'

  // Debounce the search term so we don't filter on every keystroke
  const debouncedSearch = useDebounce(searchTerm, 300);

  // The cached, filtered, and sorted list of transactions
  const processedTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        // 1. Filter by type
        if (filterType !== 'all' && t.type !== filterType) return false;
        
        // 2. Filter by search term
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
        // 3. Sort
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
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page Header */}
      <header className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1
              className="text-3xl"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Transaction Ledger
            </h1>
            <p className="mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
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
      <div className="ledger-card mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brass opacity-60" />
            <input
              type="text"
              placeholder="Search by title, notes, or category..."
              className="vintage-input pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Filter Dropdown */}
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

            {/* Sort Dropdown */}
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
      <div className="mb-4 text-sm text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
        Showing {processedTransactions.length} {processedTransactions.length === 1 ? 'entry' : 'entries'}
      </div>

      {/* Transaction List or Empty State */}
      {transactions.length === 0 ? (
        /* True Empty State (no data at all) */
        <div className="ledger-card ledger-card--ruled flex flex-col items-center justify-center py-16">
          <GiQuillInk className="text-4xl text-brass/30 mb-4" />
          <h3
            className="text-lg mb-2"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-leather)' }}
          >
            Your Ledger is Empty
          </h3>
          <p
            className="text-center max-w-sm mb-6"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)', fontStyle: 'italic' }}
          >
            No transactions have been recorded yet. Begin by adding your first financial entry.
          </p>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2">
            <FiPlus />
            Record First Entry
          </Link>
        </div>
      ) : processedTransactions.length === 0 ? (
        /* Search Empty State (no results match criteria) */
        <div className="ledger-card ledger-card--ruled flex flex-col items-center justify-center py-12">
          <FiSearch className="text-3xl text-brass/30 mb-3" />
          <p
            className="italic text-center"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}
          >
            No entries match your search and filter criteria.
          </p>
        </div>
      ) : (
        /* Render the list using our mapped TransactionCard components */
        <motion.div 
          className="space-y-3"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.05 }
            }
          }}
        >
          {processedTransactions.map((transaction) => (
            <motion.div 
              key={transaction.id}
              variants={{
                hidden: { opacity: 0, x: -10 },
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

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We brought the Transactions page to life!
   
   1. Data Connection: Connected to useTransactions hook.
   2. Local State: Added state for search, filter, and sort options.
   3. Optimization: Used useDebounce so we don't query while typing.
   4. useMemo: We implemented the filter and sort logic efficiently.
   5. List Rendering: We used Array.map() to turn our data array
      into an array of <TransactionCard /> components.

   Note how we pass `transaction` and `onDelete={deleteTransaction}`
   as props to the card. The card handles display; the context
   handles the data logic.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
