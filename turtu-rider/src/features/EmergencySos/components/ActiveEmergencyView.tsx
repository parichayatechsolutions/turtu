import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import Svg, { Rect, Line, Path, Circle } from 'react-native-svg';
import { Text } from '@/components/themed/themed-text';
import { Icon, Phone, Shield, Check, RefreshCw, Info } from '@/icons';
import { palette, spacing, radii, pickAndDropSize } from '@/theme';

interface ActiveEmergencyViewProps {
  theme: any;
  elapsedTime: number;
  pulseAnim: Animated.Value;
  gpsStatus: 'active' | 'searching';
  adminNotified: boolean;
  fleetNotified: boolean;
  handleCall: (name: string, number: string, type: 'default' | 'success' | 'danger') => void;
  handleDeescalate: () => void;
}

export function ActiveEmergencyView({
  theme,
  elapsedTime,
  pulseAnim,
  gpsStatus,
  adminNotified,
  fleetNotified,
  handleCall,
  handleDeescalate,
}: ActiveEmergencyViewProps) {
  // Helper formatting for timer
  const formatSecondsPadded = (secs: number) => {
    return `${String(secs).padStart(2, '0')}s`;
  };

  return (
    <View>
      {/* Red Active Warning Banner */}
      <View style={[styles.warningBanner, { backgroundColor: theme.colors.danger }]}>
        <Animated.View style={[styles.pulseOrb, { backgroundColor: theme.colors.textOnDark, transform: [{ scale: pulseAnim }] }]} />
        <View style={styles.warningInfo}>
          <Text variant="bodyStrong" color="textOnDark">
            SOS alert active
          </Text>
          <Text variant="caption" color="textOnDark" style={{ opacity: 0.85 }}>
            Triggered {formatSecondsPadded(elapsedTime)} ago - location updating
          </Text>
        </View>
      </View>

      {/* Live Telemetry Map Container */}
      <View style={[styles.mapCard, { backgroundColor: theme.colors.gpsCardBg, borderColor: theme.colors.gpsCardBorder }]}>
        <View style={[styles.mapBase, { backgroundColor: theme.colors.gpsMapBase }]}>
          {/* SVG mock map design */}
          <Svg width="100%" height="100%">
            <Rect width="100%" height="100%" fill={theme.colors.gpsMapBase} />
            <Line x1="10%" y1="0" x2="10%" y2="100%" stroke={theme.colors.gpsCardBg} strokeWidth="1" />
            <Line x1="40%" y1="0" x2="40%" y2="100%" stroke={theme.colors.gpsCardBg} strokeWidth="1" />
            <Line x1="70%" y1="0" x2="70%" y2="100%" stroke={theme.colors.gpsCardBg} strokeWidth="1" />
            <Line x1="0" y1="30%" x2="100%" y2="30%" stroke={theme.colors.gpsCardBg} strokeWidth="1" />
            <Line x1="0" y1="70%" x2="100%" y2="70%" stroke={theme.colors.gpsCardBg} strokeWidth="1" />
            <Path d="M 0 50 Q 50 10 100 50 T 200 50" fill="none" stroke={theme.colors.gpsCardBorder} strokeWidth="4" />
            
            {/* Glowing Red Courier Location Indicator Dot */}
            <Circle cx="50%" cy="50%" r="16" fill={theme.colors.courierGlowDot} />
            <Circle cx="50%" cy="50%" r="8" fill={theme.colors.danger} stroke={palette.white} strokeWidth="2.5" />
          </Svg>
        </View>
        
        <View style={[styles.mapCardFooter, { backgroundColor: theme.colors.gpsCardBg }]}>
          <Icon icon={Info} size="sm" color="textOnDark" />
          <Text variant="captionStrong" color="textOnDark" style={{ flex: 1 }}>
            Live location sharing on. Updating every few seconds.
          </Text>
        </View>
        
        {/* Geocoded Address String */}
        <View style={[styles.geocodedAddressWrap, { borderTopColor: theme.colors.gpsCardBorder }]}>
          <Text variant="small" color="textOnDark" style={styles.geocodedAddressText}>
            📍 Koramangala 1st Block, 5th Cross - 12.9332, 77.6243
            {gpsStatus === 'searching' && (
              <Text variant="smallStrong" color="warning"> (GPS searching...)</Text>
            )}
          </Text>
        </View>
      </View>

      {/* Stakeholder Notification Distribution Hub */}
      <View style={styles.sectionWrap}>
        <Text variant="labelStrong" color="textSecondary" style={{ marginBottom: spacing[2] }}>
          SHARED WITH
        </Text>
        
        {/* Row 1: Turtu safety team */}
        <View style={styles.shareRow}>
          {adminNotified ? (
            <View style={[styles.checkCircle, { backgroundColor: theme.colors.success }]}>
              <Icon icon={Check} size={11} color="textOnDark" strokeWidth={3} />
            </View>
          ) : (
            <Animated.View style={styles.spinnerWrap}>
              <Icon icon={RefreshCw} size={13} color="textSecondary" />
            </Animated.View>
          )}
          <Text variant="bodyStrong" color="textOnDark">
            Turtu safety team -{' '}
            <Text variant="body" style={{ color: adminNotified ? theme.colors.success : theme.colors.textSecondary }}>
              {adminNotified ? 'admin notified' : 'notifying...'}
            </Text>
          </Text>
        </View>

        {/* Row 2: Fleet manager */}
        <View style={styles.shareRow}>
          {fleetNotified ? (
            <View style={[styles.checkCircle, { backgroundColor: theme.colors.success }]}>
              <Icon icon={Check} size={11} color="textOnDark" strokeWidth={3} />
            </View>
          ) : (
            <Animated.View style={styles.spinnerWrap}>
              <Icon icon={RefreshCw} size={13} color="textSecondary" />
            </Animated.View>
          )}
          <Text variant="bodyStrong" color="textOnDark">
            Fleet manager - Ramesh -{' '}
            <Text variant="body" style={{ color: fleetNotified ? theme.colors.success : theme.colors.textSecondary }}>
              {fleetNotified ? 'alerted' : 'alerting...'}
            </Text>
          </Text>
        </View>
      </View>

      {/* Hotlines communications grid */}
      <View style={styles.sectionWrap}>
        <Text variant="labelStrong" color="textSecondary" style={{ marginBottom: spacing[3] }}>
          Call for help now
        </Text>

        {/* Contact 1: Fleet manager */}
        <TouchableOpacity
          style={[styles.contactCardActive, { borderColor: theme.colors.gpsCardBorder }]}
          onPress={() => handleCall('fleet manager Ramesh', '+91 80471 12233', 'success')}
          activeOpacity={0.7}
        >
          <View style={[styles.contactIconWrap, { backgroundColor: theme.colors.steel }]}>
            <Icon icon={Phone} size="sm" color="textOnDark" />
          </View>
          <View style={styles.contactInfo}>
            <Text variant="bodyStrong" color="textOnDark">Fleet manager</Text>
            <Text variant="bodySmall" color="textSecondary">Ramesh · Koramangala hub</Text>
          </View>
          <View style={[styles.phoneIndicator, { backgroundColor: theme.colors.success }]}>
            <Icon icon={Phone} size="xs" color="textOnDark" />
          </View>
        </TouchableOpacity>

        {/* Contact 2: Turtu support */}
        <TouchableOpacity
          style={[styles.contactCardActive, { borderColor: theme.colors.gpsCardBorder }]}
          onPress={() => handleCall('Turtu support', '1800 200 8080', 'success')}
          activeOpacity={0.7}
        >
          <View style={[styles.contactIconWrap, { backgroundColor: theme.colors.success }]}>
            <Icon icon={Phone} size="sm" color="textOnDark" />
          </View>
          <View style={styles.contactInfo}>
            <Text variant="bodyStrong" color="textOnDark">Turtu support</Text>
            <Text variant="bodySmall" color="textSecondary">24×7 rider helpline</Text>
          </View>
          <View style={[styles.phoneIndicator, { backgroundColor: theme.colors.success }]}>
            <Icon icon={Phone} size="xs" color="textOnDark" />
          </View>
        </TouchableOpacity>

        {/* Contact 3: Police - 112 */}
        <TouchableOpacity
          style={[styles.contactCardActive, { borderColor: theme.colors.gpsCardBorder }]}
          onPress={() => handleCall('Police · 112', '112', 'danger')}
          activeOpacity={0.7}
        >
          <View style={[styles.contactIconWrap, { backgroundColor: theme.colors.danger }]}>
            <Icon icon={Shield} size="sm" color="textOnDark" />
          </View>
          <View style={styles.contactInfo}>
            <Text variant="bodyStrong" color="textOnDark">Police - 112</Text>
            <Text variant="bodySmall" color="textSecondary">Government emergency number</Text>
          </View>
          <View style={[styles.phoneIndicator, { backgroundColor: theme.colors.danger }]}>
            <Icon icon={Phone} size="xs" color="textOnDark" />
          </View>
        </TouchableOpacity>
      </View>

      {/* De-escalation Button */}
      <View style={styles.deescalateWrap}>
        <TouchableOpacity
          style={[
            styles.deescalateBtn,
            {
              borderColor: palette.white,
              backgroundColor: theme.colors.gpsCardBorder,
            },
          ]}
          onPress={handleDeescalate}
          activeOpacity={0.8}
        >
          <Text variant="bodyStrong" color="textOnDark">{"I'm safe – end alert"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionWrap: {
    marginVertical: spacing[3],
  },
  contactCardActive: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing[2],
  },
  contactIconWrap: {
    width: pickAndDropSize.icon44,
    height: pickAndDropSize.icon44,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: spacing[3],
  },
  phoneIndicator: {
    width: pickAndDropSize.icon40,
    height: pickAndDropSize.icon40,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.cardLg,
    padding: pickAndDropSize.cardPadding,
    marginBottom: spacing[4],
  },
  pulseOrb: {
    width: radii.lg,
    height: radii.lg,
    borderRadius: radii.sm,
    marginRight: spacing[2],
  },
  warningInfo: {
    flex: 1,
  },
  mapCard: {
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.cardHero,
    overflow: 'hidden',
    marginBottom: spacing[4],
  },
  mapBase: {
    height: 130,
  },
  mapCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    padding: spacing[3],
  },
  geocodedAddressWrap: {
    padding: spacing[3],
    borderTopWidth: pickAndDropSize.borderWidthThin,
  },
  geocodedAddressText: {
    fontFamily: Platform.select({ ios: 'Courier', default: 'monospace' }),
  },
  shareRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing[2],
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: radii.radioOuter,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[2],
  },
  spinnerWrap: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[2],
  },
  deescalateWrap: {
    marginVertical: spacing[5],
  },
  deescalateBtn: {
    width: '100%',
    height: 52,
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.cardMd,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
