import { useState } from 'react';
import { FiRefreshCw, FiDollarSign } from 'react-icons/fi';
import { useCurrency } from '../hooks/useCurrency';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: LEVERAGING CUSTOM HOOKS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   We built `useCurrency` in Phase 2. Now we actually use it!
   
   This component doesn't fetch any data itself — the hook
   handles the API call and cleanup. This component just
   manages the local UI state (what the user typed) and
   calls the `convert` function provided by the hook.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function CurrencyConverter() {
  // We use our custom hook!
  const { convert, loading, error } = useCurrency('USD');
  
  const [amount, setAmount] = useState('100');
  const [targetCurrency, setTargetCurrency] = useState('INR');

  // We immediately calculate the resulting amount
  // If loading or error, it returns the raw amount, but we handle the UI gracefully below
  const result = convert(parseFloat(amount) || 0, 'USD', targetCurrency);

  return (
    <div className="ledger-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <FiDollarSign className="text-brass text-xl" />
        <h3 className="text-lg font-heading">Currency Exchange</h3>
      </div>
      
      <p className="text-sm font-body text-sepia/90 mb-6">
        Convert values from USD base. Check foreign transactions easily.
      </p>

      {/* Loading / Error States */}
      {loading && (
        <div className="text-xs text-brass font-ui flex items-center gap-2 mb-4">
          <FiRefreshCw className="animate-spin" /> Fetching live rates...
        </div>
      )}
      
      {error && (
        <div className="text-xs text-danger font-ui mb-4">
           Unable to fetch live rates. Using fallback values.
        </div>
      )}

      {/* Converter Form */}
      <div className="flex flex-col gap-4">
        
        {/* Source: USD */}
        <div className="flex gap-2">
          <div className="bg-parchment-dark/50 border border-sepia/20 px-3 py-2 rounded text-sm font-ui flex items-center shrink-0">
            USD
          </div>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="vintage-input flex-1 min-w-0"
            min="0"
          />
        </div>

        <div className="flex items-center justify-center text-sepia opacity-50">
          <FiRefreshCw />
        </div>

        {/* Target */}
        <div className="flex gap-2">
          <select 
             value={targetCurrency}
             onChange={(e) => setTargetCurrency(e.target.value)}
             className="bg-parchment-dark/50 border border-sepia/20 px-3 py-2 rounded text-sm font-ui shrink-0 cursor-pointer"
          >
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
            <option value="CAD">CAD</option>
          </select>
          
          <div className="vintage-input flex-1 min-w-0 flex items-center bg-transparent">
            {/* Show Result! */}
            {!loading && !isNaN(result) ? result.toFixed(2) : '---'}
          </div>
        </div>

      </div>
    </div>
  );
}

export default CurrencyConverter;
