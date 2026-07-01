import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, User, Phone, ShieldAlert, Edit2 } from '@/icons';
import { palette } from '@/theme/colors';

type Props = {
  name: string;
  phone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  onEditField: (field: 'phone' | 'emergency') => void;
  editingField: 'phone' | 'emergency' | null;
  editValue: string;
  onEditValueChange: (val: string) => void;
  phoneError?: string | null;
};

export const PersonalDetailsCard = ({
  name,
  phone,
  emergencyContactName,
  emergencyContactPhone,
  onEditField,
  editingField,
  editValue,
  onEditValueChange,
  phoneError,
}: Props) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Personal details</ThemedText>
      </View>

      <View style={styles.row}>
        <View style={styles.iconBox}>
          <Icon icon={User} size={18} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.label}>FULL NAME</ThemedText>
          <ThemedText style={styles.valueText}>{name}</ThemedText>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.iconBox}>
          <Icon icon={Phone} size={18} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.label}>PHONE</ThemedText>
          {editingField === 'phone' ? (
            <>
              <TextInput
                style={[styles.input, styles.monoInput, phoneError ? { borderColor: palette.danger } : {}]}
                value={editValue}
                onChangeText={onEditValueChange}
                keyboardType="number-pad"
                maxLength={10}
                autoFocus
              />
              {phoneError && <ThemedText style={styles.errorText}>{phoneError}</ThemedText>}
            </>
          ) : (
            <ThemedText style={[styles.valueText, styles.monoText]}>{phone}</ThemedText>
          )}
        </View>
        {editingField !== 'phone' && (
          <TouchableOpacity style={styles.editBtn} onPress={() => onEditField('phone')}>
            <Icon icon={Edit2} size={15} color={palette.slate} />
          </TouchableOpacity>
        )}
      </View>

      <View style={[styles.row, { borderBottomWidth: 0 }]}>
        <View style={styles.iconBox}>
          <Icon icon={ShieldAlert} size={18} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.label}>EMERGENCY CONTACT</ThemedText>
          {editingField === 'emergency' ? (
            <>
              <TextInput
                style={[styles.input, styles.monoInput, phoneError ? { borderColor: palette.danger } : {}]}
                value={editValue}
                onChangeText={onEditValueChange}
                keyboardType="number-pad"
                maxLength={10}
                autoFocus
              />
              {phoneError && <ThemedText style={styles.errorText}>{phoneError}</ThemedText>}
            </>
          ) : (
            <ThemedText style={[styles.valueText, styles.monoText]}>
              {emergencyContactName} · {emergencyContactPhone}
            </ThemedText>
          )}
        </View>
        {editingField !== 'emergency' && (
          <TouchableOpacity style={styles.editBtn} onPress={() => onEditField('emergency')}>
            <Icon icon={Edit2} size={15} color={palette.slate} />
          </TouchableOpacity>
        )}
      </View>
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
  header: {
    paddingTop: 14,
    paddingHorizontal: 15,
    paddingBottom: 4,
  },
  title: {
    fontSize: 13,
    fontFamily: 'DMSans_700Bold',
    color: palette.midnight,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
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
  infoCol: {
    flex: 1,
  },
  label: {
    fontSize: 10.5,
    color: palette.slate,
    fontFamily: 'DMSans_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  valueText: {
    fontSize: 14,
    fontFamily: 'DMSans_600SemiBold',
    color: palette.midnight,
    marginTop: 1,
  },
  monoText: {
    fontFamily: 'JetBrainsMono_600SemiBold',
  },
  editBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: palette.paper,
    borderColor: palette.mist,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1.5,
    borderColor: palette.forest,
    borderRadius: 9,
    paddingVertical: 7,
    paddingHorizontal: 10,
    fontSize: 14,
    fontFamily: 'DMSans_600SemiBold',
    color: palette.midnight,
    marginTop: 3,
  },
  monoInput: {
    fontFamily: 'JetBrainsMono_600SemiBold',
    letterSpacing: 0.8,
  },
  errorText: {
    fontSize: 11,
    color: palette.danger,
    marginTop: 4,
    fontFamily: 'DMSans_600SemiBold',
  },
});
