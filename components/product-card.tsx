import React from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { ThemedText } from './themed-text';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useThemeColor } from '@/hooks/use-theme-color';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  const cardBackground = useThemeColor({}, 'card');
  const cardBorder = useThemeColor({}, 'border');
  const buttonBackground = useThemeColor({}, 'background');
  const buttonBorder = useThemeColor({}, 'border');
  const iconColor = useThemeColor({}, 'icon');

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Item added to cart');
  };

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: cardBackground,
          borderColor: cardBorder,
        },
      ]}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <ThemedText style={styles.name}>{product.name}</ThemedText>
        <ThemedText style={styles.price}>Rp{product.price.toLocaleString('id-ID')}</ThemedText>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              {
                backgroundColor: buttonBackground,
                borderColor: buttonBorder,
              },
            ]}
            onPress={handleToggleWishlist}>
            <AntDesign
              name="star"
              size={20}
              color={inWishlist ? '#FFD700' : iconColor}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.addButton]}
            onPress={handleAddToCart}>
            <AntDesign name="plus" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    flex: 1,
    marginHorizontal: 4,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
    backgroundColor: '#e0e0e0',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: 12,
    marginBottom: 8,
    opacity: 0.7,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  addButton: {
    backgroundColor: '#20C997',
    borderColor: '#20C997',
  },
});

export default ProductCard;
