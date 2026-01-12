/* src/components/cards/PaymentMethodCard.tsx */
import React from 'react';
import { CreditCard } from 'lucide-react';

interface PaymentMethod {
  id: string;
  type: 'Visa' | 'Mastercard' | 'American Express' | 'Discover';
  last4: string;
  bank: string;
  isPrimary: boolean;
}

interface PaymentMethodCardProps {
  paymentMethod: PaymentMethod;
  onClick?: () => void;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({
  paymentMethod,
  onClick
}) => {
  const getGradient = (type: string) => {
    switch (type) {
      case 'Visa':
        return 'bg-gradient-to-br from-blue-600 to-blue-700';
      case 'Mastercard':
        return 'bg-gradient-to-br from-red-600 to-red-700';
      case 'American Express':
        return 'bg-gradient-to-br from-green-600 to-green-700';
      default:
        return 'bg-gradient-to-br from-gray-600 to-gray-700';
    }
  };

  return (
    <div 
      className={`${getGradient(paymentMethod.type)} rounded-2xl p-6 text-white relative overflow-hidden cursor-pointer transition-transform hover:scale-105`}
      onClick={onClick}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -translate-y-4 translate-x-4" />
      
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-white opacity-80 text-sm">{paymentMethod.bank}</p>
          <p className="text-white font-semibold">{paymentMethod.type}</p>
        </div>
        {paymentMethod.isPrimary && (
          <span className="px-2 py-1 bg-white bg-opacity-20 rounded-full text-xs">
            Primary
          </span>
        )}
      </div>
      
      <div className="flex justify-between items-end">
        <div>
          <p className="text-white text-lg font-mono">•••• •••• •••• {paymentMethod.last4}</p>
        </div>
        <CreditCard size={24} />
      </div>
    </div>
  );
};