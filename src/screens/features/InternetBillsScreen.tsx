/* Internet Bills Screen - src/screens/features/InternetBillsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wifi, 
  Router, 
  Smartphone,
  ArrowRight,
  Search,
  Clock,
  AlertTriangle,
  Signal
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface InternetProvider {
  id: string;
  name: string;
  type: 'fiber' | 'cable' | 'dsl' | 'mobile';
  icon: React.ElementType;
  color: string;
  bg: string;
  accountNumber?: string;
  balance?: number;
  dueDate?: string;
  plan: string;
  speed: string;
  status: 'active' | 'inactive';
}

export const InternetBillsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const internetProviders: InternetProvider[] = [
    {
      id: 'fiber-1',
      name: 'FastNet Fiber',
      type: 'fiber',
      icon: Wifi,
      color: 'text-green-600',
      bg: 'bg-green-100',
      accountNumber: '1234567890',
      balance: 79.99,
      dueDate: '2024-01-20',
      plan: 'Premium Fiber',
      speed: '1 Gbps',
      status: 'active'
    },
    {
      id: 'mobile-1',
      name: 'Mobile Internet Plus',
      type: 'mobile',
      icon: Smartphone,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      accountNumber: '9876543210',
      balance: 45.00,
      dueDate: '2024-01-15',
      plan: 'Unlimited Data',
      speed: '4G/5G',
      status: 'active'
    },
    {
      id: 'cable-1',
      name: 'Cable Internet Pro',
      type: 'cable',
      icon: Router,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      accountNumber: '5555666677',
      balance: 65.50,
      dueDate: '2024-01-25',
      plan: 'Business Cable',
      speed: '500 Mbps',
      status: 'active'
    }
  ];

  const activeProviders = internetProviders.filter(p => p.status === 'active');
  const filteredProviders = activeProviders.filter(provider =>
    provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    provider.plan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePayBill = (provider: InternetProvider) => {
    // Navigate to payment screen with internet bill details
    navigate('/send', {
      state: {
        paymentType: 'internet',
        recipient: provider.name,
        amount: provider.balance || 0,
        billDetails: {
          accountNumber: provider.accountNumber,
          plan: provider.plan,
          speed: provider.speed,
          dueDate: provider.dueDate,
          providerId: provider.id
        },
        description: `Internet bill payment for ${provider.name} - ${provider.plan}`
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Internet Bills"
        showBack
        onBackClick={() => navigate(-1)}
      />

      <div className="px-4 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search internet providers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Active Plans</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {activeProviders.length}
                </p>
              </div>
              <Wifi className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Due</p>
                <p className="text-2xl font-bold text-red-600">
                  ${activeProviders.reduce((sum, p) => sum + (p.balance || 0), 0).toFixed(2)}
                </p>
              </div>
              <Clock className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Internet Providers */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Internet Services
          </h3>
          <div className="space-y-3">
            {filteredProviders.map((provider) => {
              const Icon = provider.icon;
              const daysUntilDue = provider.dueDate ? getDaysUntilDue(provider.dueDate) : null;
              const isOverdue = daysUntilDue !== null && daysUntilDue < 0;
              const isDueSoon = daysUntilDue !== null && daysUntilDue <= 3 && daysUntilDue >= 0;

              return (
                <div
                  key={provider.id}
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
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${provider.bg}`}>
                        <Icon size={24} className={provider.color} />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {provider.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {provider.plan} • {provider.speed}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Account: {provider.accountNumber}
                        </p>
                      </div>
                    </div>
                    {(isOverdue || isDueSoon) && (
                      <AlertTriangle 
                        size={20} 
                        className={isOverdue ? 'text-red-500' : 'text-yellow-500'} 
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        ${provider.balance?.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>
                          Due {provider.dueDate ? formatDate(provider.dueDate) : 'N/A'}
                          {daysUntilDue !== null && (
                            <span className={`ml-1 ${
                              isOverdue 
                                ? 'text-red-600' 
                                : isDueSoon 
                                ? 'text-yellow-600' 
                                : 'text-green-600'
                            }`}>
                              ({isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`})
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => console.log(`View ${provider.name} details`)}
                      >
                        Details
                      </Button>
                      <Button
                        variant={isOverdue ? 'danger' : 'primary'}
                        size="sm"
                        onClick={() => handlePayBill(provider)}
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
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Router size={20} className="text-blue-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Speed Test
              </span>
            </button>
            <button className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <Signal size={20} className="text-green-600" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                Usage Stats
              </span>
            </button>
          </div>
        </div>

        {/* Add New Provider */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              Add a new internet provider
            </p>
            <Button
              variant="outline"
              onClick={() => console.log('Add new internet provider')}
            >
              <span className="flex items-center gap-2">
                Add Provider
                <ArrowRight size={16} />
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
