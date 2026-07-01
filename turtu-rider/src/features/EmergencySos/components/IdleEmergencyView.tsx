import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { Text } from '@/components/themed/themed-text';
import { Icon, Phone, Check } from '@/icons';
import { palette, spacing, radii, pickAndDropSize } from '@/theme';

interface IdleEmergencyViewProps {
  theme: any;
  directCountdown: number;
  waveAnim1: Animated.Value;
  waveAnim2: Animated.Value;
  directCountdownAnim: Animated.Value;
  handleDirectPressIn: () => void;
  handleDirectPressOut: () => void;
  handleCall: (name: string, number: string, type: 'default' | 'success' | 'danger') => void;
}

export function IdleEmergencyView({
  theme,
  directCountdown,
  waveAnim1,
  waveAnim2,
  directCountdownAnim,
  handleDirectPressIn,
  handleDirectPressOut,
  handleCall,
}: IdleEmergencyViewProps) {
  return (
    <View>
      {/* Instructional Text Wrapper */}
      <View style={styles.instructionWrap}>
        <Text variant="body" color="textSecondary" style={styles.instructionText}>
          In an emergency, trigger SOS to instantly share your live location with the Turtu safety team and your fleet manager.
        </Text>
      </View>

      {/* Circular SOS Touch Target */}
      <View style={styles.sosButtonContainer}>
        <View style={styles.sosBtnWrapper}>
          {/* Animated Wave Rings */}
          <Animated.View
            style={[
              styles.waveRing,
              {
                borderColor: theme.colors.sosRingBorder,
                backgroundColor: theme.colors.sosRingBg,
                transform: [{ scale: waveAnim1 }],
                opacity: waveAnim1.interpolate({
                  inputRange: [1, 1.45],
                  outputRange: [0.55, 0],
                }),
              },
            ]}
          />
          <Animated.View
            style={[
              styles.waveRing,
              {
                borderColor: theme.colors.sosRingBorder,
                backgroundColor: theme.colors.sosRingBg,
                transform: [{ scale: waveAnim2 }],
                opacity: waveAnim2.interpolate({
                  inputRange: [1, 1.45],
                  outputRange: [0.55, 0],
                }),
              },
            ]}
          />
          <Animated.View style={{ transform: [{ scale: directCountdownAnim }] }}>
            <TouchableOpacity
              testID="sos-direct-btn"
              activeOpacity={1}
              onPressIn={handleDirectPressIn}
              onPressOut={handleDirectPressOut}
              style={[styles.sosBtn, { backgroundColor: theme.colors.danger }]}
            >
              <Text variant="display" style={styles.sosBtnText}>SOS</Text>
              <Text variant="bodySmallStrong" style={styles.sosBtnSub}>Hold to alert</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
        
        <Text variant="smallStrong" color="textSecondary" style={styles.sosCountdownText}>
          {directCountdown === 3
            ? 'Press & hold for 3 seconds to confirm'
            : `Press & hold for ${directCountdown} seconds to confirm`}
        </Text>
      </View>

      {/* Contacts Grid */}
      <View style={styles.sectionWrap}>
        <Text variant="labelStrong" color="textSecondary" style={styles.sectionTitle}>
          Quick contacts
        </Text>
        
        {/* Fleet Manager */}
        <TouchableOpacity
          style={[
            styles.contactCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={() => handleCall('fleet manager Ramesh', '+91 80471 12233', 'success')}
          activeOpacity={0.7}
        >
          <View style={[styles.contactIconWrap, { backgroundColor: theme.colors.steel }]}>
            <Icon icon={Phone} size="sm" color="textOnDark" />
          </View>
          <View style={styles.contactInfo}>
            <Text variant="bodyStrong">Fleet manager</Text>
            <Text variant="bodySmall" color="textSecondary">Ramesh · Koramangala hub</Text>
            <Text variant="micro" color="primary" style={styles.numberText}>+91 80471 12233</Text>
          </View>
          <View style={[styles.phoneIndicator, { backgroundColor: theme.colors.primary }]}>
            <Icon icon={Phone} size="xs" color="textOnDark" />
          </View>
        </TouchableOpacity>

        {/* Support helpline */}
        <TouchableOpacity
          style={[
            styles.contactCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
          onPress={() => handleCall('Turtu support', '1800 200 8080', 'success')}
          activeOpacity={0.7}
        >
          <View style={[styles.contactIconWrap, { backgroundColor: theme.colors.primary }]}>
            <Icon icon={Phone} size="sm" color="textOnDark" />
          </View>
          <View style={styles.contactInfo}>
            <Text variant="bodyStrong">Turtu support</Text>
            <Text variant="bodySmall" color="textSecondary">24×7 rider helpline</Text>
            <Text variant="micro" color="primary" style={styles.numberText}>1800 200 8080</Text>
          </View>
          <View style={[styles.phoneIndicator, { backgroundColor: theme.colors.primary }]}>
            <Icon icon={Phone} size="xs" color="textOnDark" />
          </View>
        </TouchableOpacity>
      </View>

      {/* Safety tips */}
      <View
        style={[
          styles.tipsCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Text variant="smallStrong" color="text" style={styles.tipsTitle}>
          Stay safe on the road
        </Text>
        
        <View style={styles.tipRow}>
          <View style={[styles.tipCheck, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={Check} size={12} color="primary" strokeWidth={3} />
          </View>
          <Text variant="bodySmall" color="textSecondary" style={styles.tipText}>
            Always wear your helmet, even on short trips.
          </Text>
        </View>

        <View style={styles.tipRow}>
          <View style={[styles.tipCheck, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={Check} size={12} color="primary" strokeWidth={3} />
          </View>
          <Text variant="bodySmall" color="textSecondary" style={styles.tipText}>
            If you feel unsafe at a drop, call your fleet manager before proceeding.
          </Text>
        </View>

        <View style={styles.tipRow}>
          <View style={[styles.tipCheck, { backgroundColor: theme.colors.successSurface }]}>
            <Icon icon={Check} size={12} color="primary" strokeWidth={3} />
          </View>
          <Text variant="bodySmall" color="textSecondary" style={styles.tipText}>
            SOS keeps sharing your location until you mark yourself safe.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  instructionWrap: {
    marginBottom: spacing[5],
  },
  instructionText: {
    lineHeight: spacing[5],
    textAlign: 'center',
    paddingHorizontal: spacing[5],
  },
  waveRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: radii.pill,
    borderWidth: pickAndDropSize.borderWidthThick,
  },
  sosButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing[6],
  },
  sosBtnWrapper: {
    width: 180,
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosBtn: {
    width: 180,
    height: 180,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: palette.danger,
    shadowOffset: { width: 0, height: spacing[4] },
    shadowOpacity: 0.35,
    shadowRadius: spacing[8],
    elevation: 12,
  },
  sosBtnText: {
    letterSpacing: 1,
  },
  sosBtnSub: {
    opacity: 0.9,
    marginTop: spacing[1],
  },
  sosCountdownText: {
    marginTop: spacing[5],
    textAlign: 'center',
  },
  sectionWrap: {
    marginVertical: spacing[3],
  },
  sectionTitle: {
    letterSpacing: 0.5,
    marginBottom: spacing[2],
  },
  contactCard: {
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
  numberText: {
    marginTop: spacing[1] / 2,
    fontFamily: Platform.select({ ios: 'Courier', default: 'monospace' }),
  },
  phoneIndicator: {
    width: pickAndDropSize.icon40,
    height: pickAndDropSize.icon40,
    borderRadius: radii.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipsCard: {
    borderWidth: pickAndDropSize.borderWidthThick,
    borderRadius: radii.cardHero,
    padding: spacing[4],
    marginTop: spacing[2],
  },
  tipsTitle: {
    marginBottom: spacing[2],
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: spacing[1],
  },
  tipCheck: {
    width: 18,
    height: 18,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing[1] / 2,
    marginRight: spacing[2],
  },
  tipText: {
    flex: 1,
    lineHeight: spacing[4] + 2,
  },
});
