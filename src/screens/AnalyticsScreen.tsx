// Spending insights and budgets
/* src/screens/AnalyticsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, DollarSign, Target, Calendar, PieChart } from 'lucide-react';
import { Header } from '../components/common/Header';
import { Button } from '../components/common/Button';
import { SpendingChart } from '../components/charts/SpendingChart';
import { BudgetProgress } from '../components/charts/BudgetProgress';

export const AnalyticsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  const spendingData = [
    { category: 'Food & Dining', amount: 245.50, color: '#ef4444' },
    { category: 'Shopping', amount: 189.99, color: '#3b82f6' },
    { category: 'Transportation', amount: 167.25, color: '#10b981' },
    { category: 'Entertainment', amount: 123.00, color: '#f59e0b' },
    { category: 'Others', amount: 166.50, color: '#8b5cf6' }
  ];

  const budgetData = [
    { category: 'Food & Dining', spent: 245.50, budget: 300, color: '#ef4444' },
    { category: 'Shopping', spent: 189.99, budget: 200, color: '#3b82f6' },
    { category: 'Entertainment', spent: 123.00, budget: 150, color: '#f59e0b' }
  ];

  const insightCards = [
    {
      title: 'Total Spent',
      value: '$892.24',
      change: '-15%',
      changeType: 'positive' as const,
      icon: DollarSign,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      title: 'Budget Remaining',
      value: '$307.76',
      change: '+8%',
      changeType: 'positive' as const,
      icon: Target,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      title: 'Avg. Daily Spending',
      value: '$28.78',
      change: '+5%',
      changeType: 'negative' as const,
      icon: Calendar,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ];

  const periodOptions = [
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' },
    { key: 'year', label: 'This Year' }
  ];

  const totalSpent = spendingData.reduce((sum, item) => sum + item.amount, 0);
  const topCategory = spendingData.reduce((prev, current) => 
    prev.amount > current.amount ? prev : current
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header 
        title="Analytics & Insights" 
        showMenu={false}
        showBack={true}
        onBackClick={() => navigate(-1)}
      />
      
      <div className="px-4 py-6 space-y-6">
        {/* Period Selector */}
        <div className="flex bg-white dark:bg-gray-800 rounded-2xl p-1 shadow-sm">
          {periodOptions.map((option) => (
            <button
              key={option.key}
              onClick={() => setSelectedPeriod(option.key as 'week' | 'month' | 'year')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-colors ${
                selectedPeriod === option.key
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Insight Cards */}
        <div className="grid grid-cols-1 gap-4">
          {insightCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${card.bg}`}>
                      <Icon size={20} className={card.color} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{card.title}</p>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">{card.value}</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 ${
                    card.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {card.changeType === 'positive' ? (
                      <TrendingUp size={16} />
                    ) : (
                      <TrendingDown size={16} />
                    )}
                    <span className="text-sm font-medium">{card.change}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Spending Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Spending Breakdown
            </h3>
            <PieChart size={20} className="text-gray-400" />
          </div>
          
          <div className="mb-4">
            <p className="text-3xl font-bold text-gray-900 dark:text-white">${totalSpent.toFixed(2)}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Top category: {topCategory.category}
            </p>
          </div>
          
          <SpendingChart data={spendingData} />
        </div>

        {/* Budget Goals */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Budget Goals</h3>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => navigate('/budget')}
            >
              Manage
            </Button>
          </div>
          
          <BudgetProgress budgets={budgetData} />
        </div>

        {/* Savings Goal */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Savings Goal</h3>
            <Target size={20} className="text-green-500" />
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">$2,847 / $5,000</p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-3">
              <div 
                className="h-3 bg-green-600 rounded-full transition-all duration-300"
                style={{ width: '57%' }}
              />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              57% complete • $2,153 to go
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              Emergency Fund Goal
            </p>
          </div>

          <div className="mt-4 space-y-2">
            <Button 
              onClick={() => navigate('/budget')}
              className="w-full"
              size="sm"
            >
              Update Savings Goal
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};