import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 CUSTOM HOOK: useBudget
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Same pattern as useTransactions — a clean wrapper
   around Context that adds computed values specific
   to budgeting.

   This hook is focused and small. That's by design!
   Each hook should do ONE THING well. If useTransactions
   also handled budget logic, it would become a messy
   "god hook" that's hard to reason about.

   This is called the SINGLE RESPONSIBILITY PRINCIPLE:
   every module/hook/function should have one clear job.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export function useBudget() {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error(
      'useBudget must be used within a <FinanceProvider>.'
    );
  }

  const { budget, setBudget, transactions } = context;

  // ── COMPUTED: How much was spent this month? ──
  const now = new Date();
  const monthlySpent = transactions
    .filter((t) => {
      if (t.type !== 'expense') return false;
      const date = new Date(t.date);
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, t) => sum + t.amount, 0);

  const remaining = budget - monthlySpent;
  const percentage = budget > 0 ? Math.round((monthlySpent / budget) * 100) : 0;
  const isOverBudget = monthlySpent > budget && budget > 0;

  return {
    budget,
    setBudget,
    monthlySpent,
    remaining,
    percentage,
    isOverBudget,
  };
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We built a focused budget hook that provides:
   - budget: the monthly limit (number)
   - setBudget: function to update it
   - monthlySpent: sum of this month's expenses
   - remaining: budget - spent
   - percentage: how much of the budget is used (0-100+)
   - isOverBudget: boolean flag for danger styling

   Notice how remaining, percentage, and isOverBudget are
   COMPUTED from budget and transactions — we don't store
   them separately. This prevents bugs from data getting
   out of sync.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
