import React from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { palette } from '@/theme/colors';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  onCancel: () => void;
  onSave: () => void;
  isSaving: boolean;
  saveEnabled: boolean;
};

export const EditBottomBar = ({ onCancel, onSave, isSaving, saveEnabled }: Props) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.barContainer, { paddingBottom: 16 }]}>
      <TouchableOpacity style={styles.cancelBtn} onPress={onCancel} disabled={isSaving}>
        <ThemedText style={styles.cancelText}>Cancel</ThemedText>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.saveBtn, !saveEnabled && styles.saveBtnDisabled]} 
        onPress={onSave} 
        disabled={isSaving || !saveEnabled}
      >
        {isSaving ? (
          <ActivityIndicator color="white" />
        ) : (
          <ThemedText style={styles.saveText}>Save changes</ThemedText>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  barContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 14,
    backgroundColor: palette.paper,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    flexDirection: 'row',
    gap: 10,
  },
  cancelBtn: {
    flex: 0,
    minWidth: 100,
    height: 52,
    borderWidth: 1.5,
    borderColor: palette.mist,
    backgroundColor: 'white',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 14,
    fontFamily: 'DMSans_700Bold',
    color: palette.slate,
  },
  saveBtn: {
    flex: 1,
    height: 52,
    backgroundColor: palette.forest,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnDisabled: {
    opacity: 0.5,
  },
  saveText: {
    fontSize: 15,
    fontFamily: 'DMSans_700Bold',
    color: 'white',
  },
});
