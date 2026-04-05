import { useState } from 'react';
import { FiMessageSquare, FiCpu, FiAlertCircle } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: SIMULATING API CALLS / MOCKS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   In a real app, you would send your `transactions` to a backend
   server, which would securely contact the Claude/OpenAI API.
   
   ⚠️ NEVER put your API keys in frontend React code (even in .env)!
   Frontend code is public; anyone can open DevTools and steal it.

   For this project, we are simulating an AI response based
   on a few simple heuristics (rules) to demonstrate the UI
   without requiring you to pay for API usage or set up a server.
   
   If you ever want to make this real, you would replace the
   `generateAnalysis()` function with a `fetch()` to your backend!
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function AIAdvisor() {
  const { transactions, balance, totalIncome, totalExpense } = useTransactions();
  
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState('');
  const [error, setError] = useState(null);

  const getAdvice = () => {
    // Prevent multiple clicks while loading
    if (loading) return;
    
    setLoading(true);
    setAdvice('');
    setError(null);

    // Simulate network delay (2 seconds) to show loading state
    setTimeout(() => {
      try {
        if (transactions.length === 0) {
          setAdvice("Your ledger is currently empty. I am unable to provide financial insights until you record some transactions.");
        } else if (totalExpense > totalIncome && totalIncome > 0) {
          setAdvice(`I noticed you're currently running a deficit of ₹${(totalExpense - totalIncome).toLocaleString()}. Consider reviewing your recent expenses to find areas where you can cut back this month.`);
        } else if (balance > 10000) {
          setAdvice(`Excellent work! You have a strong positive balance of ₹${balance.toLocaleString()}. This is a great opportunity to move some excess funds into savings or investments.`);
        } else {
          setAdvice("Your ledger appears stable. Continue tracking your daily expenses. By consistently monitoring your entries, you'll build stronger financial awareness.");
        }
      } catch (err) {
        setError("The advisor crystal ball is clouded today. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="ledger-card p-6 border border-brass/20 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-6 -bottom-6 text-[120px] text-brass/5 rotate-12 pointer-events-none">
        <FiCpu />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <FiCpu className="text-brass text-xl" />
        <h3 className="text-lg font-heading">AI Financial Advisor</h3>
      </div>
      
      <p className="text-sm font-body text-sepia/90 mb-6">
        Request an instant, personalized analysis of your current ledger standing.
      </p>

      {/* Advice Readout Area */}
      {advice && (
        <div className="mb-6 p-4 bg-parchment-dark/40 border-l-2 border-brass rounded-r text-sm font-body italic leading-relaxed text-ink dark:text-parchment">
          &quot;{advice}&quot;
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-6 p-3 bg-danger/10 text-danger text-sm font-ui flex items-center gap-2 rounded">
          <FiAlertCircle /> {error}
        </div>
      )}

      <button
        onClick={getAdvice}
        disabled={loading}
        className={`w-full py-3 rounded-lg text-sm uppercase tracking-widest transition-all duration-300 font-ui flex items-center justify-center gap-2
          ${loading 
            ? 'bg-parchment-dark text-sepia/50 cursor-not-allowed border-none' 
            : 'bg-ink text-parchment hover:bg-ink/90 shadow-md hover:shadow-lg dark:bg-brass dark:text-ink dark:hover:bg-brass/90'
          }
        `}
      >
        {loading ? (
          <>
            <div className="w-4 h-4 rounded-full border-2 border-sepia/30 border-t-sepia animate-spin" />
            Analyzing Ledger...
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
