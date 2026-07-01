import { StyleSheet, View, Pressable } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { LinearGradient } from 'expo-linear-gradient';
import { SwipeableNotification } from './swipeable-notification';
import { UnreadDot } from './unread-dot';
import type { Notification } from '../types';

interface NotificationCardProps {
  item: Notification;
  theme: any;
  onPress: () => void;
  onCtaPress: (
    action: string,
    target?: string,
    isExpired?: boolean,
    isRated?: boolean,
    isRedeemed?: boolean
  ) => void;
  onDismiss: () => void;
}

export function NotificationCard({
  item,
  theme,
  onPress,
  onCtaPress,
  onDismiss,
}: NotificationCardProps) {
  const isOrders = item.category === 'orders';
  const isOffers = item.category === 'offers';
  const isWallet = item.category === 'wallet';

  let gradientColors: string[] = [];
  if (isOrders) gradientColors = [theme.palette.steel, theme.palette.midnight];
  else if (isOffers) gradientColors = [theme.palette.amber, theme.palette.gold];
  else if (isWallet) gradientColors = [theme.palette.forest, theme.palette.pine];
  else gradientColors = ['#C2B5F4', '#6E5BC5']; // system

  return (
    <SwipeableNotification
      id={item.id}
      onDismiss={onDismiss}
      disabled={item.nonDismissible}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.notifCard,
          { backgroundColor: theme.colors.surface },
          !item.isRead && {
            borderLeftWidth: 3,
            borderLeftColor: theme.colors.steel,
            backgroundColor: theme.mode === 'dark' ? '#25292D' : '#FFFDFE',
          },
          pressed && { opacity: 0.95 },
        ]}
      >
        {/* Circular themed icon */}
        <LinearGradient
          colors={gradientColors as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.notifIconContainer}
        >
          <ThemedText style={styles.notifEmoji}>{item.icon}</ThemedText>
        </LinearGradient>

        {/* Details */}
        <Stack gap="xs" style={{ flex: 1 }}>
          <Row justify="space-between" align="center" style={{ width: '100%' }}>
            <ThemedText
              variant="bodyStrong"
              style={[
                styles.notifTitle,
                !item.isRead && { fontWeight: '700' as const },
                { color: theme.colors.text },
              ]}
            >
              {item.title}
            </ThemedText>
            <ThemedText variant="caption" color="textSecondary" style={styles.notifTime}>
              {item.time}
            </ThemedText>
          </Row>

          <ThemedText
            variant="small"
            color={item.isRead ? 'textSecondary' : 'text'}
            style={[styles.notifBody, !item.isRead && { opacity: 0.95 }]}
          >
            {item.body.split(/(<strong>.*?<\/strong>|<em.*?<\/em>)/g).map((part, index) => {
              if (part.startsWith('<strong>')) {
                const content = part.replace(/<\/?strong>/g, '');
                return (
                  <ThemedText key={index} variant="small" style={{ fontWeight: 'bold', color: theme.colors.text }}>
                    {content}
                  </ThemedText>
                );
              }
              if (part.startsWith('<em')) {
                const isGreen = part.includes('class="forest"');
                const isInfo = part.includes('class="info"');
                const content = part.replace(/<em.*?>|<\/em>/g, '');
                return (
                  <ThemedText
                    key={index}
                    variant="small"
                    style={{
                      fontWeight: 'bold',
                      color: isGreen ? theme.colors.success : isInfo ? theme.colors.info : theme.colors.warning,
                    }}
                  >
                    {content}
                  </ThemedText>
                );
              }
              return part;
            })}
          </ThemedText>

          {/* CTAs */}
          {item.ctas && item.ctas.length > 0 && (
            <Row gap="xs" style={{ marginTop: 6 }}>
              {item.ctas.map((cta, index) => {
                const isOutline = cta.action === 'rate' || cta.action === 'payment';
                const isForest = cta.action === 'wallet';
                const isGold = cta.action === 'restaurant';
                const isExpired = cta.isExpired;
                const isRated = cta.isRated;
                const isRedeemed = cta.isRedeemed;

                let ctaBg = theme.colors.surfaceInverse;
                let ctaText = theme.colors.accent;
                let ctaBorder = 'transparent';
                let ctaLabel = cta.label;

                if (isExpired) {
                  ctaLabel = 'Offer Expired';
                  ctaBg = theme.colors.border;
                  ctaText = theme.colors.textSecondary;
                } else if (isRated || isRedeemed) {
                  ctaBg = theme.colors.background;
                  ctaText = isRated ? theme.colors.warning : theme.colors.textSecondary;
                  ctaBorder = theme.colors.border;
                } else if (isOutline) {
                  ctaBg = theme.colors.surface;
                  ctaText = theme.colors.text;
                  ctaBorder = theme.colors.border;
                } else if (isForest) {
                  ctaBg = theme.colors.success;
                  ctaText = theme.colors.primaryOn;
                } else if (isGold) {
                  ctaBg = theme.colors.accent;
                  ctaText = theme.colors.textOnAccent;
                }

                return (
                  <Pressable
                    key={index}
                    onPress={() =>
                      onCtaPress(
                        cta.action,
                        cta.target,
                        cta.isExpired,
                        cta.isRated,
                        cta.isRedeemed
                      )
                    }
                    disabled={isExpired || isRated || isRedeemed}
                    style={[
                      styles.ctaBtn,
                      {
                        backgroundColor: ctaBg,
                        borderColor: ctaBorder,
                        borderWidth: ctaBorder !== 'transparent' ? 1.5 : 0,
                        opacity: isExpired ? 0.7 : 1,
                      },
                    ]}
                  >
                    <ThemedText
                      variant="caption"
                      style={{
                        color: ctaText,
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: 0.4,
                      }}
                    >
                      {ctaLabel}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </Row>
          )}
        </Stack>

        {/* Unread indicator red dot */}
        <UnreadDot isRead={item.isRead} theme={theme} />
      </Pressable>
    </SwipeableNotification>
  );
}

const styles = StyleSheet.create({
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 14,
    padding: 12,
  },
  notifIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  notifEmoji: {
    fontSize: 18,
  },
  notifTitle: {
    fontSize: 13,
    lineHeight: 16,
    flex: 1,
    paddingRight: 8,
  },
  notifTime: {
    fontFamily: 'JetBrains Mono',
    fontSize: 9.5,
    fontWeight: '600',
  },
  notifBody: {
    fontSize: 11.5,
    lineHeight: 16,
  },
  ctaBtn: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
});
