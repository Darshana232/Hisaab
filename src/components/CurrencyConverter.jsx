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
        <FiDollarSign className="text-sepia text-lg" />
        <h3 className="font-heading">Currency Exchange</h3>
      </div>
      
      <p className="text-sm text-sepia mb-4">Convert from USD base rate.</p>

      {loading && (
        <div className="text-[11px] text-sepia flex items-center gap-1.5 mb-3" style={{ fontFamily: 'var(--font-ui)' }}>
          <FiRefreshCw className="animate-spin" size={12} /> Fetching rates...
        </div>
      )}
      {error && (
        <div className="text-[11px] mb-3" style={{ fontFamily: 'var(--font-ui)', color: '#DC2626' }}>Using fallback rates.</div>
      )}

      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <div className="px-2.5 py-2 rounded-lg text-xs font-medium" style={{ fontFamily: 'var(--font-ui)', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}>USD</div>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="vintage-input flex-1 min-w-0" min="0" />
        </div>
        <div className="flex items-center justify-center" style={{ color: '#D1D5DB' }}>
          <FiRefreshCw size={14} />
        </div>
        <div className="flex gap-2">
          <select value={targetCurrency} onChange={(e) => setTargetCurrency(e.target.value)} className="px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer" style={{ fontFamily: 'var(--font-ui)', backgroundColor: '#F3F4F6', border: '1px solid #E5E7EB' }}>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="JPY">JPY</option>
            <option value="CAD">CAD</option>
          </select>
          <div className="vintage-input flex-1 min-w-0 flex items-center text-sm font-medium" style={{ backgroundColor: 'transparent' }}>
            {!loading && !isNaN(result) ? result.toFixed(2) : '---'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrencyConverter;
