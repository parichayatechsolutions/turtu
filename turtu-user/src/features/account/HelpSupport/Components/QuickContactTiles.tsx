import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MessageSquare, Phone, Mail } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectIsOnline, selectChatWaitMinutes } from '@/features/account/HelpSupport/Store/Selectors';
import type { ContactChannel } from '@/features/account/HelpSupport/Types';

type QuickContactTilesProps = {
  onChat: () => void;
  onCall: () => void;
  onEmail: () => void;
};

const CHANNEL_ICONS = {
  chat: MessageSquare,
  call: Phone,
  email: Mail,
} as const;

export function QuickContactTiles({ onChat, onCall, onEmail }: QuickContactTilesProps) {
  const theme = useTheme();
  const isOnline = useAppSelector(selectIsOnline);
  const waitMinutes = useAppSelector(selectChatWaitMinutes);

  const CHANNEL_GRADIENTS: Record<ContactChannel, [string, string]> = {
    chat: [theme.palette.forest, theme.palette.pine],
    call: [theme.palette.steel, theme.palette.midnight],
    email: [theme.palette.amber, theme.palette.gold],
  };

  const tiles: Array<{
    channel: ContactChannel;
    label: string;
    sub: string;
    subHighlight?: string;
    onPress: () => void;
    disabled?: boolean;
  }> = [
    {
      channel: 'chat',
      label: 'Live chat',
      sub: isOnline ? ' wait' : 'Currently Offline',
      subHighlight: isOnline ? `${waitMinutes} min` : undefined,
      onPress: onChat,
      disabled: !isOnline,
    },
    {
      channel: 'call',
      label: 'Call us',
      sub: '24/7 toll-free',
      onPress: onCall,
    },
    {
      channel: 'email',
      label: 'Email',
      sub: 'Reply in 12h',
      onPress: onEmail,
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.surfaceInverse }]}>
      {tiles.map((tile, i) => (
        <Pressable
          key={tile.channel}
          onPress={tile.onPress}
          disabled={tile.disabled}
          style={({ pressed }) => [
            styles.tile,
            i > 0 && { borderLeftWidth: 1, borderLeftColor: theme.colors.border },
            pressed && { backgroundColor: theme.colors.surfaceMuted, transform: [{ scale: 0.96 }] },
            tile.disabled && styles.tileDisabled,
          ]}
          accessibilityLabel={tile.label}
          accessibilityRole="button"
        >
          <View
            style={[
              styles.iconWrap,
              {
                backgroundColor: CHANNEL_GRADIENTS[tile.channel][0],
              },
              tile.disabled && { opacity: 0.4 },
            ]}
          >
            <Icon
              icon={CHANNEL_ICONS[tile.channel]}
              color={tile.channel === 'email' ? theme.palette.midnight : theme.palette.white}
              size={16}
              strokeWidth={2.4}
            />
          </View>
          <ThemedText
            variant="label"
            color="text"
            style={[styles.label, tile.disabled && { opacity: 0.5 }]}
          >
            {tile.label}
          </ThemedText>
          <ThemedText variant="caption" color="textSecondary" style={styles.sub}>
            {tile.subHighlight && (
              <ThemedText variant="captionStrong" color="success">
                {tile.subHighlight}
              </ThemedText>
            )}
            {tile.sub}
          </ThemedText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: -50,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    gap: 4,
    zIndex: 5,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 24,
    elevation: 4,
  },
  tile: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  tileDisabled: {
    opacity: 0.5,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  label: {
    textAlign: 'center',
  },
  sub: {
    marginTop: 2,
    textAlign: 'center',
  },
});
