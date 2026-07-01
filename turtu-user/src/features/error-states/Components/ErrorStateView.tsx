import { View, Pressable, ScrollView, StyleSheet, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme, spacing, radii } from '@/theme';
import type { LucideIcon } from 'lucide-react-native';
import { Icon } from '@/icons';
import {
  BreathingBlob,
  FadeUpContainer,
  getCTAColors,
  RichBody,
  SeverityBanner,
  LiveDot,
  renderHeadlineWithEmphasis,
  type ErrorSeverity,
  type ErrorStateCTAStyle,
} from './ErrorStateSubcomponents';

// ── Types ────────────────────────────────────────────────────────────────────

export type DiagnosticChipType = {
  text: string;
  isLive?: boolean;
  icon?: any;
  boldParts?: string[];
};

export type ErrorStateViewProps = {
  /** Error Severity level (warn, danger, info) */
  severity: ErrorSeverity;
  /** Label shown in severity banner */
  severityLabel: string;
  /** Unique error code identifier */
  errorCode: string;
  /** Custom illustration rendered inside the blob. 180×180 area. */
  illustration: React.ReactNode;
  /** Headline text. Wrap emphasis in a callback returning styled text. */
  headline: string;
  /** Italic-emphasized portion of the headline */
  headlineEmphasis?: string;
  /** Body description text */
  body: string | React.ReactNode;
  /** Bold-emphasized portions within the body */
  bodyBold?: string[];
  /** Custom children rendered after body (e.g. OTP inputs or OOS item lists) */
  children?: React.ReactNode;
  /** Reassurance card config */
  reassure: {
    icon: 'success' | 'info';
    text: string | React.ReactNode;
    boldParts?: string[];
  };
  /** Diagnostic badges metadata */
  diagnosticChips?: DiagnosticChipType[];
  /** Primary Action Button config */
  primaryCta: {
    text: string;
    icon?: LucideIcon;
    style: ErrorStateCTAStyle;
    onPress: () => void;
    disabled?: boolean;
  };
  /** Secondary Action Button config */
  secondaryCta: {
    text: string;
    icon?: LucideIcon;
    onPress: () => void;
    disabled?: boolean;
  };
  /** Callback when support link is clicked */
  onSupportPress?: () => void;
  /** Optional header config to display at the very top of the screen */
  header?: {
    title: string;
    subtitle?: string;
    subtitleBold?: string[];
    onBack?: () => void;
  };
  /** Optional flag to disable scrolling and fit all contents strictly in one screen */
  disableScroll?: boolean;
  /** Disable the pulsing background blob and outer circle */
  disableBlob?: boolean;
};

// ── Main Component ───────────────────────────────────────────────────────────

