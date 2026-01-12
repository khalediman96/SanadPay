/* src/components/charts/BudgetProgress.tsx */
import React from 'react';

interface BudgetItem {
  category: string;
  spent: number;
  budget: number;
  color: string;
}

interface BudgetProgressProps {
  budgets: BudgetItem[];
}

export const BudgetProgress: React.FC<BudgetProgressProps> = ({ budgets }) => {
  return (
    <div className="space-y-4">
      {budgets.map((budget) => {
        const percentage = (budget.spent / budget.budget) * 100;
        const isOverBudget = percentage > 100;
        
        return (
          <div key={budget.category} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-900 dark:text-white font-medium">
                {budget.category}
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                ${budget.spent} / ${budget.budget}
              </span>
            </div>
            
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(percentage, 100)}%`,
                  backgroundColor: isOverBudget ? '#ef4444' : budget.color
                }}
              />
            </div>
            
            <p className={`text-xs ${
              isOverBudget ? 'text-red-600' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {isOverBudget
                ? `Over budget by $${(budget.spent - budget.budget).toFixed(2)}`
                : `$${(budget.budget - budget.spent).toFixed(2)} remaining`
              }
            </p>
          </div>
        );
      })}
    </div>
  );
};