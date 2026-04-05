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
          setAdvice("No data available. Add transactions for personalized insights.");
        } else if (totalExpense > totalIncome && totalIncome > 0) {
          setAdvice(`Running a deficit of ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(totalExpense - totalIncome)}. Review spending to identify reductions.`);
        } else if (balance > 10000) {
          setAdvice(`Healthy balance of ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(balance)}. Consider allocating surplus to savings.`);
        } else {
          setAdvice("Finances are stable. Continue consistent tracking for better visibility.");
        }
      } catch {
        setError("Analysis unavailable. Try again later.");
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="ledger-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <FiCpu className="text-sepia text-lg" />
        <h3 className="font-heading">AI Advisor</h3>
      </div>
      
      <p className="text-sm text-sepia mb-5">Personalized financial analysis based on your data.</p>

      {advice && (
        <div
          className="mb-5 p-3.5 rounded-r text-sm leading-relaxed"
          style={{
            backgroundColor: '#F9FAFB',
            borderLeft: '2px solid #1A1A2E',
          }}
        >
          {advice}
        </div>
      )}

      {error && (
        <div className="mb-5 p-3 text-sm flex items-center gap-2 rounded" style={{ backgroundColor: 'rgba(220,38,38,0.1)', color: '#DC2626', fontFamily: 'var(--font-ui)' }}>
          <FiAlertCircle /> {error}
        </div>
      )}

      <button
        onClick={getAdvice}
        disabled={loading}
        className="w-full py-2.5 rounded-lg text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2"
        style={{
          fontFamily: 'var(--font-ui)',
          backgroundColor: loading ? '#F3F4F6' : '#1A1A2E',
          color: loading ? '#9CA3AF' : '#FFFFFF',
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? (
          <>
            <div className="w-3.5 h-3.5 rounded-full animate-spin" style={{ border: '2px solid #D1D5DB', borderTopColor: '#6B7280' }} />
            Analyzing...
          </>
        ) : (
          <>
            <FiMessageSquare size={14} />
            Get Insights
          </>
        )}
      </button>
    </div>
  );
}

export default AIAdvisor;
