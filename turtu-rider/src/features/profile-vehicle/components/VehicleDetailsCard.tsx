import React from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Settings, Edit2, Bike, CreditCard } from '@/icons';
import { palette } from '@/theme/colors';

type Props = {
  typeModel: string;
  registration: string;
  onEdit: () => void;
  isEditing: boolean;
  editValue: string;
  onEditValueChange: (val: string) => void;
  disableEdit?: boolean;
};

export const VehicleDetailsCard = ({
  typeModel,
  registration,
  onEdit,
  isEditing,
  editValue,
  onEditValueChange,
  disableEdit = false,
}: Props) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>Vehicle</ThemedText>
        {!disableEdit && !isEditing && (
          <TouchableOpacity style={styles.editBtnText} onPress={onEdit}>
            <Icon icon={Edit2} size={13} color={palette.forest} />
            <ThemedText style={styles.editBtnLabel}>Edit</ThemedText>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.row}>
        <View style={styles.iconBox}>
          <Icon icon={Bike} size={18} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.label}>TYPE & MODEL</ThemedText>
          <ThemedText style={styles.valueText}>{typeModel}</ThemedText>
        </View>
      </View>

      <View style={[styles.row, { borderBottomWidth: 0 }]}>
        <View style={styles.iconBox}>
          <Icon icon={CreditCard} size={18} color={palette.slate} strokeWidth={2} />
        </View>
        <View style={styles.infoCol}>
          <ThemedText style={styles.label}>REGISTRATION</ThemedText>
          {isEditing ? (
            <TextInput
              style={[styles.input, styles.monoInput]}
              value={editValue}
              onChangeText={(text) => onEditValueChange(text.toUpperCase())}
              autoCapitalize="characters"
              autoFocus
            />
          ) : (
            <ThemedText style={[styles.valueText, styles.monoText]}>{registration}</ThemedText>
          )}
        </View>
        {disableEdit && !isEditing && (
          <View style={styles.pendingTag}>
            <ThemedText style={styles.pendingTagText}>Verification pending</ThemedText>
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 14,
    paddingHorizontal: 15,
    paddingBottom: 4,
  },
  title: {
    fontSize: 13,
    fontFamily: 'DMSans_700Bold',
    color: palette.midnight,
  },
  editBtnText: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editBtnLabel: {
    fontSize: 12,
    fontFamily: 'DMSans_600SemiBold',
    color: palette.forest,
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
  pendingTag: {
    backgroundColor: palette.warningSurface,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  pendingTagText: {
    fontSize: 10,
    fontFamily: 'DMSans_700Bold',
    color: palette.gold,
  },
});
