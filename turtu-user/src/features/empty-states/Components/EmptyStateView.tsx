import { useRef, useEffect } from 'react';
import { View, Pressable, ScrollView, Animated, Easing, StyleSheet, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing, radii, type Theme } from '@/theme';
import type { LucideIcon } from 'lucide-react-native';
import { Icon } from '@/icons';

// ── Types ────────────────────────────────────────────────────────────────────

export type EmptyStateBlobColor = 'frost' | 'amber' | 'steel' | 'purple' | 'pink' | 'forest';

export type EmptyStateCTAStyle = 'ink' | 'amber' | 'forest';

export type SuggestionChip = {
  label: string;
  onPress: () => void;
};

export type EmptyStateViewProps = {
  /** Custom illustration rendered inside the blob. 180×180 area. */
  illustration: React.ReactNode;
  /** Blob backdrop color variant */
  blobColor?: EmptyStateBlobColor;
  /** Headline text. Wrap emphasis in a callback returning styled text. */
  headline: string;
  /** Italic-emphasized portion of the headline */
  headlineEmphasis?: string;
  /** Custom style for the emphasized portion */
  headlineEmphasisStyle?: any;
  /** Body description text */
  body: string | React.ReactNode;
  /** Bold-emphasized portions within the body */
  bodyBold?: string[];
  /** Optional suggestion chips section */
  suggestions?: {
    title: string;
    chips: SuggestionChip[];
  };
  /** Override outer container style */
  style?: ViewStyle;
  /** Custom buttons or content to render below the body */
  children?: React.ReactNode;
};

// ── Breathing Blob ───────────────────────────────────────────────────────────

function BreathingBlob({ color, theme }: { color: EmptyStateBlobColor; theme: Theme }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(scale, { toValue: 1.08, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.7, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.5, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        ]),
      ]),
    );
    breathe.start();
    return () => breathe.stop();
  }, [scale, opacity]);

  const colors = {
    frost: 'rgba(222,243,223,0.5)',
    amber: 'rgba(255,192,31,0.18)',
    steel: 'rgba(51,97,126,0.10)',
    purple: 'rgba(110,91,197,0.12)',
    pink: 'rgba(184,84,80,0.10)',
    forest: 'rgba(0,141,103,0.12)',
  };
  const bgColor = colors[color];

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 12,
        left: 12,
        right: 12,
        bottom: 12,
        borderRadius: 999,
        backgroundColor: bgColor,
        transform: [{ scale }],
        opacity,
      }}
    />
  );
}

// ── Fade-Up Entry ────────────────────────────────────────────────────────────

function FadeUpContainer({ children }: { children: React.ReactNode }) {
  const translateY = useRef(new Animated.Value(16)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateY, { toValue: 0, tension: 80, friction: 8, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [translateY, opacityAnim]);

  return (
    <Animated.View style={{ width: '100%', alignItems: 'center', opacity: opacityAnim, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
}

// ── CTA Gradient Helper ──────────────────────────────────────────────────────

function getCTAColors(ctaStyle: EmptyStateCTAStyle, theme: Theme) {
  switch (ctaStyle) {
    case 'amber':
      return {
        gradient: [theme.palette.amber, theme.palette.gold] as [string, string],
        textColor: theme.palette.midnight,
        shadow: theme.shadows.amber,
      };
    case 'forest':
      return {
        gradient: [theme.palette.forest, theme.palette.pine] as [string, string],
        textColor: theme.colors.textOnDark,
        shadow: theme.shadows.green,
      };
    case 'ink':
    default:
      return {
        gradient: theme.gradients.heroStrip as unknown as [string, string],
        textColor: theme.colors.textOnDark,
        shadow: theme.shadows.dark,
      };
  }
}

// ── Render Body with Bold ────────────────────────────────────────────────────

function RichBody({ text, boldParts, theme }: { text: string; boldParts?: string[]; theme: Theme }) {
  if (!boldParts || boldParts.length === 0) {
    return (
      <ThemedText
        variant="small"
        style={{ color: theme.colors.textSecondary, lineHeight: 20.5, textAlign: 'center', paddingHorizontal: theme.spacing.xs }}
      >
        {text}
      </ThemedText>
    );
  }

  // Split text by bold parts and interleave
  let remaining = text;
  const parts: { text: string; bold: boolean }[] = [];

  boldParts.forEach((bold) => {
    const idx = remaining.indexOf(bold);
    if (idx >= 0) {
      if (idx > 0) parts.push({ text: remaining.slice(0, idx), bold: false });
      parts.push({ text: bold, bold: true });
      remaining = remaining.slice(idx + bold.length);
    }
  });
  if (remaining) parts.push({ text: remaining, bold: false });

  return (
    <ThemedText
      variant="small"
      style={{ color: theme.colors.textSecondary, lineHeight: 20.5, textAlign: 'center', paddingHorizontal: theme.spacing.xs }}
    >
      {parts.map((p, i) =>
        p.bold ? (
          <ThemedText key={i} variant="smallStrong" style={{ color: theme.colors.text }}>
            {p.text}
          </ThemedText>
        ) : (
          p.text
        ),
      )}
    </ThemedText>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export function EmptyStateView({
  illustration,
  blobColor = 'frost',
  headline,
  headlineEmphasis,
  headlineEmphasisStyle,
  body,
  bodyBold,
  suggestions,
  style,
  children,
}: EmptyStateViewProps) {
  const theme = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, style]}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <FadeUpContainer>
        <View style={styles.container}>
          {/* Illustration with blob */}
          <View style={styles.illuWrap}>
            <BreathingBlob color={blobColor} theme={theme} />
            <View style={styles.illuContent}>{illustration}</View>
          </View>

          {/* Headline */}
          <ThemedText
            variant="h1"
            style={[styles.headline, { marginBottom: theme.spacing.sm + 2 }]}
          >
            {headlineEmphasis
              ? renderHeadlineWithEmphasis(headline, headlineEmphasis, theme, headlineEmphasisStyle)
              : headline}
          </ThemedText>

          {/* Body */}
          <View style={{ marginBottom: theme.spacing.xxl }}>
            {typeof body === 'string' ? (
              <RichBody text={body} boldParts={bodyBold} theme={theme} />
            ) : (
              body
            )}
          </View>

          {/* Custom Actions */}
          {children && (
            <View style={styles.ctaStack}>
              {children}
            </View>
          )}

          {/* Suggestions strip */}
          {suggestions && (
            <View
              style={[
                styles.suggestionsStrip,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  marginTop: theme.spacing.xl,
                },
              ]}
            >
              <ThemedText
                variant="label"
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: 10,
                  letterSpacing: 0.8,
                  marginBottom: theme.spacing.sm + 2,
                }}
              >
                {suggestions.title}
              </ThemedText>
              <View style={styles.chipRow}>
                {suggestions.chips.map((chip) => (
                  <Pressable
                    key={chip.label}
                    onPress={chip.onPress}
                    style={({ pressed }) => [
                      styles.chip,
                      {
                        backgroundColor: pressed ? theme.palette.midnight : theme.colors.surfaceMuted,
                        borderColor: pressed ? theme.palette.midnight : theme.colors.border,
                      },
                    ]}
                  >
                    {({ pressed }) => (
                      <ThemedText
                        variant="captionStrong"
                        style={{
                          color: pressed ? theme.colors.textOnDark : theme.colors.text,
                          fontSize: 11.5,
                        }}
                      >
                        {chip.label}
                      </ThemedText>
                    )}
                  </Pressable>
                ))}
              </View>
            </View>
          )}
        </View>
      </FadeUpContainer>
    </ScrollView>
  );
}

