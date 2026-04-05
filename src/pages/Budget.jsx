import { useState } from 'react';
import { motion } from 'framer-motion';
import { useBudget } from '../hooks/useBudget';
import BudgetCard from '../components/BudgetCard';
import { toast } from 'react-toastify';

function Budget() {
  const { budget, setBudget, monthlySpent, remaining, percentage, isOverBudget } = useBudget();
  const [inputVal, setInputVal] = useState(budget ? budget.toString() : '');

  const handleUpdate = (e) => {
    e.preventDefault();
    const newBudget = parseFloat(inputVal);
    
    if (isNaN(newBudget) || newBudget < 0) {
      toast.error('Please enter a valid positive number.');
      return;
    }

    setBudget(newBudget);
    toast.success('Budget updated successfully!');
  };

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Page Header */}
      <header className="mb-6">
        <h1 style={{ fontFamily: 'var(--font-heading)' }}>
          Monthly Budget
        </h1>
        <p className="mt-0.5 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
          Set limits and monitor your spending for the current month.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Card */}
        <div>
          <BudgetCard
            budget={budget}
            spent={monthlySpent}
            remaining={remaining}
            percentage={percentage}
            isOverBudget={isOverBudget}
          />
        </div>

        {/* Update Form */}
        <div className="ledger-card p-5">
          <h3 className="mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Update Budget Limit
          </h3>
          <p className="text-sm mb-5 text-sepia/70" style={{ fontFamily: 'var(--font-body)' }}>
            Your budget helps track your pace of spending. It resets on the 1st of every month based on recorded transactions.
          </p>

          <form onSubmit={handleUpdate} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label className="sr-only">Budget Limit</label>
              <input
                type="number"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Enter new limit"
                className="vintage-input w-full"
                min="0"
                step="100"
              />
            </div>
            <button
              type="submit"
              className="brass-button whitespace-nowrap justify-center"
            >
              Save Limit
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}

export default Budget;
