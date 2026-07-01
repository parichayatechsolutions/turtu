import React from 'react';
import { StyleSheet, TouchableOpacity, View, Platform } from 'react-native';
import { ThemedText } from '@/components/themed/themed-text';
import { Icon, Check } from '@/icons';
import { palette } from '@/theme/colors';
import { useTheme } from '@/theme';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { toggleItem, selectCheckedItemsMap } from '../store/pickup-slice';
import { PickupItem } from '../types/pickup-types';

interface ChecklistItemProps {
  item: PickupItem;
  disabled?: boolean;
}

export function ChecklistItem({ item, disabled }: ChecklistItemProps) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const checkedMap = useAppSelector(selectCheckedItemsMap);
  const isChecked = !!checkedMap[item.id];

  const handleToggle = () => {
    if (disabled) return;
    dispatch(toggleItem(item.id));
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handleToggle}
      style={[
        styles.checkItem,
        { backgroundColor: isChecked ? theme.colors.successSurface : theme.colors.surface },
        { borderColor: isChecked ? theme.colors.success : theme.colors.border }
      ]}
    >
      <View style={[
        styles.checkbox,
        { borderColor: isChecked ? theme.colors.success : theme.colors.border },
        isChecked && { backgroundColor: theme.colors.success }
      ]}>
        {isChecked && <Icon icon={Check} size={14} color="primaryOn" />}
      </View>
      
      <ThemedText variant="bodyStrong" style={[styles.qtyWidth, { color: palette.steel }]}>
        {item.qty}
      </ThemedText>

      <View style={styles.flex1}>
        <ThemedText variant="bodyStrong">{item.name}</ThemedText>
        {!!item.meta && (
          <ThemedText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
            {item.meta}
          </ThemedText>
        )}
        {item.isSubstituted && (
          <View style={[styles.subBadge, { backgroundColor: theme.colors.warningSurface }]}>
            <ThemedText variant="caption" style={{ color: theme.colors.warning, fontWeight: '600' }}>
              Substituted
            </ThemedText>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderWidth: 1.5,
    borderRadius: 14,
    gap: 12,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyWidth: {
    width: 30,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  subBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 4,
  }
});
