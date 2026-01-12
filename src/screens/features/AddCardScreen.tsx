/* src/screens/features/AddCardScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, Calendar, User, AlertCircle, CheckCircle } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useWalletStore } from '../../store/walletStore';

export const AddCardScreen: React.FC = () => {
  const navigate = useNavigate();
  const { addPaymentMethod } = useWalletStore();
  
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    nickname: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'card-details' | 'verification' | 'success'>('card-details');

  // Card type detection
  const getCardType = (cardNumber: string) => {
    const visaRegex = /^4/;
    const mastercardRegex = /^5[1-5]/;
    const amexRegex = /^3[47]/;
    const discoverRegex = /^6(?:011|5)/;

    if (visaRegex.test(cardNumber)) return 'visa';
    if (mastercardRegex.test(cardNumber)) return 'mastercard';
    if (amexRegex.test(cardNumber)) return 'amex';
    if (discoverRegex.test(cardNumber)) return 'discover';
    return 'unknown';
  };

  const formatCardNumber = (value: string) => {
    const numericValue = value.replace(/\D/g, '');
    const cardType = getCardType(numericValue);
    
    if (cardType === 'amex') {
      // American Express: 4-6-5 format
      return numericValue.replace(/(\d{4})(\d{6})(\d{5})/, '$1 $2 $3');
    } else {
      // Other cards: 4-4-4-4 format
      return numericValue.replace(/(\d{4})(?=\d)/g, '$1 ');
    }
  };

  const formatExpiryDate = (value: string) => {
    const numericValue = value.replace(/\D/g, '');
    if (numericValue.length >= 2) {
      return numericValue.replace(/(\d{2})(\d{2})/, '$1/$2');
    }
    return numericValue;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Card number validation
    const cardNumberDigits = formData.cardNumber.replace(/\D/g, '');
    if (!cardNumberDigits) {
      newErrors.cardNumber = 'Card number is required';
    } else if (cardNumberDigits.length < 13 || cardNumberDigits.length > 19) {
      newErrors.cardNumber = 'Invalid card number length';
    }

    // Expiry date validation
    if (!formData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else {
      const [month, year] = formData.expiryDate.split('/');
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;
      
      if (parseInt(month) < 1 || parseInt(month) > 12) {
        newErrors.expiryDate = 'Invalid month';
      } else if (parseInt(year) < currentYear || 
                (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
        newErrors.expiryDate = 'Card has expired';
      }
    }

    // CVV validation
    const cardType = getCardType(formData.cardNumber.replace(/\D/g, ''));
    const expectedCvvLength = cardType === 'amex' ? 4 : 3;
    if (!formData.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (formData.cvv.length !== expectedCvvLength) {
      newErrors.cvv = `CVV must be ${expectedCvvLength} digits`;
    }

    // Cardholder name validation
    if (!formData.cardholderName.trim()) {
      newErrors.cardholderName = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value;

    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
      if (formattedValue.replace(/\D/g, '').length > 19) return;
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
      if (formattedValue.length > 5) return;
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '');
      if (formattedValue.length > 4) return;
    }

    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Move to verification step
      setStep('verification');
    } catch (error) {
      console.error('Error adding card:', error);
      setErrors({ general: 'Failed to add card. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerification = async () => {
    setIsLoading(true);
    
    try {
      // Simulate verification
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Add card to store
      const cardType = getCardType(formData.cardNumber.replace(/\D/g, ''));
      const lastFour = formData.cardNumber.replace(/\D/g, '').slice(-4);
      
      // Map card type to proper format
      const getCardTypeName = (type: string) => {
        switch (type) {
          case 'visa': return 'Visa';
          case 'mastercard': return 'Mastercard';
          case 'amex': return 'American Express';
          case 'discover': return 'Discover';
          default: return 'Visa'; // Default fallback
        }
      };
      
      const newCard = {
        id: Date.now().toString(),
        type: getCardTypeName(cardType) as "Visa" | "Mastercard" | "American Express" | "Discover",
        cardType,
        last4: lastFour,
        expiryDate: formData.expiryDate,
        cardholderName: formData.cardholderName,
        nickname: formData.nickname || `${cardType.toUpperCase()} •••• ${lastFour}`,
        bank: '',
        isPrimary: false
      };
      
      addPaymentMethod(newCard);
      setStep('success');
    } catch (error) {
      console.error('Verification failed:', error);
      setErrors({ general: 'Verification failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const getCardIcon = () => {
    const cardType = getCardType(formData.cardNumber.replace(/\D/g, ''));
    switch (cardType) {
      case 'visa': return '💳';
      case 'mastercard': return '💳';
      case 'amex': return '💳';
      case 'discover': return '💳';
      default: return '💳';
    }
  };

  if (step === 'verification') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header
          title="Verify Card"
          showBack
          onBackClick={() => setStep('card-details')}
          showMenu={false}
        />
        
        <div className="px-4 py-6 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={24} className="text-blue-600 dark:text-blue-400" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Verify Your Card
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              We need to verify your card with a small authorization charge that will be refunded immediately.
            </p>
            
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-center space-x-2 text-2xl mb-2">
                <span>{getCardIcon()}</span>
                <span className="font-mono text-gray-900 dark:text-white">
                  •••• {formData.cardNumber.replace(/\D/g, '').slice(-4)}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {formData.cardholderName}
              </p>
            </div>
            
            {errors.general && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle size={16} className="text-red-500" />
                  <p className="text-sm text-red-700 dark:text-red-400">{errors.general}</p>
                </div>
              </div>
            )}
            
            <Button
              onClick={handleVerification}
              loading={isLoading}
              className="w-full"
            >
              Verify Card
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
        <Header
          title="Card Added"
          showBack={false}
          showMenu={false}
        />
        
        <div className="px-4 py-6 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={24} className="text-green-600 dark:text-green-400" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Card Added Successfully!
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Your card has been verified and added to your wallet.
            </p>
            
            <div className="space-y-3">
              <Button
                onClick={() => navigate('/wallet')}
                className="w-full"
              >
                View My Cards
              </Button>
              
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className="w-full"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <Header
        title="Add Payment Method"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />

      <div className="px-4 py-6 space-y-6">
        {/* Card Preview */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <div className="flex justify-between items-start mb-8">
            <span className="text-2xl">{getCardIcon()}</span>
            <span className="text-sm opacity-80">WalletPlus</span>
          </div>
          
          <div className="space-y-4">
            <p className="font-mono text-xl tracking-wider">
              {formData.cardNumber || '•••• •••• •••• ••••'}
            </p>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs opacity-80 mb-1">CARDHOLDER NAME</p>
                <p className="font-medium">
                  {formData.cardholderName || 'YOUR NAME'}
                </p>
              </div>
              <div>
                <p className="text-xs opacity-80 mb-1">EXPIRES</p>
                <p className="font-medium">
                  {formData.expiryDate || 'MM/YY'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Card Details
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Card Number"
              placeholder="1234 5678 9012 3456"
              value={formData.cardNumber}
              onChange={(e) => handleInputChange('cardNumber', e.target.value)}
              leftIcon={<CreditCard size={20} />}
              error={errors.cardNumber}
              inputMode="numeric"
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                leftIcon={<Calendar size={20} />}
                error={errors.expiryDate}
                inputMode="numeric"
              />

              <Input
                label="CVV"
                placeholder="123"
                value={formData.cvv}
                onChange={(e) => handleInputChange('cvv', e.target.value)}
                leftIcon={<Lock size={20} />}
                error={errors.cvv}
                inputMode="numeric"
                type="password"
              />
            </div>

            <Input
              label="Cardholder Name"
              placeholder="John Doe"
              value={formData.cardholderName}
              onChange={(e) => handleInputChange('cardholderName', e.target.value)}
              leftIcon={<User size={20} />}
              error={errors.cardholderName}
            />

            <Input
              label="Card Nickname (Optional)"
              placeholder="My Main Card"
              value={formData.nickname}
              onChange={(e) => handleInputChange('nickname', e.target.value)}
            />

            {errors.general && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <AlertCircle size={16} className="text-red-500" />
                  <p className="text-sm text-red-700 dark:text-red-400">{errors.general}</p>
                </div>
              </div>
            )}

            <Button
              type="submit"
              loading={isLoading}
              className="w-full"
            >
              Add Card
            </Button>
          </form>
        </div>

        {/* Security Notice */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
          <div className="flex space-x-3">
            <Lock size={20} className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-1">
                Your information is secure
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                We use bank-level encryption to protect your card details. Your information is never stored on our servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
