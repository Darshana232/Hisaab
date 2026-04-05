import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { GiQuillInk } from 'react-icons/gi';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useTransactions } from '../hooks/useTransactions';

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: FORM VALIDATION WITH YUP
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Yup is a schema builder for value parsing and validation.
   We define a "schema" of what a valid transaction looks like:
   - Must have a title (min 3 chars).
   - Must have an amount > 0.
   - Must select a category.

   React-hook-form uses this schema automatically! If the user
   submits bad data, the form WON'T submit, and yup will
   provide error messages for each field.

   COMMON BEGINNER MISTAKE:
   Writing dozens of `if (!amount) setError(...)` block lines
   manually. Schema validation is much cleaner and scales well.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const transactionSchema = yup.object().shape({
  type: yup.string().oneOf(['income', 'expense']).required(),
  title: yup.string().required('Title is required').min(3, 'Title must be at least 3 characters'),
  amount: yup.number().typeError('Must be a number').positive('Amount must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string().max(200, 'Notes cannot be that long'),
  recurring: yup.boolean(),
});

const categories = [
  'Food', 'Travel', 'Rent', 'Shopping',
  'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Income'
];

function AddTransaction() {
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     📖 REACT-HOOK-FORM EXPLAINED
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     - register: connects an input to the form state
     - handleSubmit: wraps your submit function to run validation first
     - errors: object containing any validation errors
     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(transactionSchema),
    defaultValues: {
      type: 'expense',
      title: '',
      amount: '',
      category: '',
      date: new Date().toISOString().split('T')[0], // Defaults to today, YYYY-MM-DD
      notes: '',
      recurring: false,
    },
  });

  const transactionType = watch('type'); // Lets us react to 'type' changing visually

  const onSubmit = (data) => {
    // 1. Add it to our global context
    addTransaction(data);
    
    // 2. Show a toast notification
    toast.success(`Recorded ${data.type} successfully!`, {
      icon: <GiQuillInk className="text-brass" />
    });
    
    // 3. Navigate back to ledger
    navigate('/transactions');
  };

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Back Link */}
      <Link
        to="/transactions"
        className="inline-flex items-center gap-2 mb-6 text-sm transition-colors hover:text-brass"
        style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-sepia)' }}
      >
        <FiArrowLeft />
        Back to Ledger
      </Link>

      {/* Page Header */}
      <header className="mb-8">
        <h1
          className="text-3xl"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          New Ledger Entry
        </h1>
        <p className="mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
          Record a new income or expense in your ledger.
        </p>
      </header>

      {/* Form */}
      <div className="ledger-card ledger-card--ruled ledger-card--margin">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          
          {/* Transaction Type Toggle */}
          <div>
            <label
              className="block text-xs uppercase tracking-wider mb-2"
              style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
            >
              Entry Type
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setValue('type', 'expense');
                  setValue('category', ''); // reset category on type switch
                }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border-2
                  ${transactionType === 'expense'
                    ? 'bg-danger/10 text-danger border-danger/30'
                    : 'bg-parchment-dark/50 text-sepia border-transparent hover:bg-parchment-dark/80'
                  }`}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => {
                  setValue('type', 'income');
                  setValue('category', 'income'); // auto set to income
                }}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border-2
                  ${transactionType === 'income'
                    ? 'bg-success/10 text-success border-success/30'
                    : 'bg-parchment-dark/50 text-sepia border-transparent hover:bg-parchment-dark/80'
                  }`}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                Income
              </button>
            </div>
            {/* hidden input so react-hook-form grabs the value */}
            <input type="hidden" {...register('type')} />
          </div>

          {/* Title */}
          <div>
            <label
              className="block text-xs uppercase tracking-wider mb-2"
              style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
            >
              Title
            </label>
            <input
              type="text"
              {...register('title')}
              placeholder="e.g., Monthly rent payment"
              className={`vintage-input ${errors.title ? 'border-danger focus:border-danger' : ''}`}
            />
            {errors.title && (
              <p className="flex items-center gap-1 text-danger text-xs mt-1" style={{ fontFamily: 'var(--font-ui)' }}>
                <FiAlertCircle /> {errors.title.message}
              </p>
            )}
          </div>

          {/* Amount & Category Row */}
          <div className="flex flex-col sm:flex-row gap-5">
            {/* Amount */}
            <div className="flex-1">
              <label
                className="block text-xs uppercase tracking-wider mb-2"
                style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
              >
                Amount (₹)
              </label>
              <input
                type="number"
                {...register('amount')}
                placeholder="0.00"
                className={`vintage-input ${errors.amount ? 'border-danger focus:border-danger' : ''}`}
                min="0"
                step="0.01"
              />
              {errors.amount && (
                <p className="flex items-center gap-1 text-danger text-xs mt-1" style={{ fontFamily: 'var(--font-ui)' }}>
                  <FiAlertCircle /> {errors.amount.message}
                </p>
              )}
            </div>

            {/* Category */}
            <div className="flex-1">
              <label
                className="block text-xs uppercase tracking-wider mb-2"
                style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
              >
                Category
              </label>
              <select
                {...register('category')}
                className={`vintage-input ${errors.category ? 'border-danger focus:border-danger' : ''}`}
                style={{ cursor: 'pointer' }}
                disabled={transactionType === 'income'}
              >
                <option value="">Select a category...</option>
                {categories.map((cat) => {
                  // If expense, don't show "Income". If income, only select "Income".
                  if (transactionType === 'expense' && cat === 'Income') return null;
                  return (
                    <option key={cat} value={cat.toLowerCase()}>
                      {cat}
                    </option>
                  );
                })}
              </select>
              {errors.category && (
                <p className="flex items-center gap-1 text-danger text-xs mt-1" style={{ fontFamily: 'var(--font-ui)' }}>
                  <FiAlertCircle /> {errors.category.message}
                </p>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label
              className="block text-xs uppercase tracking-wider mb-2"
              style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
            >
              Date
            </label>
            <input 
               type="date" 
               {...register('date')}
               className={`vintage-input w-full sm:w-auto ${errors.date ? 'border-danger focus:border-danger' : ''}`} 
            />
          </div>

          {/* Notes */}
          <div>
            <label
              className="block text-xs uppercase tracking-wider mb-2"
              style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
            >
              Notes (optional)
            </label>
            <textarea
              {...register('notes')}
              rows={3}
              placeholder="Any additional details..."
              className="vintage-input resize-none"
            />
          </div>

          {/* Recurring Toggle (Only for expense) */}
          {transactionType === 'expense' && (
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="recurring"
                {...register('recurring')}
                className="w-4 h-4 accent-brass rounded"
              />
              <label
                htmlFor="recurring"
                className="text-sm"
                style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-sepia)' }}
              >
                This is a monthly recurring block
              </label>
            </div>
          )}

          {/* Submit */}
          <div className="pt-4">
            <button type="submit" className="brass-button w-full flex text-center justify-center">
              Record Entry
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

export default AddTransaction;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We brought the AddTransaction page to life!
   
   1. Form Management: We used `react-hook-form` to handle the inputs and state.
   2. Validation: We created a `yup` schema. It ensures amounts are numbers,
      positive, titles are provided, etc.
   3. Submission: On submit, it calls the `addTransaction` from context,
      shows a success Toast notification, and routes back to the ledger!
   4. UI Reactivity: If "Income" is selected, the category auto-locks to 'Income'
      and we hide the "recurring" checkbox. Simple but highly effective UX.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
