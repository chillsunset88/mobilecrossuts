import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useHistory } from '@/context/HistoryContext';
import { Transaction } from '@/types';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function HistoryScreen() {
  const router = useRouter();
  const { transactions, getFilteredTransactions } = useHistory();
  const [searchId, setSearchId] = useState('');

  const searchBackground = useThemeColor({}, 'background') as string;
  const searchBorder = useThemeColor({}, 'border') as string;
  const iconColor = useThemeColor({}, 'icon') as string;
  const cardBackground = useThemeColor({}, 'card') as string;
  const cardBorder = useThemeColor({}, 'border') as string;

  const filteredTransactions = getFilteredTransactions(searchId);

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

  const renderHistoryItem = ({ item }: { item: Transaction }) => (
    <TouchableOpacity
      style={[
        styles.historyItem,
        {
          backgroundColor: cardBackground,
          borderColor: cardBorder,
        },
      ]}
      onPress={() =>
        router.push({
          pathname: '/history-detail',
          params: { transactionId: item.id },
        })
      }>
      <View style={styles.itemHeader}>
        <ThemedText style={styles.transactionId}>Code: {item.id}</ThemedText>
        <ThemedText style={styles.itemDate}>{formatDate(item.date)}</ThemedText>
      </View>
      <View style={styles.itemFooter}>
        <ThemedText style={styles.itemsCount}>{item.products.length} items</ThemedText>
        <ThemedText style={styles.totalPrice}>
          Rp{item.total.toLocaleString('id-ID')}
        </ThemedText>
      </View>
      <TouchableOpacity
        style={styles.detailBtn}
        onPress={() =>
          router.push({
            pathname: '/history-detail',
            params: { transactionId: item.id },
          })
        }>
        <ThemedText style={styles.detailBtnText}>Detail</ThemedText>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderEmptyHistory = () => (
    <View style={styles.emptyContainer}>
      <AntDesign name="inbox" size={64} color="#ccc" />
      <ThemedText style={styles.emptyText}>No transactions yet</ThemedText>
      <TouchableOpacity
        style={styles.continueShoppingBtn}
        onPress={() => router.push('/')}>
        <ThemedText style={styles.continueShoppingText}>Start Shopping</ThemedText>
      </TouchableOpacity>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <AntDesign name="arrowleft" size={24} color="currentColor" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Purchase History</ThemedText>
          <View style={{ width: 24 }} />
        </View> */}

        <View style={styles.filterContainer}>
          <View
            style={[
              styles.searchInput,
              {
                backgroundColor: searchBackground,
                borderColor: searchBorder,
              },
            ]}>
            <MaterialIcons name="search" size={18} color={iconColor} />
            <TextInput
              style={styles.searchTextInput}
              placeholder="Search by Transaction ID"
              placeholderTextColor={iconColor}
              value={searchId}
              onChangeText={setSearchId}
            />
            {searchId.length > 0 && (
              <TouchableOpacity onPress={() => setSearchId('')}>
                <AntDesign name="close" size={18} color={iconColor} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {transactions.length === 0 ? (
          renderEmptyHistory()
        ) : filteredTransactions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <AntDesign name="warning" size={64} color="#ccc" />
            <ThemedText style={styles.emptyText}>No transactions found</ThemedText>
          </View>
        ) : (
          <FlatList
            data={filteredTransactions}
            renderItem={renderHistoryItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
        )}
      </SafeAreaView>
    </ThemedView>
  );
}

export const options = {
  title: 'History',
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
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  searchTextInput: {
    flex: 1,
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  historyItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
  },
  itemHeader: {
    marginBottom: 8,
  },
  transactionId: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  itemsCount: {
    fontSize: 12,
    opacity: 0.7,
  },
  totalPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  detailBtn: {
    backgroundColor: '#20C997',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  detailBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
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
    textAlign: 'center',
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
