import { StyleSheet, View, Pressable } from 'react-native';
import { Row, Stack } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Check, Settings } from '@/icons';

interface NotificationTopBarProps {
  theme: any;
  insets: { top: number };
  unreadCount: number;
  totalCount: number;
  markAllDisabled: boolean;
  onBackPress: () => void;
  onMarkAllRead: () => void;
  onPrefsPress: () => void;
}

export function NotificationTopBar({
  theme,
  insets,
  unreadCount,
  totalCount,
  markAllDisabled,
  onBackPress,
  onMarkAllRead,
  onPrefsPress,
}: NotificationTopBarProps) {
  const hasUnread = unreadCount > 0;

  return (
    <View style={[styles.topNav, { backgroundColor: theme.colors.surface, paddingTop: Math.max(insets.top, 12) }]}>
      <Row align="center" justify="space-between" style={{ width: '100%' }}>
        <Row align="center" gap="sm">
          <Pressable
            onPress={onBackPress}
            style={[
              styles.iconBtn,
              { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
            ]}
          >
            <Icon icon={ArrowLeft} size="sm" color="text" />
          </Pressable>
          <Stack gap="none">
            <Row align="center" gap="xs">
              <ThemedText variant="h2">
                Notifications
              </ThemedText>
              {unreadCount > 0 && (
                <View style={[styles.unreadBadge, { backgroundColor: theme.colors.danger }]}>
                  <ThemedText variant="caption" style={styles.unreadBadgeText}>
                    {unreadCount}
                  </ThemedText>
                </View>
              )}
            </Row>
            <ThemedText variant="caption" color="textSecondary">
              <ThemedText variant="caption" style={{ fontWeight: '700', color: theme.colors.text }}>
                {totalCount} total
              </ThemedText>{' '}
              · across 4 categories
            </ThemedText>
          </Stack>
        </Row>

        <Row gap="xs">
          <Pressable
            onPress={onMarkAllRead}
            disabled={!hasUnread || markAllDisabled}
            style={[
              styles.markAllBtn,
              {
                backgroundColor: theme.colors.successSurface,
                opacity: markAllDisabled ? 0.6 : 1,
              },
              (!hasUnread || markAllDisabled) && {
                backgroundColor: theme.colors.background,
                opacity: 0.6,
              },
            ]}
          >
            <Icon icon={Check} size="xs" color={hasUnread && !markAllDisabled ? 'success' : 'textSecondary'} />
            <ThemedText
              variant="caption"
              style={[
                styles.markAllBtnText,
                { color: theme.colors.success },
                (!hasUnread || markAllDisabled) && { color: theme.colors.textSecondary },
              ]}
            >
              Mark all
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={onPrefsPress}
            style={[
              styles.iconBtn,
              { backgroundColor: theme.colors.background, borderColor: theme.colors.border },
            ]}
          >
            <Icon icon={Settings} size="sm" color="text" />
          </Pressable>
        </Row>
      </Row>
    </View>
  );
}

const styles = StyleSheet.create({
  topNav: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadBadge: {
    borderRadius: 100,
    paddingVertical: 1,
    paddingHorizontal: 6,
    marginLeft: 6,
  },
  unreadBadgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 10,
  },
  markAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 100,
    marginRight: 6,
  },
  markAllBtnText: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    fontSize: 10.5,
    marginLeft: 4,
  },
});
