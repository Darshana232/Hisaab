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
      className="w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <header className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 style={{ fontFamily: 'var(--font-heading)' }}>Overview</h1>
          <Link to="/transactions/new" className="brass-button inline-flex items-center gap-2 shrink-0 justify-center">
            <FiPlus size={14} />
            New Entry
          </Link>
        </div>
      </header>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-5 sm:mb-6">
        <div className="ledger-card p-4">
          <p className="text-[11px] uppercase tracking-wider mb-1 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
            Net Balance
          </p>
          <p className="text-2xl font-bold dark:!text-[#F1F5F9]" style={{ fontFamily: 'var(--font-heading)' }}>
            {formatCurrency(balance)}
          </p>
        </div>

        <div className="ledger-card p-4">
          <p className="text-[11px] uppercase tracking-wider mb-1 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
            Total Income
          </p>
          <p className="text-2xl font-bold text-success" style={{ fontFamily: 'var(--font-heading)' }}>
            +{formatCurrency(totalIncome)}
          </p>
        </div>

        <div className="ledger-card p-4">
          <p className="text-[11px] uppercase tracking-wider mb-1 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
            Total Expense
          </p>
          <p className="text-2xl font-bold text-danger" style={{ fontFamily: 'var(--font-heading)' }}>
            -{formatCurrency(totalExpense)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        <div className="lg:col-span-2 space-y-2.5 sm:space-y-3">
          <div className="flex items-end justify-between pb-2 mb-3" style={{ borderBottom: '1px solid #E5E7EB' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)' }}>Recent Entries</h2>
            <Link
              to="/transactions"
              className="text-xs text-sepia hover:text-ink transition-colors"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              View All
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentTransactions.length === 0 ? (
              <div className="text-center py-6 text-sepia text-sm rounded-lg" style={{ fontFamily: 'var(--font-body)', border: '1px dashed #D1D5DB' }}>
                No entries yet. Add your first transaction to get started.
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

export default Dashboard;
