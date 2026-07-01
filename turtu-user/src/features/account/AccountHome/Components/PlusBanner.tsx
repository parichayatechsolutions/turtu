import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Star, CheckCircle2 } from '@/icons';
import { useTheme } from '@/theme';

interface PlusBannerProps {
  isPlusActive: boolean;
  expiryDate?: string;
  onPress: () => void;
}

export function PlusBanner({ isPlusActive, expiryDate, onPress }: PlusBannerProps) {
  const { colors, palette } = useTheme();
  const styles = getStyles(palette);

  if (isPlusActive) {
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        <LinearGradient colors={[palette.forest, palette.pine]} style={styles.plusCard}>
          <View style={[styles.plusIcon, { backgroundColor: palette.white }]}>
            <Icon icon={CheckCircle2} color="primary" size="md" />
          </View>
          <View style={styles.plusText}>
            <ThemedText style={styles.plusTitle}>
              LocalBites <ThemedText style={{ color: palette.white, fontStyle: 'italic', fontFamily: 'Fraunces' }}>Plus</ThemedText> is active
            </ThemedText>
            <ThemedText style={styles.plusSub}>
              Renews on <ThemedText style={{ color: palette.white, fontWeight: '700' }}>{expiryDate}</ThemedText>
            </ThemedText>
          </View>
          <View style={[styles.plusCta, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
            <ThemedText style={[styles.plusCtaText, { color: palette.white }]}>MANAGE</ThemedText>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <LinearGradient colors={[palette.midnight, '#00345A']} style={styles.plusCard}>
        <View style={styles.glow} />
        <View style={styles.plusIcon}>
          <Icon icon={Star} color="text" size="md" />
        </View>
        <View style={styles.plusText}>
          <ThemedText style={styles.plusTitle}>
            Get LocalBites <ThemedText style={{ color: palette.amber, fontStyle: 'italic', fontFamily: 'Fraunces' }}>Plus</ThemedText>
          </ThemedText>
          <ThemedText style={styles.plusSub}>
            Free delivery · Priority support · <ThemedText style={{ color: palette.white, fontWeight: '700' }}>₹149/mo</ThemedText>
          </ThemedText>
        </View>
        <View style={styles.plusCta}>
          <ThemedText style={styles.plusCtaText}>TRY FREE</ThemedText>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const getStyles = (palette: any) => StyleSheet.create({
  plusCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
  },
  glow: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 110,
    height: 110,
    backgroundColor: 'rgba(255,192,31,0.20)',
    borderRadius: 55,
  },
  plusIcon: {
    width: 44,
    height: 44,
    backgroundColor: palette.amber,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  plusText: {
    flex: 1,
    zIndex: 2,
  },
  plusTitle: {
    fontFamily: 'Fraunces',
    fontSize: 15,
    fontWeight: '500',
    color: palette.white,
    lineHeight: 18,
    letterSpacing: -0.01,
  },
  plusSub: {
    fontSize: 10.5,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 3,
    lineHeight: 14,
  },
  plusCta: {
    backgroundColor: palette.amber,
    borderRadius: 100,
    paddingVertical: 7,
    paddingHorizontal: 14,
    zIndex: 2,
  },
  plusCtaText: {
    color: palette.midnight,
    fontSize: 10.5,
    fontWeight: '700',
    fontFamily: 'DM Sans',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
});
