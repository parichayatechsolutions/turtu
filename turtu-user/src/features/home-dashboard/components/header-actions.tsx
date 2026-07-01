import { Pressable, View, type FlexStyle } from 'react-native';
import { useTheme } from '@/theme';
import { Badge } from '@/components/ui/badge';
import { Icon, Bell, Tag } from '@/icons';

type HeaderActionsProps = {
  couponCount?: number;
  hasUnreadNotifications?: boolean;
  onCouponPress?: () => void;
  onNotificationPress?: () => void;
};

export function HeaderActions({
  couponCount = 0,
  hasUnreadNotifications = false,
  onCouponPress,
  onNotificationPress,
}: HeaderActionsProps) {
  const theme = useTheme();
  const btnStyle = {
    width: 38,
    height: 38,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    borderRadius: theme.radii.card,
    alignItems: 'center' as FlexStyle['alignItems'],
    justifyContent: 'center' as FlexStyle['justifyContent'],
    position: 'relative' as const,
  };

  return (
    <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
      <Pressable onPress={onCouponPress} style={({ pressed }) => [btnStyle, pressed && { transform: [{ scale: 0.94 }] }]}>
        <Icon icon={Tag} color="textOnDark" size="md" />
        {couponCount > 0 ? <Badge count={couponCount} /> : null}
      </Pressable>
      <Pressable onPress={onNotificationPress} style={({ pressed }) => [btnStyle, pressed && { transform: [{ scale: 0.94 }] }]}>
        <Icon icon={Bell} color="textOnDark" size="md" />
        {hasUnreadNotifications ? <Badge /> : null}
      </Pressable>
    </View>
  );
}
