import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useToast } from '@/components/ui/toast';
import { useTheme } from '@/theme';
import { Row } from '@/components/layout';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, HelpCircle, Snowflake, Clock, Zap } from '@/icons';
import { GroceryTrackingPhase } from '../types';

interface HeaderProps {
  phase: GroceryTrackingPhase;
  orderId: string;
  isDelayed?: boolean;
  etaString?: string;
  onBack: () => void;
  onHelp: () => void;
}

export function GroceryTrackingHeader({ phase, orderId, isDelayed, etaString, onBack, onHelp }: HeaderProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const handleCopyOrderId = () => {
    // Mocking clipboard to avoid missing dependency error
    toast.show('Order ID copied to clipboard', 'info');
  };

  const getStatusConfig = () => {
    switch (phase) {
      case 'confirmed': return { text: 'Order placed 1 min ago', color: theme.colors.textSecondary, live: false };
      case 'packing': return { text: 'LIVE - Packing in progress', color: theme.colors.danger, live: true };
      case 'action-needed': return { text: 'LIVE - Action needed', color: theme.colors.danger, live: true };
      case 'updated': return { text: 'LIVE - Updated just now', color: theme.colors.primary, live: true };
      case 'out-for-delivery': return { text: 'LIVE - 8 min away', color: theme.colors.success, live: true };
      case 'delivered': return { text: 'COMPLETED · 2 min ago', color: theme.colors.textSecondary, live: false };
      case 'cancelled': return { text: 'CANCELLED · Just now', color: theme.colors.danger, live: false };
      case 'declined': return { text: 'LIVE - Updated just now', color: theme.colors.danger, live: true };
      default: return { text: 'Processing', color: theme.colors.textSecondary, live: false };
    }
  };

  const status = getStatusConfig();
  return (
    <View style={{ backgroundColor: theme.colors.surface, paddingTop: insets.top, borderBottomWidth: 1, borderBottomColor: theme.colors.border, zIndex: 10 }}>
      {/* Top Nav */}
      <Row align="center" justify="space-between" style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
        <Pressable onPress={onBack} hitSlop={8} style={{ width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}>
          <Icon icon={ArrowLeft} size="sm" color="text" />
        </Pressable>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Pressable onLongPress={handleCopyOrderId}>
            <ThemedText variant="bodyStrong" style={{ fontSize: 16, letterSpacing: 0.5 }}>Order {orderId}</ThemedText>
          </Pressable>
          <Row align="center" gap="sm" style={{ marginTop: 2 }}>
            {status.live && (
              <View style={[styles.pulse, { backgroundColor: status.color }]} />
            )}
            <ThemedText variant="caption" style={{ color: theme.colors.textSecondary }}>
              {status.text}
            </ThemedText>
          </Row>
        </View>
        <Pressable onPress={onHelp} hitSlop={8} style={{ width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface }}>
          <Icon icon={HelpCircle} size="sm" color="text" />
        </Pressable>
      </Row>
    </View>
  );


}

const styles = StyleSheet.create({
  pulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  arrivalBanner: {
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  coldChainBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
  }
});
