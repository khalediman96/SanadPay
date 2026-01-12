/* src/store/walletStore.ts */
import { create } from 'zustand';

export interface PaymentMethod {
  id: string;
  type: 'Visa' | 'Mastercard' | 'American Express' | 'Discover';
  last4: string;
  bank: string;
  isPrimary: boolean;
  expiryDate: string;
  cardholderName: string;
}

export interface DigitalWallet {
  name: string;
  connected: boolean;
  icon: string;
}

interface WalletState {
  paymentMethods: PaymentMethod[];
  digitalWallets: DigitalWallet[];
  
  // Actions
  addPaymentMethod: (method: PaymentMethod) => void;
  removePaymentMethod: (id: string) => void;
  setPrimaryCard: (id: string) => void;
  toggleDigitalWallet: (name: string) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  paymentMethods: [
    {
      id: '1',
      type: 'Visa',
      last4: '4532',
      bank: 'Chase Bank',
      isPrimary: true,
      expiryDate: '12/27',
      cardholderName: 'Sarah Johnson'
    },
    {
      id: '2',
      type: 'Mastercard',
      last4: '8901',
      bank: 'Bank of America',
      isPrimary: false,
      expiryDate: '08/26',
      cardholderName: 'Sarah Johnson'
    }
  ],
  
  digitalWallets: [
    { name: 'Apple Pay', connected: true, icon: '🍎' },
    { name: 'Google Pay', connected: false, icon: '📱' },
    { name: 'Samsung Pay', connected: false, icon: '💳' }
  ],

  addPaymentMethod: (method) =>
    set((state) => ({
      paymentMethods: [...state.paymentMethods, method]
    })),

  removePaymentMethod: (id) =>
    set((state) => ({
      paymentMethods: state.paymentMethods.filter((method) => method.id !== id)
    })),

  setPrimaryCard: (id) =>
    set((state) => ({
      paymentMethods: state.paymentMethods.map((method) => ({
        ...method,
        isPrimary: method.id === id
      }))
    })),

  toggleDigitalWallet: (name) =>
    set((state) => ({
      digitalWallets: state.digitalWallets.map((wallet) =>
        wallet.name === name ? { ...wallet, connected: !wallet.connected } : wallet
      )
    })),
}));