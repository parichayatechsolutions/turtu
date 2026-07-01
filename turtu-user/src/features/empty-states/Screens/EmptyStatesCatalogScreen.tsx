/**
 * Empty States Catalog — Showcase Screen
 * Browse all 8 empty state scenarios from one place.
 * Accessible via the /(app)/empty-states route.
 */
import { useState, useCallback } from 'react';
import { View, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Info } from '@/icons';
import { useToast } from '@/components/ui/toast';

import { FoodEmptyScreen } from './FoodEmptyScreen';
import { CartEmptyScreen } from './CartEmptyScreen';
import { ParcelEmptyScreen } from './ParcelEmptyScreen';
import { FavouritesEmptyScreen } from './FavouritesEmptyScreen';
import { InboxEmptyScreen } from './InboxEmptyScreen';
import { SearchEmptyScreen } from './SearchEmptyScreen';
import { AddressEmptyScreen } from './AddressEmptyScreen';

import { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from '../Components/EmptyStateView';
import { CalendarIllustration } from '../Components/EmptyStateIllustrations';
import { ArrowRight } from '@/icons';

import { Image } from 'react-native';

type ScenarioKey = 'food' | 'cart' | 'parcel' | 'favs' | 'orders' | 'inbox' | 'search' | 'address';

const SCENARIOS: { key: ScenarioKey; label: string; emoji: any; navTitle: string; navSub: string; ctxKey: string; ctxLoc: string }[] = [
  { key: 'food', label: 'No Food Orders', emoji: require('@assets/images/emojis/food.png'), navTitle: 'My orders · Food', navSub: '0 food orders yet', ctxKey: 'NEW USER', ctxLoc: 'Food › Order history' },
  { key: 'cart', label: 'Empty Cart', emoji: require('@assets/images/emojis/cart.png'), navTitle: 'Your cart', navSub: '0 items · ₹0', ctxKey: 'EMPTY CART', ctxLoc: 'Cart' },
  { key: 'parcel', label: 'No Parcels', emoji: require('@assets/images/emojis/parcel.png'), navTitle: 'My parcels', navSub: '0 deliveries scheduled', ctxKey: 'NEW USER', ctxLoc: 'Parcels › History' },
  { key: 'favs', label: 'No Favourites', emoji: require('@assets/images/emojis/favs.png'), navTitle: 'Favourites', navSub: '0 saved · across all stores', ctxKey: 'EMPTY LIST', ctxLoc: 'Account › Favourites' },
  { key: 'orders', label: 'No History', emoji: require('@assets/images/emojis/orders.png'), navTitle: 'Order history', navSub: '0 total orders', ctxKey: 'NEW USER', ctxLoc: 'Account › Order history' },
  { key: 'inbox', label: 'Inbox Zero', emoji: require('@assets/images/emojis/inbox.png'), navTitle: 'Notifications', navSub: '0 unread', ctxKey: 'INBOX ZERO', ctxLoc: 'Notifications' },
  { key: 'search', label: 'No Results', emoji: require('@assets/images/emojis/search.png'), navTitle: 'Search', navSub: 'No matches for your query', ctxKey: 'NO RESULTS', ctxLoc: 'Search › Restaurants' },
  { key: 'address', label: 'No Address', emoji: require('@assets/images/emojis/address.png'), navTitle: 'Saved addresses', navSub: '0 saved · Add your first', ctxKey: 'NEW USER', ctxLoc: 'Account › Addresses' },
];

export function EmptyStatesCatalogScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const toast = useToast();

  const [activeScenario, setActiveScenario] = useState<ScenarioKey>('food');
  const scenario = SCENARIOS.find((s) => s.key === activeScenario)!;

  const renderEmptyState = useCallback(() => {
    switch (activeScenario) {
      case 'food':
        return <FoodEmptyScreen />;
      case 'cart':
        return <CartEmptyScreen />;
      case 'parcel':
        return <ParcelEmptyScreen />;
      case 'favs':
        return <FavouritesEmptyScreen />;
      case 'orders':
        return (
          <EmptyStateView
            illustration={<CalendarIllustration />}
            blobColor="amber"
            headline="Your story starts here"
            headlineEmphasis="story"
            body="No orders yet — and that's exciting! Every order earns LocalCoins, builds your tier, and shows up in beautiful detail right on this page."
            bodyBold={['LocalCoins']}
          >
            <EmptyStateButton
              label="Place your first order"
              icon={ArrowRight}
              variant="ink"
              onPress={() => toast.show('✓ Place your first order', 'success')}
            />
            <EmptyStateSecondaryLink
              label="New here? Get ₹100 off with code WELCOME100"
              onPress={() => toast.show('Searching WELCOME100', 'success')}
            />
          </EmptyStateView>
        );
      case 'inbox':
        return <InboxEmptyScreen hideHeader={true} />;
      case 'search':
        return <SearchEmptyScreen query="sushi delivery" onClearSearch={() => toast.show('Search cleared', 'success')} />;
      case 'address':
        return <AddressEmptyScreen />;
    }
  }, [activeScenario, toast]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Top nav */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingTop: insets.top + theme.spacing.md,
          paddingBottom: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 38,
            height: 38,
            borderRadius: theme.radii.card,
            backgroundColor: theme.colors.surfaceMuted,
            borderWidth: 1,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ThemedText variant="h2" style={{ lineHeight: 24 }}>
            {scenario.navTitle}
          </ThemedText>
          <ThemedText variant="caption" color="textMuted">
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              {scenario.navSub.split(' ')[0]}
            </ThemedText>
            {' ' + scenario.navSub.split(' ').slice(1).join(' ')}
          </ThemedText>
        </View>
      </View>

      {/* Context strip */}
      <View
        style={{
          backgroundColor: theme.palette.midnight,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.sm,
        }}
      >
        <Icon icon={Info} size={11} color={theme.palette.amber} strokeWidth={2.4} />
        <ThemedText style={{ color: theme.palette.amber, fontSize: 10.5, fontWeight: '700', letterSpacing: 0.4 }}>
          {scenario.ctxKey}
        </ThemedText>
        <ThemedText style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10.5 }}>›</ThemedText>
        <ThemedText style={{ color: 'rgba(255,255,255,0.85)', fontSize: 10.5, fontWeight: '600' }}>
          {scenario.ctxLoc}
        </ThemedText>
      </View>

      {/* Scenario pills */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingVertical: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.lg }}
        >
          {SCENARIOS.map((s) => {
            const isActive = activeScenario === s.key;
            return (
              <Pressable
                key={s.key}
                onPress={() => setActiveScenario(s.key)}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  backgroundColor: isActive ? theme.palette.forest : theme.colors.surface,
                  borderWidth: 1,
                  borderColor: isActive ? theme.palette.forest : theme.colors.border,
                  borderRadius: theme.radii.md,
                  paddingVertical: theme.spacing.sm - 1,
                  paddingHorizontal: theme.spacing.md,
                  opacity: pressed ? 0.85 : 1,
                })}
              >
                {typeof s.emoji === 'string' ? (
                  <ThemedText style={{ fontSize: 12 }}>{s.emoji}</ThemedText>
                ) : (
                  <Image source={s.emoji} style={{ width: 14, height: 14 }} resizeMode="contain" />
                )}
                <ThemedText
                  variant="caption"
                  style={{
                    color: isActive ? theme.colors.textOnDark : theme.colors.text,
                    fontWeight: '600',
                  }}
                >
                  {s.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Empty state body */}
      <View style={{ flex: 1 }}>{renderEmptyState()}</View>
    </View>
  );
}
