import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ArrowLeft, Settings, Camera } from '@/icons';
import { useTheme } from '@/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ProfileHeaderProps {
  user: {
    name: string;
    memberSince: string;
    phone: string;
    avatarUrl?: string;
  };
  onBack: () => void;
  onLanguage: () => void;
  onSettings: () => void;
  onEditAvatar: () => void;
}

export function ProfileHeader({ user, onBack, onLanguage, onSettings, onEditAvatar }: ProfileHeaderProps) {
  const { colors, typography, palette } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = getStyles(palette);

  const initial = user.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <LinearGradient
      colors={[palette.midnight, '#002B47']}
      style={[styles.hero, { paddingTop: insets.top + 16 }]}
    >
      <View style={styles.topRow}>
        <TouchableOpacity style={styles.iconBtn} onPress={onBack}>
          <Icon icon={ArrowLeft} color="textOnDark" size="md" />
        </TouchableOpacity>

        <ThemedText style={styles.titleText}>Profile</ThemedText>

        <TouchableOpacity style={styles.langBtn} onPress={onLanguage}>
          <ThemedText style={styles.langText}>EN / KN</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconBtn} onPress={onSettings}>
          <Icon icon={Settings} color="textOnDark" size="md" />
        </TouchableOpacity>
      </View>

      <View style={styles.profileRow}>
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={[colors.accent, colors.warning]}
            style={styles.avatarGradient}
          >
            <ThemedText style={styles.avatarInitial}>{initial}</ThemedText>
          </LinearGradient>
          <TouchableOpacity style={styles.avatarEdit} onPress={onEditAvatar}>
            <Icon icon={Camera} color="text" size="xs" />
          </TouchableOpacity>
        </View>

        <View style={styles.profileInfo}>
          <ThemedText style={styles.profileName}>{user.name}</ThemedText>
          <View style={styles.profileMeta}>
            <ThemedText style={styles.metaText}>Member since </ThemedText>
            <ThemedText style={styles.metaTextBold}>{user.memberSince}</ThemedText>
            <ThemedText style={styles.metaDot}> • </ThemedText>
            <ThemedText style={styles.metaTextBold}>{user.phone}</ThemedText>
          </View>
        </View>

        <TouchableOpacity style={styles.editBtn} onPress={onSettings}>
          <ThemedText style={styles.editBtnText}>EDIT</ThemedText>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const getStyles = (palette: any) => StyleSheet.create({
  hero: {
    paddingHorizontal: 16,
    paddingBottom: 70,
    position: 'relative',
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
    zIndex: 2,
  },
  iconBtn: {
    width: 38,
    height: 38,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    flex: 1,
    fontFamily: 'Fraunces',
    fontSize: 22,
    fontWeight: '500',
    color: palette.white,
    letterSpacing: -0.01,
  },
  langBtn: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
  },
  langText: {
    fontSize: 11,
    fontWeight: '700',
    color: palette.white,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    zIndex: 2,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgba(255,255,255,0.25)',
    borderWidth: 3,
  },
  avatarInitial: {
    fontFamily: 'Fraunces',
    fontSize: 26,
    fontWeight: '600',
    color: palette.midnight,
  },
  avatarEdit: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    backgroundColor: palette.white,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontFamily: 'Fraunces',
    fontSize: 22,
    fontWeight: '500',
    color: palette.white,
    marginBottom: 4,
  },
  profileMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
  },
  metaTextBold: {
    fontSize: 11,
    color: palette.white,
    fontWeight: '600',
  },
  metaDot: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
  },
  editBtn: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  editBtnText: {
    color: palette.white,
    fontSize: 10.5,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
});
