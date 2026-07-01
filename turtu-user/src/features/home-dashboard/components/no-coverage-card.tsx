import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Bell } from '@/icons';
import { useTheme } from '@/theme';

type NoCoverageCardProps = {
  onNotifyMe?: () => void;
  /** The specific area name to show in the description, e.g. "Whitefield Phase 3" */
  areaName?: string;
};

export function NoCoverageCard({ onNotifyMe, areaName }: NoCoverageCardProps) {
  const theme = useTheme();
  return (
    <View style={{ alignItems: 'center', paddingTop: 60, paddingHorizontal: 32 }}>

      <View
        style={{
          width: 96,
          height: 96,
          backgroundColor: theme.colors.surface,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: 26,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: theme.spacing.xl,
        }}
      >
        <Image
          source={require('@assets/images/location-not-available-icon.png')}
          style={{ width: 96, height: 96 }}
          contentFit="contain"
        />
      </View>

      <ThemedText
        variant="h1"
        style={{ fontSize: 22, marginBottom: theme.spacing.sm, lineHeight: 28, textAlign: 'center' }}
      >
        We&apos;re not in your area yet
      </ThemedText>

      <ThemedText
        variant="body"
        color="textSecondary"
        style={{ textAlign: 'center', maxWidth: 280, lineHeight: 22, marginBottom: 28 }}
      >
        {areaName
          ? `LocalBites doesn't deliver to ${areaName} right now. We're growing fast — let us know you're waiting.`
          : "We're growing fast — let us know you're waiting and we'll notify you the moment we launch here."}
      </ThemedText>

      <View
        style={[
          {
            width: '100%',
            backgroundColor: theme.colors.surface,
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: theme.radii.card,
            padding: 18,
          },
          theme.shadows.cardMd,
        ]}
      >
        <ThemedText
          variant="caption"
          style={{
            color: theme.colors.textSecondary,
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            fontWeight: '700',
            marginBottom: 6,
          }}
        >
          Notify me
        </ThemedText>

        <ThemedText
          variant="body"
          style={{ marginBottom: 14, lineHeight: 21 }}
        >
          We&apos;ll text you the moment we launch in your area.
        </ThemedText>

        <Pressable
          onPress={onNotifyMe}
          style={({ pressed }) => ({
            backgroundColor: theme.palette.midnight,
            borderRadius: theme.radii.md,
            height: 44,
            flexDirection: 'row' as const,
            alignItems: 'center' as const,
            justifyContent: 'center' as const,
            gap: theme.spacing.sm,
            opacity: pressed ? 0.85 : 1,
          })}
        >
          <Icon icon={Bell} color="textOnDark" size="sm" />
          <ThemedText variant="bodyStrong" style={{ color: theme.colors.textOnDark }}>
            Notify me when you launch
          </ThemedText>
        </Pressable>
      </View>

    </View>
  );
}
