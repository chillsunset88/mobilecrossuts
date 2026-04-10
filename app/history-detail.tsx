import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useHistory } from '@/context/HistoryContext';

export default function HistoryDetailScreen() {
  const router = useRouter();
  const { transactionId } = useLocalSearchParams<{ transactionId: string }>();
  const { getTransactionById } = useHistory();

  const transaction = transactionId ? getTransactionById(transactionId) : null;
  const cardBackground = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');

  if (!transaction) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            {/* <TouchableOpacity onPress={() => router.back()}>
              <AntDesign name="arrow-left" size={24} color="currentColor" />
            </TouchableOpacity> */}
            <ThemedText style={styles.headerTitle}>Transaction Detail</ThemedText>
            <View style={{ width: 24 }} />
          </View>
          <View style={styles.errorContainer}>
            <ThemedText>Transaction not found</ThemedText>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderProductItem = ({ item }: any) => (
    <View style={styles.productItem}>
      <View style={styles.productInfo}>
        <ThemedText style={styles.productName}>{item.name}</ThemedText>
        <ThemedText style={styles.productCategory}>{item.category || 'Product'}</ThemedText>
      </View>

      <View style={styles.productDetails}>
        <ThemedText style={styles.quantity}>x{item.quantity}</ThemedText>
        <ThemedText style={styles.productPrice}>
          Rp{item.price.toLocaleString('id-ID')}
        </ThemedText>
      </View>

      <ThemedText style={styles.itemTotal}>
        Rp{(item.price * item.quantity).toLocaleString('id-ID')}
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          {/* <TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="arrow-left" size={24} color="currentColor" />
          </TouchableOpacity> */}
          <ThemedText style={styles.headerTitle}>Transaction Detail</ThemedText>
          <View style={{ width: 24 }} />
        </View>

        <FlatList
          data={transaction.products}
          renderItem={renderProductItem}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          ListHeaderComponent={
            <>
              <View style={[styles.transactionInfo, { backgroundColor: cardBackground }]}> 
                <View style={styles.infoRow}>
                  <ThemedText style={styles.label}>Transaction ID</ThemedText>
                  <ThemedText style={styles.value}>{transaction.id}</ThemedText>
                </View>

                <View style={styles.infoRow}>
                  <ThemedText style={styles.label}>Date</ThemedText>
                  <ThemedText style={styles.value}>{formatDate(transaction.date)}</ThemedText>
                </View>

                <View style={styles.infoRow}>
                  <ThemedText style={styles.label}>Number of Items</ThemedText>
                  <ThemedText style={styles.value}>{transaction.products.length}</ThemedText>
                </View>
              </View>

              <View style={[styles.divider, { backgroundColor: borderColor }]} />

              <View style={styles.productsHeader}>
                <ThemedText style={styles.productsTitle}>Products</ThemedText>
              </View>
            </>
          }
          ListFooterComponent={
            <>
              <View style={[styles.divider, { backgroundColor: borderColor }]} />

              <View style={styles.summaryContainer}>
                <View style={styles.summaryRow}>
                  <ThemedText style={styles.summaryLabel}>Subtotal</ThemedText>
                  <ThemedText style={styles.summaryValue}>
                    Rp
                    {transaction.products
                      .reduce((sum, item) => sum + item.price * item.quantity, 0)
                      .toLocaleString('id-ID')}
                  </ThemedText>
                </View>

                <View style={styles.summaryRow}>
                  <ThemedText style={styles.summaryLabel}>Total</ThemedText>
                  <ThemedText style={styles.totalValue}>
                    Rp{transaction.total.toLocaleString('id-ID')}
                  </ThemedText>
                </View>
              </View>

              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => router.push('/history')}>
                <ThemedText style={styles.backBtnText}>Back to History</ThemedText>
              </TouchableOpacity>
            </>
          }
          contentContainerStyle={styles.listContent}
        />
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
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  transactionInfo: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    opacity: 0.7,
  },
  value: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  productsHeader: {
    marginBottom: 12,
  },
  productsTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 11,
    opacity: 0.6,
  },
  productDetails: {
    alignItems: 'center',
  },
  quantity: {
    fontSize: 11,
    opacity: 0.7,
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 11,
    fontWeight: '600',
  },
  itemTotal: {
    fontSize: 12,
    fontWeight: 'bold',
    minWidth: 70,
    textAlign: 'right',
  },
  summaryContainer: {
    paddingVertical: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 13,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  backBtn: {
    backgroundColor: '#20C997',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
