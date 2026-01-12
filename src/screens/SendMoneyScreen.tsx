// Money transfer interface
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Users, QrCode, Download } from 'lucide-react';
import { Header } from '../components/common/Header';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useAuthStore } from '../store/authStore';

export const SendMoneyScreen: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [note, setNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const balance = user?.balance || 0;

  const handleSendMoney = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !recipient) return;
    
    setIsLoading(true);
    
    try {
      // Mock send money logic
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/');
    } catch (error) {
      console.error('Send money failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header title="Send Money" showBack onBackClick={() => navigate(-1)} />
      
      <div className="px-4 py-6 space-y-6">
        {/* Balance Display */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <p className="text-gray-600 dark:text-gray-400 text-sm">Available Balance</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${balance.toFixed(2)}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => navigate('/contacts')}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center space-y-2"
          >
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <Users className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <span className="text-gray-900 dark:text-white font-medium text-sm">Contacts</span>
          </button>

          <button
            onClick={() => navigate('/scan-qr')}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center space-y-2"
          >
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
              <QrCode className="text-purple-600 dark:text-purple-400" size={20} />
            </div>
            <span className="text-gray-900 dark:text-white font-medium text-sm">Scan QR</span>
          </button>

          <button
            onClick={() => navigate('/receive')}
            className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center space-y-2"
          >
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <Download className="text-green-600 dark:text-green-400" size={20} />
            </div>
            <span className="text-gray-900 dark:text-white font-medium text-sm">Receive</span>
          </button>
        </div>

        {/* Send Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Send Money
          </h2>
          
          <form onSubmit={handleSendMoney} className="space-y-4">
            <Input
              type="text"
              placeholder="Recipient (email or phone)"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              leftIcon={<Users size={20} />}
              required
            />

            <Input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              leftIcon={<DollarSign size={20} />}
              required
            />

            <Input
              type="text"
              placeholder="Note (optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <Button
              type="submit"
              className="w-full"
              loading={isLoading}
              disabled={!amount || !recipient || parseFloat(amount) > balance}
            >
              Send ${amount || '0.00'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
