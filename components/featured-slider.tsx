import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { ThemedText } from './themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Product } from '@/types';

const { width } = Dimensions.get('window');
const SLIDER_WIDTH = width;
const ITEM_WIDTH = Math.round(SLIDER_WIDTH * 1);

interface FeaturedSliderProps {
  products: Product[];
  onAddToCart?: (product: Product) => void;
}

const FeaturedSlider: React.FC<FeaturedSliderProps> = ({ products, onAddToCart }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardBackground = useThemeColor({}, 'card');
  const iconColor = useThemeColor({}, 'icon');
  const tintColor = useThemeColor({}, 'tint');

  const themedStyles = styles;

  const renderItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={[styles.slideContainer, { width: ITEM_WIDTH, backgroundColor: cardBackground }]}
      activeOpacity={0.9}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />
      <View style={styles.overlay}>
        <ThemedText style={styles.productName}>{item.name}</ThemedText>
        <ThemedText style={styles.productPrice}>
          Rp{item.price.toLocaleString('id-ID')}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(contentOffsetX / ITEM_WIDTH);
    setActiveIndex(Math.min(currentIndex, products.length - 1));
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={handleScroll}
        snapToInterval={ITEM_WIDTH}
        decelerationRate="fast"
        snapToAlignment="center"
        contentContainerStyle={styles.scrollContent}>
        {products.map((product) => (
          <View key={product.id} style={styles.slideWrapper}>
            {renderItem({ item: product })}
          </View>
        ))}
      </ScrollView>
      <View style={styles.dotsContainer}>
        {products.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: index === activeIndex ? tintColor : iconColor },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideContainer: {
    // backgroundColor: cardBackground, // moved to inline
    // borderRadius: 12,
    overflow: 'hidden',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    margin: 8,

  },
  productPrice: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 8,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    // backgroundColor: iconColor, // moved to inline
    marginHorizontal: 4,
  },
  scrollContent: {
    paddingHorizontal: (width - ITEM_WIDTH) / 2,
  },
  slideWrapper: {
    marginHorizontal: 0,
  },
});

export default FeaturedSlider;
