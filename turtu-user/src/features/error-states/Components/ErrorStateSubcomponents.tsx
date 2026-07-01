import { useRef, useEffect } from 'react';
import { View, Animated, Easing, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing, radii, type Theme } from '@/theme';
import { Icon } from '@/icons';

export type ErrorSeverity = 'warn' | 'danger' | 'info';
export type ErrorStateCTAStyle = 'ink' | 'amber' | 'forest' | 'danger';

// ── Breathing Blob ───────────────────────────────────────────────────────────

export function BreathingBlob({ severity, theme }: { severity: ErrorSeverity; theme: Theme }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.5)).current;
  const ringScale = useRef(new Animated.Value(0.1)).current;
  const ringOpacity = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Pulse animation for the main blob
    const blobBreathe = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.08, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );

    // Opacity animation for the main blob
    const blobOpacity = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.5, duration: 1800, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );

    // Radar pulse animation for the red ring (originates from center, scales up and fades out)
    const ringAnimation = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(ringScale, { toValue: 1.45, duration: 2200, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(ringOpacity, { toValue: 0, duration: 2200, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(ringScale, { toValue: 0.1, duration: 0, useNativeDriver: true }),
          Animated.timing(ringOpacity, { toValue: 0.8, duration: 0, useNativeDriver: true }),
        ]),
      ])
    );

    blobBreathe.start();
    blobOpacity.start();
    ringAnimation.start();

    return () => {
      blobBreathe.stop();
      blobOpacity.stop();
      ringAnimation.stop();
    };
  }, [scale, opacity, ringScale, ringOpacity]);

  const colors = {
    warn: (theme.colors as any).timerBg || '#FFF59D',
    danger: theme.colors.dangerSurface,
    info: theme.colors.infoSurface,
  };
  const bgColor = colors[severity];

  return (
    <View style={{ ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center' }}>
      {/* Red animated pulsing outer circle */}
      <Animated.View
        style={{
          position: 'absolute',
          width: 140,
          height: 140,
          borderRadius: 70,
          borderWidth: 2,
          borderColor: '#DC2626',
          transform: [{ scale: ringScale }],
          opacity: ringOpacity,
        }}
      />
      {/* Main breathing blob */}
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
          borderWidth: 1.5,
          borderColor: severity === 'danger' ? theme.colors.dangerBorder : theme.colors.warningBorder,
        }}
      />
    </View>
  );
}

// ── Fade-Up Entry ────────────────────────────────────────────────────────────

