import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, MessageSquare, Phone, Navigation, Info } from '@/icons';
import { useTheme } from '@/theme';

type QuickActionsRowProps = {
  onChat: () => void;
  onCall: () => void;
  onDirections: () => void;
  onInfo: () => void;
  replyTimeLabel?: string;
  distanceKm: number;
};

export function QuickActionsRow({
  onChat,
  onCall,
  onDirections,
  onInfo,
  replyTimeLabel = '~5 min',
  distanceKm,
}: QuickActionsRowProps) {
  const theme = useTheme();

  const actions = [
    {
      id: 'chat',
      label: 'Chat',
      sub: `Replies in ${replyTimeLabel}`,
      icon: MessageSquare,
      iconBg: theme.colors.primary,
      onPress: onChat,
    },
    {
      id: 'call',
      label: 'Call',
      sub: 'Masked number',
      icon: Phone,
      iconBg: theme.colors.secondary,
      onPress: onCall,
    },
    {
      id: 'directions',
      label: 'Directions',
      sub: `${distanceKm.toFixed(1)} km away`,
      icon: Navigation,
      iconBg: theme.colors.steel,
      onPress: onDirections,
    },
    {
      id: 'info',
      label: 'Info',
      sub: 'FSSAI · Veg',
      icon: Info,
      iconBg: theme.colors.warning,
      onPress: onInfo,
    },
  ];

  return (
    <View 
      style={[
        styles.container, 
        { 
          backgroundColor: theme.colors.surface, 
          ...theme.shadows.card,
          elevation: 0,
          borderWidth: 1,
          borderColor: theme.colors.border,
        }
      ]}
    >
      {actions.map((action) => (
        <TouchableOpacity
          key={action.id}
          activeOpacity={0.7}
          onPress={action.onPress}
          style={styles.actionBtn}
        >
          <View style={[styles.iconWrap, { backgroundColor: action.iconBg }]}>
            <Icon
              icon={action.icon}
              size={16}
              color={action.id === 'call' ? 'accent' : action.id === 'info' ? 'textOnAccent' : 'textOnDark'}
            />
          </View>
          <ThemedText variant="labelStrong" style={[styles.label, { color: theme.colors.text }]}>
            {action.label}
          </ThemedText>
          <ThemedText style={[styles.sub, { color: theme.colors.textSecondary }]}>
            {action.sub}
          </ThemedText>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    gap: 4,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 12,
    gap: 5,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 10.5,
    textAlign: 'center',
  },
  sub: {
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 13,
  },
});
