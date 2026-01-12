/* src/screens/auth/BiometricSetupScreen.tsx */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, Eye, Smartphone, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Header } from '../../components/common/Header';

interface BiometricCapability {
  type: 'fingerprint' | 'faceId' | 'voiceId';
  name: string;
  icon: React.ReactNode;
  available: boolean;
  enabled: boolean;
}

export const BiometricSetupScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [setupStep, setSetupStep] = useState<'selection' | 'setup' | 'success'>('selection');
  const [selectedBiometric, setSelectedBiometric] = useState<string | null>(null);
  const [error, setError] = useState<string>('');

  const [biometricCapabilities, setBiometricCapabilities] = useState<BiometricCapability[]>([
    {
      type: 'fingerprint',
      name: 'Fingerprint',
      icon: <Fingerprint size={24} className="text-blue-600" />,
      available: true,
      enabled: false
    },
    {
      type: 'faceId',
      name: 'Face ID',
      icon: <Eye size={24} className="text-green-600" />,
      available: true,
      enabled: false
    },
    {
      type: 'voiceId',
      name: 'Voice ID',
      icon: <Smartphone size={24} className="text-purple-600" />,
      available: false,
      enabled: false
    }
  ]);

  useEffect(() => {
    // Check device biometric capabilities
    checkBiometricCapabilities();
  }, []);

  const checkBiometricCapabilities = async () => {
    // Mock implementation - in real app, check device capabilities
    try {
      // Simulate checking device capabilities
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBiometricCapabilities(prev => prev.map(cap => ({
        ...cap,
        available: cap.type !== 'voiceId' // Mock: voice ID not available
      })));
    } catch (error) {
      console.error('Failed to check biometric capabilities:', error);
    }
  };

  const handleBiometricSelection = (type: string) => {
    setSelectedBiometric(type);
    setError('');
  };

  const handleSetupBiometric = async () => {
    if (!selectedBiometric) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      // Mock biometric setup
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate random success/failure
      const success = Math.random() > 0.3;
      
      if (success) {
        setBiometricCapabilities(prev => 
          prev.map(cap => 
            cap.type === selectedBiometric 
              ? { ...cap, enabled: true }
              : cap
          )
        );
        setSetupStep('success');
      } else {
        setError('Biometric setup failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during setup. Please try again.');
      console.error('Biometric setup error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = () => {
    navigate('/');
  };

  const handleComplete = () => {
    // Save biometric preference
    localStorage.setItem('biometricEnabled', 'true');
    localStorage.setItem('biometricType', selectedBiometric || '');
    navigate('/');
  };

  if (setupStep === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header
          title="Setup Complete"
          showBack={false}
          showMenu={false}
        />
        
        <div className="px-4 py-6 flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm text-center max-w-sm w-full">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-green-600 dark:text-green-400" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Biometric Setup Complete!
            </h2>
            
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Your {biometricCapabilities.find(cap => cap.type === selectedBiometric)?.name} has been successfully configured for secure access.
            </p>
            
            <Button
              onClick={handleComplete}
              className="w-full"
            >
              Continue to WalletPlus
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header
        title="Biometric Setup"
        showBack
        onBackClick={() => navigate(-1)}
        showMenu={false}
      />
      
      <div className="px-4 py-6 space-y-6">
        {/* Introduction */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
            Secure Your Account
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Set up biometric authentication for quick and secure access to your wallet.
          </p>
        </div>

        {/* Biometric Options */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Available Options
          </h3>
          
          {biometricCapabilities.map((capability) => (
            <button
              key={capability.type}
              onClick={() => capability.available && handleBiometricSelection(capability.type)}
              disabled={!capability.available}
              className={`w-full p-4 rounded-2xl border-2 transition-all ${
                selectedBiometric === capability.type
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : capability.available
                    ? 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                    : 'border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  capability.available ? 'bg-gray-100 dark:bg-gray-700' : 'bg-gray-200 dark:bg-gray-600'
                }`}>
                  {capability.icon}
                </div>
                
                <div className="flex-1 text-left">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {capability.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {capability.available 
                      ? `Use your ${capability.name.toLowerCase()} to unlock`
                      : 'Not available on this device'
                    }
                  </p>
                </div>
                
                {capability.available && selectedBiometric === capability.type && (
                  <CheckCircle size={20} className="text-blue-600" />
                )}
                
                {!capability.available && (
                  <AlertCircle size={20} className="text-gray-400" />
                )}
              </div>
            </button>
          ))}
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

        {/* Setup Process */}
        {selectedBiometric && setupStep === 'selection' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Setup Instructions
            </h3>
            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-blue-600">1</span>
                </div>
                <p>Position your {selectedBiometric === 'fingerprint' ? 'finger' : 'face'} as prompted</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-blue-600">2</span>
                </div>
                <p>Follow the on-screen instructions</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-blue-600">3</span>
                </div>
                <p>Complete the setup process</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          {selectedBiometric ? (
            <Button
              onClick={handleSetupBiometric}
              loading={isLoading}
              className="w-full"
            >
              {isLoading ? 'Setting up...' : `Setup ${biometricCapabilities.find(cap => cap.type === selectedBiometric)?.name}`}
            </Button>
          ) : (
            <Button
              disabled
              className="w-full"
            >
              Select an option to continue
            </Button>
          )}
          
          <Button
            variant="outline"
            onClick={handleSkip}
            className="w-full"
          >
            Skip for now
          </Button>
        </div>
      </div>
    </div>
  );
};
