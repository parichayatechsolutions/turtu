import React from 'react';
import { View, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { ThemedText } from '@/components/themed/themed-text';
import { useToast } from '@/components/ui/toast';

import { SystemStateMode, StateConfig } from './SystemTakeoverTypes';
import { useTakeoverStyles } from './TakeoverStyles';

// State configs
import { getSoftUpdateConfig } from './States/SoftUpdateState';
import { getForceUpdateConfig } from './States/ForceUpdateState';
import { getMaintConfig } from './States/MaintState';
import { getSuspendedConfig } from './States/SuspendedState';
import { getRegionConfig } from './States/RegionState';
import { getServerConfig } from './States/ServerState';
import { getClockConfig } from './States/ClockState';
import { getOsOldConfig } from './States/OsOldState';

export type { SystemStateMode };

type SystemTakeoverProps = {
  mode: SystemStateMode;
};

export function SystemTakeover({ mode }: SystemTakeoverProps) {
  const theme = useTheme();
  const styles = useTakeoverStyles();
  const { show } = useToast();

  const handleAction = (msg: string, isSuccess: boolean = true) => {
    show(msg, isSuccess ? 'success' : 'error');
  };

  let config: StateConfig;
  switch (mode) {
    case 'soft': config = getSoftUpdateConfig(theme, handleAction, styles); break;
    case 'force': config = getForceUpdateConfig(theme, handleAction, styles); break;
    case 'maint': config = getMaintConfig(theme, handleAction, styles); break;
    case 'suspended': config = getSuspendedConfig(theme, handleAction, styles); break;
    case 'region': config = getRegionConfig(theme, handleAction, styles); break;
    case 'server': config = getServerConfig(theme, handleAction, styles); break;
    case 'clock': config = getClockConfig(theme, handleAction, styles); break;
    case 'osold': config = getOsOldConfig(theme, handleAction, styles); break;
    default: config = getSoftUpdateConfig(theme, handleAction, styles); break;
  }

  const { bgGradient, Illu, headline, sub, chip, brandStrip, body } = config;

  return (
    <View style={styles.container}>
      {brandStrip && (
        <View style={styles.brandStrip}>
          <View style={styles.brandMark}><ThemedText style={styles.brandMarkText}>L</ThemedText></View>
          <ThemedText style={styles.brandText}>LocalBites</ThemedText>
          <View style={styles.brandVersion}><ThemedText style={styles.brandVersionText}>v2.4.0</ThemedText></View>
        </View>
      )}

      <ScrollView style={styles.takeover} contentContainerStyle={{ paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={bgGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[styles.heroBg, !brandStrip && styles.heroBgPad]}
        >
          <View style={styles.heroGlowTop} />
          <View style={styles.heroGlowBottom} />
          <Illu />
          {headline}
          {sub}
          <View style={[styles.chip, chip.type === 'warn' && { backgroundColor: 'rgba(0,29,47,0.18)', borderColor: 'rgba(0,29,47,0.25)' }]}>
            {chip.dot && <View style={styles.chipDot} />}
            <ThemedText style={[styles.chipText, chip.type === 'warn' && { color: theme.palette.midnight }]}>{chip.text}</ThemedText>
          </View>
        </LinearGradient>

        <View style={styles.bodyArea}>
          {body}
        </View>
      </ScrollView>
    </View>
  );
}
