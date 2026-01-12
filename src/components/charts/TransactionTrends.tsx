import React, { useState } from 'react';

interface TransactionDataPoint {
  date: Date;
  income: number;
  expenses: number;
  netFlow: number;
  transactionCount: number;
}

interface TrendCategory {
  name: string;
  amount: number;
  change: number;
  color: string;
  icon: string;
}

interface TransactionTrendsProps {
  data: TransactionDataPoint[];
  categories: TrendCategory[];
  currency?: string;
  period?: 'week' | 'month' | 'quarter' | 'year';
  showNetFlow?: boolean;
  showCategories?: boolean;
  chartHeight?: number;
  className?: string;
}

const TransactionTrends: React.FC<TransactionTrendsProps> = ({
  data,
  categories,
  currency = '$',
  period = 'month',
  showNetFlow = true,
  showCategories = true,
  chartHeight = 300,
  className = ''
}) => {
  const [activeView, setActiveView] = useState<'overview' | 'income' | 'expenses'>('overview');
  const [selectedPeriod, setSelectedPeriod] = useState(period);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency === '$' ? 'USD' : 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: Date): string => {
    switch (selectedPeriod) {
      case 'week':
        return date.toLocaleDateString('en-US', { weekday: 'short' });
      case 'month':
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      case 'quarter':
        return date.toLocaleDateString('en-US', { month: 'short' });
      case 'year':
        return date.toLocaleDateString('en-US', { month: 'short' });
      default:
        return date.toLocaleDateString();
    }
  };

  const calculateTrends = () => {
    if (data.length < 2) return { income: 0, expenses: 0, netFlow: 0 };

    const recent = data.slice(-7); // Last 7 data points
    const previous = data.slice(-14, -7); // Previous 7 data points

    const recentAvg = {
      income: recent.reduce((sum, d) => sum + d.income, 0) / recent.length,
      expenses: recent.reduce((sum, d) => sum + d.expenses, 0) / recent.length,
      netFlow: recent.reduce((sum, d) => sum + d.netFlow, 0) / recent.length,
    };

    const previousAvg = {
      income: previous.reduce((sum, d) => sum + d.income, 0) / previous.length,
      expenses: previous.reduce((sum, d) => sum + d.expenses, 0) / previous.length,
      netFlow: previous.reduce((sum, d) => sum + d.netFlow, 0) / previous.length,
    };

    return {
      income: previousAvg.income ? ((recentAvg.income - previousAvg.income) / previousAvg.income) * 100 : 0,
      expenses: previousAvg.expenses ? ((recentAvg.expenses - previousAvg.expenses) / previousAvg.expenses) * 100 : 0,
      netFlow: previousAvg.netFlow ? ((recentAvg.netFlow - previousAvg.netFlow) / Math.abs(previousAvg.netFlow)) * 100 : 0,
    };
  };

  const generateLineChart = () => {
    if (data.length === 0) return null;

    const maxIncome = Math.max(...data.map(d => d.income));
    const maxExpenses = Math.max(...data.map(d => d.expenses));
    const maxValue = Math.max(maxIncome, maxExpenses);
    const minNetFlow = Math.min(...data.map(d => d.netFlow));
    const maxNetFlow = Math.max(...data.map(d => d.netFlow));
    
    const chartWidth = 600;
    const chartPadding = 40;
    const pointRadius = 4;

    const getY = (value: number, max: number, min: number = 0) => {
      const range = max - min;
      return chartHeight - chartPadding - ((value - min) / range) * (chartHeight - 2 * chartPadding);
    };

    const getX = (index: number) => {
      return chartPadding + (index / (data.length - 1)) * (chartWidth - 2 * chartPadding);
    };

    const generatePath = (values: number[], max: number, min: number = 0) => {
      return values.map((value, index) => {
        const x = getX(index);
        const y = getY(value, max, min);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      }).join(' ');
    };

    return (
      <svg width={chartWidth} height={chartHeight} className="trend-chart">
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Zero line for net flow */}
        {showNetFlow && (
          <line
            x1={chartPadding}
            y1={getY(0, maxNetFlow, minNetFlow)}
            x2={chartWidth - chartPadding}
            y2={getY(0, maxNetFlow, minNetFlow)}
            stroke="#9ca3af"
            strokeWidth="1"
            strokeDasharray="5,5"
          />
        )}

        {/* Income line */}
        {(activeView === 'overview' || activeView === 'income') && (
          <g>
            <path
              d={generatePath(data.map(d => d.income), maxValue)}
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              className="income-line"
            />
            {data.map((point, index) => (
              <circle
                key={`income-${index}`}
                cx={getX(index)}
                cy={getY(point.income, maxValue)}
                r={pointRadius}
                fill="#10b981"
                className="data-point"
              />
            ))}
          </g>
        )}

        {/* Expenses line */}
        {(activeView === 'overview' || activeView === 'expenses') && (
          <g>
            <path
              d={generatePath(data.map(d => d.expenses), maxValue)}
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              className="expenses-line"
            />
            {data.map((point, index) => (
              <circle
                key={`expenses-${index}`}
                cx={getX(index)}
                cy={getY(point.expenses, maxValue)}
                r={pointRadius}
                fill="#ef4444"
                className="data-point"
              />
            ))}
          </g>
        )}

        {/* Net flow line */}
        {showNetFlow && activeView === 'overview' && (
          <g>
            <path
              d={generatePath(data.map(d => d.netFlow), maxNetFlow, minNetFlow)}
              fill="none"
              stroke="#6366f1"
              strokeWidth="2"
              strokeDasharray="5,5"
              className="netflow-line"
            />
            {data.map((point, index) => (
              <circle
                key={`netflow-${index}`}
                cx={getX(index)}
                cy={getY(point.netFlow, maxNetFlow, minNetFlow)}
                r={pointRadius - 1}
                fill="#6366f1"
                className="data-point"
              />
            ))}
          </g>
        )}

        {/* X-axis labels */}
        {data.map((point, index) => {
          if (index % Math.ceil(data.length / 6) === 0) {
            return (
              <text
                key={`label-${index}`}
                x={getX(index)}
                y={chartHeight - 10}
                textAnchor="middle"
                fontSize="12"
                fill="#6b7280"
              >
                {formatDate(point.date)}
              </text>
            );
          }
          return null;
        })}

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const value = maxValue * ratio;
          return (
            <text
              key={`y-label-${ratio}`}
              x={10}
              y={getY(value, maxValue) + 4}
              fontSize="12"
              fill="#6b7280"
            >
              {formatCurrency(value)}
            </text>
          );
        })}
      </svg>
    );
  };

  const trends = calculateTrends();
  const totalIncome = data.reduce((sum, d) => sum + d.income, 0);
  const totalExpenses = data.reduce((sum, d) => sum + d.expenses, 0);
  const totalTransactions = data.reduce((sum, d) => sum + d.transactionCount, 0);
  const averageTransaction = totalTransactions > 0 ? (totalIncome + totalExpenses) / totalTransactions : 0;

  return (
    <div className={`transaction-trends ${className}`}>
      <div className="trends-header">
        <div className="header-main">
          <h3 className="trends-title">Transaction Trends</h3>
          <div className="period-selector">
            {(['week', 'month', 'quarter', 'year'] as const).map((p) => (
              <button
                key={p}
                className={`period-button ${selectedPeriod === p ? 'active' : ''}`}
                onClick={() => setSelectedPeriod(p)}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="view-selector">
          {(['overview', 'income', 'expenses'] as const).map((view) => (
            <button
              key={view}
              className={`view-button ${activeView === view ? 'active' : ''}`}
              onClick={() => setActiveView(view)}
            >
              {view.charAt(0).toUpperCase() + view.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="trends-metrics">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">💰</span>
            <span className="metric-label">Total Income</span>
          </div>
          <div className="metric-value">{formatCurrency(totalIncome)}</div>
          <div className={`metric-change ${trends.income >= 0 ? 'positive' : 'negative'}`}>
            {trends.income >= 0 ? '↗️' : '↘️'} {Math.abs(trends.income).toFixed(1)}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">💸</span>
            <span className="metric-label">Total Expenses</span>
          </div>
          <div className="metric-value">{formatCurrency(totalExpenses)}</div>
          <div className={`metric-change ${trends.expenses <= 0 ? 'positive' : 'negative'}`}>
            {trends.expenses >= 0 ? '↗️' : '↘️'} {Math.abs(trends.expenses).toFixed(1)}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">📊</span>
            <span className="metric-label">Net Flow</span>
          </div>
          <div className="metric-value">
            {formatCurrency(totalIncome - totalExpenses)}
          </div>
          <div className={`metric-change ${trends.netFlow >= 0 ? 'positive' : 'negative'}`}>
            {trends.netFlow >= 0 ? '↗️' : '↘️'} {Math.abs(trends.netFlow).toFixed(1)}%
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">🔢</span>
            <span className="metric-label">Avg Transaction</span>
          </div>
          <div className="metric-value">{formatCurrency(averageTransaction)}</div>
          <div className="metric-subtext">{totalTransactions} transactions</div>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-container">
        <div className="chart-legend">
          {activeView === 'overview' && (
            <>
              <div className="legend-item">
                <div className="legend-color income" />
                <span>Income</span>
              </div>
              <div className="legend-item">
                <div className="legend-color expenses" />
                <span>Expenses</span>
              </div>
              {showNetFlow && (
                <div className="legend-item">
                  <div className="legend-color netflow" />
                  <span>Net Flow</span>
                </div>
              )}
            </>
          )}
          {activeView === 'income' && (
            <div className="legend-item">
              <div className="legend-color income" />
              <span>Income</span>
            </div>
          )}
          {activeView === 'expenses' && (
            <div className="legend-item">
              <div className="legend-color expenses" />
              <span>Expenses</span>
            </div>
          )}
        </div>

        <div className="chart-area">
          {generateLineChart()}
        </div>
      </div>

      {/* Category Trends */}
      {showCategories && categories.length > 0 && (
        <div className="category-trends">
          <h4 className="category-trends-title">Category Trends</h4>
          <div className="category-list">
            {categories.map((category, index) => (
              <div key={index} className="category-trend-item">
                <div className="category-info">
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                </div>
                
                <div className="category-amount">
                  {formatCurrency(category.amount)}
                </div>
                
                <div className={`category-change ${category.change >= 0 ? 'positive' : 'negative'}`}>
                  {category.change >= 0 ? '↗️' : '↘️'} {Math.abs(category.change).toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {data.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📈</div>
          <h4 className="empty-title">No Transaction Data</h4>
          <p className="empty-description">
            Start making transactions to see your spending trends and patterns.
          </p>
        </div>
      )}
    </div>
  );
};

export default TransactionTrends;
