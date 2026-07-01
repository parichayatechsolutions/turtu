import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MapPin, Search, ChevronLeft, ChevronDown } from '@/icons';
import { useTheme } from '@/theme';

type LocationHeaderProps = {
  locationName: string;
  activeRadius: number;
  storeCount: number;
  onPressRadius: () => void;
  onPressSearch: () => void;
};

export function LocationHeader({ locationName, activeRadius, storeCount, onPressRadius, onPressSearch }: LocationHeaderProps) {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderBottomColor: theme.colors.border, paddingTop: insets.top + 12 }]}>
      <View style={styles.topRow}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          activeOpacity={0.7} 
          style={[styles.iconBtn, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
        >
          <Icon icon={ChevronLeft} size="sm" color="text" />
        </TouchableOpacity>

        <View style={styles.topNavText}>
          <ThemedText variant="h2">Local Stores</ThemedText>
          <ThemedText variant="small" color="textSecondary">
            <ThemedText variant="small" style={{ fontWeight: '700', color: theme.colors.text }}>{storeCount} stores</ThemedText> nearby · 5 categories trending
          </ThemedText>
        </View>

        <TouchableOpacity 
          onPress={onPressSearch} 
          activeOpacity={0.7} 
          style={[styles.iconBtn, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
        >
          <Icon icon={Search} size="sm" color="text" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        onPress={onPressRadius} 
        activeOpacity={0.7} 
        style={[styles.locationChip, { backgroundColor: theme.colors.surfaceMuted, borderColor: theme.colors.border }]}
      >
        <View style={[styles.locationChipIcon, { backgroundColor: theme.colors.primary }]}>
          <Icon icon={MapPin} size={11} color="surface" />
        </View>
        <ThemedText variant="smallStrong" color="textSecondary" style={{ flex: 1 }} numberOfLines={1}>
          <ThemedText variant="smallStrong" style={{ color: theme.colors.text }}>{locationName}</ThemedText> · {activeRadius} km radius
        </ThemedText>
        <Icon icon={ChevronDown} size={13} color="textSecondary" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topNavText: {
    flex: 1,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 8,
    paddingRight: 12,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
  },
  locationChipIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

