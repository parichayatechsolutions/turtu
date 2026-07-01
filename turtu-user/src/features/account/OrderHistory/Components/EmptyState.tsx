import { View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { Icon, PackageX, Search, ArrowRight } from '@/icons';
import {
  EmptyStateView,
  EmptyStateButton,
  EmptyStateSecondaryLink,
  CalendarIllustration,
  FoodEmptyScreen,
  GroceryEmptyScreen,
  ParcelEmptyScreen,
  StoresEmptyScreen,
} from '@/features/empty-states';

type EmptyStateProps = {
  type: 'no-orders' | 'search' | 'filter' | 'intersection';
  searchTerm?: string;
  onClearFilters: () => void;
  activeVertical: 'all' | 'food' | 'grocery' | 'parcel' | 'stores';
};

export function EmptyState({ type, searchTerm, onClearFilters, activeVertical }: EmptyStateProps) {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();

  // ── Scenario 5: Empty Order History (true empty — zero orders ever) ─────
  if (type === 'no-orders') {
    if (activeVertical === 'food') return <FoodEmptyScreen />;
    if (activeVertical === 'grocery') return <GroceryEmptyScreen />;
    if (activeVertical === 'parcel') return <ParcelEmptyScreen />;
    if (activeVertical === 'stores') return <StoresEmptyScreen />;
    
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
          onPress={() => {
            toast.show('✓ Place your first order', 'success');
            router.push('/(app)/(tabs)' as any);
          }}
        />
        <EmptyStateSecondaryLink
          label="New here? Get ₹100 off with code WELCOME100"
          onPress={() => {
            toast.show('Searching WELCOME100', 'success');
          }}
        />
      </EmptyStateView>
    );
  }

  // ── Scenario 7 variant: Search or filter empty (within Order History) ────
  const config: Record<string, { title: string; sub: string }> = {
    search: {
      title: 'No matching orders',
      sub: "Try adjusting your filters or search keywords to find what you're looking for.",
    },
    filter: {
      title: 'No matching orders',
      sub: "Try adjusting your filters or search keywords to find what you're looking for.",
    },
    intersection: {
      title: 'No matching orders',
      sub: "Try adjusting your filters or search keywords to find what you're looking for.",
    },
  };

  const c = config[type];

  return (
    <View
      style={{
        marginHorizontal: theme.spacing.lg,
        padding: theme.spacing['3xl'],
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.cardLg,
        ...theme.shadows.card,
      }}
    >
      <View
        style={{
          width: 72,
          height: 72,
          backgroundColor: theme.colors.surfaceMuted,
          borderRadius: theme.radii.pill,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: theme.spacing.md,
        }}
      >
        <Icon
          icon={type === 'search' ? Search : PackageX}
          color="textMuted"
          size="xl"
        />
      </View>
      <ThemedText
        variant="h3"
        style={{ marginBottom: theme.spacing.xs }}
      >
        {c.title}
      </ThemedText>
      <ThemedText
        variant="small"
        color="textSecondary"
        style={{ textAlign: 'center', lineHeight: 18, marginBottom: theme.spacing.lg }}
      >
        {c.sub}
      </ThemedText>
      <Pressable
        onPress={onClearFilters}
        style={({ pressed }) => ({
          backgroundColor: theme.colors.surfaceInverse,
          paddingVertical: theme.spacing.sm + 1,
          paddingHorizontal: theme.spacing.xl,
          borderRadius: theme.radii.pill,
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <ThemedText
          variant="labelStrong"
          color="textOnDark"
        >
          CLEAR FILTERS
        </ThemedText>
      </Pressable>
    </View>
  );
}
