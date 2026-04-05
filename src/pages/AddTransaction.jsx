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
  title: yup.string().required('Title is required').min(3, 'At least 3 characters'),
  amount: yup.number().typeError('Must be a number').positive('Must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string().max(200, 'Max 200 characters'),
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
    register, handleSubmit, watch, setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(transactionSchema),
    defaultValues: {
      type: 'expense', title: '', amount: '', category: '',
      date: new Date().toISOString().split('T')[0],
      notes: '', recurring: false,
    },
  });

  const transactionType = watch('type');

  const onSubmit = (data) => {
    addTransaction(data);
    toast.success(`${data.type === 'income' ? 'Income' : 'Expense'} recorded.`);
    navigate('/transactions');
  };

  return (
    <motion.div 
      className="w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to="/transactions"
        className="inline-flex items-center gap-1.5 mb-5 text-xs uppercase tracking-wider text-sepia hover:text-ink transition-colors"
        style={{ fontFamily: 'var(--font-ui)' }}
      >
        <FiArrowLeft size={14} />
        Back
      </Link>

      <header className="mb-6">
        <h1 style={{ fontFamily: 'var(--font-heading)' }}>New Entry</h1>
        <p className="mt-0.5 text-sm text-sepia">Record a new income or expense.</p>
      </header>

      <div className="ledger-card p-5 max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Type Toggle */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider mb-1.5 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
              Type
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setValue('type', 'expense'); setValue('category', ''); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all border ${
                  transactionType === 'expense'
                    ? 'bg-danger/10 text-danger border-danger/20'
                    : 'bg-gray-50 text-sepia border-gray-200 hover:bg-gray-100'
                }`}
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => { setValue('type', 'income'); setValue('category', 'income'); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all border ${
                  transactionType === 'income'
                    ? 'bg-success/10 text-success border-success/20'
                    : 'bg-gray-50 text-sepia border-gray-200 hover:bg-gray-100'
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
            <label className="block text-[11px] uppercase tracking-wider mb-1.5 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>Title</label>
            <input type="text" {...register('title')} placeholder="e.g., Monthly rent" className={`vintage-input ${errors.title ? 'border-danger' : ''}`} />
            {errors.title && <p className="flex items-center gap-1 text-danger text-[11px] mt-1" style={{ fontFamily: 'var(--font-ui)' }}><FiAlertCircle size={11} /> {errors.title.message}</p>}
          </div>

          {/* Amount & Category */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-[11px] uppercase tracking-wider mb-1.5 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>Amount</label>
              <input type="number" {...register('amount')} placeholder="0.00" className={`vintage-input ${errors.amount ? 'border-danger' : ''}`} min="0" step="0.01" />
              {errors.amount && <p className="flex items-center gap-1 text-danger text-[11px] mt-1" style={{ fontFamily: 'var(--font-ui)' }}><FiAlertCircle size={11} /> {errors.amount.message}</p>}
            </div>
            <div className="flex-1">
              <label className="block text-[11px] uppercase tracking-wider mb-1.5 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>Category</label>
              <select {...register('category')} className={`vintage-input ${errors.category ? 'border-danger' : ''}`} disabled={transactionType === 'income'}>
                <option value="">Select...</option>
                {categories.map((cat) => {
                  if (transactionType === 'expense' && cat === 'Income') return null;
                  return <option key={cat} value={cat.toLowerCase()}>{cat}</option>;
                })}
              </select>
              {errors.category && <p className="flex items-center gap-1 text-danger text-[11px] mt-1" style={{ fontFamily: 'var(--font-ui)' }}><FiAlertCircle size={11} /> {errors.category.message}</p>}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider mb-1.5 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>Date</label>
            <input type="date" {...register('date')} className={`vintage-input w-full sm:w-auto ${errors.date ? 'border-danger' : ''}`} />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[11px] uppercase tracking-wider mb-1.5 text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>Notes (optional)</label>
            <textarea {...register('notes')} rows={3} placeholder="Additional details..." className="vintage-input resize-none" />
          </div>

          {/* Recurring */}
          {transactionType === 'expense' && (
            <div className="flex items-center gap-2.5">
              <input type="checkbox" id="recurring" {...register('recurring')} className="w-3.5 h-3.5 accent-ink rounded" />
              <label htmlFor="recurring" className="text-sm text-sepia" style={{ fontFamily: 'var(--font-ui)' }}>
                Monthly recurring
              </label>
            </div>
          )}

          <div className="pt-2">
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
