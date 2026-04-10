import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';
import { GestureHandlerRootView, Swipeable } from 'react-native-gesture-handler';

export default function WishlistScreen() {
  const router = useRouter();
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  const renderRightActions = (product: Product) => (
    <TouchableOpacity
      style={styles.deleteAction}
      onPress={() => removeFromWishlist(product.id)}>
      <AntDesign name="delete" size={24} color="#fff" />
    </TouchableOpacity>
  );

  const renderWishlistItem = ({ item }: { item: Product }) => (
    <Swipeable
      renderRightActions={() => renderRightActions(item)}
      overshootRight={false}>
      <View style={styles.wishlistItem}>
        <Image source={{ uri: item.image }} style={styles.itemImage} />

        <View style={styles.itemContent}>
          <ThemedText style={styles.itemName}>{item.name}</ThemedText>
          <ThemedText style={styles.itemPrice}>
            Rp{item.price.toLocaleString('id-ID')}
          </ThemedText>

          <TouchableOpacity
            style={styles.addToCartBtn}
            onPress={() => handleAddToCart(item)}>
            <AntDesign name="shopping-cart" size={16} color="#fff" />
            <ThemedText style={styles.addToCartText}>Add to Cart</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </Swipeable>
  );

  const renderEmptyWishlist = () => (
    <View style={styles.emptyContainer}>
      <AntDesign name="heart" size={64} color="#ccc" />
      <ThemedText style={styles.emptyText}>Your wishlist is empty</ThemedText>
      <TouchableOpacity
        style={styles.continueShoppingBtn}
        onPress={() => router.push('/')}>
        <ThemedText style={styles.continueShoppingText}>Start Shopping</ThemedText>
      </TouchableOpacity>
    </View>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          {/* <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <AntDesign name="arrowleft" size={24} color="currentColor" />
            </TouchableOpacity>
            <ThemedText style={styles.headerTitle}>My Wishlist</ThemedText>
            <View style={{ width: 24 }} />
          </View> */}

          {items.length === 0 ? (
            renderEmptyWishlist()
          ) : (
            <FlatList
              data={items}
              renderItem={renderWishlistItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
            />
          )}
        </SafeAreaView>
      </ThemedView>
    </GestureHandlerRootView>
  );
}

export const options = {
  title: 'Your Wishlist',
};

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
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  wishlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 8,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
  },
  itemContent: {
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
    marginBottom: 8,
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#20C997',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    justifyContent: 'center',
  },
  addToCartText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteAction: {
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    marginTop: 12,
    marginHorizontal: 8,
    marginBottom: 12,
    borderRadius: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emptyText: {
    fontSize: 16,
    lineHeight: 22,
    opacity: 0.6,
    textAlign: 'center',
    paddingHorizontal: 32,
    maxWidth: 300,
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
});
