import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronLeft, Search } from '@/icons';
import { useTheme } from '@/theme';

type StoreListingHeaderProps = {
  categoryName: string;
  storeCount: number;
  locationLabel: string;
  radiusKm: number;
  onPressSearch: () => void;
};

export function StoreListingHeader({
  categoryName,
  storeCount,
  locationLabel,
  radiusKm,
  onPressSearch,
}: StoreListingHeaderProps) {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderBottomColor: theme.colors.border,
          paddingTop: insets.top + theme.spacing.md,
        },
      ]}
    >
      <View style={styles.row}>
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          style={[
            styles.iconBtn,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Icon icon={ChevronLeft} size="sm" color="text" />
        </TouchableOpacity>

        <View style={styles.textBlock}>
          <ThemedText variant="h2">{categoryName}</ThemedText>
          <View style={styles.subRow}>
            <View style={[styles.onlineDot, { backgroundColor: theme.colors.primary }]} />
            <ThemedText variant="caption" color="textSecondary">
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                {storeCount}
              </ThemedText>{' '}
              stores ·{' '}
              <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
                {locationLabel} · {radiusKm} km
              </ThemedText>
            </ThemedText>
          </View>
        </View>

        <TouchableOpacity
          onPress={onPressSearch}
          activeOpacity={0.7}
          style={[
            styles.iconBtn,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Icon icon={Search} size="sm" color="text" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  textBlock: {
    flex: 1,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
