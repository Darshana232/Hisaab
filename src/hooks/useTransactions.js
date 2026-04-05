import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: CUSTOM HOOKS (Consuming Context)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   In Phase 1 we learned what custom hooks ARE — functions
   starting with "use" that encapsulate reusable logic.

   Now we're seeing their REAL power: creating a clean API
   for accessing Context data.

   WITHOUT THIS HOOK, every component would need:
     import { useContext } from 'react';
     import { FinanceContext } from '../context/FinanceContext';
     const { transactions, addTransaction } = useContext(FinanceContext);

   WITH THIS HOOK, it's just:
     import { useTransactions } from '../hooks/useTransactions';
     const { transactions, addTransaction } = useTransactions();

   That's 2 lines → 1 line, and we get FREE error checking!

   COMMON BEGINNER MISTAKE:
   Calling useContext directly in every component instead of
   creating a wrapper hook. The wrapper gives you:
   1. Cleaner imports
   2. Error protection (if Context is missing)
   3. A place to add computed values (totals, filtered lists, etc.)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export function useTransactions() {
  const context = useContext(FinanceContext);

  // Safety check: if someone uses this hook outside <FinanceProvider>,
  // give them a helpful error instead of a cryptic "cannot read property of null"
  if (!context) {
    throw new Error(
      'useTransactions must be used within a <FinanceProvider>. ' +
      'Make sure your component is wrapped in <FinanceProvider> in App.jsx or main.jsx.'
    );
  }

  const { transactions, addTransaction, updateTransaction, deleteTransaction } = context;

  // ── COMPUTED VALUES ──
  // These are derived from the transaction list.
  // They recalculate automatically on every render.

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const recurringExpenses = transactions.filter(
    (t) => t.type === 'expense' && t.recurring
  );

  const totalRecurring = recurringExpenses.reduce(
    (sum, t) => sum + t.amount, 0
  );

  // Get transactions for the current month
  const now = new Date();
  const currentMonthTransactions = transactions.filter((t) => {
    const date = new Date(t.date);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  });

  const monthlyIncome = currentMonthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyExpense = currentMonthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    // Raw state
    transactions,
    // CRUD operations
    addTransaction,
    updateTransaction,
    deleteTransaction,
    // Computed values
    totalIncome,
    totalExpense,
    balance,
    recurringExpenses,
    totalRecurring,
    currentMonthTransactions,
    monthlyIncome,
    monthlyExpense,
  };
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We built the useTransactions hook — a CLEAN API for
   accessing transaction data from anywhere in the app.

   It provides:
   - Raw data: transactions array
   - CRUD functions: add, update, delete
   - Computed values: totalIncome, totalExpense, balance,
     recurringExpenses, monthlyIncome, monthlyExpense

   COMPUTED VALUES are the secret sauce here.
   Instead of every component calculating totals on its own,
   this hook does it ONCE and exposes the results.

   Usage in any component:
     const { balance, monthlyExpense, addTransaction } = useTransactions();
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
