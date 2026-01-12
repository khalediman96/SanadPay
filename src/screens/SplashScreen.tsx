/* src/screens/SplashScreen.tsx */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const SplashScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading && !authLoading) {
      if (isAuthenticated) {
        navigate('/');
      } else {
        // Check user's progress through the onboarding flow
        const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
        const verificationPhone = localStorage.getItem('verificationPhone');
        const otpVerified = localStorage.getItem('otpVerified');
        
        if (!hasSeenOnboarding) {
          navigate('/onboarding');
        } else if (!verificationPhone) {
          navigate('/phone-verification');
        } else if (!otpVerified) {
          navigate('/otp-verification');
        } else {
          navigate('/login');
        }
      }
    }
  }, [isLoading, authLoading, isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-white/20 animate-pulse delay-75"></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 rounded-full bg-white/10 animate-pulse delay-150"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 rounded-full bg-white/25 animate-pulse delay-300"></div>
      </div>

      {/* Logo and Brand */}
      <div className="text-center relative z-10">
        <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-4xl">💳</span>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-2">WalletPlus</h1>
        <p className="text-lg text-white/80 mb-8">Your Smart Digital Wallet</p>
        
        {/* Loading Animation */}
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce delay-100"></div>
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>

      {/* Version Info */}
      <div className="absolute bottom-8 text-center text-white/60 text-sm">
        <p>Version 1.0.0</p>
        <p className="mt-1">Secure • Fast • Reliable</p>
      </div>
    </div>
  );
};
