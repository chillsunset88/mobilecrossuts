import React from 'react';
import {  View,  StyleSheet,  SafeAreaView,  TouchableOpacity,  Image,  ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

const PROFILE_DATA = {
  name: 'Geoffrey Raditya Kawinda',
  nim: '00000107663',
  profileImage: require('@/assets/images/fotogeoffrye.jpeg'),
};

export const options = {
  title: 'Your Profile',
};

export default function ProfileScreen() {
  const router = useRouter();
  const cardBackground = useThemeColor({}, 'card');
  const dividerColor = useThemeColor({}, 'border');
  const imageBackground = useThemeColor({}, 'border');

  const menuItems = [
    { icon: 'heart', label: 'Wishlist', route: '/wishlist' },
    { icon: 'inbox', label: 'History', route: '/history' },
    { icon: 'logout', label: 'Logout', action: 'logout' },
  ];

  const handleMenuPress = (item: any) => {
    if (item.action === 'logout') {
      // Handle logout logic
      alert('Logout clicked');
    } else if (item.route) {
      router.push(item.route);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <AntDesign name="arrow-left" size={24} color="currentColor" />
            </TouchableOpacity>
            <ThemedText style={styles.headerTitle}>My Profile</ThemedText>
            <View style={{ width: 24 }} />
          </View> */}

          <View style={styles.profileSection}>
            <Image
              source={PROFILE_DATA.profileImage}
              style={[styles.profileImage, { backgroundColor: imageBackground }]}
            />

            <ThemedText style={styles.profileName}>{PROFILE_DATA.name}</ThemedText>
            <ThemedText style={styles.profileNim}>{PROFILE_DATA.nim}</ThemedText>
          </View>

          <View style={[styles.divider, { backgroundColor: dividerColor }]} />

          <View style={styles.menuSection}>
            <ThemedText style={styles.menuTitle}>Menu</ThemedText>

            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.menuItem, { backgroundColor: cardBackground }]}
                onPress={() => handleMenuPress(item)}>
                <AntDesign
                  name={item.icon as any}
                  size={20}
                  color={item.action === 'logout' ? '#FF3B30' : 'currentColor'}
                />
                <ThemedText
                  style={[
                    styles.menuLabel,
                    item.action === 'logout' && styles.logoutLabel,
                  ]}>
                  {item.label}
                </ThemedText>
                <AntDesign name="right" size={16} color="currentColor" />
              </TouchableOpacity>
            ))}
          </View>

          <View style={[styles.divider, { backgroundColor: dividerColor }]} />

          <View style={[styles.appInfoSection, { backgroundColor: cardBackground }]}> 
            <ThemedText style={styles.appInfoTitle}>About U-Shop</ThemedText>
            <ThemedText style={styles.appInfoText}>
              U-Shop is a modern e-commerce application built with React Native.
            </ThemedText>

            <View style={[styles.versionContainer, { borderTopColor: dividerColor }]}> 
              <ThemedText style={styles.versionLabel}>Version</ThemedText>
              <ThemedText style={styles.versionNumber}>1.0.0</ThemedText>
            </View>
          </View>

          <TouchableOpacity
            style={styles.homeBtn}
            onPress={() => router.push('/')}>
            <ThemedText style={styles.homeBtnText}>Back to Home</ThemedText>
          </TouchableOpacity>
        </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#e0e0e0',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  profileNim: {
    fontSize: 14,
    opacity: 0.6,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
  },
  menuSection: {
    marginBottom: 16,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    opacity: 0.7,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    gap: 12,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  logoutLabel: {
    color: '#FF3B30',
  },
  appInfoSection: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  appInfoTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  appInfoText: {
    fontSize: 13,
    opacity: 0.7,
    lineHeight: 20,
    marginBottom: 12,
  },
  versionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  versionLabel: {
    fontSize: 12,
    opacity: 0.6,
  },
  versionNumber: {
    fontSize: 12,
    fontWeight: '600',
  },
  homeBtn: {
    backgroundColor: '#20C997',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  homeBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
