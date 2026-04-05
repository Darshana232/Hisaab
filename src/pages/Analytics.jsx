import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { GiQuillInk } from 'react-icons/gi';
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

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   📖 REACT CONCEPT: DATA TRANSFORMATION & USEMEMO
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Charting libraries like `recharts` require data in very
   specific Array-of-Objects formats.
   
   Raw data: [{ amount: 50, type: 'expense', category: 'food' }, ...]
   Pie chart needs: [{ name: 'Food', value: 500 }, ...]
   
   We use `useMemo` to transform our raw `transactions` into
   the shapes `recharts` needs. This way, the math only runs
   when `transactions` actually changes, not on every re-render!
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const VINTAGE_COLORS = [
  'var(--color-brass)',
  '#C85A17', // burnt orange
  '#2E4A3D', // faded deep green
  '#4A3B2E', // dark leather brown
  '#7A5C3D', // light leather
  '#A0522D', // sienna
  '#5C4033', // dark brown
  '#8B4513', // saddle brown
];

function Analytics() {
  const { transactions } = useTransactions();

  // ── 1. PREPARE DATA: PIE CHART (Expenses by Category) ──
  const categoryData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    
    // Group by category using reduce
    // { 'food': 500, 'rent': 1000 }
    const grouped = expenses.reduce((acc, t) => {
      const cat = t.category || 'other';
      acc[cat] = (acc[cat] || 0) + t.amount;
      return acc;
    }, {});

    // Convert to array format for Recharts
    // [{ name: 'Food', value: 500 }, ...]
    return Object.keys(grouped)
      .map((key) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1),
        value: grouped[key],
      }))
      .sort((a, b) => b.value - a.value); // Sort highest first
  }, [transactions]);


  // ── 2. PREPARE DATA: BAR CHART & LINE CHART (Last 6 Months) ──
  const monthlyData = useMemo(() => {
    // Scaffold an array of the last 6 months (including current)
    // Example: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
    const months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const d = subMonths(now, i);
      months.push({
        label: format(d, 'MMM'),
        monthKey: format(d, 'yyyy-MM'), // e.g., '2023-10' (used for grouping)
        income: 0,
        expense: 0,
        balance: 0,
      });
    }

    // Populate the scaffold with actual transaction data
    transactions.forEach((t) => {
      // Safely handle missing/invalid dates safely
      if(t.date) {
        const tMonthKey = format(parseISO(t.date), 'yyyy-MM');
        // Find matching month in our scaffold
        const monthObj = months.find((m) => m.monthKey === tMonthKey);
        
        if (monthObj) {
          if (t.type === 'income') monthObj.income += t.amount;
          if (t.type === 'expense') monthObj.expense += t.amount;
        }
      }
    });

    // Calculate balance (net) for the line chart
    return months.map(m => ({
      ...m,
      balance: m.income - m.expense
    }));
  }, [transactions]);


  // Custom Tooltip formatter for Recharts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-parchment dark:bg-ink border border-brass/30 p-3 rounded shadow-md text-sm font-ui text-ink dark:text-parchment">
          <p className="font-bold mb-1 border-b border-sepia/20 pb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={`item-${index}`} style={{ color: entry.color }}>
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
          Analytics & Trends
        </h1>
        <p className="mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--color-sepia)' }}>
          Visualize your financial patterns and history.
        </p>
      </header>

      {/* Show empty state if not enough data */}
      {transactions.length === 0 ? (
        <div className="ledger-card p-12 text-center border-dashed border-sepia/30 pb-20 lg:pb-12">
          <GiQuillInk className="text-4xl text-brass/30 mx-auto mb-4 opacity-50" />
          <p className="text-sepia italic font-body">
            Not enough data to generate analytics. Begin by adding financial entries to your ledger.
          </p>
        </div>
      ) : (
        <div className="space-y-6 pb-20 lg:pb-0">
          
          {/* TOP ROW: Pie Chart & Line Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Pie Chart: Expenses by Category */}
            <div className="ledger-card p-4 sm:p-6 min-h-[300px]">
              <h3 className="text-lg mb-6 font-heading border-b border-sepia/20 pb-2">
                Expenses by Category
              </h3>
              
              {categoryData.length === 0 ? (
                <p className="text-center py-10 opacity-50 italic text-sm">No expenses to display.</p>
              ) : (
                <div className="h-64 sm:h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={VINTAGE_COLORS[index % VINTAGE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        iconType="circle" 
                        wrapperStyle={{ fontFamily: 'var(--font-ui)', fontSize: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            {/* Line Chart: Net Balance Trend */}
            <div className="ledger-card p-4 sm:p-6 min-h-[300px]">
              <h3 className="text-lg mb-6 font-heading border-b border-sepia/20 pb-2">
                Net Balance Trend (6 Months)
              </h3>
              <div className="h-64 sm:h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sepia)" opacity={0.15} vertical={false} />
                    <XAxis 
                      dataKey="label" 
                      tick={{ fill: 'var(--color-sepia)', fontSize: 12, fontFamily: 'var(--font-ui)' }} 
                      axisLine={false}
                      tickLine={false}
                      dy={10}
                    />
                    <YAxis 
                      tickFormatter={formatCompactCurrency}
                      tick={{ fill: 'var(--color-sepia)', fontSize: 12, fontFamily: 'var(--font-ui)' }} 
                      axisLine={false}
                      tickLine={false}
                      dx={-10}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="balance" 
                      name="Net Balance" 
                      stroke="var(--color-leather)" 
                      strokeWidth={3}
                      dot={{ r: 4, fill: 'var(--color-brass)', strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: 'var(--color-leather)', stroke: 'var(--color-parchment)', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* BOTTOM ROW: Bar Chart */}
          <div className="ledger-card p-4 sm:p-6 min-h-[300px]">
            <h3 className="text-lg mb-6 font-heading border-b border-sepia/20 pb-2">
              Income vs Expenses (6 Months)
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sepia)" opacity={0.15} vertical={false} />
                  <XAxis 
                    dataKey="label" 
                    tick={{ fill: 'var(--color-sepia)', fontSize: 12, fontFamily: 'var(--font-ui)' }} 
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis 
                    tickFormatter={formatCompactCurrency}
                    tick={{ fill: 'var(--color-sepia)', fontSize: 12, fontFamily: 'var(--font-ui)' }} 
                    axisLine={false}
                    tickLine={false}
                    dx={-10}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-leather)', opacity: 0.05 }} />
                  <Legend 
                    iconType="circle" 
                    wrapperStyle={{ fontFamily: 'var(--font-ui)', fontSize: '12px', paddingTop: '10px' }}
                  />
                  <Bar dataKey="income" name="Income" fill="#2E4A3D" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="expense" name="Expense" fill="#C85A17" radius={[4, 4, 0, 0]} maxBarSize={40} />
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

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✅ WHAT JUST HAPPENED?
   We built the Analytics page using `recharts`!
   
   1. Data manipulation: We used `reduce` and `date-fns` to
      transform a flat array of transactions into structural
      grouping by category (pie chart) and month (bar/line charts).
   2. Performance: Wrapped transforms in `useMemo` so they don't
      recalculate constantly.
   3. Visuals: Applied CSS variables for colors (brass, sepia, etc.)
      so the charts match our vintage theme natively.
   4. Formatters: Designed a custom tooltip so hovering shows
      currency formatted appropriately.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
