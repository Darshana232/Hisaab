import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiPlus } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import TransactionCard from '../components/TransactionCard';
import BudgetCard from '../components/BudgetCard';
import CurrencyConverter from '../components/CurrencyConverter';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: DASHBOARD AGGREGATION
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   This is the "hub" of our app. It pulls data from multiple
   Context hooks (useTransactions and useBudget) and brings
   all our small UI components together in one place.

   Notice how little LOGIC is actually in this file!
   Because we moved the heavy lifting into `useTransactions` 
   and `useBudget`, the Dashboard is clean and easy to read.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Dashboard() {
  const { balance, totalIncome, totalExpense, transactions, deleteTransaction } = useTransactions();
  const { budget, monthlySpent, remaining, percentage, isOverBudget } = useBudget();

  // Get only the 4 most recent transactions for the preview list
  const recentTransactions = transactions
    .slice() // copy array before sort
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page Header */}
      <header className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1
            className="text-3xl"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Financial Summary
          </h1>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2 shrink-0 justify-center">
            <FiPlus />
            New Entry
          </Link>
        </div>
      </header>

      {/* ━━━━━━━━━━━━━━━━━ SUMMARY METRICS ━━━━━━━━━━━━━━━━━ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Total Balance */}
        <div className="ledger-card p-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <FiDollarSign className="text-5xl" />
          </div>
          <p className="text-xs uppercase tracking-wider mb-2 opacity-70" style={{ fontFamily: 'var(--font-ui)' }}>
            Net Balance
          </p>
          <p className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            {formatCurrency(balance)}
          </p>
        </div>

        {/* Total Income */}
        <div className="ledger-card p-5 relative overflow-hidden group border-t-4 border-t-success/40">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <FiTrendingUp className="text-5xl text-success" />
          </div>
          <p className="text-xs uppercase tracking-wider mb-2 opacity-70" style={{ fontFamily: 'var(--font-ui)' }}>
            Total Income
          </p>
          <p className="text-3xl font-bold text-success" style={{ fontFamily: 'var(--font-heading)' }}>
            +{formatCurrency(totalIncome)}
          </p>
        </div>

        {/* Total Expense */}
        <div className="ledger-card p-5 relative overflow-hidden group border-t-4 border-t-danger/40">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <FiTrendingDown className="text-5xl text-danger" />
          </div>
          <p className="text-xs uppercase tracking-wider mb-2 opacity-70" style={{ fontFamily: 'var(--font-ui)' }}>
            Total Expense
          </p>
          <p className="text-3xl font-bold text-danger" style={{ fontFamily: 'var(--font-heading)' }}>
            -{formatCurrency(totalExpense)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* ━━━━━━━━━━━━━━━━━ RECENT TRANSACTIONS ━━━━━━━━━━━━━━━━━ */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-end justify-between border-b border-sepia/20 pb-2 mb-4">
            <h2 className="text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
              Recent Entries
            </h2>
            <Link
              to="/transactions"
              className="text-sm text-brass hover:text-ink dark:hover:text-parchment transition-colors"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              View Full Ledger →
            </Link>
          </div>

          <div className="space-y-3">
            {recentTransactions.length === 0 ? (
               <div className="text-center py-6 text-sepia italic text-sm border-2 border-dashed border-sepia/20 rounded-lg">
                No entries found. Go ahead and add some!
              </div>
            ) : (
              recentTransactions.map((transaction) => (
                <TransactionCard
                  key={transaction.id}
                  transaction={transaction}
                  onDelete={deleteTransaction}
                />
              ))
            )}
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━ QUICK TOOLS ━━━━━━━━━━━━━━━━━ */}
        <div className="space-y-6">

          <CurrencyConverter />

          <div>
            <h2 className="text-xl mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Monthly Limit
            </h2>
            <BudgetCard
              budget={budget}
              spent={monthlySpent}
              remaining={remaining}
              percentage={percentage}
              isOverBudget={isOverBudget}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Dashboard
