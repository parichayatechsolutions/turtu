import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check, X } from '@/icons';

export type SubResultType = 'auto' | 'accepted' | 'declined';

interface Props {
  type: SubResultType;
}

export function GrocerySubstitutionResult({ type }: Props) {
  const theme = useTheme();

  const getConfig = () => {
    switch(type) {
      case 'auto':
        return {
          title: 'Auto-substitution applied · You save ₹15',
          desc: <ThemedText style={{ color: theme.colors.textSecondary, fontSize: 13, lineHeight: 18 }}>
            <ThemedText style={{ fontWeight: '600', color: theme.colors.text }}>Britannia Salted Butter 500g</ThemedText> replaces Amul. <ThemedText style={{ fontWeight: '600', color: theme.colors.text }}>₹15 will be refunded</ThemedText> to your UPI in 2-3 business days.
          </ThemedText>,
          icon: Check,
          color: theme.colors.success,
          bg: theme.colors.successSurface,
          borderColor: theme.colors.successBorder,
        };
      case 'accepted':
        return {
          title: 'Substitute accepted · ₹15 refund',
          desc: <ThemedText style={{ color: theme.colors.textSecondary, fontSize: 13, lineHeight: 18 }}>
            Britannia Salted Butter is being packed. The ₹15 difference will be refunded to your UPI in 2-3 business days.
          </ThemedText>,
          icon: Check,
          color: theme.colors.success,
          bg: theme.colors.successSurface,
          borderColor: theme.colors.successBorder,
        };
      case 'declined':
        return {
          title: 'Substitute declined · ₹490 refund',
          desc: <ThemedText style={{ color: theme.colors.textSecondary, fontSize: 13, lineHeight: 18 }}>
            Amul Butter (×2) has been removed. The rest of your order continues as planned. <ThemedText style={{ fontWeight: '600', color: theme.colors.text }}>₹490 will be refunded</ThemedText> to your UPI in 2-3 business days.
          </ThemedText>,
          icon: X,
          color: theme.colors.danger,
          bg: theme.colors.dangerSurface,
          borderColor: theme.colors.dangerBorder,
        };
    }
  };

  const config = getConfig();

  return (
    <View style={[styles.container, { backgroundColor: config.bg, borderColor: config.borderColor }]}>
      <View style={[styles.iconWrapper, { backgroundColor: config.color }]}>
        <Icon icon={config.icon} size={14} color={theme.colors.primaryOn} strokeWidth={3} />
      </View>
      <View style={styles.textWrapper}>
        <ThemedText style={[styles.title, { color: theme.colors.text }]}>{config.title}</ThemedText>
        {config.desc}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    flexDirection: 'row',
  },
  iconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  textWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: -0.2,
  },
});
