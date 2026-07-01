import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { useTheme } from '@/theme';
import { Icon, SlidersHorizontal } from '@/icons';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleDataSaver, setConnectionStatus } from '../Store/OfflineConnectionStatesSlice';
import { LinearGradient } from 'expo-linear-gradient';

export function DataSaverBanner({ onToggle }: { onToggle?: (enabled: boolean) => void }) {
  const isDataSaverEnabled = useAppSelector(state => state.offlineConnection.isDataSaverEnabled);
  const dispatch = useAppDispatch();
  const theme = useTheme();

  const toggleAnim = useRef(new Animated.Value(isDataSaverEnabled ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(toggleAnim, {
      toValue: isDataSaverEnabled ? 1 : 0,
      duration: 220,
      useNativeDriver: false,
    }).start();
  }, [isDataSaverEnabled, toggleAnim]);



  const toggleTranslateX = toggleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 24]
  });
  
  const toggleBg = toggleAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.2)', theme.palette.sage]
  });

  return (
    <View style={styles.container}>
      <View style={[styles.dsCard, { shadowColor: theme.palette.midnight }]}>
        <LinearGradient colors={[theme.palette.midnight, '#002B47']} style={StyleSheet.absoluteFill} start={{x:0, y:0}} end={{x:1, y:1}} />
        <View style={[styles.dsGlow, { backgroundColor: theme.colors.sageAlpha40 || 'rgba(146,202,175,0.22)' }]} />
        
        <View style={[styles.dsIconBox, { backgroundColor: theme.palette.sage }]}>
          <Icon icon={SlidersHorizontal} color={theme.palette.midnight as any} size="sm" />
        </View>
        <View style={styles.dsInfo}>
          <ThemedText style={[styles.dsTitle, { color: theme.colors.textOnDark }]}>Data Saver is on</ThemedText>
          <ThemedText style={[styles.dsSub, { color: theme.colors.textOverlaySecondary }]}>Compressed images · text-first · saving <ThemedText style={[styles.dsSubBold, { color: theme.palette.sage }]}>~80% data</ThemedText></ThemedText>
        </View>

        <Pressable onPress={() => { 
          const willBeEnabled = !isDataSaverEnabled;
          dispatch(toggleDataSaver()); 
          if (onToggle) onToggle(willBeEnabled); 
        }}>
          <Animated.View style={[styles.toggleBtn, { backgroundColor: toggleBg }]}>
            <Animated.View style={[styles.toggleThumb, { transform: [{ translateX: toggleTranslateX }], backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]} />
          </Animated.View>
        </Pressable>
      </View>

      <View style={[styles.savingsRow, { backgroundColor: theme.colors.surface, shadowColor: theme.palette.midnight }]}>
        <View style={styles.savingsCell}>
          <ThemedText style={[styles.savingsNum, { color: theme.colors.primary }]}>2.4 MB</ThemedText>
          <ThemedText style={[styles.savingsLabel, { color: theme.colors.textSecondary }]}>USED TODAY</ThemedText>
        </View>
        <View style={[styles.savingsCell, styles.savingsCellBorder, { borderLeftColor: theme.colors.border }]}>
          <ThemedText style={[styles.savingsNum, { color: theme.palette.gold }]}>9.6 MB</ThemedText>
          <ThemedText style={[styles.savingsLabel, { color: theme.colors.textSecondary }]}>SAVED TODAY</ThemedText>
        </View>
        <View style={[styles.savingsCell, styles.savingsCellBorder, { borderLeftColor: theme.colors.border }]}>
          <ThemedText style={[styles.savingsNum, { color: theme.colors.primary }]}>4G</ThemedText>
          <ThemedText style={[styles.savingsLabel, { color: theme.colors.textSecondary }]}>JIO · ₹209/mo</ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 14,
    marginTop: 10,
  },
  dsCard: {
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.18, shadowRadius: 14, elevation: 4,
    marginBottom: 14
  },
  dsGlow: {
    position: 'absolute',
    top: -30, right: -30,
    width: 130, height: 130,
    borderRadius: 65,
  },
  dsIconBox: {
    width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center',
    zIndex: 2
  },
  dsInfo: {
    flex: 1, zIndex: 2
  },
  dsTitle: {
    fontFamily: 'Fraunces_500Medium', fontSize: 15, letterSpacing: -0.1
  },
  dsSub: {
    fontSize: 10.5, marginTop: 3
  },
  dsSubBold: {
    fontWeight: '700'
  },
  toggleBtn: {
    width: 50, height: 28, borderRadius: 100, zIndex: 2,
    justifyContent: 'center'
  },
  toggleThumb: {
    width: 24, height: 24, borderRadius: 12,
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 2
  },
  savingsRow: {
    flexDirection: 'row',
    borderRadius: 14,
    paddingVertical: 12, paddingHorizontal: 8,
    shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 1
  },
  savingsCell: {
    flex: 1, alignItems: 'center', paddingHorizontal: 6
  },
  savingsCellBorder: {
    borderLeftWidth: 1,
  },
  savingsNum: {
    fontFamily: 'Fraunces_600SemiBold', fontSize: 22, letterSpacing: -0.1
  },
  savingsLabel: {
    fontSize: 9.5, marginTop: 4, fontWeight: '600', letterSpacing: 0.4, textTransform: 'uppercase'
  }
});