// ── Headline with emphasis helper ────────────────────────────────────────────

function renderHeadlineWithEmphasis(text: string, emphasis: string, theme: Theme, customStyle?: any) {
  const idx = text.indexOf(emphasis);
  if (idx < 0) return text;

  const before = text.slice(0, idx);
  const after = text.slice(idx + emphasis.length);

  return (
    <>
      {before}
      <ThemedText
        variant="h1"
        style={[
          {
            fontFamily: theme.typography.displayItalicMedium.fontFamily,
            fontStyle: 'italic',
            color: theme.palette.gold,
            fontWeight: '600',
          },
          customStyle,
        ]}
      >
        {emphasis}
      </ThemedText>
      {after}
    </>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing['8xl'],
    paddingTop: spacing['3xl'],
  },
  container: {
    maxWidth: 320,
    width: '100%',
    alignItems: 'center',
  },
  illuWrap: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing['3xl'],
  },
  illuContent: {
    zIndex: 2,
  },
  headline: {
    textAlign: 'center',
    letterSpacing: -0.4,
    lineHeight: 30,
  },
  ctaStack: {
    width: '100%',
    alignSelf: 'stretch',
    gap: spacing.sm + 2,
  },
  primaryCta: {
    width: '100%',
    height: 52,
    borderRadius: radii.cardMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  secondaryLink: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  suggestionsStrip: {
    width: '100%',
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: radii.cardMd,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm - 2,
  },
  chip: {
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingVertical: spacing.sm - 1,
    paddingHorizontal: spacing.md,
  },
});

// ── Exported CTA Components ──────────────────────────────────────────────────

export type EmptyStateButtonProps = {
  label: string;
  icon?: LucideIcon;
  variant?: EmptyStateCTAStyle;
  onPress: () => void;
};

export function EmptyStateButton({ label, icon, variant = 'ink', onPress }: EmptyStateButtonProps) {
  const theme = useTheme();
  const cta = getCTAColors(variant, theme);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryCta,
        cta.shadow,
        { width: '100%', alignSelf: 'stretch', overflow: 'hidden', position: 'relative' },
        { opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }
      ]}
    >
      <LinearGradient
        colors={cta.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      {icon && <Icon icon={icon} size={18} color={cta.textColor} strokeWidth={2.5} />}
      <ThemedText
        variant="bodySmallStrong"
        style={{ color: cta.textColor, fontWeight: '700', fontSize: 14 }}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function EmptyStateSecondaryLink({ label, onPress }: { label: string; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} style={styles.secondaryLink}>
      <ThemedText
        variant="bodySmallStrong"
        style={{ color: theme.colors.textSecondary, fontSize: 12.5, textAlign: 'center' }}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}
