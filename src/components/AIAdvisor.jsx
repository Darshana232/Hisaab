import { useState } from 'react';
import { FiMessageSquare, FiCpu, FiAlertCircle } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';

function AIAdvisor() {
  const { transactions, balance, totalIncome, totalExpense } = useTransactions();
  
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState('');
  const [error, setError] = useState(null);

  const getAdvice = () => {
    if (loading) return;
    
    setLoading(true);
    setAdvice('');
    setError(null);

    setTimeout(() => {
      try {
        if (transactions.length === 0) {
          setAdvice("Your ledger is currently empty. Financial insights will be available once you record some transactions.");
        } else if (totalExpense > totalIncome && totalIncome > 0) {
          setAdvice(`You are currently running a deficit of ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(totalExpense - totalIncome)}. Consider reviewing recent expenses to identify areas for reduction.`);
        } else if (balance > 10000) {
          setAdvice(`Strong position with a balance of ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(balance)}. Consider allocating excess funds to savings or investments.`);
        } else {
          setAdvice("Your finances appear stable. Continue tracking daily expenses to build stronger financial awareness over time.");
        }
      } catch (err) {
        setError("Unable to generate analysis at this time. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="ledger-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <FiCpu className="text-brass text-lg" />
        <h3 className="font-heading">AI Financial Advisor</h3>
      </div>
      
      <p className="text-sm text-sepia/80 mb-5" style={{ fontFamily: 'var(--font-body)' }}>
        Get a personalized analysis of your current financial standing.
      </p>

      {/* Advice Display */}
      {advice && (
        <div className="mb-5 p-3.5 bg-parchment-dark/30 border-l-2 border-brass rounded-r text-sm leading-relaxed text-ink dark:text-parchment" style={{ fontFamily: 'var(--font-body)' }}>
          {advice}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-5 p-3 bg-danger/10 text-danger text-sm flex items-center gap-2 rounded" style={{ fontFamily: 'var(--font-ui)' }}>
          <FiAlertCircle /> {error}
        </div>
      )}

      <button
        onClick={getAdvice}
        disabled={loading}
        className={`w-full py-2.5 rounded-lg text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2
          ${loading 
            ? 'bg-parchment-dark text-sepia/50 cursor-not-allowed border-none' 
            : 'bg-ink text-parchment hover:bg-ink/90 dark:bg-brass dark:text-ink dark:hover:bg-brass/90'
          }
        `}
        style={{ fontFamily: 'var(--font-ui)' }}
      >
        {loading ? (
          <>
            <div className="w-3.5 h-3.5 rounded-full border-2 border-sepia/30 border-t-sepia animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <FiMessageSquare />
            Request Insights
          </>
        )}
      </button>
    </div>
  );
}

export default AIAdvisor;
