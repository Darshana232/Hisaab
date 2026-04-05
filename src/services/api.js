/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 API SERVICE FILE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   This file will hold all external API calls:
   1. getCurrencyRates() → fetches exchange rates from exchangerate-api.com
   2. getAISpendingInsights(transactions) → sends data to Claude AI for tips

   WHY A SEPARATE FILE?
   Keeping API calls in one place (not scattered in components) means:
   - Easy to find and update API URLs
   - Easy to add error handling or retry logic in one place
   - Components don't need to know HOW data is fetched, just WHAT they get

   This is called the "Service Layer" pattern — very common in real apps.

   We'll build the full implementations in Phase 6.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

import axios from 'axios';

const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest';
const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';

/**
 * Fetch exchange rates for a given base currency.
 * @param {string} baseCurrency - e.g., 'INR', 'USD'
 * @returns {Promise<Object>} - rates object
 */
export async function getCurrencyRates(baseCurrency = 'USD') {
  try {
    const response = await axios.get(`${EXCHANGE_API_URL}/${baseCurrency}`);
    return response.data.rates;
  } catch (error) {
    console.error('Failed to fetch currency rates:', error);
    throw error;
  }
}

/**
 * Send transaction data to Claude AI and get spending tips.
 * @param {Array} transactions - array of transaction objects
 * @returns {Promise<string[]>} - array of 3 tip strings
 */
export async function getAISpendingInsights(transactions) {
  // Will be implemented in Phase 6
  return [
    'Track your daily expenses to identify patterns.',
    'Consider setting category-specific budget limits.',
    'Review recurring subscriptions — cancel unused ones.',
  ];
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We created the service layer with placeholder functions.
   They return mock data for now so the app can render something.
   In Phase 6, we'll add real axios calls to the APIs.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
