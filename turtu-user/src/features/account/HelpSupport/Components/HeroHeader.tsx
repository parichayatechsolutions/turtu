import { StyleSheet, View, TextInput, Pressable, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Search, X } from '@/icons';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectSearchQuery, selectChatWaitMinutes, selectIsOnline } from '@/features/account/HelpSupport/Store/Selectors';
import { setSearchQuery } from '@/features/account/HelpSupport/Store/HelpSupportSlice';

type HeroHeaderProps = {
  onBack: () => void;
  style?: ViewStyle;
};

export function HeroHeader({ onBack }: HeroHeaderProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector(selectSearchQuery);
  const waitMinutes = useAppSelector(selectChatWaitMinutes);
  const isOnline = useAppSelector(selectIsOnline);

  const waitColor =
    !isOnline ? theme.palette.slate : waitMinutes > 10 ? theme.palette.gold : theme.palette.sage;

  return (
    <LinearGradient
      colors={[theme.palette.midnight, theme.palette.deepBlue]}
      style={styles.hero}
    >
      {/* Atmospheric glow orbs */}
      <View style={[styles.glowOrb, { top: -40, right: -50, width: 200, height: 200, backgroundColor: theme.palette.amberAlpha18 }]} />
      <View style={[styles.glowOrb, { bottom: -50, left: -40, width: 180, height: 180, backgroundColor: theme.colors.muteGlow }]} />

      {/* Top row: back + title + status pill */}
      <View style={styles.topRow}>
        <Pressable
          onPress={onBack}
          style={({ pressed }) => [
            styles.backBtn,
            { backgroundColor: theme.palette.whiteOverlayLight, borderColor: theme.palette.whiteOverlayBorder },
            pressed && styles.backBtnPressed,
          ]}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Icon icon={ArrowLeft} color={theme.palette.white} size={18} strokeWidth={2.5} />
        </Pressable>

        <ThemedText
          variant="h2"
          color="textOnDark"
          style={styles.titleText}
          numberOfLines={1}
        >
          Help & support
        </ThemedText>

        <View style={[styles.statusPill, { backgroundColor: theme.colors.successSurface, borderColor: theme.colors.successBorder }]}>
          <View
            style={[styles.statusDot, { backgroundColor: waitColor }]}
          />
          <ThemedText
            variant="label"
            style={{ color: waitColor }}
          >
            {isOnline ? `${waitMinutes} MIN AVG` : 'OFFLINE'}
          </ThemedText>
        </View>
      </View>

      {/* Greeting question */}
      <ThemedText variant="heroTitle" color="textOnDark" style={styles.question}>
        How can we{' '}
        <ThemedText
          variant="heroTitle"
          color="warning"
          style={styles.questionEmphasis}
        >
          help
        </ThemedText>{' '}
        you today?
      </ThemedText>

      {/* Search bar */}
      <View style={[styles.searchBar, { backgroundColor: theme.palette.whiteOverlay85 }]}>
        <Icon icon={Search} color={theme.palette.steel} size={16} strokeWidth={2.4} />
        <TextInput
          style={[
            styles.searchInput,
            { fontFamily: theme.fontFamilies.body, color: theme.colors.text },
          ]}
          placeholder="Search help · Try 'refund' or 'tracking'"
          placeholderTextColor={theme.palette.slate}
          value={searchQuery}
          onChangeText={(text) => dispatch(setSearchQuery(text))}
          returnKeyType="search"
          accessibilityLabel="Search help articles"
        />
        {searchQuery.length > 0 && (
          <Pressable
            onPress={() => dispatch(setSearchQuery(''))}
            style={[styles.clearBtn, { backgroundColor: theme.colors.border }]}
            accessibilityLabel="Clear search"
          >
            <Icon icon={X} color={theme.palette.slate} size={10} strokeWidth={3} />
          </Pressable>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 47,
    paddingHorizontal: 16,
    paddingBottom: 70,
    position: 'relative',
    overflow: 'hidden',
    zIndex: 1,
  },
  glowOrb: {
    position: 'absolute',
    borderRadius: 999,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    zIndex: 2,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnPressed: {
    transform: [{ scale: 0.94 }],
  },
  titleText: {
    flex: 1,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  question: {
    marginVertical: 14,
    zIndex: 2,
  },
  questionEmphasis: {
    fontStyle: 'italic',
  },
  searchBar: {
    borderRadius: 14,
    paddingVertical: 11,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    zIndex: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '600',
    padding: 0,
  },
  clearBtn: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
