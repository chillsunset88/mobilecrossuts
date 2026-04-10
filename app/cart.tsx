import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useCart } from '@/context/CartContext';
import { useHistory } from '@/context/HistoryContext';
import { CartItem } from '@/types';

export const options = {
  title: 'Shopping Cart',
};

export default function CartScreen() {
  const router = useRouter();
  const { items, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const { addTransaction } = useHistory();

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items before checking out');
      return;
    }

    const transactionId = addTransaction(items);
    clearCart();
    Alert.alert('Checkout Successful', `Transaction ID: ${transactionId}`, [
      {
        text: 'View History',
        onPress: () => router.push('/history'),
      },
      {
        text: 'Continue Shopping',
        onPress: () => router.push('/'),
      },
    ]);
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <View style={styles.itemInfo}>
        <View>
          <ThemedText style={styles.itemName}>{item.name}</ThemedText>
          <ThemedText style={styles.itemPrice}>
            Rp{item.price.toLocaleString('id-ID')}
          </ThemedText>
        </View>
      </View>

      <View style={styles.quantityControl}>
        <TouchableOpacity
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
          style={styles.quantityBtn}>
          <AntDesign name="minus" size={16} color="#666" />
        </TouchableOpacity>
        <ThemedText style={styles.quantity}>{item.quantity}</ThemedText>
        <TouchableOpacity
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
          style={styles.quantityBtn}>
          <AntDesign name="plus" size={16} color="#666" />
        </TouchableOpacity>
      </View>

      <ThemedText style={styles.itemTotal}>
        Rp{(item.price * item.quantity).toLocaleString('id-ID')}
      </ThemedText>

      <TouchableOpacity
        onPress={() => removeFromCart(item.id)}
        style={styles.deleteBtn}>
        <AntDesign name="delete" size={18} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyCart = () => (
    <View style={styles.emptyContainer}>
      <AntDesign name="shopping-cart" size={64} color="#ccc" />
      <ThemedText style={styles.emptyText}>Your cart is empty</ThemedText>
      <TouchableOpacity
        style={styles.continueShoppingBtn}
        onPress={() => router.push('/')}>
        <ThemedText style={styles.continueShoppingText}>Continue Shopping</ThemedText>
      </TouchableOpacity>
    </View>
  );

  const totalPrice = getTotalPrice();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="arrow-left" size={24} color="currentColor" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Shopping Cart</ThemedText>
          <View style={{ width: 24 }} />
        </View> */}

        {items.length === 0 ? (
          renderEmptyCart()
        ) : (
          <>
            <FlatList
              data={items}
              renderItem={renderCartItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
            />

            <View style={styles.footer}>
              <View style={styles.totalContainer}>
                <ThemedText style={styles.totalLabel}>Total:</ThemedText>
                <ThemedText style={styles.totalPrice}>
                  Rp{totalPrice.toLocaleString('id-ID')}
                </ThemedText>
              </View>
              <TouchableOpacity
                style={styles.checkoutBtn}
                onPress={handleCheckout}>
                <ThemedText style={styles.checkoutText}>Checkout</ThemedText>
              </TouchableOpacity>
            </View>
          </>
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 12,
    opacity: 0.7,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    gap: 8,
  },
  quantityBtn: {
    width: 28,
    height: 28,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    width: 24,
    textAlign: 'center',
    fontSize: 12,
  },
  itemTotal: {
    fontSize: 12,
    fontWeight: '600',
    minWidth: 80,
    textAlign: 'right',
  },
  deleteBtn: {
    marginLeft: 12,
    padding: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.6,
  },
  continueShoppingBtn: {
    backgroundColor: '#20C997',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  continueShoppingText: {
    color: '#fff',
    fontWeight: '600',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  checkoutBtn: {
    backgroundColor: '#20C997',
    paddingVertical: 14,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
