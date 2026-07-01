/**
 * Scenario 6: Inbox Zero & Preference Management
 * PRD 10.1 — "All caught up!"
 */
import { View, Pressable, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useToast } from '@/components/ui/toast';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Info, Tag } from '@/icons';
import { EmptyStateView, EmptyStateButton, EmptyStateSecondaryLink } from '../Components/EmptyStateView';
import { EnvelopeIllustration } from '../Components/EmptyStateIllustrations';

export type InboxEmptyScreenProps = {
  hideHeader?: boolean;
};

export function InboxEmptyScreen({ hideHeader = false }: InboxEmptyScreenProps) {
  const router = useRouter();
  const toast = useToast();
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const content = (
    <EmptyStateView
      illustration={<EnvelopeIllustration />}
      blobColor="frost"
      headline="All caught up!"
      headlineEmphasis="All caught up!"
      headlineEmphasisStyle={{
        fontFamily: Platform.select({ ios: 'Times New Roman', android: 'serif', default: 'Times New Roman, serif' }),
        fontStyle: 'italic',
      }}
      body="No new notifications. We'll only ping you for order updates, big offers, and rewards milestones — nothing else, promise."
      bodyBold={['order updates']}
    >
      <EmptyStateButton
        label="Browse offers"
        icon={Tag}
        variant="forest"
        onPress={() => {
          toast.show('✓ Browse offers', 'success');
          router.push('/(app)/(tabs)' as any);
        }}
      />
      <EmptyStateButton
        label="Manage notification preferences"
        variant="ink"
        onPress={() => {
          toast.show('✓ Manage notification preferences', 'success');
        }}
      />
    </EmptyStateView>
  );

  if (hideHeader) {
    return content;
  }

  const titleFont = Platform.select({ ios: 'Times New Roman', android: 'serif', default: 'Times New Roman, serif' });

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Notifications Header */}
      <View
        style={{
          backgroundColor: theme.colors.surface,
          paddingTop: insets.top + theme.spacing.md,
          paddingBottom: theme.spacing.md,
          paddingHorizontal: theme.spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.md,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: theme.colors.surface,
            borderWidth: 1,
            borderColor: theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Icon icon={ArrowLeft} size="sm" color={theme.colors.text} strokeWidth={2.5} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ThemedText
            variant="h1"
            style={{
              fontFamily: titleFont,
              fontSize: 24,
              lineHeight: 28,
              color: theme.colors.text,
              fontWeight: '700',
            }}
          >
            Notifications
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary">
            <ThemedText variant="captionStrong" style={{ color: theme.colors.text }}>
              0
            </ThemedText>{' '}
            unread
          </ThemedText>
        </View>
      </View>

      {/* Blue Context Banner */}
      <View
        style={{
          backgroundColor: theme.palette.midnight,
          paddingVertical: 10,
          paddingHorizontal: theme.spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <Icon icon={Info} size={11} color={theme.palette.amber} strokeWidth={2.4} />
        <ThemedText style={{ color: theme.palette.amber, fontSize: 10.5, fontWeight: '700', letterSpacing: 0.4 }}>
          INBOX ZERO
        </ThemedText>
        <ThemedText style={{ color: theme.colors.textOverlayMuted, fontSize: 10.5 }}>›</ThemedText>
        <ThemedText style={{ color: theme.palette.whiteOverlay85, fontSize: 10.5, fontWeight: '600' }}>
          Notifications
        </ThemedText>
      </View>

      {/* Empty state body */}
      <View style={{ flex: 1 }}>{content}</View>
    </View>
  );
}
