import { StyleSheet, View, Pressable, Dimensions } from 'react-native';
import { Card } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Bell } from '@/icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface NotificationEmptyStateProps {
  theme: any;
  onShowAllPress: () => void;
}

export function NotificationEmptyState({ theme, onShowAllPress }: NotificationEmptyStateProps) {
  return (
    <View style={styles.emptyContainer}>
      <Card padding="xl" style={[{ alignItems: 'center' }, styles.emptyCard]}>
        <View style={styles.emptyIconContainer}>
          <Icon icon={Bell} size={32} strokeWidth={1.5} color="textSecondary" />
        </View>
        <ThemedText
          variant="h2"
          style={{
            fontFamily: 'Fraunces',
            color: theme.colors.text,
            marginBottom: 8,
            fontSize: 20,
            fontWeight: '700',
            textAlign: 'center',
          }}
        >
          Nothing here
        </ThemedText>
        <ThemedText
          variant="small"
          color="textSecondary"
          style={{ textAlign: 'center', marginBottom: 20, fontSize: 13, lineHeight: 18 }}
        >
          No notifications match this filter. Try a different category.
        </ThemedText>
        <Pressable
          onPress={onShowAllPress}
          style={[styles.emptyCta, { backgroundColor: theme.palette.midnight }]}
        >
          <ThemedText
            variant="bodyStrong"
            style={{
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 0.8,
              fontSize: 12,
              fontWeight: '700',
            }}
          >
            SHOW ALL
          </ThemedText>
        </Pressable>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  emptyCard: {
    width: '100%',
    maxWidth: SCREEN_WIDTH - 32,
    borderRadius: 24,
    paddingVertical: 36,
    paddingHorizontal: 24,
    shadowColor: 'rgba(0,0,0,0.02)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 2,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyCta: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 100,
  },
});
