import { View, Pressable, Platform } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Heart, Star } from '@/icons';
import { useTheme } from '@/theme';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { useAppDispatch } from '@/store/hooks';
import { setSearchQuery as setRestaurantSearchQuery } from '@/features/restaurants/store/restaurants-slice';
import { setSearchQuery as setStoreSearchQuery } from '@/features/local-stores/store/local-stores-slice';
import { EmptyStateView, EmptyStateButton, HeartFavIllustration } from '@/features/empty-states';
import type { FavouriteTab } from '@/features/account/Favourites/Types';

type EmptyStateProps = {
  tab: FavouriteTab;
  onCta: () => void;
  /** If true, this is the global empty state (zero favourites across all tabs) */
  isGlobalEmpty?: boolean;
};

const COPY: Record<FavouriteTab, { title: string; sub: string; cta: string }> = {
  restaurants: {
    title: 'Nothing saved yet',
    sub: 'Tap the heart on any item across LocalBites to save it for later. Your favourites sync across all devices.',
    cta: 'Browse home',
  },
  stores: {
    title: 'Nothing saved yet',
    sub: 'Tap the heart on any item across LocalBites to save it for later. Your favourites sync across all devices.',
    cta: 'Browse home',
  },
  dishes: {
    title: 'Nothing saved yet',
    sub: 'Tap the heart on any item across LocalBites to save it for later. Your favourites sync across all devices.',
    cta: 'Browse home',
  },
  addresses: {
    title: 'Nothing saved yet',
    sub: 'Tap the heart on any item across LocalBites to save it for later. Your favourites sync across all devices.',
    cta: 'Browse home',
  },
};

export function EmptyState({ tab, onCta, isGlobalEmpty }: EmptyStateProps) {
  const theme = useTheme();
  const router = useRouter();
  const toast = useToast();
  const dispatch = useAppDispatch();
  const copy = COPY[tab];

  // ── Scenario 4: Full empty favourites (global zero state) ─────────────
  if (isGlobalEmpty) {
    return (
      <EmptyStateView
        illustration={<HeartFavIllustration />}
        blobColor="pink"
        headline="Heart your favourites"
        headlineEmphasis="favourites"
        headlineEmphasisStyle={{
          fontFamily: Platform.select({ ios: 'Times New Roman', android: 'serif', default: 'Times New Roman, serif' }),
          fontStyle: 'italic',
        }}
        body="Tap the 💚 on any restaurant, store, or item to save it here. Never forget that perfect Magnolia chocolate cake again."
        bodyBold={['Magnolia chocolate cake']}
        suggestions={{
          title: 'TRENDING THIS WEEK',
          chips: [
            {
              label: 'Magnolia Bakery',
              onPress: () => {
                router.push('/(app)/store-listing/store/sl1' as any);
              },
            },
            {
              label: "Glen's Bakehouse",
              onPress: () => {
                router.push('/(app)/restaurant/4' as any);
              },
            },
            {
              label: 'Truffles',
              onPress: () => {
                router.push('/(app)/restaurant/3' as any);
              },
            },
            {
              label: 'Sapna Books',
              onPress: () => {
                router.push('/(app)/store-listing/store/sapna' as any);
              },
            },
          ],
        }}
      >
        <EmptyStateButton
          label="Discover stores"
          icon={Star}
          variant="ink"
          onPress={() => {
            toast.show('✓ Discover stores', 'success');
            router.push('/(app)/(tabs)' as any);
          }}
        />
        <EmptyStateButton
          label="Browse trending stores"
          variant="amber"
          onPress={() => {
            toast.show('✓ Browse trending stores', 'success');
            router.push('/(app)/stores' as any);
          }}
        />
      </EmptyStateView>
    );
  }

  // ── Tab-specific inline empty card (existing pattern) ─────────────────
  return (
    <View
      style={{
        marginHorizontal: theme.spacing.lg,
        marginTop: theme.spacing['3xl'],
        padding: theme.spacing['3xl'],
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radii.cardLg,
        ...theme.shadows.card,
      }}
    >
      {/* Heart icon with dashed ring */}
      <View
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: theme.colors.surfaceMuted,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: theme.spacing.lg,
          borderWidth: 1.5,
          borderColor: theme.colors.border,
          borderStyle: 'dashed',
        }}
      >
        <Icon icon={Heart} size="lg" color={theme.colors.border} />
      </View>

      <ThemedText
        variant="h2"
        style={{
          textAlign: 'center',
          marginBottom: theme.spacing.sm,
        }}
      >
        {copy.title}
      </ThemedText>

      <ThemedText
        variant="small"
        color="textSecondary"
        style={{
          textAlign: 'center',
          lineHeight: 18,
          marginBottom: theme.spacing.lg,
        }}
      >
        {copy.sub}
      </ThemedText>

      <Pressable
        onPress={onCta}
        style={({ pressed }) => ({
          backgroundColor: theme.palette.midnight,
          borderRadius: theme.radii.pill,
          paddingVertical: theme.spacing.sm + 1,
          paddingHorizontal: theme.spacing.xl,
          opacity: pressed ? 0.9 : 1,
        })}
      >
        <ThemedText
          style={{
            fontSize: 11.5,
            fontWeight: '700',
            color: theme.colors.textOnDark,
            letterSpacing: 0.6,
            textTransform: 'uppercase',
          }}
        >
          {copy.cta}
        </ThemedText>
      </Pressable>
    </View>
  );
}
