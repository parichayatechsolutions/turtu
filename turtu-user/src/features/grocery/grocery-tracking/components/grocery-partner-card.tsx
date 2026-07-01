import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, MessageSquare, Phone } from '@/icons';
import { GroceryTrackingPhase } from '../types';

interface PartnerCardProps {
  phase: GroceryTrackingPhase;
}

export function GroceryPartnerCard({ phase }: PartnerCardProps) {
  const theme = useTheme();

  // Show during active delivery and after delivery
  if (phase !== 'out-for-delivery' && phase !== 'delivered') return null;
  const isDelivered = phase === 'delivered';

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.backdrop }]}>
      <View style={styles.row}>
        <LinearGradient colors={[theme.colors.primary, theme.colors.primaryHover]} style={[styles.avatar, { borderColor: theme.colors.successSurface }]}>
          <ThemedText style={[styles.avatarText, { color: theme.colors.primaryOn }]}>V</ThemedText>
        </LinearGradient>
        
        <View style={styles.info}>
          <ThemedText style={[styles.name, { color: theme.colors.text }]}>Vinay R. is on the way</ThemedText>
          <ThemedText style={[styles.vehicle, { color: theme.colors.textSecondary }]}>
            Honda Activa · <ThemedText style={{ fontWeight: '600', color: theme.colors.text }}>KA-03-MR-7842</ThemedText>
          </ThemedText>
          <View style={[styles.ratingPill, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={Star} size={10} color={theme.colors.warning} fill={theme.colors.warning} />
            <ThemedText style={[styles.ratingText, { color: theme.colors.success }]}>4.7 · 1.2k deliveries</ThemedText>
          </View>
        </View>
      </View>

      {!isDelivered && (
        <View style={styles.actions}>
          <Pressable style={({ pressed }) => [styles.btn, styles.btnOutline, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, pressed && { transform: [{ scale: 0.98 }] }]}>
            <Icon icon={MessageSquare} size={14} color={theme.colors.text} />
            <ThemedText style={[styles.btnOutlineText, { color: theme.colors.text }]}>Message</ThemedText>
          </Pressable>
          <Pressable style={({ pressed }) => [styles.btn, styles.btnPrimary, { backgroundColor: theme.colors.primary, shadowColor: theme.colors.primary }, pressed && { transform: [{ scale: 0.98 }] }]}>
            <Icon icon={Phone} size={14} color={theme.colors.primaryOn} />
            <ThemedText style={[styles.btnPrimaryText, { color: theme.colors.primaryOn }]}>Call partner</ThemedText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
  },
  avatarText: {
    fontFamily: 'Fraunces',
    fontSize: 22,
    fontWeight: '600',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  vehicle: {
    fontSize: 11,
    lineHeight: 16,
  },
  ratingPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  btnOutline: {
    borderWidth: 1.5,
  },
  btnOutlineText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  },
  btnPrimary: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  btnPrimaryText: {
    fontSize: 12,
    fontWeight: '700',
    fontFamily: 'DM Sans',
  }
});