export function FadeUpContainer({ children }: { children: React.ReactNode }) {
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

export function getCTAColors(ctaStyle: ErrorStateCTAStyle, theme: Theme) {
  switch (ctaStyle) {
    case 'amber':
      return {
        gradient: [theme.palette.amber, theme.palette.gold] as [string, string],
        textColor: theme.palette.midnight,
        shadow: theme.shadows.amber,
      };
    case 'danger':
      return {
        gradient: [theme.colors.danger, theme.palette.darkRed] as [string, string],
        textColor: theme.colors.textOnDark,
        shadow: theme.shadows.card,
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

export function RichBody({
  text,
  boldParts,
  theme,
  align = 'center',
  boldStyle,
  style,
  variant = 'small',
}: {
  text: string;
  boldParts?: string[];
  theme: Theme;
  align?: 'center' | 'left' | 'right';
  boldStyle?: any;
  style?: any;
  variant?: any;
}) {
  const alignStyle = { textAlign: align };
  if (!boldParts || boldParts.length === 0) {
    return (
      <ThemedText
        variant={variant}
        style={[{ color: theme.colors.textSecondary, lineHeight: variant === 'caption' ? 14 : 20.5, paddingHorizontal: theme.spacing.xs }, alignStyle, style]}
      >
        {text}
      </ThemedText>
    );
  }

  const sortedBolds = [...boldParts].sort((a, b) => b.length - a.length);
  let remaining = text;
  const parts: { text: string; bold: boolean }[] = [];

  while (remaining.length > 0) {
    let earliestIdx = -1;
    let matchWord = '';
    
    for (const word of sortedBolds) {
      const idx = remaining.indexOf(word);
      if (idx >= 0 && (earliestIdx === -1 || idx < earliestIdx)) {
        earliestIdx = idx;
        matchWord = word;
      }
    }

    if (earliestIdx === -1) {
      parts.push({ text: remaining, bold: false });
      break;
    }

    if (earliestIdx > 0) {
      parts.push({ text: remaining.slice(0, earliestIdx), bold: false });
    }
    parts.push({ text: matchWord, bold: true });
    remaining = remaining.slice(earliestIdx + matchWord.length);
  }

  const boldVariant = typeof variant === 'string' && variant.endsWith('Strong') ? variant : `${variant}Strong`;

  return (
    <ThemedText
      variant={variant}
      style={[{ color: theme.colors.textSecondary, lineHeight: variant === 'caption' ? 14 : 20.5, paddingHorizontal: theme.spacing.xs }, alignStyle, style]}
    >
      {parts.map((p, i) =>
        p.bold ? (
          <ThemedText key={i} variant={boldVariant as any} style={[{ color: theme.colors.text }, boldStyle]}>
            {p.text}
          </ThemedText>
        ) : (
          p.text
        ),
      )}
    </ThemedText>
  );
}

// ── Severity Banner ──────────────────────────────────────────────────────────

export function SeverityBanner({ severity, label, code, theme, style }: { severity: ErrorSeverity; label: string; code: string; theme: Theme; style?: any }) {
  let bannerColors: [string, string];

  if (severity === 'danger') {
    bannerColors = [theme.colors.danger, theme.palette.darkRed];
  } else if (severity === 'warn') {
    bannerColors = [theme.palette.gold, theme.palette.darkGold];
  } else {
    bannerColors = [theme.colors.steel, theme.colors.surfaceInverse];
  }

  // Import custom alert/triangle/octagon if present
  const AlertTriangle = require('@/icons').AlertTriangle || require('@/icons').Info;
  const AlertOctagon = require('@/icons').AlertTriangle || require('@/icons').Info;
  const InfoIcon = require('@/icons').Info;

  const resolvedIcon = severity === 'danger' ? AlertOctagon : severity === 'warn' ? AlertTriangle : InfoIcon;

  return (
    <LinearGradient
      colors={bannerColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[subStyles.severityBanner, style]}
    >
      <Icon icon={resolvedIcon} size={13} color={theme.colors.textOnDark} strokeWidth={2.6} />
      <ThemedText
        variant="label"
        style={{
          color: theme.colors.textOnDark,
          fontSize: 10,
          fontWeight: '700',
          letterSpacing: 0.8,
        }}
      >
        {label}
      </ThemedText>
      <View style={[subStyles.errorCodeChip, { backgroundColor: theme.palette.midnightAlpha15 }]}>
        <ThemedText
          style={{
            fontFamily: Platform.select({ ios: 'Courier New', android: 'monospace', default: 'monospace' }),
            fontSize: 9,
            fontWeight: '600',
            color: theme.palette.whiteOverlay85,
          }}
        >
          {code}
        </ThemedText>
      </View>
    </LinearGradient>
  );
}

// ── Live Blinking Dot ────────────────────────────────────────────────────────

export function LiveDot() {
  const theme = useTheme();
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.3, duration: 600, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      ]),
    ).start();
  }, [opacity]);

  return (
    <Animated.View
      style={{
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: theme.colors.danger,
        marginRight: 4,
        opacity,
      }}
    />
  );
}

// ── Headline with emphasis helper ────────────────────────────────────────────

export function renderHeadlineWithEmphasis(text: string, emphasis: string, severity: ErrorSeverity, theme: Theme) {
  const idx = text.indexOf(emphasis);
  if (idx < 0) return [text];

  const before = text.slice(0, idx);
  const after = text.slice(idx + emphasis.length);

  let emphasisColor: string;
  if (severity === 'danger') {
    emphasisColor = theme.colors.danger;
  } else if (severity === 'warn') {
    emphasisColor = theme.palette.gold;
  } else {
    emphasisColor = theme.colors.steel;
  }

  return [
    before,
    <ThemedText
      key="emphasis"
      variant="h1"
      style={{
        fontFamily: theme.typography.displayItalic.fontFamily,
        fontStyle: 'italic',
        color: emphasisColor,
      }}
    >
      {emphasis}
    </ThemedText>,
    after
  ];
}

const subStyles = StyleSheet.create({
  severityBanner: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    width: '100%',
  },
  errorCodeChip: {
    marginLeft: 'auto',
    paddingVertical: 2,
    paddingHorizontal: spacing.sm - 1,
    borderRadius: radii.xs,
  },
});