export function ErrorStateView({
  severity,
  severityLabel,
  errorCode,
  illustration,
  headline,
  headlineEmphasis,
  body,
  bodyBold,
  children,
  reassure,
  diagnosticChips,
  primaryCta,
  secondaryCta,
  onSupportPress,
  header,
  disableScroll = false,
  disableBlob = false,
}: ErrorStateViewProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const primaryColors = getCTAColors(primaryCta.style, theme);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {header && (
        <View style={{
          backgroundColor: theme.colors.surface,
          paddingHorizontal: 16,
          paddingTop: insets.top + 8,
          paddingBottom: 16,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.colors.border
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Pressable
              onPress={header.onBack}
              style={({ pressed }) => [{
                width: 38,
                height: 38,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1.5,
                borderColor: theme.colors.border,
                borderRadius: 12,
                backgroundColor: theme.colors.background,
                opacity: pressed ? 0.7 : 1
              }]}
            >
              <Icon icon={require('@/icons').ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
            </Pressable>
            <View style={{ flex: 1 }}>
              <ThemedText variant="h2" color="text" style={{ fontSize: 20, fontWeight: '700' }}>{header.title}</ThemedText>
              {header.subtitle && (
                <RichBody
                  text={header.subtitle}
                  boldParts={header.subtitleBold}
                  theme={theme}
                  align="left"
                  variant="small"
                  boldStyle={{ color: theme.colors.text, fontWeight: '700' }}
                  style={{ paddingHorizontal: 0, marginTop: 2, fontSize: 12 }}
                />
              )}
            </View>
          </View>
        </View>
      )}

      {/* Severity Banner */}
      <SeverityBanner
        severity={severity}
        label={severityLabel}
        code={errorCode}
        theme={theme}
        style={!header ? { paddingTop: insets.top + 10, paddingBottom: 10 } : undefined}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          disableScroll && {
            paddingTop: theme.spacing.md,
            paddingBottom: theme.spacing.xl,
            justifyContent: 'center',
          }
        ]}
        showsVerticalScrollIndicator={false}
        bounces={false}
        scrollEnabled={!disableScroll}
      >
        <FadeUpContainer>
          <View style={styles.container}>
            {/* Illustration with blob */}
            <View style={styles.illuWrap}>
              {!disableBlob && <BreathingBlob severity={severity} theme={theme} />}
              <View style={styles.illuContent}>{illustration}</View>
            </View>

            {/* Headline */}
            <ThemedText variant="h1" style={[styles.headline, { marginBottom: theme.spacing.sm + 2 }]}>
              {headlineEmphasis
                ? renderHeadlineWithEmphasis(headline, headlineEmphasis, severity, theme)
                : headline}
            </ThemedText>

            {/* Body */}
            <View style={{ marginBottom: theme.spacing.lg }}>
              {typeof body === 'string' ? (
                <RichBody text={body} boldParts={bodyBold} theme={theme} />
              ) : (
                body
              )}
            </View>

            {/* Optional Custom Content (e.g. OTP box, list of items) */}
            {children && <View style={{ width: '100%', marginBottom: theme.spacing.lg }}>{children}</View>}

            {/* Reassurance Card */}
            <View style={[styles.reassureCard, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}>
              <View
                style={[
                  styles.reassureIconWrap,
                  {
                    backgroundColor: reassure.icon === 'success' ? theme.colors.successSurface : theme.colors.infoSurface,
                  },
                ]}
              >
                <Icon
                  icon={reassure.icon === 'success' ? (require('@/icons').Check || require('@/icons').Info) : require('@/icons').Info}
                  size={18}
                  color={reassure.icon === 'success' ? theme.colors.success : theme.colors.steel}
                  strokeWidth={2.8}
                />
              </View>
              <View style={{ flex: 1 }}>
                {typeof reassure.text === 'string' ? (
                  <RichBody
                    text={reassure.text}
                    boldParts={reassure.boldParts}
                    theme={theme}
                    align="left"
                    variant="small"
                    boldStyle={{ color: theme.colors.success }}
                    style={{ paddingHorizontal: 0, color: theme.colors.text }}
                  />
                ) : (
                  reassure.text
                )}
              </View>
            </View>

            {/* Diagnostic Badges */}
            {diagnosticChips && diagnosticChips.length > 0 && (
              <View style={styles.diagRow}>
                {diagnosticChips.map((chip, idx) => (
                  <View key={idx} style={[styles.diagChip, { borderColor: theme.colors.border, backgroundColor: theme.colors.surfaceMuted }]}>
                    {chip.isLive && <LiveDot />}
                    {chip.icon && (
                      <Image source={chip.icon} style={{ width: 10, height: 10, marginRight: 4 }} resizeMode="contain" />
                    )}
                    <RichBody
                      text={chip.text}
                      boldParts={chip.boldParts}
                      theme={theme}
                      align="left"
                      variant="caption"
                      boldStyle={{ color: theme.colors.text, fontWeight: '700' }}
                      style={{ paddingHorizontal: 0, color: theme.colors.textSecondary }}
                    />
                  </View>
                ))}
              </View>
            )}

            {/* Action Buttons Stack */}
            <View style={styles.ctaStack}>
              {/* Primary button */}
              {!primaryCta.disabled && (
                <Pressable
                  onPress={primaryCta.onPress}
                  style={({ pressed }) => [
                    styles.primaryButton,
                    primaryColors.shadow,
                    { opacity: pressed ? 0.90 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
                  ]}
                >
                  <LinearGradient
                    colors={primaryColors.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFillObject}
                  />
                  {primaryCta.icon && <Icon icon={primaryCta.icon} size={15} color={primaryColors.textColor} strokeWidth={2.5} />}
                  <ThemedText variant="bodySmallStrong" style={{ color: primaryColors.textColor, fontWeight: '700', fontSize: 14 }}>
                    {primaryCta.text}
                  </ThemedText>
                </Pressable>
              )}

              {/* Secondary button */}
              {!secondaryCta.disabled && (
                <Pressable
                  onPress={secondaryCta.onPress}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: theme.colors.border,
                      opacity: pressed ? 0.85 : 1,
                      transform: [{ scale: pressed ? 0.98 : 1 }],
                    },
                  ]}
                >
                  {secondaryCta.icon && <Icon icon={secondaryCta.icon} size={14} color={theme.colors.text} strokeWidth={2.4} />}
                  <ThemedText variant="bodySmallStrong" style={{ color: theme.colors.text, fontWeight: '700', fontSize: 13 }}>
                    {secondaryCta.text}
                  </ThemedText>
                </Pressable>
              )}
            </View>

            {/* Chat support escape hatch */}
            {onSupportPress && (
              <Pressable
                onPress={() => {
                  onSupportPress();
                  router.push({
                    pathname: '/(app)/help-support',
                    params: { openChat: 'true' }
                  } as any);
                }}
                style={({ pressed }) => [
                  styles.supportButton,
                  {
                    backgroundColor: theme.mode === 'light' ? '#EBF1F5' : theme.colors.infoSurface,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <Icon icon={require('@/icons').MessageSquare || require('@/icons').Info} size={13} color={theme.mode === 'light' ? '#33617E' : theme.colors.steel} strokeWidth={2.4} />
                <ThemedText variant="captionStrong" style={{ color: theme.mode === 'light' ? '#33617E' : theme.colors.steel, fontSize: 11.5 }}>
                  Chat with support · avg <ThemedText style={{ color: theme.mode === 'light' ? '#33617E' : theme.colors.steel, fontWeight: '700' }}>2 min</ThemedText> reply
                </ThemedText>
              </Pressable>
            )}
          </View>
        </FadeUpContainer>
      </ScrollView>
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xl,
    paddingTop: spacing.xl,
  },
  container: {
    maxWidth: 320,
    width: '100%',
    alignItems: 'center',
  },
  illuWrap: {
    width: 180,
    height: 180,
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
  reassureCard: {
    width: '100%',
    borderWidth: 1,
    borderRadius: radii.cardMd,
    padding: spacing.md,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
  },
  reassureIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm - 2,
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  diagChip: {
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ctaStack: {
    width: '100%',
    alignSelf: 'stretch',
    gap: spacing.sm + 2,
    alignItems: 'center',
  },
  primaryButton: {
    width: '100%',
    height: 52,
    borderRadius: radii.cardMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  secondaryButton: {
    width: '100%',
    height: 48,
    borderWidth: 1.5,
    borderRadius: radii.cardMd,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  supportButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm - 2,
  },
});
