import { useFinance } from '../context/FinanceContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, TrendingDown, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';

export function Analytics() {
  const { transactions, totalIncome, totalExpenses } = useFinance();

  // Group transactions by category
  const categoryData = transactions.reduce((acc, transaction) => {
    const key = `${transaction.category}-${transaction.type}`;
    if (!acc[key]) {
      acc[key] = {
        category: transaction.category,
        type: transaction.type,
        amount: 0,
      };
    }
    acc[key].amount += transaction.amount;
    return acc;
  }, {} as Record<string, { category: string; type: string; amount: number }>);

  const incomeByCategory = Object.values(categoryData)
    .filter((item) => item.type === 'income')
    .sort((a, b) => b.amount - a.amount);

  const expenseByCategory = Object.values(categoryData)
    .filter((item) => item.type === 'expense')
    .sort((a, b) => b.amount - a.amount);

  const COLORS = [
    '#3b82f6', // blue
    '#10b981', // green
    '#f59e0b', // amber
    '#ef4444', // red
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#06b6d4', // cyan
    '#f97316', // orange
  ];

  const incomeVsExpenseData = [
    {
      name: 'Income',
      amount: totalIncome,
      fill: '#10b981',
    },
    {
      name: 'Expenses',
      amount: totalExpenses,
      fill: '#ef4444',
    },
  ];

  const hasData = transactions.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">Visualize your financial data and insights</p>
      </div>

      {!hasData ? (
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-12">
          <div className="flex flex-col items-center justify-center text-gray-400">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <BarChart3 className="w-12 h-12" />
            </div>
            <p className="text-xl font-medium text-gray-600 mb-2">No data available</p>
            <p className="text-gray-500">Add transactions to see analytics and insights</p>
          </div>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-green-100">Total Income</span>
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-4xl font-bold">
                ${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-red-100">Total Expenses</span>
                <TrendingDown className="w-6 h-6" />
              </div>
              <div className="text-4xl font-bold">
                ${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          {/* Income vs Expenses Chart */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Income vs Expenses</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incomeVsExpenseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  formatter={(value: number) =>
                    `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  }
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Income by Category */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-6">
                <PieChartIcon className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-gray-900">Income by Category</h2>
              </div>

              {incomeByCategory.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  No income data
                </div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={incomeByCategory}
                        dataKey="amount"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={(entry) => `${entry.category}: $${entry.amount.toFixed(2)}`}
                      >
                        {incomeByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) =>
                          `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        }
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="mt-4 space-y-2">
                    {incomeByCategory.map((item, index) => (
                      <div key={item.category} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          ></div>
                          <span className="text-sm text-gray-700">{item.category}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Expenses by Category */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-6">
                <PieChartIcon className="w-6 h-6 text-red-600" />
                <h2 className="text-xl font-bold text-gray-900">Expenses by Category</h2>
              </div>

              {expenseByCategory.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  No expense data
                </div>
              ) : (
                <>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={expenseByCategory}
                        dataKey="amount"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={(entry) => `${entry.category}: $${entry.amount.toFixed(2)}`}
                      >
                        {expenseByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value: number) =>
                          `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        }
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="mt-4 space-y-2">
                    {expenseByCategory.map((item, index) => (
                      <div key={item.category} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          ></div>
                          <span className="text-sm text-gray-700">{item.category}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">
                          ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
