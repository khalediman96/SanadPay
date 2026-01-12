/* src/components/onboarding/OnboardingCard.tsx */
import React from 'react';
import type { OnboardingScreen } from '../../types/onboarding.types';

interface OnboardingCardProps {
  screen: OnboardingScreen;
  isActive: boolean;
}

export const OnboardingCard: React.FC<OnboardingCardProps> = ({ screen, isActive }) => {
  return (
    <div className={`onboarding-card transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
      {/* Visual Icon Section */}
      <div className="text-center mb-8">
        <div className="relative">
          {/* Main Icon Container */}
          <div className="onboarding-icon w-32 h-32 mx-auto mb-6 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-2xl">
            <span className="text-6xl">{screen.icon}</span>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-white/20 rounded-full animate-ping"></div>
          <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-white/30 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="text-center text-white px-4">
        <h1 className="text-3xl font-bold mb-4 leading-tight">{screen.title}</h1>
        <p className="text-xl font-medium mb-6 text-white/90">{screen.subtitle}</p>
        <p className="text-base leading-relaxed mb-8 text-white/80 max-w-sm mx-auto">
          {screen.mainText}
        </p>

        {/* Features List */}
        {screen.features && (
          <div className="space-y-4 mb-8">
            {screen.features.map((feature, index) => (
              <div 
                key={index} 
                className={`onboarding-feature flex items-center space-x-3 bg-white/10 rounded-full px-4 py-3 backdrop-blur-sm border border-white/20 max-w-sm mx-auto ${isActive ? '' : 'opacity-0'}`}
                style={{ 
                  animationDelay: isActive ? `${index * 200}ms` : '0ms'
                }}
              >
                <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                <span className="text-sm text-white/90 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
