/* src/store/transactionStore.ts */
import { create } from 'zustand';

export interface Transaction {
  id: string;
  type: 'payment' | 'transfer' | 'deposit';
  merchant: string;
  amount: number;
  date: string;
  category: string;
  status: 'completed' | 'pending' | 'failed';
  description?: string;
}

interface TransactionState {
  transactions: Transaction[];
  isLoading: boolean;
  
  // Actions
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  setTransactions: (transactions: Transaction[]) => void;
  setLoading: (loading: boolean) => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: [
    {
      id: '1',
      type: 'payment',
      merchant: 'Starbucks Coffee',
      amount: -5.75,
      date: '2025-07-31',
      category: 'Food & Dining',
      status: 'completed'
    },
    {
      id: '2',
      type: 'transfer',
      merchant: 'John Smith',
      amount: -25.00,
      date: '2025-07-30',
      category: 'P2P Transfer',
      status: 'completed'
    },
    {
      id: '3',
      type: 'deposit',
      merchant: 'Salary Deposit',
      amount: 3200.00,
      date: '2025-07-30',
      category: 'Income',
      status: 'completed'
    }
  ],
  isLoading: false,

  addTransaction: (transaction) => 
    set((state) => ({ 
      transactions: [transaction, ...state.transactions] 
    })),

  updateTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    })),

  setTransactions: (transactions) => set({ transactions }),
  
  setLoading: (loading) => set({ isLoading: loading }),
}));