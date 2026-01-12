/* eslint-disable @typescript-eslint/no-unused-vars */
/* Dashboard with balance and recent transactions - src/screens/HomeScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, QrCode, Plus, BarChart3, Download, Receipt } from 'lucide-react';
import { Header } from '../components/common/Header';
import { BalanceCard } from '../components/cards/BalanceCard';
import { TransactionCard } from '../components/cards/TransactionCard';
import { Sidebar } from '../components/navigation/Sidebar';
import { useAuthStore } from '../store/authStore';
import { useTransactionStore } from '../store/transactionStore';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuthStore();
  const { transactions } = useTransactionStore();

  const quickActions = [
    { icon: Send, label: 'Send', color: 'text-blue-600', bg: 'bg-blue-100', path: '/send' },
    { icon: Download, label: 'Receive', color: 'text-green-600', bg: 'bg-green-100', path: '/receive' },
    { icon: Receipt, label: 'Pay Bills', color: 'text-orange-600', bg: 'bg-orange-100', path: '/pay-bills' },
    { icon: QrCode, label: 'Scan', color: 'text-purple-600', bg: 'bg-purple-100', path: '/scan-qr' },
    { icon: Plus, label: 'Add Card', color: 'text-yellow-600', bg: 'bg-yellow-100', path: '/add-card' },
    { icon: BarChart3, label: 'Analytics', color: 'text-pink-600', bg: 'bg-pink-100', path: '/analytics' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <Header
        title="WalletPlus"
        onMenuClick={() => setSidebarOpen(true)}
      />

      <div className="px-4 space-y-6">
        {/* Balance Card */}
        <BalanceCard
          balance={user?.balance || 0}
          monthlyIncome={1247}
          monthlySpent={892}
        />

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map(({ icon: Icon, label, color, bg, path }) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className="p-3 bg-white dark:bg-gray-800 rounded-xl text-center hover:shadow-md transition-shadow"
              >
                <div className={`w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center ${bg}`}>
                  <Icon size={18} className={color} />
                </div>
                <span className="text-xs text-gray-900 dark:text-white">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Transactions
            </h3>
            <button
              onClick={() => navigate('/history')}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {transactions.slice(0, 3).map((transaction) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                onClick={() => navigate(`/transaction/${transaction.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};