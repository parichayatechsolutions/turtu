import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { SystemTakeover, type SystemStateMode } from '../Components/SystemTakeover';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function SystemStateScreen() {
  const [mode, setMode] = useState<SystemStateMode>('soft');
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const scenarios: { key: SystemStateMode; label: string; type: 'success' | 'warn' | 'danger' | 'default' }[] = [
    { key: 'soft', label: '🟢 Soft Update', type: 'success' },
    { key: 'force', label: '🔴 Force Update', type: 'danger' },
    { key: 'maint', label: '🛠 Maintenance', type: 'default' },
    { key: 'suspended', label: '⚠️ Suspended', type: 'danger' },
    { key: 'region', label: '🌍 Region', type: 'default' },
    { key: 'server', label: '🔥 Server 500', type: 'danger' },
    { key: 'clock', label: '⏰ Clock', type: 'warn' },
    { key: 'osold', label: '📱 OS Too Old', type: 'warn' },
  ];

  return (
    <View style={styles.container}>
      {/* Test Toolbar */}
      <View style={[styles.toolbar, { paddingTop: insets.top + 10, backgroundColor: theme.colors.background }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toolbarScroll}>
          {scenarios.map(scen => {
            const isActive = mode === scen.key;
            let bgColor = 'rgba(255,255,255,0.05)';
            let textColor = 'rgba(255,255,255,0.7)';
            let borderColor = 'rgba(255,255,255,0.1)';

            if (isActive) {
              if (scen.type === 'success') {
                bgColor = theme.colors.success;
                textColor = 'white';
                borderColor = theme.colors.success;
              } else if (scen.type === 'danger') {
                bgColor = theme.colors.danger;
                textColor = 'white';
                borderColor = theme.colors.danger;
              } else if (scen.type === 'warn') {
                bgColor = theme.palette.gold;
                textColor = theme.palette.midnight;
                borderColor = theme.palette.gold;
              } else {
                bgColor = theme.palette.steel;
                textColor = 'white';
                borderColor = theme.palette.steel;
              }
            }

            return (
              <Pressable
                key={scen.key}
                onPress={() => setMode(scen.key)}
                style={[
                  styles.btn,
                  { backgroundColor: bgColor, borderColor, borderWidth: 1 }
                ]}
              >
                <ThemedText style={{ fontSize: 11.5, fontWeight: isActive ? '600' : '500', color: textColor }}>
                  {scen.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={{ flex: 1 }}>
        <SystemTakeover mode={mode} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#15181B' },
  toolbar: {
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  toolbarScroll: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  btn: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
  }
});
