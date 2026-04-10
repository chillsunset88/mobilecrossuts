import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  useColorScheme as useNativeColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AntDesign } from '@expo/vector-icons';
import { ThemedText } from './themed-text';
import { useTheme } from '@/context/ThemeContext';
import { Colors } from '@/constants/theme';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const { toggleTheme, isDarkMode } = useTheme();
  const themeColors = Colors[isDarkMode ? 'dark' : 'light'];

  const menuItems = [
    { icon: 'heart', label: 'Wishlist', route: '/wishlist' },
    { icon: 'inbox', label: 'History', route: '/history' },
    { icon: 'user', label: 'Profile', route: '/profile' },
  ] as const;

  const handleNavigate = (route: typeof menuItems[number]['route']) => {
    router.push(route);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      />
      <SafeAreaView
        edges={['top']}
        style={[
          styles.sidebar,
          {
            backgroundColor: isDarkMode ? '#1a1a1a' : '#fff',
            borderRightColor: isDarkMode ? '#333' : '#e0e0e0',
          },
        ]}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>U-Shop</ThemedText>
          <TouchableOpacity onPress={onClose}>
            <AntDesign name="close" size={24} color={themeColors.text} />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.divider,
            { backgroundColor: isDarkMode ? '#333' : '#e0e0e0' },
          ]}
        />

        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleNavigate(item.route)}>
              <AntDesign name={item.icon as any} size={20} color="#20C997" />
              <ThemedText style={styles.menuLabel}>{item.label}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        <View
          style={[
            styles.divider,
            { backgroundColor: isDarkMode ? '#333' : '#e0e0e0' },
          ]}
        />

        <View style={styles.themeSection}>
          <ThemedText style={styles.themeLabel}>Dark Theme</ThemedText>
          <TouchableOpacity
            style={[
              styles.themeToggle,
              {
                backgroundColor: isDarkMode ? '#20C997' : '#ccc',
              },
            ]}
            onPress={toggleTheme}>
            <View
              style={[
                styles.themeToggleCircle,
                {
                  alignSelf: isDarkMode ? 'flex-end' : 'flex-start',
                },
              ]}
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  sidebar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '70%',
    paddingHorizontal: 16,
    borderRightWidth: 1,
    zIndex: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  menu: {
    gap: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  themeSection: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  themeLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  themeToggle: {
    width: 50,
    height: 26,
    borderRadius: 13,
    padding: 2,
    justifyContent: 'center',
  },
  themeToggleCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
  },
});
