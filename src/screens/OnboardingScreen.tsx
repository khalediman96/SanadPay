/* src/screens/OnboardingScreen.tsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/common/Button';
import { OnboardingCard } from '../components/onboarding/OnboardingCard';
import { onboardingScreens } from '../constants/onboardingData';

export const OnboardingScreen: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentScreen < onboardingScreens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    } else {
      // Last screen - navigate to phone verification first
      navigate('/phone-verification');
    }
  };

  const handlePrevious = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    navigate('/register');
  };

  const screen = onboardingScreens[currentScreen];
  const isLastScreen = currentScreen === onboardingScreens.length - 1;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${screen.backgroundColor} flex flex-col relative overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20"></div>
        <div className="absolute top-40 right-20 w-24 h-24 rounded-full bg-white/10"></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 rounded-full bg-white/5"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 rounded-full bg-white/15"></div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center p-6 relative z-10">
        <button
          onClick={handlePrevious}
          className={`p-2 rounded-full transition-colors ${
            currentScreen === 0 
              ? 'opacity-0 pointer-events-none' 
              : 'text-white hover:bg-white/10'
          }`}
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex space-x-2">
          {onboardingScreens.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentScreen 
                  ? 'w-8 bg-white' 
                  : index < currentScreen 
                    ? 'w-2 bg-white/60' 
                    : 'w-2 bg-white/30'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleSkip}
          className="text-white text-sm font-medium hover:underline"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-6 pb-20 relative z-10">
        <OnboardingCard screen={screen} isActive={true} />

        {/* Action Buttons */}
        <div className="space-y-4 px-4 mt-8">
          <Button
            onClick={handleNext}
            className="w-full bg-white text-gray-900 hover:bg-gray-100 font-semibold py-4 text-lg shadow-xl"
            size="lg"
          >
            {isLastScreen ? screen.buttonText : screen.buttonText}
          </Button>

          {isLastScreen && (
            <button
              onClick={() => {
                navigate('/login');
              }}
              className="w-full text-white text-center py-3 font-medium hover:underline"
            >
              Already have an account? Sign in
            </button>
          )}
        </div>
      </div>

      {/* Next Button (Alternative Design) */}
      {!isLastScreen && (
        <div className="absolute bottom-8 right-6">
          <button
            onClick={handleNext}
            className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
};
