/* src/components/cards/TransactionCard.tsx */
import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Send } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'payment' | 'transfer' | 'deposit';
  merchant: string;
  amount: number;
  date: string;
  category: string;
}

interface TransactionCardProps {
  transaction: Transaction;
  onClick?: () => void;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({
  transaction,
  onClick
}) => {
  const getIcon = () => {
    switch (transaction.type) {
      case 'payment':
        return <ArrowUpRight size={16} className="text-red-600" />;
      case 'transfer':
        return <Send size={16} className="text-blue-600" />;
      case 'deposit':
        return <ArrowDownLeft size={16} className="text-green-600" />;
      default:
        return <ArrowUpRight size={16} className="text-gray-600" />;
    }
  };

  const getIconBackground = () => {
    switch (transaction.type) {
      case 'payment':
        return 'bg-red-100';
      case 'transfer':
        return 'bg-blue-100';
      case 'deposit':
        return 'bg-green-100';
      default:
        return 'bg-gray-100';
    }
  };

  return (
    <div 
      className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getIconBackground()}`}>
          {getIcon()}
        </div>
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{transaction.merchant}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.category}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">{transaction.date}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-bold text-lg ${
          transaction.amount < 0 ? 'text-red-600' : 'text-green-600'
        }`}>
          {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
        </p>
      </div>
    </div>
  );
};