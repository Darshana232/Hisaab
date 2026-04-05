import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiPieChart } from 'react-icons/fi';
import { useTransactions } from '../hooks/useTransactions';
import {
  formatCurrency,
  formatCompactCurrency,
} from '../utils/currencyFormatter';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { format, parseISO, subMonths } from 'date-fns';

/* Finance-neutral chart palette */
const CHART_COLORS = [
  '#4A6B8B',  // slate blue
  '#2E5A3E',  // forest green
  '#8B6914',  // dark gold
  '#6B4226',  // warm brown
  '#5A4A7B',  // muted purple
  '#A0522D',  // sienna
  '#3D6B5C',  // teal green
  '#7A5C3D',  // light leather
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
      .map((key) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1),
        value: grouped[key],
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const monthlyData = useMemo(() => {
    const months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const d = subMonths(now, i);
      months.push({
        label: format(d, 'MMM'),
        monthKey: format(d, 'yyyy-MM'),
        income: 0,
        expense: 0,
        balance: 0,
      });
    }

    transactions.forEach((t) => {
      if(t.date) {
        const tMonthKey = format(parseISO(t.date), 'yyyy-MM');
        const monthObj = months.find((m) => m.monthKey === tMonthKey);
        
        if (monthObj) {
          if (t.type === 'income') monthObj.income += t.amount;
          if (t.type === 'expense') monthObj.expense += t.amount;
        }
      }
    });

    return months.map(m => ({
      ...m,
      balance: m.income - m.expense
    }));
  }, [transactions]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-parchment dark:bg-ink border border-brass/20 p-2.5 rounded shadow-md text-sm text-ink dark:text-parchment" style={{ fontFamily: 'var(--font-ui)' }}>
          <p className="font-semibold mb-1 border-b border-sepia/15 pb-1 text-xs">{label}</p>
          {payload.map((entry, index) => (
            <p key={`item-${index}`} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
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
          Analytics
        </h1>
        <p className="mt-0.5 text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
          Visualize your financial patterns and trends.
        </p>
      </header>

      {transactions.length === 0 ? (
        <div className="ledger-card p-10 text-center border-dashed border-sepia/25">
          <div className="w-10 h-10 rounded-full bg-brass/10 flex items-center justify-center mx-auto mb-4">
            <FiPieChart className="text-brass text-lg" />
          </div>
          <p className="text-sepia text-sm" style={{ fontFamily: 'var(--font-body)' }}>
            Not enough data to generate analytics. Begin by adding financial entries.
          </p>
        </div>
      ) : (
        <div className="space-y-5 pb-16 lg:pb-0">
          
          {/* Top Row: Pie Chart & Line Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            
            {/* Pie Chart */}
            <div className="ledger-card p-4 sm:p-5 min-h-[280px]">
              <h3 className="mb-4 border-b border-sepia/15 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Expenses by Category
              </h3>
              
              {categoryData.length === 0 ? (
                <p className="text-center py-8 opacity-40 text-sm" style={{ fontFamily: 'var(--font-body)' }}>No expenses to display.</p>
              ) : (
                <div className="h-60 sm:h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        iconType="circle"
                        iconSize={8}
                        wrapperStyle={{ fontFamily: 'var(--font-ui)', fontSize: '11px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Line Chart */}
            <div className="ledger-card p-4 sm:p-5 min-h-[280px]">
              <h3 className="mb-4 border-b border-sepia/15 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Net Balance Trend
              </h3>
              <div className="h-60 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sepia)" opacity={0.12} vertical={false} />
                    <XAxis 
                      dataKey="label" 
                      tick={{ fill: 'var(--color-sepia)', fontSize: 11, fontFamily: 'var(--font-ui)' }} 
                      axisLine={false}
                      tickLine={false}
                      dy={8}
                    />
                    <YAxis 
                      tickFormatter={formatCompactCurrency}
                      tick={{ fill: 'var(--color-sepia)', fontSize: 11, fontFamily: 'var(--font-ui)' }} 
                      axisLine={false}
                      tickLine={false}
                      dx={-8}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="balance" 
                      name="Net Balance" 
                      stroke="#4A6B8B" 
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: '#4A6B8B', strokeWidth: 0 }}
                      activeDot={{ r: 5, fill: '#4A6B8B', stroke: 'var(--color-parchment)', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom Row: Bar Chart */}
          <div className="ledger-card p-4 sm:p-5 min-h-[280px]">
            <h3 className="mb-4 border-b border-sepia/15 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Income vs Expenses (6 Months)
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sepia)" opacity={0.12} vertical={false} />
                  <XAxis 
                    dataKey="label" 
                    tick={{ fill: 'var(--color-sepia)', fontSize: 11, fontFamily: 'var(--font-ui)' }} 
                    axisLine={false}
                    tickLine={false}
                    dy={8}
                  />
                  <YAxis 
                    tickFormatter={formatCompactCurrency}
                    tick={{ fill: 'var(--color-sepia)', fontSize: 11, fontFamily: 'var(--font-ui)' }} 
                    axisLine={false}
                    tickLine={false}
                    dx={-8}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-sepia)', opacity: 0.04 }} />
                  <Legend 
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ fontFamily: 'var(--font-ui)', fontSize: '11px', paddingTop: '8px' }}
                  />
                  <Bar dataKey="income" name="Income" fill="#2E5A3E" radius={[3, 3, 0, 0]} maxBarSize={36} />
                  <Bar dataKey="expense" name="Expense" fill="#8B4513" radius={[3, 3, 0, 0]} maxBarSize={36} />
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
