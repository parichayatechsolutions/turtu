import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, ChevronRight, LogOut } from '@/icons';
import { useTheme } from '@/theme';

interface AccountFooterProps {
  version: string;
  onLogout: () => void;
}

export function AccountFooter({ version, onLogout }: AccountFooterProps) {
  const { colors, palette } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <View style={styles.menuCard}>
        <TouchableOpacity style={[styles.menuRow, { borderBottomWidth: 0 }]} onPress={onLogout}>
          <View style={[styles.menuIcon, { backgroundColor: palette.danger }]}>
            <Icon icon={LogOut} color="textOnDark" size="sm" />
          </View>
          <View style={styles.menuTextContainer}>
            <ThemedText variant="smallStrong" style={[styles.menuTitle, { color: palette.danger }]}>Log out</ThemedText>
            <ThemedText variant="caption" style={styles.menuSub}>Sign out from this device</ThemedText>
          </View>
          <Icon icon={ChevronRight} color="textMuted" size="sm" />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <ThemedText style={styles.footerLogo}>LocalBites</ThemedText>
        <ThemedText style={styles.footerText}>
          {version} • Built in Bengaluru with ❤️
        </ThemedText>
      </View>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    marginTop: 8,
  },
  menuCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    backgroundColor: colors.surface,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTitle: {
    // Styles moved to ThemedText variant
  },
  menuSub: {
    fontSize: 10.5,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 14,
  },
  menuTextContainer: {
    flex: 1,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  footerLogo: {
    fontFamily: 'Fraunces',
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    letterSpacing: -0.01,
    marginBottom: 4,
  },
  footerText: {
    fontSize: 10,
    color: colors.textSecondary,
    lineHeight: 16,
  },
});
