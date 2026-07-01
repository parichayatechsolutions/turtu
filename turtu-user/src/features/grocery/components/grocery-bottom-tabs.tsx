import React from 'react';
import { View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

interface GroceryBottomTabsProps {
  activeTab?: 'home' | 'orders' | 'profile';
}

export function GroceryBottomTabs({ activeTab = 'home' }: GroceryBottomTabsProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const baseHeight = 65;
  const basePaddingBottom = 8;
  const tabHeight = baseHeight + insets.bottom;
  const paddingBottom = basePaddingBottom + insets.bottom;

  const TABS = [
    { id: 'home', label: 'Home', image: require('@assets/homedashboard-icons/home-icon.png') },
    { id: 'orders', label: 'Orders', image: require('@assets/homedashboard-icons/orders-icon.png') },
    { id: 'profile', label: 'Profile', image: require('@assets/homedashboard-icons/profile-icon.png') },
  ] as const;

  return (
    <Row 
      align="center"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        paddingTop: 8,
        paddingBottom: paddingBottom,
        height: tabHeight,
        zIndex: 10,
      }}
    >
      {TABS.map(tab => {
        const isActive = activeTab === tab.id;
        const hexColor = isActive ? theme.colors.tabIconSelected : theme.colors.tabIconDefault;
        
        return (
          <Pressable 
            key={tab.id}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 }}
            onPress={() => {
              if (tab.id === 'home') {
                router.push('/(app)/(tabs)');
              } else if (tab.id === 'orders') {
                router.push('/(app)/(tabs)/orders');
              } else if (tab.id === 'profile') {
                router.push('/(app)/(tabs)/profile');
              }
            }}
          >
            <Image
              source={tab.image}
              style={{ width: 24, height: 24 }}
              tintColor={hexColor}
              contentFit="contain"
            />
            <ThemedText style={[{ ...theme.typography.caption, fontWeight: '500' }, { color: hexColor }]}>
              {tab.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </Row>
  );
}
