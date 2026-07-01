import { StyleSheet, View, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Mail, ChevronRight } from '@/icons';
import { useAppSelector } from '@/store/hooks';
import { selectTicketStatus } from '@/features/account/HelpSupport/Store/Selectors';
import type { Ticket, TicketStatus } from '@/features/account/HelpSupport/Types';

type TicketCardProps = {
  ticket: Ticket;
  onPress: () => void;
};

export function TicketCard({ ticket, onPress }: TicketCardProps) {
  const theme = useTheme();
  const liveStatus = useAppSelector(selectTicketStatus);
  
  function getStatusColors(status: TicketStatus) {
    switch (status) {
      case 'AGENT REPLYING':
        return { bg: theme.palette.gold, text: theme.palette.white };
      case 'AWAITING AGENT':
        return { bg: theme.palette.slate, text: theme.palette.white };
      case 'RESOLVED':
        return { bg: theme.palette.forest, text: theme.palette.white };
      case 'DELAYED':
        return { bg: theme.palette.danger, text: theme.palette.white };
    }
  }

  const sColors = getStatusColors(liveStatus);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.colors.warningSurface, borderColor: theme.palette.gold, shadowColor: theme.palette.gold },
        pressed && styles.cardPressed,
      ]}
      accessibilityLabel={`Open ticket ${ticket.id}`}
      accessibilityRole="button"
    >
      <View style={[styles.iconWrap, { backgroundColor: theme.palette.gold }]}>
        <Icon icon={Mail} color={theme.palette.white} size={18} strokeWidth={2.4} />
      </View>

      <View style={styles.info}>
        <View style={styles.statusRow}>
          <View style={[styles.tag, { backgroundColor: sColors.bg }]}>
            <ThemedText
              variant="label"
              style={[styles.tagText, { color: sColors.text }]}
            >
              {liveStatus}
            </ThemedText>
          </View>
          <ThemedText variant="captionStrong" color="text">
            {ticket.id}
          </ThemedText>
        </View>

        <ThemedText
          variant="smallStrong"
          color="text"
          numberOfLines={2}
          ellipsizeMode="tail"
          style={styles.subject}
        >
          {ticket.subject}
        </ThemedText>

        <ThemedText
          variant="caption"
          color="textSecondary"
          numberOfLines={2}
          ellipsizeMode="tail"
          style={styles.message}
        >
          {ticket.messagePreview}
        </ThemedText>

        <ThemedText variant="captionStrong" color="textSecondary">
          {ticket.agentName} · {ticket.minutesAgo} MIN AGO
        </ThemedText>
      </View>

      <Icon icon={ChevronRight} color={theme.palette.midnight} size={14} strokeWidth={2.4} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 2,
  },
  tag: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  tagText: {
    fontSize: 9,
  },
  subject: {
    marginBottom: 4,
  },
  message: {
    marginBottom: 6,
  },
});
