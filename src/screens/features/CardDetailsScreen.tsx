/* src/screens/features/CardDetailsScreen.tsx */
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Edit, 
  Trash2, 
  Lock, 
  Unlock, 
  RefreshCw, 
  Eye, 
  EyeOff,
  AlertTriangle,
  CheckCircle,
  Copy
} from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import Toggle from '../../components/common/Toggle';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';

interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'checking' | 'savings';
  cardNumber: string;
  expiryDate: string;
  cardholderName: string;
  issuer: string;
  nickname?: string;
  isDefault: boolean;
  isLocked: boolean;
  balance?: number;
  status: 'active' | 'expired' | 'blocked';
  lastUsed?: string;
  transactions?: number;
}

export const CardDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [showCardNumber, setShowCardNumber] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [nickname, setNickname] = useState('');

  // Mock card data - in real app, fetch from store/API
  const mockCard: PaymentMethod = {
    id: id || '1',
    type: 'credit',
    cardNumber: '4532 1234 5678 9012',
    expiryDate: '12/25',
    cardholderName: 'John Doe',
    issuer: 'Visa',
    nickname: 'Main Card',
    isDefault: true,
    isLocked: false,
    balance: 2847.50,
    status: 'active',
    lastUsed: '2024-01-15T10:30:00Z',
    transactions: 47
  };

  const [card, setCard] = useState<PaymentMethod>(mockCard);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleLock = async () => {
    setIsLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCard(prev => ({ ...prev, isLocked: !prev.isLocked }));
    } catch (error) {
      console.error('Failed to toggle card lock:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetDefault = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setCard(prev => ({ ...prev, isDefault: true }));
    } catch (error) {
      console.error('Failed to set as default:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCard = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate(-1);
    } catch (error) {
      console.error('Failed to delete card:', error);
    } finally {
      setIsLoading(false);
      setShowDeleteModal(false);
    }
  };

  const handleEditNickname = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setCard(prev => ({ ...prev, nickname }));
      setShowEditModal(false);
    } catch (error) {
      console.error('Failed to update nickname:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCardIcon = () => {
    switch (card.issuer.toLowerCase()) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'amex': return '💳';
      default: return '💳';
    }
  };

  const getStatusColor = () => {
    switch (card.status) {
      case 'active': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'expired': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'blocked': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const formatCardNumber = (number: string) => {
    if (showCardNumber) {
      return number;
    }
    return `•••• •••• •••• ${number.slice(-4)}`;
  };

  const formatLastUsed = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString();
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      console.log(`${label} copied to clipboard`);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Card Details"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Card Display */}
        <div className="relative">
          <div className={`p-6 rounded-2xl text-white shadow-lg ${
            card.type === 'credit' ? 'bg-gradient-to-br from-purple-600 to-blue-600' :
            card.type === 'debit' ? 'bg-gradient-to-br from-green-600 to-teal-600' :
            'bg-gradient-to-br from-gray-600 to-gray-800'
          }`}>
            <div className="flex justify-between items-start mb-8">
              <div>
                <span className="text-2xl">{getCardIcon()}</span>
                <p className="text-sm opacity-80 mt-1">{card.issuer}</p>
              </div>
              <div className="text-right">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
                  {card.status.charAt(0).toUpperCase() + card.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xl tracking-wider">
                  {formatCardNumber(card.cardNumber)}
                </p>
                <button
                  onClick={() => setShowCardNumber(!showCardNumber)}
                  className="p-1 rounded hover:bg-white/20 transition-colors"
                >
                  {showCardNumber ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs opacity-80 mb-1">CARDHOLDER NAME</p>
                  <p className="font-medium">{card.cardholderName}</p>
                </div>
                <div>
                  <p className="text-xs opacity-80 mb-1">EXPIRES</p>
                  <p className="font-medium">{card.expiryDate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card Status Badges */}
          <div className="absolute -bottom-3 left-4 flex space-x-2">
            {card.isDefault && (
              <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full">
                Default
              </span>
            )}
            {card.isLocked && (
              <span className="px-2 py-1 bg-red-600 text-white text-xs rounded-full">
                Locked
              </span>
            )}
          </div>
        </div>

        {/* Card Information */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Card Information
            </h3>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Nickname</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-900 dark:text-white font-medium">
                  {card.nickname || 'No nickname'}
                </span>
                <button
                  onClick={() => {
                    setNickname(card.nickname || '');
                    setShowEditModal(true);
                  }}
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Edit size={14} className="text-gray-400" />
                </button>
              </div>
            </div>

            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Card Number</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-900 dark:text-white font-medium font-mono">
                  {formatCardNumber(card.cardNumber)}
                </span>
                <button
                  onClick={() => copyToClipboard(card.cardNumber, 'Card number')}
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Copy size={14} className="text-gray-400" />
                </button>
              </div>
            </div>

            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Type</span>
              <span className="text-gray-900 dark:text-white font-medium">
                {card.type.charAt(0).toUpperCase() + card.type.slice(1)} Card
              </span>
            </div>

            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Issuer</span>
              <span className="text-gray-900 dark:text-white font-medium">{card.issuer}</span>
            </div>

            {card.balance !== undefined && (
              <div className="px-6 py-4 flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Available Balance</span>
                <span className="text-gray-900 dark:text-white font-medium">
                  ${card.balance.toFixed(2)}
                </span>
              </div>
            )}

            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Last Used</span>
              <span className="text-gray-900 dark:text-white font-medium">
                {card.lastUsed ? formatLastUsed(card.lastUsed) : 'Never'}
              </span>
            </div>

            <div className="px-6 py-4 flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Total Transactions</span>
              <span className="text-gray-900 dark:text-white font-medium">
                {card.transactions || 0}
              </span>
            </div>
          </div>
        </div>

        {/* Card Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Card Actions
            </h3>
          </div>
          
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {card.isLocked ? <Lock size={20} className="text-red-600" /> : <Unlock size={20} className="text-green-600" />}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {card.isLocked ? 'Unlock Card' : 'Lock Card'}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {card.isLocked ? 'Enable transactions' : 'Temporarily disable transactions'}
                  </p>
                </div>
              </div>
              <Toggle
                checked={!card.isLocked}
                onChange={handleToggleLock}
                disabled={isLoading}
              />
            </div>

            {!card.isDefault && (
              <div className="px-6 py-4">
                <button
                  onClick={handleSetDefault}
                  disabled={isLoading}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <CheckCircle size={20} className="text-blue-600" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900 dark:text-white">
                      Set as Default
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Use this card for all transactions
                    </p>
                  </div>
                </button>
              </div>
            )}

            <div className="px-6 py-4">
              <button
                onClick={() => console.log('Replace card')}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <RefreshCw size={20} className="text-gray-600 dark:text-gray-400" />
                <div className="text-left">
                  <p className="font-medium text-gray-900 dark:text-white">
                    Replace Card
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Order a replacement card
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-red-200 dark:border-red-800">
          <div className="px-6 py-4 border-b border-red-200 dark:border-red-800">
            <h3 className="text-lg font-semibold text-red-900 dark:text-red-400 flex items-center space-x-2">
              <AlertTriangle size={20} />
              <span>Danger Zone</span>
            </h3>
          </div>
          
          <div className="px-6 py-4">
            <button
              onClick={() => setShowDeleteModal(true)}
              className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <Trash2 size={20} className="text-red-600" />
              <div className="text-left">
                <p className="font-medium text-red-900 dark:text-red-400">
                  Remove Card
                </p>
                <p className="text-sm text-red-700 dark:text-red-500">
                  Permanently remove this card from your wallet
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Edit Nickname Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Card Nickname"
      >
        <div className="space-y-4">
          <Input
            label="Nickname"
            placeholder="Enter a nickname for this card"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowEditModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleEditNickname}
              loading={isLoading}
              className="flex-1"
            >
              Save
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Remove Card"
      >
        <div className="space-y-4">
          <div className="text-center">
            <AlertTriangle size={48} className="mx-auto mb-4 text-red-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Are you sure?
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              This action cannot be undone. This card will be permanently removed from your wallet.
            </p>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteCard}
              loading={isLoading}
              className="flex-1"
            >
              Remove Card
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};