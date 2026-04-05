import { useState } from 'react';
import { FiRefreshCw, FiDollarSign } from 'react-icons/fi';
import { useCurrency } from '../hooks/useCurrency';

function CurrencyConverter() {
  const { convert, loading, error } = useCurrency('USD');
  
  const [amount, setAmount] = useState('100');
  const [targetCurrency, setTargetCurrency] = useState('INR');

  const result = convert(parseFloat(amount) || 0, 'USD', targetCurrency);

  return (
    <div className="ledger-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <FiDollarSign className="text-brass text-lg" />
        <h3 className="font-heading">Currency Exchange</h3>
      </div>
      
      <p className="text-sm text-sepia/70 mb-4" style={{ fontFamily: 'var(--font-body)' }}>
        Convert values from USD base rate.
      </p>

      {loading && (
        <div className="text-[11px] text-brass flex items-center gap-1.5 mb-3" style={{ fontFamily: 'var(--font-ui)' }}>
          <FiRefreshCw className="animate-spin" size={12} /> Fetching live rates...
        </div>
      )}
      
      {error && (
        <div className="text-[11px] text-danger mb-3" style={{ fontFamily: 'var(--font-ui)' }}>
           Unable to fetch live rates. Using fallback values.
        </div>
      )}

      <div className="flex flex-col gap-3">
        {/* Source: USD */}
        <div className="flex gap-2">
          <div className="bg-parchment-dark/40 border border-sepia/15 px-2.5 py-2 rounded text-xs flex items-center shrink-0" style={{ fontFamily: 'var(--font-ui)' }}>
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

        <div className="flex items-center justify-center text-sepia/40">
          <FiRefreshCw size={14} />
        </div>

        {/* Target */}
        <div className="flex gap-2">
          <select 
             value={targetCurrency}
             onChange={(e) => setTargetCurrency(e.target.value)}
             className="bg-parchment-dark/40 border border-sepia/15 px-2.5 py-2 rounded text-xs shrink-0 cursor-pointer"
             style={{ fontFamily: 'var(--font-ui)' }}
          >
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
            <option value="CAD">CAD</option>
          </select>
          
          <div className="vintage-input flex-1 min-w-0 flex items-center bg-transparent text-sm">
            {!loading && !isNaN(result) ? result.toFixed(2) : '---'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrencyConverter;
