import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import TransactionCard from '../components/TransactionCard';
import BudgetCard from '../components/BudgetCard';
import CurrencyConverter from '../components/CurrencyConverter';

function Dashboard() {
  const { balance, totalIncome, totalExpense, transactions, deleteTransaction } = useTransactions();
  const { budget, monthlySpent, remaining, percentage, isOverBudget } = useBudget();

  const recentTransactions = transactions
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Page Header */}
      <header className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 style={{ fontFamily: 'var(--font-heading)' }}>
            Financial Summary
          </h1>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2 shrink-0 justify-center">
            <FiPlus />
            New Entry
          </Link>
        </div>
      </header>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {/* Net Balance */}
        <div className="ledger-card p-4">
          <p className="text-[11px] uppercase tracking-wider mb-1.5 opacity-60" style={{ fontFamily: 'var(--font-ui)' }}>
            Net Balance
          </p>
          <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            {formatCurrency(balance)}
          </p>
        </div>

        {/* Total Income */}
        <div className="ledger-card p-4 border-l-2 border-l-success/40">
          <p className="text-[11px] uppercase tracking-wider mb-1.5 opacity-60" style={{ fontFamily: 'var(--font-ui)' }}>
            Total Income
          </p>
          <p className="text-2xl font-bold text-success" style={{ fontFamily: 'var(--font-heading)' }}>
            +{formatCurrency(totalIncome)}
          </p>
        </div>

        {/* Total Expense */}
        <div className="ledger-card p-4 border-l-2 border-l-danger/40">
          <p className="text-[11px] uppercase tracking-wider mb-1.5 opacity-60" style={{ fontFamily: 'var(--font-ui)' }}>
            Total Expense
          </p>
          <p className="text-2xl font-bold text-danger" style={{ fontFamily: 'var(--font-heading)' }}>
            -{formatCurrency(totalExpense)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="xl:col-span-2 space-y-3">
          <div className="flex items-end justify-between border-b border-sepia/15 pb-2 mb-3">
            <h2 style={{ fontFamily: 'var(--font-heading)' }}>
              Recent Entries
            </h2>
            <Link
              to="/transactions"
              className="text-xs text-brass hover:text-ink dark:hover:text-parchment transition-colors"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              View All
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentTransactions.length === 0 ? (
               <div className="text-center py-6 text-sepia/70 text-sm border border-dashed border-sepia/20 rounded-lg" style={{ fontFamily: 'var(--font-body)' }}>
                No entries found. Add your first transaction to get started.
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

        {/* Quick Tools */}
        <div className="space-y-4">
          <CurrencyConverter />

          <div>
            <h2 className="text-lg mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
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
