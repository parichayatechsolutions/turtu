import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed';
import { useTheme } from '@/theme';
import { palette } from '@/theme/colors';
import { Icon } from '@/icons';
import { MessageSquare, Phone } from 'lucide-react-native';
import { OtpHandoverJob } from '../types/otp-handover-types';
import { useToast } from '@/components/ui/toast/ToastContext';

interface CustomerCardProps {
  customer: OtpHandoverJob['customer'];
}

export function CustomerCard({ customer }: CustomerCardProps) {
  const theme = useTheme();
  const { show } = useToast();

  const handleCall = () => {
    show(`Calling ${customer.firstName} (masked)...`, 'success');
  };

  const handleChat = () => {
    show(`Opening chat with ${customer.firstName}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surfaceMuted }]}>
      <View style={[styles.avatar, { backgroundColor: palette.midnight }]}>
        <ThemedText variant="h2" style={{ color: palette.amber }}>
          {customer.initial}
        </ThemedText>
      </View>
      
      <View style={styles.info}>
        <ThemedText variant="h3">{customer.fullName}</ThemedText>
        <ThemedText variant="caption" color="textSecondary" style={styles.address}>
          {customer.address}
        </ThemedText>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.btn, styles.chatBtn, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
          onPress={handleChat}
          activeOpacity={0.8}
        >
          <Icon icon={MessageSquare} size={18} color="text" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.btn, styles.callBtn, { backgroundColor: theme.colors.primary }]}
          onPress={handleCall}
          activeOpacity={0.8}
        >
          <Icon icon={Phone} size={18} color="primaryOn" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    padding: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  address: {
    marginTop: 2,
    lineHeight: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBtn: {
    borderWidth: 1.5,
  },
  callBtn: {
  },
});
