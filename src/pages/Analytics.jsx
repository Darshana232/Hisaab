import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiPieChart } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency, formatCompactCurrency } from '../utils/currencyFormatter';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line,
} from 'recharts';
import { format, parseISO, subMonths } from 'date-fns';

const CHART_COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#6366F1',
  '#EC4899', '#14B8A6', '#F97316', '#8B5CF6',
];

function Analytics() {
  const { transactions } = useTransactions();

  const categoryData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const grouped = expenses.reduce((acc, t) => {
      const cat = t.category || 'other';
      acc[cat] = (acc[cat] || 0) + t.amount;
      return acc;
    }, {});
    return Object.keys(grouped)
      .map((key) => ({ name: key.charAt(0).toUpperCase() + key.slice(1), value: grouped[key] }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const monthlyData = useMemo(() => {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = subMonths(now, i);
      months.push({ label: format(d, 'MMM'), monthKey: format(d, 'yyyy-MM'), income: 0, expense: 0, balance: 0 });
    }
    transactions.forEach((t) => {
      if (t.date) {
        const tMonthKey = format(parseISO(t.date), 'yyyy-MM');
        const monthObj = months.find((m) => m.monthKey === tMonthKey);
        if (monthObj) {
          if (t.type === 'income') monthObj.income += t.amount;
          if (t.type === 'expense') monthObj.expense += t.amount;
        }
      }
    });
    return months.map(m => ({ ...m, balance: m.income - m.expense }));
  }, [transactions]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div className="p-2.5 rounded-lg shadow-lg text-sm" style={{ fontFamily: 'var(--font-ui)', backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}>
          <p className="font-semibold mb-1 pb-1 text-xs" style={{ borderBottom: '1px solid #F3F4F6' }}>{label}</p>
          {payload.map((entry, i) => (
            <p key={i} className="text-xs" style={{ color: entry.color }}>{entry.name}: {formatCurrency(entry.value)}</p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div className="w-full" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <header className="mb-6">
        <h1 style={{ fontFamily: 'var(--font-heading)' }}>Analytics</h1>
        <p className="mt-0.5 text-sm text-sepia">Financial patterns and trends.</p>
      </header>

      {transactions.length === 0 ? (
        <div className="ledger-card p-8 sm:p-10 text-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: '#F3F4F6' }}>
            <FiPieChart className="text-sepia text-lg" />
          </div>
          <p className="text-sm text-sepia">Add transactions to see analytics.</p>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {/* Pie */}
            <div className="ledger-card p-3 sm:p-5">
              <h3 className="mb-3 sm:mb-4 pb-2" style={{ fontFamily: 'var(--font-heading)', borderBottom: '1px solid #F3F4F6' }}>Expense Breakdown</h3>
              {categoryData.length === 0 ? (
                <p className="text-center py-8 text-sm text-sepia">No expenses.</p>
              ) : (
                <div className="h-56 sm:h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={categoryData} cx="50%" cy="50%" innerRadius="40%" outerRadius="65%" paddingAngle={2} dataKey="value">
                        {categoryData.map((entry, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontFamily: 'var(--font-ui)', fontSize: '10px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Line */}
            <div className="ledger-card p-3 sm:p-5">
              <h3 className="mb-3 sm:mb-4 pb-2" style={{ fontFamily: 'var(--font-heading)', borderBottom: '1px solid #F3F4F6' }}>Balance Trend</h3>
              <div className="h-56 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.5} vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'var(--font-ui)' }} axisLine={false} tickLine={false} dy={8} />
                    <YAxis tickFormatter={formatCompactCurrency} tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'var(--font-ui)' }} axisLine={false} tickLine={false} width={45} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="balance" name="Net Balance" stroke="#3B82F6" strokeWidth={2} dot={{ r: 3, fill: '#3B82F6', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#3B82F6', stroke: '#fff', strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bar */}
          <div className="ledger-card p-3 sm:p-5">
            <h3 className="mb-3 sm:mb-4 pb-2" style={{ fontFamily: 'var(--font-heading)', borderBottom: '1px solid #F3F4F6' }}>Income vs Expenses</h3>
            <div className="h-56 sm:h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.5} vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'var(--font-ui)' }} axisLine={false} tickLine={false} dy={8} />
                  <YAxis tickFormatter={formatCompactCurrency} tick={{ fill: '#6B7280', fontSize: 10, fontFamily: 'var(--font-ui)' }} axisLine={false} tickLine={false} width={45} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F4F6' }} />
                  <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontFamily: 'var(--font-ui)', fontSize: '10px', paddingTop: '8px' }} />
                  <Bar dataKey="income" name="Income" fill="#10B981" radius={[3, 3, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="expense" name="Expense" fill="#EF4444" radius={[3, 3, 0, 0]} maxBarSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default Analytics;
