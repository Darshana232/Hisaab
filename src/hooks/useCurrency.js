import { useState, useEffect } from 'react';
import { getCurrencyRates } from '../services/api';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: DATA FETCHING WITH useEffect
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   useEffect with [] (empty dependency array) runs ONCE when
   the component mounts. This is the standard pattern for
   fetching initial data from an API.

   THE PATTERN:
   useEffect(() => {
     async function fetchData() {
       setLoading(true);
       try {
         const data = await someApiCall();
         setData(data);
       } catch (err) {
         setError(err.message);
       } finally {
         setLoading(false);
       }
     }
     fetchData();
   }, []);

   WHY THE INNER FUNCTION?
   useEffect's callback can't be async directly (it would return
   a Promise, but React expects either nothing or a cleanup function).
   So we define an async function INSIDE and call it immediately.

   COMMON BEGINNER MISTAKE:
   Making the useEffect callback itself async:
     useEffect(async () => { ... })  // ❌ DON'T DO THIS
   React will warn you because async functions return Promises,
   which React can't use as cleanup functions.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export function useCurrency(baseCurrency = 'INR') {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch exchange rates on mount (and when baseCurrency changes)
  useEffect(() => {
    let isCancelled = false; // Cleanup flag to prevent setting state on unmounted component

    async function fetchRates() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCurrencyRates(baseCurrency);
        if (!isCancelled) {
          setRates(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || 'Failed to fetch exchange rates');
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    fetchRates();

    // CLEANUP FUNCTION:
    // If the component unmounts before the API call finishes,
    // we set isCancelled = true so we don't try to setState
    // on a component that no longer exists (causes a React warning).
    return () => {
      isCancelled = true;
    };
  }, [baseCurrency]);

  /**
   * Convert an amount from one currency to another.
   * @param {number} amount - the amount to convert
   * @param {string} from - source currency code (e.g., 'INR')
   * @param {string} to - target currency code (e.g., 'USD')
   * @returns {number} - converted amount
   */
  const convert = (amount, from = 'INR', to = 'USD') => {
    if (!rates[from] || !rates[to]) return amount;
    // Convert: amount in `from` → base → `to`
    return (amount / rates[from]) * rates[to];
  };

  return {
    rates,
    convert,
    loading,
    error,
  };
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We built the useCurrency hook for exchange rate conversion:

   1. On mount, it fetches rates from the exchange API
   2. Provides a convert(amount, from, to) function
   3. Tracks loading and error states for the UI
   4. Uses a cleanup flag (isCancelled) to prevent memory leaks

   THE CLEANUP PATTERN is critical for real-world apps:
   If a user navigates away before an API call finishes,
   React unmounts the component. Without cleanup, the callback
   would try to setState on a dead component → React warning.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
