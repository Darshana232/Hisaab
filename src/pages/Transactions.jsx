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
          return (
            t.title.toLowerCase().includes(lowerSearch) ||
            t.notes?.toLowerCase().includes(lowerSearch) ||
            t.category?.toLowerCase().includes(lowerSearch)
          );
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'date-desc': return new Date(b.date) - new Date(a.date);
          case 'date-asc': return new Date(a.date) - new Date(b.date);
          case 'amount-desc': return b.amount - a.amount;
          case 'amount-asc': return a.amount - b.amount;
          default: return 0;
        }
      });
  }, [transactions, filterType, debouncedSearch, sortBy]);

  return (
    <motion.div 
      className="w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <header className="mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)' }}>Transactions</h1>
            <p className="mt-0.5 text-sm text-sepia">All recorded entries.</p>
          </div>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2 shrink-0">
            <FiPlus size={14} />
            New Entry
          </Link>
        </div>
      </header>

      {/* Filters */}
      <div className="ledger-card mb-4 sm:mb-5 p-2.5 sm:p-3">
        <div className="flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search entries..."
              className="vintage-input pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <select className="vintage-input py-2" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>
            <select className="vintage-input py-2" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date-desc">Newest</option>
              <option value="date-asc">Oldest</option>
              <option value="amount-desc">Highest</option>
              <option value="amount-asc">Lowest</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-3 text-[11px] text-sepia uppercase tracking-wider" style={{ fontFamily: 'var(--font-ui)' }}>
        {processedTransactions.length} {processedTransactions.length === 1 ? 'entry' : 'entries'}
      </div>

      {transactions.length === 0 ? (
        <div className="ledger-card flex flex-col items-center justify-center py-14">
          <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
            <FiPlus className="text-sepia text-lg" />
          </div>
          <h3 className="mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>No Transactions Yet</h3>
          <p className="text-center max-w-xs mb-5 text-sm text-sepia">
            Start tracking your finances by adding your first entry.
          </p>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2">
            <FiPlus size={14} />
            Add Entry
          </Link>
        </div>
      ) : processedTransactions.length === 0 ? (
        <div className="ledger-card flex flex-col items-center justify-center py-10">
          <FiSearch className="text-2xl text-gray-300 mb-2.5" />
          <p className="text-center text-sm text-sepia">No entries match your search criteria.</p>
        </div>
      ) : (
        <motion.div 
          className="space-y-2 sm:space-y-2.5"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03 } } }}
        >
          {processedTransactions.map((transaction) => (
            <motion.div 
              key={transaction.id}
              variants={{ hidden: { opacity: 0, y: 4 }, show: { opacity: 1, y: 0 } }}
            >
              <TransactionCard transaction={transaction} onDelete={deleteTransaction} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

export default Transactions;
