/* Credit Cards Bills Screen - src/screens/features/CreditCardBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CreditCard, 
  DollarSign,
  Calendar,
  TrendingUp,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  Eye,
  EyeOff
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface CreditCardBill {
  id: string;
  cardName: string;
  bank: string;
  cardType: 'visa' | 'mastercard' | 'amex' | 'discover';
  lastFourDigits: string;
  currentBalance: number;
  minimumPayment: number;
  dueDate: string;
  creditLimit: number;
  availableCredit: number;
  apr: number;
  status: 'current' | 'overdue' | 'paid';
  color: string;
  bg: string;
}

export const CreditCardBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showBalances, setShowBalances] = useState(true);

  const creditCards: CreditCardBill[] = [
    {
      id: 'visa-1',
      cardName: 'Chase Freedom',
      bank: 'Chase Bank',
      cardType: 'visa',
      lastFourDigits: '4532',
      currentBalance: 1567.89,
      minimumPayment: 78.39,
      dueDate: '2024-01-15',
      creditLimit: 5000,
      availableCredit: 3432.11,
      apr: 18.99,
      status: 'current',
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      id: 'mastercard-1',
      cardName: 'Capital One Venture',
      bank: 'Capital One',
      cardType: 'mastercard',
      lastFourDigits: '8765',
      currentBalance: 892.45,
      minimumPayment: 44.62,
      dueDate: '2024-01-20',
      creditLimit: 3000,
      availableCredit: 2107.55,
      apr: 16.49,
      status: 'current',
      color: 'text-orange-600',
      bg: 'bg-orange-100'
    },
    {
      id: 'amex-1',
      cardName: 'American Express Gold',
      bank: 'American Express',
      cardType: 'amex',
      lastFourDigits: '1001',
      currentBalance: 2134.67,
      minimumPayment: 106.73,
      dueDate: '2024-01-10',
      creditLimit: 8000,
      availableCredit: 5865.33,
      apr: 21.99,
      status: 'overdue',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    }
  ];

  const activeCards = creditCards.filter(c => c.status !== 'paid');
  const filteredCards = activeCards.filter(card =>
    card.cardName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.bank.toLowerCase().includes(searchQuery.toLowerCase()) ||
    card.lastFourDigits.includes(searchQuery)
  );

  const handlePayBill = (card: CreditCardBill) => {
    // Navigate to payment screen with credit card bill details
    navigate('/send', {
      state: {
        paymentType: 'credit-card',
        recipient: `${card.bank} - ${card.cardName}`,
        amount: card.currentBalance,
        billDetails: {
          cardNumber: `****-****-****-${card.lastFourDigits}`,
          bank: card.bank,
          cardName: card.cardName,
          dueDate: card.dueDate,
          cardId: card.id
        },
        description: `Credit card payment for ${card.bank} ${card.cardName}`
      }
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUtilizationPercentage = (balance: number, limit: number) => {
    return ((balance / limit) * 100).toFixed(1);
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage > 80) return 'text-red-600';
    if (percentage > 50) return 'text-yellow-600';
    return 'text-green-600';
  };

  const totalBalance = activeCards.reduce((sum, card) => sum + card.currentBalance, 0);
  const totalMinimumPayment = activeCards.reduce((sum, card) => sum + card.minimumPayment, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Credit Cards"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search and Toggle */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search credit cards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Credit Card Overview
            </h3>
            <button
              onClick={() => setShowBalances(!showBalances)}
              className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {showBalances ? <EyeOff size={16} /> : <Eye size={16} />}
              <span className="text-sm">{showBalances ? 'Hide' : 'Show'}</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Balance</p>
                <p className="text-2xl font-bold text-red-600">
                  {showBalances ? `$${totalBalance.toFixed(2)}` : '••••••'}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Min Payments</p>
                <p className="text-2xl font-bold text-orange-600">
                  {showBalances ? `$${totalMinimumPayment.toFixed(2)}` : '••••••'}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Credit Cards */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Credit Cards
          </h3>
          <div className="space-y-3">
            {filteredCards.map((card) => {
              const daysUntilDue = getDaysUntilDue(card.dueDate);
              const isOverdue = daysUntilDue < 0 || card.status === 'overdue';
              const isDueSoon = daysUntilDue <= 3 && daysUntilDue >= 0;
              const utilizationPercentage = parseFloat(getUtilizationPercentage(card.currentBalance, card.creditLimit));
              const utilizationColor = getUtilizationColor(utilizationPercentage);

              return (
                <div
                  key={card.id}
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl border-l-4 ${
                    isOverdue 
                      ? 'border-red-500' 
                      : isDueSoon 
                      ? 'border-yellow-500' 
                      : 'border-green-500'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${card.bg}`}>
                        <CreditCard size={24} className={card.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {card.cardName}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {card.bank} •••• {card.lastFourDigits}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          APR: {card.apr}%
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {(isOverdue || isDueSoon) && (
                        <AlertTriangle 
                          size={20} 
                          className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                        />
                      )}
                    </div>
                  </div>

                  {/* Balance and Credit Info */}
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Current Balance:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {showBalances ? `$${card.currentBalance.toFixed(2)}` : '••••••'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Available Credit:</span>
                      <span className="font-semibold text-green-600">
                        {showBalances ? `$${card.availableCredit.toFixed(2)}` : '••••••'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Utilization:</span>
                      <span className={`font-semibold ${utilizationColor}`}>
                        {showBalances ? `${utilizationPercentage}%` : '••••'}
                      </span>
                    </div>
                    
                    {/* Credit Utilization Bar */}
                    {showBalances && (
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            utilizationPercentage > 80 ? 'bg-red-500' :
                            utilizationPercentage > 50 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        Min: {showBalances ? `$${card.minimumPayment.toFixed(2)}` : '••••••'}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>
                          Due {formatDate(card.dueDate)}
                          <span className={`ml-1 ${
                            isOverdue 
                              ? 'text-red-600' 
                              : isDueSoon 
                              ? 'text-yellow-600' 
                              : 'text-green-600'
                          }`}>
                            ({isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`})
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View ${card.cardName} details`)}
                      >
                        Details
                      </Button>
                      <Button
                        variant={isOverdue ? 'danger' : 'primary'}
                        size="sm"
                        onClick={() => handlePayBill(card)}
                      >
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Credit Management
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <TrendingUp size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Credit Score
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Calendar size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Payment History
              </span>
            </button>
          </div>
        </div>

        {/* Add New Card */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new credit card
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new credit card')}
            >
              <span className="flex items-center gap-2">
                Add Card
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
