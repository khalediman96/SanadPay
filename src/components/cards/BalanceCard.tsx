/* src/components/cards/BalanceCard.tsx */
import React, { useState } from 'react';
import { Eye, EyeOff, Wallet } from 'lucide-react';

interface BalanceCardProps {
  balance: number;
  monthlyIncome: number;
  monthlySpent: number;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  balance,
  monthlyIncome,
  monthlySpent
}) => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-8 translate-x-8" />
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-white opacity-80 text-sm mb-1">Total Balance</p>
          <div className="flex items-center space-x-2">
            <h2 className="text-3xl font-bold">
              {isVisible ? `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
            </h2>
            <button onClick={() => setIsVisible(!isVisible)}>
              {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        <Wallet size={28} />
      </div>
      
      <div className="flex space-x-4">
        <div>
          <p className="text-xs opacity-80">This Month</p>
          <p className="text-sm font-semibold">+${monthlyIncome.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs opacity-80">Spent</p>
          <p className="text-sm font-semibold">-${monthlySpent.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};