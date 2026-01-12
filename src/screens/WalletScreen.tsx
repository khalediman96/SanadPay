// Payment methods and digital wallets
/* src/screens/WalletScreen.tsx */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Header } from '../components/common/Header';
import { PaymentMethodCard } from '../components/cards/PaymentMethodCard';
import { useWalletStore } from '../store/walletStore';

interface PaymentMethod {
  id: string;
  type: 'Visa' | 'Mastercard' | 'American Express' | 'Discover';
  last4: string;
  bank: string;
  isPrimary: boolean;
  expiryDate: string;
  cardholderName: string;
}

interface DigitalWallet {
  name: string;
  connected: boolean;
  icon: string;
}

export const WalletScreen: React.FC = () => {
  const navigate = useNavigate();
  const { paymentMethods, digitalWallets } = useWalletStore();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header title="My Wallet" showMenu={false} />
      
      <div className="px-4 space-y-6">
        {/* Payment Methods */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Payment Methods
            </h3>
            <button
              onClick={() => navigate('/add-card')}
              className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={20} className="text-white" />
            </button>
          </div>

          <div className="space-y-4">
            {paymentMethods.map((card: PaymentMethod) => (
              <PaymentMethodCard
                key={card.id}
                paymentMethod={card}
                onClick={() => navigate(`/card-details/${card.id}`)}
              />
            ))}
          </div>
        </div>

        {/* Digital Wallets */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Digital Wallets
          </h3>
          <div className="space-y-3">
            {digitalWallets.map((wallet: DigitalWallet) => (
              <div key={wallet.name} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{wallet.icon}</span>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{wallet.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {wallet.connected ? 'Connected' : 'Not connected'}
                    </p>
                  </div>
                </div>
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    wallet.connected
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}
                >
                  {wallet.connected ? 'Connected' : 'Connect'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};