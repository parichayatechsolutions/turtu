import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Settings, Landmark, HelpCircle, LogOut, ChevronRight } from '@/icons';
import { palette } from '@/theme/colors';

type Props = {
  onPressItem: (item: 'prefs' | 'bank' | 'help' | 'logout') => void;
};

export const SettingsList = ({ onPressItem }: Props) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.row} onPress={() => onPressItem('prefs')} activeOpacity={0.7}>
        <View style={styles.iconBox}>
          <Icon icon={Settings} size={18} color={palette.slate} />
        </View>
        <ThemedText style={styles.label}>Work preferences & shift</ThemedText>
        <Icon icon={ChevronRight} size={18} color={palette.slate} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.row} onPress={() => onPressItem('bank')} activeOpacity={0.7}>
        <View style={styles.iconBox}>
          <Icon icon={Landmark} size={18} color={palette.slate} />
        </View>
        <ThemedText style={styles.label}>Payout & bank details</ThemedText>
        <Icon icon={ChevronRight} size={18} color={palette.slate} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.row} onPress={() => onPressItem('help')} activeOpacity={0.7}>
        <View style={styles.iconBox}>
          <Icon icon={HelpCircle} size={18} color={palette.slate} />
        </View>
        <ThemedText style={styles.label}>Help & support</ThemedText>
        <Icon icon={ChevronRight} size={18} color={palette.slate} />
      </TouchableOpacity>

      <TouchableOpacity style={[styles.row, { borderBottomWidth: 0 }]} onPress={() => onPressItem('logout')} activeOpacity={0.7}>
        <View style={[styles.iconBox, styles.dangerIconBox]}>
          <Icon icon={LogOut} size={18} color={palette.danger} />
        </View>
        <ThemedText style={[styles.label, { color: palette.danger }]}>Log out</ThemedText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderColor: palette.mist,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: palette.mist,
    gap: 12,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: palette.paper,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dangerIconBox: {
    backgroundColor: palette.dangerSurface,
  },
  label: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'DMSans_600SemiBold',
    color: palette.midnight,
  },
});
