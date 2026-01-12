/* Mobile Top-Up Screen - src/screens/features/MobileTopUpScreen.tsx */
import React, { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { 
  Phone, 
  Smartphone, 
  DollarSign,
  Users,
  CheckCircle
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

export const MobileTopUpScreen: React.FC = () => {
  const navigate = useNavigate();
  const { provider } = useParams<{ provider: string }>();
  const [searchParams] = useSearchParams();
  const prefilledAmount = searchParams.get('amount') || '';
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState(prefilledAmount);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const providerInfo = {
    mtn: { name: 'MTN', color: 'bg-yellow-600', logo: '📱' },
    zain: { name: 'Zain', color: 'bg-purple-600', logo: '📲' },
    orange: { name: 'Orange', color: 'bg-orange-600', logo: '📱' }
  };

  const currentProvider = providerInfo[provider as keyof typeof providerInfo] || providerInfo.mtn;

  const quickAmounts = [5, 10, 20, 50, 100];
  const recentNumbers = [
    { number: '+1234567890', name: 'John Doe', provider: provider },
    { number: '+0987654321', name: 'Jane Smith', provider: provider },
  ];

  const handleTopUp = () => {
    if (!phoneNumber || !amount) return;
    setShowConfirmation(true);
  };

  const confirmTopUp = () => {
    // In real app, process the top-up
    console.log('Processing top-up:', { provider, phoneNumber, amount });
    
    // Navigate to success screen or show success message
    navigate('/pay-bills', { 
      state: { 
        message: `Successfully topped up ${phoneNumber} with $${amount}` 
      }
    });
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header
          title="Confirm Top-Up"
          showBack
          onBackClick={() => setShowConfirmation(false)}
          showMenu={false}
        />

        <div className="px-4 py-6 space-y-6">
          {/* Confirmation Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 ${currentProvider.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Smartphone size={32} className="text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Confirm {currentProvider.name} Top-Up
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Provider</span>
                <span className="font-medium text-gray-900 dark:text-white">{currentProvider.name}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Phone Number</span>
                <span className="font-medium text-gray-900 dark:text-white">{phoneNumber}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Amount</span>
                <span className="font-medium text-gray-900 dark:text-white">${amount}</span>
              </div>
              
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600 dark:text-gray-400">Transaction Fee</span>
                <span className="font-medium text-gray-900 dark:text-white">$0.00</span>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-900 dark:text-blue-200">Total</span>
                  <span className="font-bold text-xl text-blue-900 dark:text-blue-200">${amount}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button onClick={confirmTopUp} className="w-full">
              <CheckCircle size={20} className="mr-2" />
              Confirm Top-Up
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => setShowConfirmation(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title={`${currentProvider.name} Top-Up`}
        showBack
        onBackClick={() => navigate(`/pay-bills/telecom/${provider}`)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Provider Header */}
        <div className={`${currentProvider.color} rounded-2xl p-6 text-white`}>
          <div className="flex items-center space-x-4">
            <div className="text-4xl">{currentProvider.logo}</div>
            <div>
              <h2 className="text-xl font-bold">{currentProvider.name} Top-Up</h2>
              <p className="text-white/80">Add credit to mobile account</p>
            </div>
          </div>
        </div>

        {/* Phone Number Input */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Phone Number
          </h3>
          
          <Input
            type="tel"
            label="Mobile Number"
            placeholder="+1 234 567 8900"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            leftIcon={<Phone size={20} />}
          />

          <div className="mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/contacts')}
              className="w-full"
            >
              <Users size={16} className="mr-2" />
              Choose from Contacts
            </Button>
          </div>
        </div>

        {/* Recent Numbers */}
        {recentNumbers.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Numbers
            </h3>
            
            <div className="space-y-3">
              {recentNumbers.map((contact, index) => (
                <button
                  key={index}
                  onClick={() => setPhoneNumber(contact.number)}
                  className="w-full p-3 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <Phone size={16} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{contact.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{contact.number}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Amount Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Top-Up Amount
          </h3>
          
          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className={`py-3 px-4 rounded-xl transition-colors ${
                  amount === quickAmount.toString()
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                <div className="text-center">
                  <p className="font-semibold">${quickAmount}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Custom Amount Input */}
          <Input
            type="number"
            label="Custom Amount"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            leftIcon={<DollarSign size={20} />}
          />
        </div>

        {/* Transaction Summary */}
        {phoneNumber && amount && (
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-4">
              Transaction Summary
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-700 dark:text-blue-300">Provider:</span>
                <span className="font-medium text-blue-900 dark:text-blue-200">{currentProvider.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700 dark:text-blue-300">Number:</span>
                <span className="font-medium text-blue-900 dark:text-blue-200">{phoneNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700 dark:text-blue-300">Amount:</span>
                <span className="font-medium text-blue-900 dark:text-blue-200">${amount}</span>
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <Button
          onClick={handleTopUp}
          disabled={!phoneNumber || !amount}
          className="w-full"
        >
          Continue to Payment
        </Button>
      </div>
    </div>
  );
};
