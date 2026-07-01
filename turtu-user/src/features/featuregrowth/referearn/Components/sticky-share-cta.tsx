import { View, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, Share2, ChevronRight } from '@/icons';

interface StickyShareCtaProps {
  onPress: () => void;
}

export function StickyShareCta({ onPress }: StickyShareCtaProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom + 10, 20) }]}>
      <LinearGradient
        colors={['transparent', theme.palette.paper, theme.palette.paper]}
        style={styles.gradientBg}
      />
      
      <Pressable onPress={onPress} style={styles.ctaButtonWrap}>
        <LinearGradient
          colors={[theme.palette.midnight, '#002B47']}
          style={styles.ctaButton}
        >
          <View style={styles.glow} />
          
          <View style={styles.contentRow}>
            <View style={[styles.iconWrap, { backgroundColor: theme.palette.amber }]}>
              <Icon icon={Share2} size="sm" color={theme.palette.midnight} />
            </View>
            
            <View style={styles.info}>
              <ThemedText style={styles.title}>
                Share <ThemedText style={[styles.titleItalic, { color: theme.palette.amber }]}>your rank</ThemedText> · invite more
              </ThemedText>
              <ThemedText style={styles.sub}>
                Climb the board · ₹100 per friend
              </ThemedText>
            </View>

            <Icon icon={ChevronRight} color="warning" />
          </View>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 20, // Add more for safe area if needed
    zIndex: 20,
  },
  gradientBg: {
    ...StyleSheet.absoluteFillObject,
  },
  ctaButtonWrap: {
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#001D2F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  ctaButton: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    position: 'relative',
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,192,31,0.22)',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 2,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  title: {
    fontFamily: 'Fraunces_500Medium',
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
    letterSpacing: -0.2,
  },
  titleItalic: {
    fontFamily: 'Fraunces_600SemiBold_Italic',
    fontWeight: '600',
  },
  sub: {
    fontSize: 10.5,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 1,
  },
});
