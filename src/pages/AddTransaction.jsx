import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useTransactions } from '../hooks/useTransactions';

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
      date: new Date().toISOString().split('T')[0],
      notes: '',
      recurring: false,
    },
  });

  const transactionType = watch('type');

  const onSubmit = (data) => {
    addTransaction(data);
    toast.success(`Recorded ${data.type} successfully!`);
    navigate('/transactions');
  };

  return (
    <motion.div 
      className="w-full pb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Back Link */}
      <Link
        to="/transactions"
        className="inline-flex items-center gap-1.5 mb-5 text-xs uppercase tracking-wider transition-colors hover:text-brass"
        style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-sepia)' }}
      >
        <FiArrowLeft size={14} />
        Back to Ledger
      </Link>

      {/* Page Header */}
      <header className="mb-6">
        <h1 style={{ fontFamily: 'var(--font-heading)' }}>
          New Ledger Entry
        </h1>
        <p className="mt-0.5 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
          Record a new income or expense in your ledger.
        </p>
      </header>

      {/* Form */}
      <div className="ledger-card p-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Transaction Type Toggle */}
          <div>
            <label
              className="block text-[11px] uppercase tracking-wider mb-1.5"
              style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
            >
              Entry Type
            </label>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setValue('type', 'expense');
                  setValue('category', '');
                }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 border
                  ${transactionType === 'expense'
                    ? 'bg-danger/10 text-danger border-danger/25'
                    : 'bg-parchment-dark/40 text-sepia border-transparent hover:bg-parchment-dark/60'
                  }`}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => {
                  setValue('type', 'income');
                  setValue('category', 'income');
                }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 border
                  ${transactionType === 'income'
                    ? 'bg-success/10 text-success border-success/25'
                    : 'bg-parchment-dark/40 text-sepia border-transparent hover:bg-parchment-dark/60'
                  }`}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                Income
              </button>
            </div>
            <input type="hidden" {...register('type')} />
          </div>

          {/* Title */}
          <div>
            <label
              className="block text-[11px] uppercase tracking-wider mb-1.5"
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
              <p className="flex items-center gap-1 text-danger text-[11px] mt-1" style={{ fontFamily: 'var(--font-ui)' }}>
                <FiAlertCircle size={12} /> {errors.title.message}
              </p>
            )}
          </div>

          {/* Amount & Category Row */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label
                className="block text-[11px] uppercase tracking-wider mb-1.5"
                style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-brass)' }}
              >
                Amount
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
                <p className="flex items-center gap-1 text-danger text-[11px] mt-1" style={{ fontFamily: 'var(--font-ui)' }}>
                  <FiAlertCircle size={12} /> {errors.amount.message}
                </p>
              )}
            </div>

            <div className="flex-1">
              <label
                className="block text-[11px] uppercase tracking-wider mb-1.5"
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
                  if (transactionType === 'expense' && cat === 'Income') return null;
                  return (
                    <option key={cat} value={cat.toLowerCase()}>
                      {cat}
                    </option>
                  );
                })}
              </select>
              {errors.category && (
                <p className="flex items-center gap-1 text-danger text-[11px] mt-1" style={{ fontFamily: 'var(--font-ui)' }}>
                  <FiAlertCircle size={12} /> {errors.category.message}
                </p>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label
              className="block text-[11px] uppercase tracking-wider mb-1.5"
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
              className="block text-[11px] uppercase tracking-wider mb-1.5"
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

          {/* Recurring Toggle */}
          {transactionType === 'expense' && (
            <div className="flex items-center gap-2.5">
              <input
                type="checkbox"
                id="recurring"
                {...register('recurring')}
                className="w-3.5 h-3.5 accent-brass rounded"
              />
              <label
                htmlFor="recurring"
                className="text-sm"
                style={{ fontFamily: 'var(--font-ui)', color: 'var(--color-sepia)' }}
              >
                Monthly recurring expense
              </label>
            </div>
          )}

          {/* Submit */}
          <div className="pt-3">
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
