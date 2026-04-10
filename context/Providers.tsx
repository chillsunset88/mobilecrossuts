import React, { ReactNode } from 'react';
import { CartProvider } from './CartContext';
import { WishlistProvider } from './WishlistContext';
import { HistoryProvider } from './HistoryContext';
import { ThemeProvider } from './ThemeContext';

interface ProvidersProps {
  children: ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <HistoryProvider>{children}</HistoryProvider>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
};
