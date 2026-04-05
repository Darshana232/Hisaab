import { useState } from 'react';
import { motion } from 'framer-motion';
import { GiQuillInk } from 'react-icons/gi';
import { useBudget } from '../hooks/useBudget';
import BudgetCard from '../components/BudgetCard';
import { toast } from 'react-toastify';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: CONTROLLED INPUTS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   On this page, we need a small form to update the budget limit.
   Since it's just one field, we don't need react-hook-form.
   Instead, we use a standard controlled input:
   
   <input value={state} onChange={(e) => setState(e.target.value)} />
   
   This ensures React's state is always the "single source of truth".
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function Budget() {
  const { budget, setBudget, monthlySpent, remaining, percentage, isOverBudget } = useBudget();
  
  // Local state for the input field. We initialize it with the current budget.
  // We use string '0' instead of number 0 so the input can be easily cleared.
  const [inputVal, setInputVal] = useState(budget ? budget.toString() : '');

  const handleUpdate = (e) => {
    e.preventDefault();
    const newBudget = parseFloat(inputVal);
    
    if (isNaN(newBudget) || newBudget < 0) {
      toast.error('Please enter a valid positive number.');
      return;
    }

    setBudget(newBudget);
    toast.success('Budget updated successfully!', {
      icon: <GiQuillInk className="text-brass" />
    });
  };

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page Header */}
      <header className="mb-8">
        <h1
          className="text-3xl"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Monthly Budget
        </h1>
        <p className="mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
          Set limits and monitor your spending for the current month.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: The Budget Card */}
        <div>
          <BudgetCard
            budget={budget}
            spent={monthlySpent}
            remaining={remaining}
            percentage={percentage}
            isOverBudget={isOverBudget}
          />
        </div>

        {/* Right Column: Update Form */}
        <div className="ledger-card p-6">
          <h3 className="text-lg mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Update Budget Limit
          </h3>
          <p className="text-sm mb-6 text-sepia/80" style={{ fontFamily: 'var(--font-body)' }}>
            Your budget helps track your pace of spending. It resets on the 1st of every month automatically based on the transactions recorded.
          </p>

          <form onSubmit={handleUpdate} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="sr-only">Budget Limit</label>
              <input
                type="number"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Enter new limit (₹)"
                className="vintage-input w-full"
                min="0"
                step="100"
              />
            </div>
            <button
              type="submit"
              className="brass-button whitespace-nowrap justify-center"
            >
              Save Definition
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default Budget;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We brought the Budget page to life!
   
   1. Data: We grabbed `budget`, `setBudget`, and all the computed
      metrics from our `useBudget` hook.
   2. UI: We rendered the `BudgetCard` component using those metrics.
   3. Interactivity: We built a small controlled form that allows
      the user to update their budget limit and shows a success toast.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
