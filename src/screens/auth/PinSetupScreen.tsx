/* src/screens/auth/PinSetupScreen.tsx */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Header } from '../../components/common/Header';

export const PinSetupScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'create' | 'confirm' | 'success'>('create');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const pinNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'delete'];

  useEffect(() => {
    if (pin.length === 6 && step === 'create') {
      // Auto advance to confirm step
      setTimeout(() => {
        setStep('confirm');
        setError('');
      }, 500);
    }
  }, [pin, step]);

  useEffect(() => {
    if (confirmPin.length === 6 && step === 'confirm') {
      handlePinConfirmation();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confirmPin, step]);

  const handleNumberPress = (num: string | number) => {
    if (isLoading) return;

    if (num === 'delete') {
      if (step === 'create') {
        setPin(prev => prev.slice(0, -1));
      } else {
        setConfirmPin(prev => prev.slice(0, -1));
      }
      setError('');
      return;
    }

    if (num === '') return;

    const currentPin = step === 'create' ? pin : confirmPin;
    if (currentPin.length >= 6) return;

    if (step === 'create') {
      setPin(prev => prev + num.toString());
    } else {
      setConfirmPin(prev => prev + num.toString());
    }
    setError('');
  };

  const handlePinConfirmation = async () => {
    if (pin !== confirmPin) {
      setError('PINs do not match. Please try again.');
      setConfirmPin('');
      return;
    }

    setIsLoading(true);
    try {
      // Mock API call to save PIN
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save PIN setup completion
      localStorage.setItem('pinSetup', 'true');
      localStorage.setItem('userPin', pin); // In real app, this should be hashed
      
      setStep('success');
    } catch (err) {
      setError('Failed to set up PIN. Please try again.');
      console.error('PIN setup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComplete = () => {
    navigate('/biometric-setup');
  };

  const handleSkip = () => {
    navigate('/');
  };

  const getPinDisplay = (currentPin: string) => {
    return Array.from({ length: 6 }, (_, i) => (
      <div
        key={i}
        className={`w-4 h-4 rounded-full border-2 transition-all ${
          i < currentPin.length
            ? 'bg-blue-600 border-blue-600'
            : 'border-gray-300 dark:border-gray-600'
        }`}
      />
    ));
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header
          title="PIN Setup Complete"
          showBack={false}
          showMenu={false}
        />
        
        <div className="px-4 py-6 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm text-center max-w-sm w-full">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-green-600 dark:text-green-400" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              PIN Created Successfully!
            </h2>
            
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Your 6-digit PIN has been set up. You can use it to secure your transactions and access your account.
            </p>
            
            <div className="space-y-3">
              <Button
                onClick={handleComplete}
                className="w-full"
              >
                Continue to Biometric Setup
              </Button>
              
              <Button
                variant="outline"
                onClick={handleSkip}
                className="w-full"
              >
                Skip Biometric Setup
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        title={step === 'create' ? 'Create PIN' : 'Confirm PIN'}
        showBack
        onBackClick={() => step === 'create' ? navigate(-1) : setStep('create')}
        showMenu={false}
      />
      
      <div className="px-4 py-6 space-y-8">
        {/* Introduction */}
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield size={32} className="text-blue-600 dark:text-blue-400" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            {step === 'create' ? 'Create Your PIN' : 'Confirm Your PIN'}
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400">
            {step === 'create' 
              ? 'Set up a 6-digit PIN to secure your transactions'
              : 'Please enter your PIN again to confirm'
            }
          </p>
        </div>

        {/* PIN Display */}
        <div className="text-center">
          <div className="flex justify-center space-x-4 mb-6">
            {getPinDisplay(step === 'create' ? pin : confirmPin)}
          </div>
          
          {/* Show/Hide PIN Toggle */}
          <button
            onClick={() => setShowPin(!showPin)}
            className="flex items-center justify-center space-x-2 text-sm text-blue-600 hover:text-blue-700 mx-auto"
          >
            {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
            <span>{showPin ? 'Hide' : 'Show'} PIN</span>
          </button>
          
          {showPin && (
            <div className="mt-2 text-2xl font-mono text-gray-900 dark:text-white">
              {step === 'create' ? pin : confirmPin}
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
            </div>
          </div>
        )}

        {/* Number Pad */}
        <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
          {pinNumbers.map((num, index) => (
            <button
              key={index}
              onClick={() => handleNumberPress(num)}
              disabled={isLoading}
              className={`h-16 rounded-2xl text-xl font-semibold transition-all ${
                num === ''
                  ? 'invisible'
                  : num === 'delete'
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 shadow-sm'
              } ${
                isLoading ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'
              }`}
            >
              {num === 'delete' ? '⌫' : num}
            </button>
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            step === 'create' ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
          }`} />
          <div className={`w-2 h-2 rounded-full ${
            step === 'confirm' ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
          }`} />
        </div>

        {/* Hints */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
            PIN Security Tips:
          </h4>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Use a combination that's easy for you to remember</li>
            <li>• Avoid obvious patterns like 123456 or 000000</li>
            <li>• Don't use personal dates like birthdays</li>
            <li>• Keep your PIN private and secure</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
