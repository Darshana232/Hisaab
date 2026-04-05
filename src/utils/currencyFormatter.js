/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 UTILITY: CURRENCY FORMATTER
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   A small helper function to format numbers as currency.
   
   WHY A UTILITY FILE?
   Instead of writing "₹" + amount.toFixed(2) everywhere,
   we create ONE function and reuse it. If we later want to
   support USD or EUR formatting, we change it in ONE place.
   
   This is the DRY principle — Don't Repeat Yourself.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/**
 * Format a number as Indian Rupee currency.
 * @param {number} amount - the number to format
 * @param {string} currency - currency code (default: 'INR')
 * @returns {string} - formatted string like "₹1,50,000.00"
 */
export function formatCurrency(amount, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format a number as a compact short form.
 * e.g., 150000 → "₹1.5L"
 * @param {number} amount
 * @returns {string}
 */
export function formatCompactCurrency(amount) {
  if (Math.abs(amount) >= 10000000) {
    return '₹' + (amount / 10000000).toFixed(1) + 'Cr';
  }
  if (Math.abs(amount) >= 100000) {
    return '₹' + (amount / 100000).toFixed(1) + 'L';
  }
  if (Math.abs(amount) >= 1000) {
    return '₹' + (amount / 1000).toFixed(1) + 'K';
  }
  return '₹' + amount.toFixed(0);
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We created two currency formatting helpers:
   1. formatCurrency(5000) → "₹5,000.00" (full format with Indian commas)
   2. formatCompact(150000) → "₹1.5L" (compact for dashboard cards)
   
   We use Intl.NumberFormat — a built-in browser API that handles
   locale-specific formatting automatically (Indian numbering system
   uses lakhs and crores, not millions).
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
