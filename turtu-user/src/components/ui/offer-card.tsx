import { Pressable, View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { spacing, radii } from '@/theme/spacing';
import { palette } from '@/theme/colors';
import type { OfferBannerData } from '@/features/home-dashboard/types';

type OfferCardProps = {
  offer: OfferBannerData;
  onPress?: (offer: OfferBannerData) => void;
};

/** All colour values come from palette tokens — zero hardcoded hex */
const VARIANT = {
  amber: {
    gradientStart: palette.amber,
    gradientEnd:   palette.gold,
    title:         palette.midnight,
    codeTextFg:    palette.midnight,
    codeBg:        palette.mapInkOverlay,    // rgba(0,29,47,0.15)
    useLabel:      palette.inkOverlayMid,    // rgba(0,29,47,0.55)
  },
  forest: {
    gradientStart: palette.forest,
    gradientEnd:   palette.pine,
    title:         palette.white,
    codeTextFg:    palette.white,
    codeBg:        palette.whiteOverlayMedium,   // rgba(255,255,255,0.20)
    useLabel:      palette.darkText2,            // rgba(255,255,255,0.55)
  },
  steel: {
    gradientStart: palette.steel,
    gradientEnd:   palette.midnight,
    title:         palette.white,
    codeTextFg:    palette.white,
    codeBg:        palette.whiteOverlayMedium,
    useLabel:      palette.darkText2,
  },
} as const;

/** Fixed icon size — same across every card  (spacing['8'] = 32px) */
const ICON_SIZE = spacing['8'];

/** Decorative orb sizes from spacing scale */
const ORB_LARGE  = spacing['23'];  // 92
const ORB_SMALL  = spacing['20'];  // 80
const ORB_OFFSET = spacing['5'];   // 20

export function OfferCard({ offer, onPress }: OfferCardProps) {
  const theme = useTheme();
  const v = VARIANT[offer.variant as keyof typeof VARIANT] ?? VARIANT.forest;

  return (
    <Pressable
      onPress={() => onPress?.(offer)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: v.gradientEnd, ...theme.shadows.cardMd },
        pressed && styles.pressed,
      ]}
    >
      {/* Gradient overlay — lighter shade blended on top */}
      <View
        style={[
          StyleSheet.absoluteFillObject,
          { backgroundColor: v.gradientStart, opacity: 0.55, borderRadius: radii.cardLg },
        ]}
      />

      {/* Decorative orb — top-right (palette.whiteOverlayBorder ≈ 0.15 white) */}
      <View
        style={[
          styles.orbBase,
          {
            width: ORB_LARGE, height: ORB_LARGE,
            top: -ORB_OFFSET, right: -ORB_OFFSET,
            backgroundColor: palette.whiteOverlayBorder,  // rgba(255,255,255,0.15)
          },
        ]}
      />

      {/* Decorative orb — bottom-left (palette.whiteOverlayLight ≈ 0.06 white) */}
      <View
        style={[
          styles.orbBase,
          {
            width: ORB_SMALL, height: ORB_SMALL,
            bottom: -spacing['4'], left: -spacing['4'],   // -16
            backgroundColor: palette.whiteOverlayLight,   // rgba(255,255,255,0.06)
          },
        ]}
      />

      {/* Icon — top-left, fixed square */}
      <Image source={offer.image} style={styles.icon} contentFit="contain" />

      {/* Text block — bottom */}
      <View style={styles.textBlock}>
        {/* Title uses h3 typography scale */}
        <ThemedText
          numberOfLines={2}
          style={[theme.typography.h3, styles.title, { color: v.title }]}
        >
          {offer.title}
        </ThemedText>

        {offer.code ? (
          /* "USE  CODE" row */
          <View style={styles.codeRow}>
            <ThemedText style={[theme.typography.label, { color: v.useLabel }]}>
              USE
            </ThemedText>
            <View style={[styles.codePill, { backgroundColor: v.codeBg }]}>
              <ThemedText style={[theme.typography.labelStrong, { color: v.codeTextFg }]}>
                {offer.code}
              </ThemedText>
            </View>
          </View>
        ) : (
          /* No-code cards (auto-applied) show subtitle as label */
          <ThemedText style={[theme.typography.label, { color: v.useLabel }]}>
            {offer.subtitle}
          </ThemedText>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexShrink: 0,
    width:  spacing['55'],         // 220
    height: spacing['30'],         // 120
    borderRadius: radii.cardLg,   // 16
    padding: spacing.md,          // 12
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },

  pressed: { transform: [{ scale: 0.97 }] },

  orbBase: {
    position: 'absolute',
    borderRadius: radii.pill,     // 999
  },

  icon: {
    width: ICON_SIZE,             // 32
    height: ICON_SIZE,            // 32
    zIndex: 2,
  },

  textBlock: {
    zIndex: 2,
    gap: spacing.xs,              // 4
  },

  title: {
    // overrides only what differs from h3 defaults
    lineHeight: spacing['5'],     // 20
    letterSpacing: -0.2,
  },

  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,              // 4
  },

  codePill: {
    borderRadius: radii.xs,                    // 4
    paddingHorizontal: spacing.sm - 2,         // 6
    paddingVertical: spacing.xs - spacing.xs,  // 0 — tight vertical
  },
});
