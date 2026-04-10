import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Transaction, CartItem } from '@/types';

interface HistoryContextType {
  transactions: Transaction[];
  addTransaction: (products: CartItem[]) => string; // Returns transaction ID
  getTransactionById: (id: string) => Transaction | undefined;
  getFilteredTransactions: (searchId: string) => Transaction[];
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

// Generate a unique 6-character ID (3 letters + 3 numbers)
const generateTransactionId = (): string => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letterPart = Array.from({ length: 3 })
    .map(() => letters.charAt(Math.floor(Math.random() * letters.length)))
    .join('');
  const numberPart = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  return letterPart + numberPart;
};

export const HistoryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (products: CartItem[]): string => {
    const newTransaction: Transaction = {
      id: generateTransactionId(),
      date: new Date().toISOString(),
      products: [...products],
      total: products.reduce((sum, item) => sum + item.price * item.quantity, 0),
    };

    setTransactions((prevTransactions) => [newTransaction, ...prevTransactions]);
    return newTransaction.id;
  };

  const getTransactionById = (id: string): Transaction | undefined => {
    return transactions.find((transaction) => transaction.id === id);
  };

  const getFilteredTransactions = (searchId: string): Transaction[] => {
    if (!searchId.trim()) {
      return transactions;
    }
    return transactions.filter((transaction) =>
      transaction.id.toUpperCase().includes(searchId.toUpperCase())
    );
  };

  return (
    <HistoryContext.Provider
      value={{
        transactions,
        addTransaction,
        getTransactionById,
        getFilteredTransactions,
      }}>
      {children}
    </HistoryContext.Provider>
  );
};

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};
