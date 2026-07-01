import { View, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme, type Theme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/icons';

interface GateCardProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  action?: 'timer' | 'contact';
  timerText?: string;
  onContactSupport?: () => void;
}

export function GateCard({ icon, title, subtitle, action, timerText, onContactSupport }: GateCardProps) {
  const theme = useTheme();
  const styles = makeStyles(theme);

  return (
    <Animated.View entering={FadeIn} style={styles.gateCard}>
      <View style={styles.gateIconWrap}>
        <Icon icon={icon} color={theme.palette.danger} size="lg" />
      </View>
      <ThemedText variant="h2" style={styles.gateTitle}>{title}</ThemedText>
      <ThemedText variant="bodySmall" color="textSecondary" style={styles.gateSub}>
        {subtitle}
      </ThemedText>

      {action === 'timer' && timerText && (
        <>
          <ThemedText variant="display" style={styles.gateTimer}>
            {timerText}
          </ThemedText>
          {onContactSupport && (
            <ThemedText variant="bodySmall" color="textSecondary" style={styles.helpText}>
              Need help?{' '}
              <ThemedText 
                variant="bodySmall" 
                style={styles.helpLink} 
                onPress={onContactSupport}
              >
                Contact support
              </ThemedText>
            </ThemedText>
          )}
        </>
      )}

      {action === 'contact' && (
        <Button
          title="Contact support"
          variant="ink"
          style={{ marginTop: theme.spacing.lg }}
          fullWidth
          onPress={onContactSupport}
        />
      )}
    </Animated.View>
  );
}

function makeStyles(theme: Theme) {
  const { colors, spacing, radii, shadows, fontFamilies } = theme;

  return StyleSheet.create({
    gateCard: {
      backgroundColor: colors.surface,
      borderRadius: radii.cardHero,
      padding: spacing.xxl,
      alignItems: 'center',
      ...shadows.cardMd,
      marginTop: spacing.sm,
      borderWidth: 1.5,
      borderColor: colors.dangerBorder,
    },
    gateIconWrap: {
      width: 58,
      height: 58,
      borderRadius: radii.cardLg,
      backgroundColor: colors.dangerSurface,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.lg,
    },
    gateTitle: {
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    gateSub: {
      textAlign: 'center',
      lineHeight: 20,
    },
    gateTimer: {
      color: colors.danger,
      marginVertical: spacing.lg,
    },
    helpText: {
      marginTop: spacing.xs,
    },
    helpLink: {
      color: colors.primary,
      fontWeight: '600',
    },
  });
}
