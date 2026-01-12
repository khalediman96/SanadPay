/* src/screens/features/BudgetSetupScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  DollarSign, 
  Calendar, 
  Target, 
  Trash2,
  Edit,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';

interface BudgetCategory {
  id: string;
  name: string;
  amount: number;
  spent: number;
  period: 'weekly' | 'monthly' | 'yearly';
  color: string;
  icon: string;
}

export const BudgetSetupScreen: React.FC = () => {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState<BudgetCategory | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    period: 'monthly' as 'weekly' | 'monthly' | 'yearly',
    color: '#3b82f6',
    icon: '🍔'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mock existing budgets
  const [budgets, setBudgets] = useState<BudgetCategory[]>([
    {
      id: '1',
      name: 'Food & Dining',
      amount: 300,
      spent: 245.50,
      period: 'monthly',
      color: '#ef4444',
      icon: '🍔'
    },
    {
      id: '2',
      name: 'Shopping',
      amount: 200,
      spent: 189.99,
      period: 'monthly',
      color: '#3b82f6',
      icon: '🛍️'
    },
    {
      id: '3',
      name: 'Transportation',
      amount: 150,
      spent: 127.25,
      period: 'monthly',
      color: '#10b981',
      icon: '🚗'
    },
    {
      id: '4',
      name: 'Entertainment',
      amount: 100,
      spent: 78.00,
      period: 'monthly',
      color: '#f59e0b',
      icon: '🎬'
    }
  ]);

  const predefinedCategories = [
    { name: 'Food & Dining', icon: '🍔', color: '#ef4444' },
    { name: 'Shopping', icon: '🛍️', color: '#3b82f6' },
    { name: 'Transportation', icon: '🚗', color: '#10b981' },
    { name: 'Entertainment', icon: '🎬', color: '#f59e0b' },
    { name: 'Healthcare', icon: '🏥', color: '#ec4899' },
    { name: 'Utilities', icon: '⚡', color: '#8b5cf6' },
    { name: 'Groceries', icon: '🛒', color: '#06b6d4' },
    { name: 'Travel', icon: '✈️', color: '#84cc16' },
    { name: 'Education', icon: '📚', color: '#f97316' },
    { name: 'Savings', icon: '💰', color: '#059669' }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid budget amount';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newBudget: BudgetCategory = {
        id: editingBudget?.id || Date.now().toString(),
        name: formData.name,
        amount: parseFloat(formData.amount),
        spent: editingBudget?.spent || 0,
        period: formData.period,
        color: formData.color,
        icon: formData.icon
      };

      if (editingBudget) {
        setBudgets(prev => prev.map(b => b.id === editingBudget.id ? newBudget : b));
      } else {
        setBudgets(prev => [...prev, newBudget]);
      }

      resetForm();
    } catch (error) {
      console.error('Failed to save budget:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      amount: '',
      period: 'monthly',
      color: '#3b82f6',
      icon: '🍔'
    });
    setErrors({});
    setShowAddModal(false);
    setEditingBudget(null);
  };

  const handleEdit = (budget: BudgetCategory) => {
    setEditingBudget(budget);
    setFormData({
      name: budget.name,
      amount: budget.amount.toString(),
      period: budget.period,
      color: budget.color,
      icon: budget.icon
    });
    setShowAddModal(true);
  };

  const handleDelete = (budgetId: string) => {
    setBudgets(prev => prev.filter(b => b.id !== budgetId));
  };

  const getProgressPercentage = (spent: number, amount: number) => {
    return Math.min((spent / amount) * 100, 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getTotalBudget = () => budgets.reduce((sum, budget) => sum + budget.amount, 0);
  const getTotalSpent = () => budgets.reduce((sum, budget) => sum + budget.spent, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Budget Setup"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Budget Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Monthly Budget Overview
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddModal(true)}
            >
              <Plus size={16} className="mr-2" />
              Add Category
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${getTotalBudget().toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Budget</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                ${getTotalSpent().toFixed(2)}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
            </div>
          </div>

          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-300 ${
                getProgressColor(getProgressPercentage(getTotalSpent(), getTotalBudget()))
              }`}
              style={{ 
                width: `${getProgressPercentage(getTotalSpent(), getTotalBudget())}%` 
              }}
            />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center">
            {getProgressPercentage(getTotalSpent(), getTotalBudget()).toFixed(1)}% of budget used
          </p>
        </div>

        {/* Budget Categories */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Budget Categories
          </h3>

          {budgets.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center">
              <Target size={48} className="mx-auto mb-4 text-gray-300" />
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                No budgets yet
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Start by creating your first budget category
              </p>
              <Button onClick={() => setShowAddModal(true)}>
                <Plus size={16} className="mr-2" />
                Create Budget
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {budgets.map(budget => {
                const percentage = getProgressPercentage(budget.spent, budget.amount);
                const isOverBudget = budget.spent > budget.amount;
                
                return (
                  <div key={budget.id} className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{budget.icon}</span>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {budget.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            ${budget.spent.toFixed(2)} of ${budget.amount.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {isOverBudget ? (
                          <AlertCircle size={20} className="text-red-500" />
                        ) : percentage >= 75 ? (
                          <AlertCircle size={20} className="text-yellow-500" />
                        ) : (
                          <CheckCircle size={20} className="text-green-500" />
                        )}
                        
                        <button
                          onClick={() => handleEdit(budget)}
                          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Edit size={16} className="text-gray-400" />
                        </button>
                        
                        <button
                          onClick={() => handleDelete(budget.id)}
                          className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <Trash2 size={16} className="text-red-400" />
                        </button>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300`}
                        style={{ 
                          width: `${Math.min(percentage, 100)}%`,
                          backgroundColor: budget.color
                        }}
                      />
                    </div>
                    
                    <div className="flex justify-between items-center text-xs">
                      <span className={`font-medium ${
                        isOverBudget ? 'text-red-600' : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {percentage.toFixed(1)}% used
                      </span>
                      <span className="text-gray-500 dark:text-gray-400">
                        ${(budget.amount - budget.spent).toFixed(2)} remaining
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Budget Tips */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
          <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">
            💡 Budget Tips
          </h4>
          <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
            <li>• Set realistic budgets based on your spending history</li>
            <li>• Review and adjust your budgets monthly</li>
            <li>• Use the 50/30/20 rule: needs, wants, savings</li>
            <li>• Track your progress regularly to stay on target</li>
          </ul>
        </div>
      </div>

      {/* Add/Edit Budget Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={resetForm}
        title={editingBudget ? 'Edit Budget' : 'Add Budget Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {predefinedCategories.map(category => (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => {
                    handleInputChange('name', category.name);
                    handleInputChange('icon', category.icon);
                    handleInputChange('color', category.color);
                  }}
                  className={`p-3 rounded-lg border text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                    formData.name === category.name
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{category.icon}</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {category.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            
            <Input
              label="Custom Category Name"
              placeholder="Enter category name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              error={errors.name}
            />
          </div>

          <Input
            type="number"
            label="Budget Amount"
            placeholder="100.00"
            value={formData.amount}
            onChange={(e) => handleInputChange('amount', e.target.value)}
            leftIcon={<DollarSign size={20} />}
            error={errors.amount}
            step="0.01"
            min="0"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Budget Period
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['weekly', 'monthly', 'yearly'] as const).map(period => (
                <button
                  key={period}
                  type="button"
                  onClick={() => handleInputChange('period', period)}
                  className={`p-3 rounded-lg border text-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                    formData.period === period
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                      : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <Calendar size={16} className="mx-auto mb-1" />
                  <span className="text-sm font-medium capitalize">{period}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isLoading}
              className="flex-1"
            >
              {editingBudget ? 'Update Budget' : 'Create Budget'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
