/* Telecom Service Options Screen - src/screens/features/TelecomServiceScreen.tsx */
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Phone, 
  Smartphone, 
  Calendar, 
  ArrowRight,
  Wifi
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface ServiceOption {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  route: string;
}

export const TelecomServiceScreen: React.FC = () => {
  const navigate = useNavigate();
  const { provider } = useParams<{ provider: string }>();
  
  const providerInfo = {
    mtn: {
      name: 'MTN',
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
      primaryColor: 'bg-yellow-600',
      logo: '📱' // In real app, use actual logo
    },
    zain: {
      name: 'Zain',
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      primaryColor: 'bg-purple-600',
      logo: '📲' // In real app, use actual logo
    },
    orange: {
      name: 'Orange',
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      primaryColor: 'bg-orange-600',
      logo: '📱' // In real app, use actual logo
    }
  };

  const currentProvider = providerInfo[provider as keyof typeof providerInfo] || providerInfo.mtn;

  const serviceOptions: ServiceOption[] = [
    {
      id: 'topup',
      title: 'Mobile Top-Up',
      description: 'Add credit to your prepaid mobile account',
      icon: Smartphone,
      color: 'text-green-600',
      bg: 'bg-green-100',
      route: `/pay-bills/telecom/${provider}/topup`
    },
    {
      id: 'monthly-bill',
      title: 'Monthly Bill Payment',
      description: 'Pay your monthly recurring mobile bill',
      icon: Calendar,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      route: `/pay-bills/telecom/${provider}/monthly-bill`
    },
    {
      id: 'data-bundle',
      title: 'Data Bundles',
      description: 'Purchase internet data packages',
      icon: Wifi,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      route: `/pay-bills/telecom/${provider}/data-bundle`
    },
    {
      id: 'voice-bundle',
      title: 'Voice Bundles',
      description: 'Buy calling minutes packages',
      icon: Phone,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      route: `/pay-bills/telecom/${provider}/voice-bundle`
    }
  ];

  const quickTopupAmounts = [5, 10, 20, 50, 100];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title={`${currentProvider.name} Services`}
        showBack
        onBackClick={() => navigate('/pay-bills')}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Provider Header */}
        <div className={`${currentProvider.primaryColor} rounded-2xl p-6 text-white`}>
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{currentProvider.logo}</div>
            <div>
              <h2 className="text-2xl font-bold">{currentProvider.name}</h2>
              <p className="text-white/80">Choose your service type</p>
            </div>
          </div>
        </div>

        {/* Service Options */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Available Services
          </h3>
          
          <div className="space-y-3">
            {serviceOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  onClick={() => navigate(option.route)}
                  className="w-full bg-white dark:bg-gray-800 rounded-2xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${option.bg}`}>
                      <Icon size={24} className={option.color} />
                    </div>
                    <div className="flex-1 text-left">
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {option.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {option.description}
                      </p>
                    </div>
                    <ArrowRight size={20} className="text-gray-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Top-Up */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Top-Up
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
            Fast top-up with preset amounts
          </p>
          
          <div className="grid grid-cols-3 gap-3 mb-4">
            {quickTopupAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => navigate(`/pay-bills/telecom/${provider}/topup?amount=${amount}`)}
                className="py-3 px-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <div className="text-center">
                  <p className="font-semibold text-gray-900 dark:text-white">${amount}</p>
                </div>
              </button>
            ))}
          </div>
          
          <Button
            onClick={() => navigate(`/pay-bills/telecom/${provider}/topup`)}
            variant="outline"
            className="w-full"
          >
            Enter Custom Amount
          </Button>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent {currentProvider.name} Transactions
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {/* Example recent transactions */}
            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentProvider.bg}`}>
                  <Smartphone size={16} className={currentProvider.color} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Mobile Top-Up</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Dec 28, 2024</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">$20.00</p>
                <p className="text-sm text-green-600">Completed</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${currentProvider.bg}`}>
                  <Calendar size={16} className={currentProvider.color} />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Monthly Bill</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Dec 15, 2024</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">$45.00</p>
                <p className="text-sm text-green-600">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Support */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
              <Phone size={16} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-blue-900 dark:text-blue-200">
                Need Help?
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Contact {currentProvider.name} customer support
              </p>
            </div>
            <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
