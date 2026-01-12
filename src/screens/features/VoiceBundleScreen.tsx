/* Voice Bundle Purchase Screen - src/screens/features/VoiceBundleScreen.tsx */
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Phone, 
  CheckCircle,
  Clock,
  PhoneCall
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';

interface VoiceBundle {
  id: string;
  name: string;
  minutes: string;
  price: number;
  validity: string;
  description: string;
  includes?: string;
  popular?: boolean;
}

export const VoiceBundleScreen: React.FC = () => {
  const navigate = useNavigate();
  const { provider } = useParams<{ provider: string }>();
  
  const [selectedBundle, setSelectedBundle] = useState<VoiceBundle | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const providerInfo = {
    mtn: { name: 'MTN', color: 'bg-yellow-600', logo: '📱' },
    zain: { name: 'Zain', color: 'bg-purple-600', logo: '📲' },
    orange: { name: 'Orange', color: 'bg-orange-600', logo: '📱' }
  };

  const currentProvider = providerInfo[provider as keyof typeof providerInfo] || providerInfo.mtn;

  const voiceBundles: VoiceBundle[] = [
    {
      id: '1',
      name: 'Daily Talk',
      minutes: '50 minutes',
      price: 3.00,
      validity: '24 hours',
      description: 'Perfect for essential daily calls',
      includes: 'Local calls only'
    },
    {
      id: '2',
      name: 'Weekly Chat',
      minutes: '200 minutes',
      price: 10.00,
      validity: '7 days',
      description: 'Great for regular conversations',
      includes: 'Local + National calls',
      popular: true
    },
    {
      id: '3',
      name: 'Monthly Basic',
      minutes: '500 minutes',
      price: 20.00,
      validity: '30 days',
      description: 'Basic monthly calling package',
      includes: 'Local + National calls'
    },
    {
      id: '4',
      name: 'Monthly Premium',
      minutes: '1000 minutes',
      price: 35.00,
      validity: '30 days',
      description: 'Heavy usage with international calls',
      includes: 'Local + National + 50 min International',
      popular: true
    },
    {
      id: '5',
      name: 'Unlimited Weekend',
      minutes: 'Unlimited',
      price: 15.00,
      validity: '3 days',
      description: 'Unlimited calls for weekends',
      includes: 'Local + National (Sat-Sun only)'
    },
    {
      id: '6',
      name: 'Business Plan',
      minutes: '2000 minutes',
      price: 60.00,
      validity: '30 days',
      description: 'Professional calling solution',
      includes: 'Local + National + 200 min International'
    }
  ];

  const purchaseBundle = (bundle: VoiceBundle) => {
    setSelectedBundle(bundle);
    setShowConfirmation(true);
  };

  const confirmPurchase = () => {
    if (!selectedBundle) return;
    
    // In real app, process the purchase
    console.log('Processing voice bundle purchase:', { provider, bundle: selectedBundle });
    
    // Navigate to success screen
    navigate('/pay-bills', { 
      state: { 
        message: `Successfully purchased ${selectedBundle.minutes} ${currentProvider.name} voice bundle` 
      }
    });
  };

  if (showConfirmation && selectedBundle) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header
          title="Confirm Purchase"
          showBack
          onBackClick={() => setShowConfirmation(false)}
          showMenu={false}
        />

        <div className="px-4 py-6 space-y-6">
          {/* Confirmation Details */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 ${currentProvider.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <Phone size={32} className="text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Confirm Voice Bundle Purchase
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Provider</span>
                <span className="font-medium text-gray-900 dark:text-white">{currentProvider.name}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Bundle</span>
                <span className="font-medium text-gray-900 dark:text-white">{selectedBundle.name}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Minutes</span>
                <span className="font-medium text-gray-900 dark:text-white">{selectedBundle.minutes}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Validity</span>
                <span className="font-medium text-gray-900 dark:text-white">{selectedBundle.validity}</span>
              </div>
              
              <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-600 dark:text-gray-400">Includes</span>
                <span className="font-medium text-gray-900 dark:text-white text-right">{selectedBundle.includes}</span>
              </div>
              
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-600 dark:text-gray-400">Transaction Fee</span>
                <span className="font-medium text-gray-900 dark:text-white">$0.00</span>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-900 dark:text-blue-200">Total</span>
                  <span className="font-bold text-xl text-blue-900 dark:text-blue-200">${selectedBundle.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button onClick={confirmPurchase} className="w-full">
              <CheckCircle size={20} className="mr-2" />
              Confirm Purchase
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
        title={`${currentProvider.name} Voice Bundles`}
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
              <h2 className="text-xl font-bold">{currentProvider.name} Voice Bundles</h2>
              <p className="text-white/80">Choose your calling package</p>
            </div>
          </div>
        </div>

        {/* Voice Bundles */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Available Voice Bundles
          </h3>
          
          <div className="space-y-3">
            {voiceBundles.map((bundle) => (
              <div
                key={bundle.id}
                className={`bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm transition-all ${
                  bundle.popular ? 'ring-2 ring-blue-500 relative' : ''
                }`}
              >
                {bundle.popular && (
                  <div className="absolute -top-2 left-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center">
                        <Phone size={24} className="text-orange-600 dark:text-orange-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{bundle.name}</h4>
                        <p className="text-lg font-bold text-orange-600 dark:text-orange-400">{bundle.minutes}</p>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {bundle.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{bundle.validity}</span>
                      </div>
                    </div>
                    
                    {bundle.includes && (
                      <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        {bundle.includes}
                      </p>
                    )}
                  </div>
                  
                  <div className="text-right ml-4">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      ${bundle.price.toFixed(2)}
                    </p>
                    <Button
                      onClick={() => purchaseBundle(bundle)}
                      size="sm"
                      className="w-full min-w-[80px]"
                    >
                      Buy Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Minutes Balance */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Current Minutes Balance
          </h3>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <PhoneCall size={20} className="text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Remaining Minutes</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Expires in 12 days</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">127</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">of 500 minutes</p>
            </div>
          </div>
          
          {/* Minutes Usage Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
              <span>Usage</span>
              <span>75% used</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>

        {/* Recent Purchases */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Voice Purchases
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center">
                  <Phone size={16} className="text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Monthly Basic - 500min</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Dec 20, 2024</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900 dark:text-white">$20.00</p>
                <p className="text-sm text-green-600">Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
