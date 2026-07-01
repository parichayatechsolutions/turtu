import { Tabs } from 'expo-router';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';

export default function TabsLayout() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  // Base values for phones with hardware/software buttons
  const baseHeight = 65;
  const basePaddingBottom = 8;
  
  // Add safe area inset for gesture navigation phones (iPhones, etc)
  const tabHeight = baseHeight + insets.bottom;
  const paddingBottom = basePaddingBottom + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.tabIconSelected,
        tabBarInactiveTintColor: theme.colors.tabIconDefault,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: tabHeight,
          paddingBottom: paddingBottom,
          paddingTop: 8,
        },
        tabBarLabelStyle: { ...theme.typography.caption, fontWeight: '500' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <Image
              source={require('@assets/homedashboard-icons/home-icon.png')}
              style={{ width: 24, height: 24 }}
              tintColor={color}
              contentFit="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color }) => (
            <Image
              source={require('@assets/homedashboard-icons/orders-icon.png')}
              style={{ width: 24, height: 24 }}
              tintColor={color}
              contentFit="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <Image
              source={require('@assets/homedashboard-icons/profile-icon.png')}
              style={{ width: 24, height: 24 }}
              tintColor={color}
              contentFit="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}