/* src/screens/auth/PhoneVerificationScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

export const PhoneVerificationScreen: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits
    const numbers = value.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX
    if (numbers.length >= 6) {
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
    } else if (numbers.length >= 3) {
      return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    } else {
      return numbers;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    if (formatted.replace(/\D/g, '').length <= 10) {
      setPhoneNumber(formatted);
      setError('');
    }
  };

  const handleSendOTP = async () => {
    const numbers = phoneNumber.replace(/\D/g, '');
    
    if (numbers.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Mock API call to send OTP
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mark onboarding as seen and store phone number for OTP verification
      localStorage.setItem('hasSeenOnboarding', 'true');
      localStorage.setItem('verificationPhone', phoneNumber);
      navigate('/otp-verification');
    } catch {
      setError('Failed to send verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 text-white hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-6">
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            {/* Icon */}
            <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
              <Phone size={32} className="text-blue-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Phone</h1>
            <p className="text-gray-600">
              Enter your phone number to receive a verification code and secure your account.
            </p>
          </div>

          <div className="space-y-6">
            <Input
              type="tel"
              placeholder="(555) 123-4567"
              value={phoneNumber}
              onChange={handlePhoneChange}
              leftIcon={<Phone size={20} />}
              error={error}
              label="Phone Number"
            />

            <Button
              onClick={handleSendOTP}
              className="w-full"
              loading={isLoading}
              disabled={phoneNumber.replace(/\D/g, '').length !== 10}
            >
              Send Verification Code
            </Button>

            <div className="text-center">
              <p className="text-gray-500 text-sm">
                By continuing, you agree to receive SMS messages for verification purposes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
